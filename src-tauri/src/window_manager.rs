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
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.maximize();
        let _ = window.set_focus();
        close_picker_popup(app);
        return Ok(());
    }

    let app_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let session_dir = app_dir
        .join("sessions")
        .join(&app_id)
        .join(&profile_id);

    fs::create_dir_all(&session_dir).map_err(|e| e.to_string())?;

    let target_url = if !url.starts_with("http://") && !url.starts_with("https://") {
        format!("https://{}", url)
    } else {
        url
    };

    let parsed_url = target_url.parse::<Url>().map_err(|e| e.to_string())?;

    let window = WebviewWindowBuilder::new(&app, &window_label, WebviewUrl::External(parsed_url))
        .title(format!("{} — {}", app_name, profile_label))
        .data_directory(session_dir)
        .inner_size(1280.0, 800.0)
        .visible(false)
        .build()
        .map_err(|e| format!("Failed to create window: {}", e))?;

    // Apply custom app icon BEFORE showing the window so the Windows taskbar uses it immediately
    let safe_id: String = app_id
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '_' || c == '-' { c } else { '_' })
        .collect();
    let ico_path = app_dir.join("icons").join(format!("{}.ico", safe_id));
    if let Ok(ico_bytes) = fs::read(&ico_path) {
        if ico_bytes.len() > 26 && &ico_bytes[22..26] == b"\x89PNG" {
            if let Ok(icon_img) = tauri::image::Image::from_bytes(&ico_bytes[22..]) {
                let _ = window.set_icon(icon_img);
            }
        }
    }

    let _ = window.show();
    let _ = window.unminimize();
    let _ = window.maximize();
    close_picker_popup(app.clone());
    let _ = window.set_focus();

    let app_handle_on_close = app.clone();
    window.on_window_event(move |event| {
        if let WindowEvent::Destroyed = event {
            let main_visible = app_handle_on_close
                .get_webview_window("main")
                .and_then(|w| w.is_visible().ok())
                .unwrap_or(false);
            let remaining_sessions = app_handle_on_close
                .webview_windows()
                .keys()
                .filter(|k| k.starts_with("session_"))
                .count();
            if !main_visible && remaining_sessions == 0 {
                app_handle_on_close.exit(0);
            }
        }
    });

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

    let route = format!("/popup?app={}", app_id);

    let popup_window = WebviewWindowBuilder::new(
        &app,
        window_label,
        WebviewUrl::App(route.into()),
    )
    .title("Select Account")
    .inner_size(360.0, 460.0)
    .center()
    .decorations(false)
    .always_on_top(true)
    .resizable(false)
    .skip_taskbar(true)
    .transparent(true)
    .focused(true)
    .build()
    .map_err(|e| format!("Failed to create account picker popup: {}", e))?;

    let app_on_popup_destroy = app.clone();
    popup_window.on_window_event(move |event| {
        if let WindowEvent::Destroyed = event {
            let main_visible = app_on_popup_destroy
                .get_webview_window("main")
                .and_then(|w| w.is_visible().ok())
                .unwrap_or(false);
            let has_sessions = app_on_popup_destroy
                .webview_windows()
                .keys()
                .any(|k| k.starts_with("session_"));
            if !main_visible && !has_sessions {
                app_on_popup_destroy.exit(0);
            }
        }
    });

    let _ = popup_window.show();
    let _ = popup_window.set_focus();

    #[cfg(target_os = "windows")]
    {
        use webview2_com::Microsoft::Web::WebView2::Win32::*;
        let _ = popup_window.with_webview(|webview| unsafe {
            let _ = webview
                .controller()
                .MoveFocus(COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC);
        });
    }

    Ok(())
}

#[tauri::command]
pub fn close_picker_popup(app: AppHandle) {
    if let Some(win) = app.get_webview_window("account_picker") {
        let _ = win.close();
    }
}

pub fn simple_percent_encode(input: &str) -> String {
    let mut out = String::new();
    for byte in input.bytes() {
        if byte.is_ascii_alphanumeric() || byte == b'-' || byte == b'_' || byte == b'.' || byte == b'~' {
            out.push(byte as char);
        } else {
            out.push_str(&format!("%{:02X}", byte));
        }
    }
    out
}

