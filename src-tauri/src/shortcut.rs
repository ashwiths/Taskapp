use std::fs;
use std::path::Path;
use std::process::Command;
use tauri::{AppHandle, Manager};

fn decode_base64(input: &str) -> Option<Vec<u8>> {
    let mut out = Vec::with_capacity((input.len() * 3) / 4);
    let mut buf: u32 = 0;
    let mut bits: u8 = 0;

    for b in input.bytes() {
        let val = match b {
            b'A'..=b'Z' => b - b'A',
            b'a'..=b'z' => b - b'a' + 26,
            b'0'..=b'9' => b - b'0' + 52,
            b'+' => 62,
            b'/' => 63,
            b'=' | b'\r' | b'\n' | b' ' => continue,
            _ => return None,
        };
        buf = (buf << 6) | (val as u32);
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            out.push((buf >> bits) as u8);
            buf &= (1 << bits) - 1;
        }
    }
    Some(out)
}

#[tauri::command]
pub fn create_app_shortcut(
    app: AppHandle,
    app_id: String,
    app_name: String,
    icon_path: Option<String>,
    icon_ico_base64: Option<String>,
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
    let safe_id: String = app_id
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '_' || c == '-' { c } else { '_' })
        .collect();

    // Persist custom .ico file in app_data_dir/icons/ when provided
    let mut resolved_icon: Option<String> = None;
    if let Some(ref b64) = icon_ico_base64 {
        if let Some(bytes) = decode_base64(b64) {
            if let Ok(app_dir) = app.path().app_data_dir() {
                let icons_dir = app_dir.join("icons");
                if fs::create_dir_all(&icons_dir).is_ok() {
                    let ico_file = icons_dir.join(format!("{}.ico", safe_id));
                    if fs::write(&ico_file, &bytes).is_ok() {
                        resolved_icon = Some(ico_file.to_string_lossy().to_string());
                    }
                }
            }
        }
    }

    if resolved_icon.is_none() {
        if let Some(ref path_str) = icon_path {
            if Path::new(path_str).exists() {
                resolved_icon = Some(path_str.clone());
            }
        }
    }

    let icon_location = resolved_icon.unwrap_or_else(|| exe_path.to_string_lossy().to_string());

    let lnk_path = desktop_dir.join(format!("{}.lnk", safe_name));
    let mut sl = mslnk::ShellLink::new(&exe_path).map_err(|e| e.to_string())?;
    sl.set_arguments(Some(format!("--app={}", app_id)));
    sl.set_icon_location(Some(icon_location.clone()));
    sl.create_lnk(&lnk_path).map_err(|e| e.to_string())?;

    // Also register in Start Menu Programs\Taskapp so Windows recognizes it as a pinned-capable app
    #[cfg(target_os = "windows")]
    if let Ok(appdata) = std::env::var("APPDATA") {
        let start_menu_dir = Path::new(&appdata)
            .join("Microsoft")
            .join("Windows")
            .join("Start Menu")
            .join("Programs")
            .join("Taskapp");
        if fs::create_dir_all(&start_menu_dir).is_ok() {
            let start_lnk = start_menu_dir.join(format!("{}.lnk", safe_name));
            let _ = sl.create_lnk(&start_lnk);
        }
    }

    let full_path = lnk_path.to_string_lossy().to_string();

    #[cfg(target_os = "windows")]
    {
        // Use STA PowerShell so Shell.Application COM "Pin to taskbar" verb executes reliably
        let escaped_dir = desktop_dir.to_string_lossy().replace('\'', "''");
        let escaped_file = format!("{}.lnk", safe_name).replace('\'', "''");
        let escaped_full = full_path.replace('\'', "''");
        let ps_script = format!(
            "Start-Sleep -Milliseconds 300; $s = New-Object -ComObject Shell.Application; $f = $s.Namespace('{}').ParseName('{}'); $pinned = $false; if ($f) {{ $v = $f.Verbs() | Where-Object {{ ($_.Name -replace '&','') -match 'Pin to taskbar' }} | Select-Object -First 1; if ($v) {{ $v.DoIt(); Start-Sleep -Milliseconds 800; $pinned = $true }} }}; if (-not $pinned) {{ Start-Process explorer.exe '/select,{}' }}",
            escaped_dir, escaped_file, escaped_full
        );
        let _ = Command::new("powershell")
            .args(["-STA", "-NoProfile", "-WindowStyle", "Hidden", "-Command", &ps_script])
            .spawn();
    }

    Ok(full_path)
}

