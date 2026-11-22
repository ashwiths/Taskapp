use std::path::Path;
use std::process::Command;
use tauri::{AppHandle, Manager};

#[tauri::command]
pub fn create_app_shortcut(
    app: AppHandle,
    app_id: String,
    app_name: String,
    icon_path: Option<String>,
) -> Result<String, String> {
    let exe_path = std::env::current_exe().map_err(|e| e.to_string())?;
    let desktop_dir = app.path().desktop_dir().map_err(|e| e.to_string())?;
    let safe_name: String = app_name
        .chars()
        .map(|c| match c {
            '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|' => '_',
            _ => c,
        })
        .collect();
    let lnk_path = desktop_dir.join(format!("{}.lnk", safe_name));

    let mut sl = mslnk::ShellLink::new(&exe_path).map_err(|e| e.to_string())?;
    sl.set_arguments(Some(format!("--app={}", app_id)));

    let icon_location = if let Some(ref path_str) = icon_path {
        if Path::new(path_str).exists() {
            Some(path_str.clone())
        } else {
            Some(exe_path.to_string_lossy().to_string())
        }
    } else {
        Some(exe_path.to_string_lossy().to_string())
    };
    sl.set_icon_location(icon_location);

    sl.create_lnk(&lnk_path).map_err(|e| e.to_string())?;

    let full_path = lnk_path.to_string_lossy().to_string();

    #[cfg(target_os = "windows")]
    {
        let _ = Command::new("explorer")
            .arg(format!("/select,{}", full_path))
            .spawn();
    }

    Ok(full_path)
}

