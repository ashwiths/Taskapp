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

#[derive(Debug, Serialize, Deserialize, Clone, Default)]
pub struct AppStore {
    pub apps: Vec<WebAppConfig>,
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
        };
        save_config(app.clone(), default_store.clone())?;
        return Ok(default_store);
    }

    let contents = fs::read_to_string(config_path).map_err(|e| e.to_string())?;
    let mut store: AppStore = serde_json::from_str(&contents).map_err(|e| e.to_string())?;
    if store.apps.len() > MAX_APPS_LIMIT {
        store.apps.truncate(MAX_APPS_LIMIT);
    }
    Ok(store)
}
