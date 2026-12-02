mod shortcut;
mod storage;
mod window_manager;

use tauri::Manager;

fn extract_app_arg(args: &[String]) -> Option<String> {
  let mut iter = args.iter();
  while let Some(arg) = iter.next() {
    if let Some(stripped) = arg.strip_prefix("--app=") {
      return Some(stripped.to_string());
    }
    if arg == "--app" {
      if let Some(next_arg) = iter.next() {
        return Some(next_arg.clone());
      }
    }
  }
  None
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .plugin(tauri_plugin_single_instance::init(|app, args, _cwd| {
      if let Some(app_id) = extract_app_arg(&args) {
        let app_clone = app.clone();
        tauri::async_runtime::spawn(async move {
          let _ = window_manager::handle_app_trigger(app_clone, app_id).await;
        });
      } else if let Some(main_win) = app.get_webview_window("main") {
        let _ = main_win.unminimize();
        let _ = main_win.show();
        let _ = main_win.set_focus();
      }
    }))
    .invoke_handler(tauri::generate_handler![
      storage::load_config,
      storage::save_config,
      storage::load_settings,
      storage::save_settings,
      storage::export_config,
      storage::import_config,
      window_manager::launch_profile,
      window_manager::get_active_sessions,
      window_manager::open_picker_popup,
      window_manager::close_picker_popup,
      window_manager::launch_system_browser,
      window_manager::open_incognito,
      shortcut::create_app_shortcut
    ])
    .setup(|app| {
      if cfg!(debug_assertions) {
        app.handle().plugin(
          tauri_plugin_log::Builder::default()
            .level(log::LevelFilter::Info)
            .build(),
        )?;
      }

      let args: Vec<String> = std::env::args().collect();
      if let Some(app_id) = extract_app_arg(&args) {
        if let Some(main_win) = app.get_webview_window("main") {
          let _ = main_win.hide();
        }
        let handle = app.handle().clone();
        tauri::async_runtime::spawn(async move {
          if let Err(err) = window_manager::handle_app_trigger(handle.clone(), app_id).await {
            log::error!("handle_app_trigger error: {}", err);
            let has_windows = handle
              .webview_windows()
              .keys()
              .any(|k| k != "main");
            if !has_windows {
              handle.exit(1);
            }
          }
        });
      } else if let Some(main_win) = app.get_webview_window("main") {
        let _ = main_win.show();
        let _ = main_win.maximize();
        let _ = main_win.set_focus();
      }

      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while building tauri application");
}
