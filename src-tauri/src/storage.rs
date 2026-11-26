use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

/// Maximum apps allowed for a single user (100 apps capacity)
pub const MAX_APPS_LIMIT: usize = 100;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct AccountProfile {
    pub id: String,
    pub label: String,
    pub color: String,
    pub custom_url: Option<String>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct WebAppConfig {
    pub id: String,
    pub name: String,
    pub base_url: String,
    pub icon_path: Option<String>,
    #[serde(default)]
    pub launch_mode: Option<String>,
    #[serde(default)]
    pub launch_policy: Option<String>,
    #[serde(default)]
    pub browser_preference: Option<String>,
    #[serde(default)]
    pub default_profile_id: Option<String>,
    #[serde(default)]
    pub pin_enabled: Option<bool>,
    #[serde(default)]
    pub pin_type: Option<String>,
    #[serde(default)]
    pub pin_code: Option<String>,
    pub profiles: Vec<AccountProfile>,
}

fn default_launch_engine() -> String {
    "standalone_app".to_string()
}
fn default_browser() -> String {
    "ask_every_time".to_string()
}
fn default_true() -> bool {
    true
}
fn default_theme() -> String {
    "dark".to_string()
}
fn default_ink_speed() -> String {
    "normal".to_string()
}
fn default_ink_tendril() -> String {
    "balanced".to_string()
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct AppSettings {
    #[serde(default = "default_launch_engine")]
    pub default_launch_engine: String, // "standalone_app" or "system_browser"
    #[serde(default = "default_browser")]
    pub default_browser: String, // "ask_every_time", "edge", or "chrome"
    #[serde(default = "default_true")]
    pub auto_pin_taskbar: bool,
    #[serde(default = "default_theme")]
    pub default_theme: String, // "dark" or "light"
    #[serde(default = "default_ink_speed")]
    pub ink_speed: String, // "fast", "normal", "cinematic"
    #[serde(default = "default_ink_tendril")]
    pub ink_tendril_level: String, // "minimal", "balanced", "intense"
    #[serde(default)]
    pub require_pin_by_default: bool,
}

impl Default for AppSettings {
    fn default() -> Self {
        Self {
            default_launch_engine: default_launch_engine(),
            default_browser: default_browser(),
            auto_pin_taskbar: true,
            default_theme: default_theme(),
            ink_speed: default_ink_speed(),
            ink_tendril_level: default_ink_tendril(),
            require_pin_by_default: false,
        }
    }
}

#[derive(Debug, Serialize, Deserialize, Clone, Default)]
pub struct AppStore {
    pub apps: Vec<WebAppConfig>,
    #[serde(default)]
    pub settings: Option<AppSettings>,
}

pub fn get_config_path(app: &AppHandle) -> Result<PathBuf, String> {
    let app_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    if !app_dir.exists() {
        fs::create_dir_all(&app_dir).map_err(|e| e.to_string())?;
    }
    Ok(app_dir.join("config.json"))
}

#[tauri::command]
pub fn save_config(app: AppHandle, mut store: AppStore) -> Result<(), String> {
    // Support saving up to 100 apps for a single user cleanly
    if store.apps.len() > MAX_APPS_LIMIT {
        store.apps.truncate(MAX_APPS_LIMIT);
    }
    let config_path = get_config_path(&app)?;
    let temp_path = config_path.with_extension("tmp");
    let json = serde_json::to_string_pretty(&store).map_err(|e| e.to_string())?;

    // Atomic write via temporary file
    fs::write(&temp_path, &json).map_err(|e| e.to_string())?;
    fs::rename(&temp_path, &config_path).map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
pub fn load_config(app: AppHandle) -> Result<AppStore, String> {
    let config_path = get_config_path(&app)?;
    if !config_path.exists() {
        let default_store = AppStore {
            apps: vec![WebAppConfig {
                id: "app_gmail".to_string(),
                name: "Gmail".to_string(),
                base_url: "https://mail.google.com".to_string(),
                icon_path: None,
                launch_mode: Some("system_browser".to_string()),
                launch_policy: Some("ask_every_time".to_string()),
                browser_preference: Some("ask_every_time".to_string()),
                default_profile_id: None,
                pin_enabled: Some(false),
                pin_type: Some("none".to_string()),
                pin_code: None,
                profiles: vec![
                    AccountProfile {
                        id: "prof_personal".to_string(),
                        label: "Personal".to_string(),
                        color: "#3B82F6".to_string(),
                        custom_url: None,
                    },
                    AccountProfile {
                        id: "prof_work".to_string(),
                        label: "Work".to_string(),
                        color: "#10B981".to_string(),
                        custom_url: None,
                    },
                ],
            }],
            settings: Some(AppSettings::default()),
        };
        save_config(app.clone(), default_store.clone())?;
        return Ok(default_store);
    }

    let contents = fs::read_to_string(config_path).map_err(|e| e.to_string())?;
    let mut store: AppStore = serde_json::from_str(&contents).map_err(|e| e.to_string())?;
    if store.apps.len() > MAX_APPS_LIMIT {
        store.apps.truncate(MAX_APPS_LIMIT);
    }
    if store.settings.is_none() {
        store.settings = Some(AppSettings::default());
    }
    Ok(store)
}

#[tauri::command]
pub fn load_settings(app: AppHandle) -> Result<AppSettings, String> {
    let store = load_config(app)?;
    Ok(store.settings.unwrap_or_default())
}

#[tauri::command]
pub fn save_settings(app: AppHandle, settings: AppSettings) -> Result<(), String> {
    let mut store = load_config(app.clone())?;
    store.settings = Some(settings);
    save_config(app, store)?;
    Ok(())
}

#[tauri::command]
pub fn export_config(app: AppHandle) -> Result<String, String> {
    let store = load_config(app)?;
    serde_json::to_string_pretty(&store).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn import_config(app: AppHandle, json_content: String) -> Result<AppStore, String> {
    let mut store: AppStore = serde_json::from_str(&json_content)
        .map_err(|e| format!("Invalid configuration JSON: {}", e))?;
    if store.apps.len() > MAX_APPS_LIMIT {
        store.apps.truncate(MAX_APPS_LIMIT);
    }
    save_config(app, store.clone())?;
    Ok(store)
}
