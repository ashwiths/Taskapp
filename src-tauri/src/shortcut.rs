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

fn wrap_png_as_ico(png_bytes: &[u8], size: u8) -> Vec<u8> {
    let header_size: u32 = 22;
    let img_len = png_bytes.len() as u32;
    let mut ico = Vec::with_capacity(22 + png_bytes.len());
    ico.extend_from_slice(&0u16.to_le_bytes()); // Reserved
    ico.extend_from_slice(&1u16.to_le_bytes()); // Type = 1 (ICO)
    ico.extend_from_slice(&1u16.to_le_bytes()); // Count = 1
    ico.push(size); // Width
    ico.push(size); // Height
    ico.push(0); // Color palette
    ico.push(0); // Reserved
    ico.extend_from_slice(&1u16.to_le_bytes()); // Color planes
    ico.extend_from_slice(&32u16.to_le_bytes()); // Bits per pixel
    ico.extend_from_slice(&img_len.to_le_bytes()); // Image data size
    ico.extend_from_slice(&header_size.to_le_bytes()); // Offset
    ico.extend_from_slice(png_bytes);
    ico
}

fn convert_bytes_to_ico(bytes: &[u8]) -> Option<Vec<u8>> {
    // Already a valid .ico file (00 00 01 00)
    if bytes.len() > 22 && bytes[0..4] == [0, 0, 1, 0] {
        return Some(bytes.to_vec());
    }
    // Decode PNG/JPEG/WebP/GIF via image crate and encode as 128x128 PNG inside .ico
    let img = image::load_from_memory(bytes).ok()?;
    let resized = img.resize_exact(128, 128, image::imageops::FilterType::Lanczos3);
    let mut png_buf = std::io::Cursor::new(Vec::new());
    resized
        .write_to(&mut png_buf, image::ImageFormat::Png)
        .ok()?;
    Some(wrap_png_as_ico(&png_buf.into_inner(), 128))
}

#[tauri::command]
pub fn create_app_shortcut(
    app: AppHandle,
    app_id: String,
    app_name: String,
    icon_path: Option<String>,
    icon_ico_base64: Option<String>,
    reveal_in_explorer: Option<bool>,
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

    // Persist custom .ico file in app_data_dir/icons/
    let mut resolved_icon: Option<String> = None;
    if let Ok(app_dir) = app.path().app_data_dir() {
        let icons_dir = app_dir.join("icons");
        if fs::create_dir_all(&icons_dir).is_ok() {
            let ico_file = icons_dir.join(format!("{}.ico", safe_id));

            if let Some(ref b64) = icon_ico_base64 {
                if let Some(bytes) = decode_base64(b64) {
                    if fs::write(&ico_file, &bytes).is_ok() {
                        resolved_icon = Some(ico_file.to_string_lossy().to_string());
                    }
                }
            }

            // Fallback: if browser canvas failed (e.g. CORS on https:// icon URL), download & convert in Rust
            if resolved_icon.is_none() {
                if let Some(ref path_str) = icon_path {
                    if path_str.starts_with("http://") || path_str.starts_with("https://") {
                        let tmp_file = icons_dir.join(format!("{}.tmp", safe_id));
                        let ok = Command::new("curl.exe")
                            .args(["-fsSL", "--max-time", "8", "-o"])
                            .arg(&tmp_file)
                            .arg(path_str)
                            .status()
                            .map(|s| s.success())
                            .unwrap_or(false);
                        if ok {
                            if let Ok(raw_bytes) = fs::read(&tmp_file) {
                                if let Some(ico_bytes) = convert_bytes_to_ico(&raw_bytes) {
                                    if fs::write(&ico_file, &ico_bytes).is_ok() {
                                        resolved_icon = Some(ico_file.to_string_lossy().to_string());
                                    }
                                }
                            }
                        }
                        let _ = fs::remove_file(&tmp_file);
                    } else if Path::new(path_str).exists() {
                        if let Ok(raw_bytes) = fs::read(path_str) {
                            if let Some(ico_bytes) = convert_bytes_to_ico(&raw_bytes) {
                                if fs::write(&ico_file, &ico_bytes).is_ok() {
                                    resolved_icon = Some(ico_file.to_string_lossy().to_string());
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    let icon_location = resolved_icon.unwrap_or_else(|| exe_path.to_string_lossy().to_string());

    let lnk_path = desktop_dir.join(format!("{}.lnk", safe_name));
    let mut sl = mslnk::ShellLink::new(&exe_path).map_err(|e| e.to_string())?;
    sl.set_arguments(Some(format!("--app={}", app_id)));
    sl.set_icon_location(Some(icon_location.clone()));
    sl.create_lnk(&lnk_path).map_err(|e| e.to_string())?;

    // Save in Downloads folder as well
    let mut primary_path = lnk_path.to_string_lossy().to_string();
    if let Ok(download_dir) = app.path().download_dir() {
        if fs::create_dir_all(&download_dir).is_ok() {
            let download_lnk = download_dir.join(format!("{}.lnk", safe_name));
            if sl.create_lnk(&download_lnk).is_ok() {
                primary_path = download_lnk.to_string_lossy().to_string();
            }
        }
    }

    // Also register in Start Menu Programs\Taskapp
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

    let full_path = primary_path;

    #[cfg(target_os = "windows")]
    {
        if reveal_in_explorer.unwrap_or(false) {
            let _ = Command::new("explorer")
                .arg(format!("/select,{}", full_path))
                .spawn();
        } else {
            // Attempt silent Shell.Application Pin to taskbar verb if exposed by OS (never pop up Explorer automatically)
            let escaped_dir = desktop_dir.to_string_lossy().replace('\'', "''");
            let escaped_file = format!("{}.lnk", safe_name).replace('\'', "''");
            let ps_script = format!(
                "Start-Sleep -Milliseconds 300; $s = New-Object -ComObject Shell.Application; $f = $s.Namespace('{}').ParseName('{}'); if ($f) {{ $v = $f.Verbs() | Where-Object {{ ($_.Name -replace '&','') -match 'Pin to taskbar' }} | Select-Object -First 1; if ($v) {{ $v.DoIt(); Start-Sleep -Milliseconds 800 }} }}",
                escaped_dir, escaped_file
            );
            let _ = Command::new("powershell")
                .args(["-STA", "-NoProfile", "-WindowStyle", "Hidden", "-Command", &ps_script])
                .spawn();
        }
    }

    Ok(full_path)
}

