use std::fs;
use tauri::{AppHandle, Manager, Url, WebviewUrl, WebviewWindowBuilder, WindowEvent};

#[tauri::command]
pub async fn launch_profile(
    app: AppHandle,
    app_id: String,
    app_name: String,
    profile_id: String,
    profile_label: String,
    url: String,
) -> Result<(), String> {
    let window_label = format!("session_{}_{}", app_id, profile_id);

    if let Some(window) = app.get_webview_window(&window_label) {
        window.unminimize().map_err(|e| e.to_string())?;
        window.set_focus().map_err(|e| e.to_string())?;
        return Ok(());
    }

    let app_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let session_dir = app_dir
        .join("sessions")
        .join(&app_id)
        .join(&profile_id);

    fs::create_dir_all(&session_dir).map_err(|e| e.to_string())?;

    let parsed_url = url.parse::<Url>().map_err(|e| e.to_string())?;

    let window = WebviewWindowBuilder::new(&app, &window_label, WebviewUrl::External(parsed_url))
        .title(format!("{} — {}", app_name, profile_label))
        .data_directory(session_dir)
        .inner_size(1200.0, 800.0)
        .center()
        .build()
        .map_err(|e| format!("Failed to create window: {}", e))?;

    #[cfg(target_os = "windows")]
    {
        use webview2_com::Microsoft::Web::WebView2::Win32::*;
        use windows_core::Interface;
        let _ = window.with_webview(|webview| {
            unsafe {
                if let Ok(core) = webview.controller().CoreWebView2() {
                    if let Ok(settings) = core.Settings() {
                        let _ = settings.SetAreDefaultContextMenusEnabled(false);
                        let _ = settings.SetIsStatusBarEnabled(false);
                        if let Ok(settings3) = settings.cast::<ICoreWebView2Settings3>() {
                            let _ = settings3.SetAreBrowserAcceleratorKeysEnabled(false);
                        }
                    }
                }
            }
        });
    }

    Ok(())
}

#[tauri::command]
pub fn get_active_sessions(app: AppHandle) -> Vec<String> {
    app.webview_windows()
        .keys()
        .filter(|label| label.starts_with("session_"))
        .cloned()
        .collect()
}

#[tauri::command]
pub async fn open_picker_popup(app: AppHandle, app_id: String) -> Result<(), String> {
    let window_label = "account_picker";

    if let Some(existing) = app.get_webview_window(window_label) {
        let _ = existing.close();
    }

    let (spawn_x, spawn_y) = match app.cursor_position() {
        Ok(pos) => (
            (pos.x - 140.0).max(16.0),
            (pos.y - 340.0).max(16.0),
        ),
        Err(_) => (400.0, 400.0),
    };

    let route = format!("/popup?app={}", app_id);

    let popup_window = WebviewWindowBuilder::new(
        &app,
        window_label,
        WebviewUrl::App(route.into()),
    )
    .title("Select Account")
    .inner_size(280.0, 320.0)
    .position(spawn_x, spawn_y)
    .decorations(false)
    .always_on_top(true)
    .resizable(false)
    .skip_taskbar(true)
    .transparent(true)
    .focused(true)
    .build()
    .map_err(|e| format!("Failed to create account picker popup: {}", e))?;

    let popup_clone = popup_window.clone();
    popup_window.on_window_event(move |event| {
        if let WindowEvent::Focused(false) = event {
            let _ = popup_clone.close();
        }
    });

    Ok(())
}

#[tauri::command]
pub fn close_picker_popup(app: AppHandle) {
    if let Some(win) = app.get_webview_window("account_picker") {
        let _ = win.close();
    }
}

pub async fn handle_app_trigger(app: AppHandle, app_id: String) -> Result<(), String> {
    let store = crate::storage::load_config(app.clone())?;
    let target_app = store.apps.into_iter().find(|a| a.id == app_id);

    match target_app {
        Some(config) => {
            if config.profiles.len() <= 1 {
                let (prof_id, prof_label, url) = if let Some(prof) = config.profiles.into_iter().next() {
                    let target_url = prof.custom_url.unwrap_or(config.base_url);
                    (prof.id, prof.label, target_url)
                } else {
                    ("default".to_string(), "Default".to_string(), config.base_url)
                };

                launch_profile(app, config.id, config.name, prof_id, prof_label, url).await?;
            } else {
                if config.launch_mode.as_deref() == Some("default_profile") {
                    if let Some(def_id) = &config.default_profile_id {
                        if let Some(prof) = config.profiles.iter().find(|p| &p.id == def_id) {
                            let target_url = prof.custom_url.clone().unwrap_or(config.base_url);
                            return launch_profile(
                                app,
                                config.id,
                                config.name,
                                prof.id.clone(),
                                prof.label.clone(),
                                target_url,
                            )
                            .await;
                        }
                    }
                }
                open_picker_popup(app, app_id).await?;
            }
        }
        None => {
            open_picker_popup(app, app_id).await?;
        }
    }

    Ok(())
}

#[tauri::command]
pub fn open_incognito(url: String) -> Result<(), String> {
    let target_url = if !url.starts_with("http://") && !url.starts_with("https://") {
        format!("https://{}", url)
    } else {
        url
    };

    #[cfg(target_os = "windows")]
    {
        use std::path::Path;
        use std::process::Command;

        let edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe";
        let chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe";

        // Priority 1: Launch Microsoft Edge in InPrivate mode
        if Path::new(edge_path).exists() {
            if Command::new(edge_path).args(["-inprivate", &target_url]).spawn().is_ok() {
                return Ok(());
            }
        }

        // Priority 2: Launch Google Chrome in Incognito mode
        if Path::new(chrome_path).exists() {
            if Command::new(chrome_path).args(["--incognito", &target_url]).spawn().is_ok() {
                return Ok(());
            }
        }

        // Priority 3: Fallback shell start
        let _ = Command::new("cmd")
            .args(["/C", "start", "msedge", "-inprivate", &target_url])
            .spawn();
    }

    #[cfg(not(target_os = "windows"))]
    {
        let _ = std::process::Command::new("open").arg(&target_url).spawn();
    }

    Ok(())
}