pub fn prepare_account_url(url: &str, email: Option<&str>) -> String {
    let mut target = url.trim().to_string();
    if !target.starts_with("http://") && !target.starts_with("https://") {
        target = format!("https://{}", target);
    }

    if let Some(em) = email {
        let clean_email = em.trim();
        if !clean_email.is_empty() {
            let lower = target.to_lowercase();
            // Google services: use AccountChooser or authuser
            if lower.contains("google.com") || lower.contains("gmail.com") || lower.contains("youtube.com") {
                let encoded_email = simple_percent_encode(clean_email);
                if lower.contains("mail.google.com") {
                    let mail_url = format!("https://mail.google.com/mail/u/?authuser={}", encoded_email);
                    return format!(
                        "https://accounts.google.com/AccountChooser?Email={}&continue={}",
                        encoded_email,
                        simple_percent_encode(&mail_url)
                    );
                } else if lower.contains("drive.google.com") {
                    let drive_url = format!("https://drive.google.com/drive/u/?authuser={}", encoded_email);
                    return format!(
                        "https://accounts.google.com/AccountChooser?Email={}&continue={}",
                        encoded_email,
                        simple_percent_encode(&drive_url)
                    );
                } else {
                    return format!(
                        "https://accounts.google.com/AccountChooser?Email={}&continue={}",
                        encoded_email,
                        simple_percent_encode(&target)
                    );
                }
            } else if lower.contains("live.com") || lower.contains("office.com") || lower.contains("microsoft.com") {
                let sep = if target.contains('?') { '&' } else { '?' };
                return format!("{}{}login_hint={}", target, sep, simple_percent_encode(clean_email));
            }
        }
    }

    target
}

#[cfg(target_os = "windows")]
fn find_profile_directory(browser: &str, target_email: &str) -> Option<String> {
    let local_appdata = std::env::var("LOCALAPPDATA").ok()?;
    let subpath = if browser == "edge" {
        r"Microsoft\Edge\User Data\Local State"
    } else {
        r"Google\Chrome\User Data\Local State"
    };
    let full_path = std::path::Path::new(&local_appdata).join(subpath);
    if let Ok(content) = fs::read_to_string(full_path) {
        if let Ok(json) = serde_json::from_str::<serde_json::Value>(&content) {
            if let Some(info_cache) = json
                .get("profile")
                .and_then(|p| p.get("info_cache"))
                .and_then(|i| i.as_object())
            {
                let email_lower = target_email.trim().to_lowercase();
                for (dir_name, prof_val) in info_cache {
                    let u_name = prof_val
                        .get("user_name")
                        .and_then(|v| v.as_str())
                        .unwrap_or("")
                        .trim()
                        .to_lowercase();
                    let p_name = prof_val
                        .get("name")
                        .and_then(|v| v.as_str())
                        .unwrap_or("")
                        .trim()
                        .to_lowercase();
                    if u_name == email_lower || p_name == email_lower {
                        return Some(dir_name.clone());
                    }
                }
            }
        }
    }
    None
}

#[tauri::command]
pub async fn launch_system_browser(
    app: AppHandle,
    url: String,
    email: Option<String>,
    browser: Option<String>,
) -> Result<(), String> {
    let final_url = prepare_account_url(&url, email.as_deref());
    let chosen_browser = browser.unwrap_or_else(|| "chrome".to_string()).to_lowercase();

    #[cfg(target_os = "windows")]
    {
        use std::path::Path;
        use std::process::Command;

        let local_appdata = std::env::var("LOCALAPPDATA").unwrap_or_default();
        let local_chrome = format!(r"{}\Google\Chrome\Application\chrome.exe", local_appdata);
        let local_edge = format!(r"{}\Microsoft\Edge\Application\msedge.exe", local_appdata);

        let chrome_paths = [
            r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
            local_chrome.as_str(),
        ];
        let edge_paths = [
            r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
            r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
            local_edge.as_str(),
        ];

        let mut launched = false;
        let profile_dir = email
            .as_deref()
            .and_then(|em| find_profile_directory(&chosen_browser, em));

        if chosen_browser == "edge" {
            for path in &edge_paths {
                if Path::new(path).exists() {
                    let mut cmd = Command::new(path);
                    cmd.arg("--start-maximized");
                    if let Some(ref p_dir) = profile_dir {
                        cmd.arg(format!("--profile-directory={}", p_dir));
                    }
                    cmd.arg(&final_url);
                    if cmd.spawn().is_ok() {
                        launched = true;
                        break;
                    }
                }
            }
            if !launched {
                for path in &chrome_paths {
                    if Path::new(path).exists() {
                        let mut cmd = Command::new(path);
                        cmd.arg("--start-maximized");
                        cmd.arg(&final_url);
                        if cmd.spawn().is_ok() {
                            launched = true;
                            break;
                        }
                    }
                }
            }
        } else {
            // Google Chrome by default
            for path in &chrome_paths {
                if Path::new(path).exists() {
                    let mut cmd = Command::new(path);
                    cmd.arg("--start-maximized");
                    if let Some(ref p_dir) = profile_dir {
                        cmd.arg(format!("--profile-directory={}", p_dir));
                    }
                    cmd.arg(&final_url);
                    if cmd.spawn().is_ok() {
                        launched = true;
                        break;
                    }
                }
            }
            if !launched {
                for path in &edge_paths {
                    if Path::new(path).exists() {
                        let mut cmd = Command::new(path);
                        cmd.arg("--start-maximized");
                        cmd.arg(&final_url);
                        if cmd.spawn().is_ok() {
                            launched = true;
                            break;
                        }
                    }
                }
            }
        }

        if !launched {
            let _ = Command::new("cmd").args(["/C", "start", "", &final_url]).spawn();
        }
    }

    #[cfg(not(target_os = "windows"))]
    {
        let _ = std::process::Command::new("open").arg(&final_url).spawn();
    }

    close_picker_popup(app);
    Ok(())
}

pub async fn handle_app_trigger(app: AppHandle, app_id: String) -> Result<(), String> {
    let store = crate::storage::load_config(app.clone())?;
    let target_app = store.apps.into_iter().find(|a| a.id == app_id);

    match target_app {
        Some(config) => {
            // Option 1: Chrome / Edge multi-account mode
            if config.launch_mode.as_deref() == Some("system_browser") {
                // If user chose "always_launch_specific", launch the primary account directly!
                if config.launch_policy.as_deref() == Some("always_launch_specific")
                    || config.launch_policy.as_deref() == Some("default_profile")
                {
                    let default_prof = config
                        .default_profile_id
                        .as_ref()
                        .and_then(|def_id| config.profiles.iter().find(|p| &p.id == def_id))
                        .or_else(|| config.profiles.first());

                    if let Some(prof) = default_prof {
                        let target_url = prof.custom_url.clone().unwrap_or_else(|| config.base_url.clone());
                        let browser = config.browser_preference.as_deref().unwrap_or("chrome");
                        launch_system_browser(app, target_url, Some(prof.label.clone()), Some(browser.to_string())).await?;
                        return Ok(());
                    }
                }

                // Default / Recommended: Ask Every Time (Account Picker popup)
                open_picker_popup(app, app_id).await?;
                return Ok(());
            }

            // If PIN security is enabled or launch mode asks every time or multiple profiles exist:
            let is_pin_enabled = config.pin_enabled.unwrap_or(false) && config.pin_code.is_some();
            let is_ask_every_time = config.launch_mode.as_deref() == Some("ask_every_time");
            let is_multi_profile = config.profiles.len() > 1
                && config.launch_mode.as_deref() != Some("standalone_app")
                && config.launch_mode.as_deref() != Some("default_profile");

            if is_pin_enabled || is_ask_every_time || is_multi_profile {
                open_picker_popup(app, app_id).await?;
                return Ok(());
            }

            // Option 2: Open in Taskapp Standalone Browser Shell with persistent login
            let (prof_id, prof_label, url) = if let Some(prof) = config.profiles.into_iter().next() {
                let target_url = prof.custom_url.unwrap_or(config.base_url);
                (prof.id, prof.label, target_url)
            } else {
                ("default".to_string(), "Default".to_string(), config.base_url)
            };

            launch_profile(app, config.id, config.name, prof_id, prof_label, url).await?;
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
