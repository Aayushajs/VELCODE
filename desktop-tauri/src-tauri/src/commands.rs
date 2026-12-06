// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! Commands callable from the bridge (desktop-tauri/src/bridge.ts).
//!
//! Each command is narrowly typed and needs an explicit `allow-<command>` permission
//! (capabilities/main.json). None of them accepts a path, a shell command or code.

use crate::{menu, settings::AppState, tray};
use serde::{Deserialize, Serialize};
use tauri::{AppHandle, State, Theme, UserAttentionType, WebviewWindow};
use tauri_plugin_autostart::ManagerExt as _;
use tauri_plugin_notification::NotificationExt as _;
use tauri_plugin_opener::OpenerExt as _;
use url::Url;

#[derive(Debug, Serialize)]
pub struct MainConfig {
    #[serde(rename = "CONFIG_URL")]
    config_url: String,
    #[serde(rename = "FRONT_URL")]
    front_url: String,
    #[serde(rename = "INITIAL_URL")]
    initial_url: String,
    #[serde(rename = "MODEL_VERSION")]
    model_version: String,
    #[serde(rename = "VERSION")]
    version: String,
}

#[tauri::command]
pub fn get_main_config(app: AppHandle, state: State<'_, AppState>) -> MainConfig {
    MainConfig {
        config_url: "config.json".into(),
        front_url: state.front_url(),
        initial_url: String::new(),
        model_version: option_env!("MODEL_VERSION").unwrap_or("0.7.0").into(),
        version: app.package_info().version.to_string(),
    }
}

/// `host[:port]` of the front URL; the key into branding.json.
#[tauri::command]
pub fn get_host(state: State<'_, AppState>) -> String {
    host_of(&state.front_url())
}

pub fn host_of(url: &str) -> String {
    Url::parse(url)
        .ok()
        .and_then(|u| {
            u.host_str().map(|h| match u.port() {
                Some(port) => format!("{h}:{port}"),
                None => h.to_string(),
            })
        })
        .unwrap_or_default()
}

#[tauri::command]
pub fn set_combined_config(config: serde_json::Value, state: State<'_, AppState>) {
    // Kept for features that read server settings; the updater stays disabled until a
    // signed Velcode feed exists (docs/tauri-security-model.md).
    *state
        .combined_config
        .lock()
        .unwrap_or_else(|e| e.into_inner()) = Some(config);
}

#[tauri::command]
pub fn set_title(window: WebviewWindow, title: String) -> Result<(), String> {
    let title: String = title.chars().take(256).collect();
    window.set_title(&title).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn set_badge(app: AppHandle, count: u32) {
    tray::set_badge(&app, count);
}

#[tauri::command]
pub fn request_attention(window: WebviewWindow) -> Result<(), String> {
    window
        .request_user_attention(Some(UserAttentionType::Informational))
        .map_err(|e| e.to_string())
}

#[derive(Debug, Deserialize)]
pub struct NotificationParams {
    title: String,
    body: String,
}

#[tauri::command]
pub fn send_notification(app: AppHandle, params: NotificationParams) -> Result<(), String> {
    app.notification()
        .builder()
        .title(params.title.chars().take(256).collect::<String>())
        .body(params.body.chars().take(1024).collect::<String>())
        .show()
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn window_minimize(window: WebviewWindow) -> Result<(), String> {
    window.minimize().map_err(|e| e.to_string())
}

#[tauri::command]
pub fn window_maximize(window: WebviewWindow) -> Result<(), String> {
    let result = if window.is_maximized().unwrap_or(false) {
        window.unmaximize()
    } else {
        window.maximize()
    };
    result.map_err(|e| e.to_string())
}

#[tauri::command]
pub fn window_close(window: WebviewWindow) -> Result<(), String> {
    window.close().map_err(|e| e.to_string())
}

#[tauri::command]
pub fn is_dark_theme(window: WebviewWindow) -> bool {
    matches!(window.theme(), Ok(Theme::Dark))
}

#[tauri::command]
pub fn menu_action(app: AppHandle, action: String) {
    menu::perform(&app, &action);
}

#[tauri::command]
pub fn get_minimize_to_tray(state: State<'_, AppState>) -> bool {
    state.settings().minimize_to_tray
}

#[tauri::command]
pub fn get_auto_launch(app: AppHandle) -> bool {
    app.autolaunch().is_enabled().unwrap_or(false)
}

/// Opens an http(s) or mailto link in the user's default application.
#[tauri::command]
pub fn open_external(app: AppHandle, url: String) -> Result<(), String> {
    if !is_safe_external(&url) {
        return Err("only http, https and mailto links can be opened".into());
    }
    app.opener()
        .open_url(url, None::<&str>)
        .map_err(|e| e.to_string())
}

pub fn is_safe_external(raw: &str) -> bool {
    Url::parse(raw)
        .map(|u| matches!(u.scheme(), "http" | "https" | "mailto"))
        .unwrap_or(false)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn host_includes_port() {
        assert_eq!(host_of("http://velcode.local:8087"), "velcode.local:8087");
        assert_eq!(host_of("https://velcode.example"), "velcode.example");
        assert_eq!(host_of("nonsense"), "");
    }

    #[test]
    fn external_links_are_restricted() {
        assert!(is_safe_external("https://example.com"));
        assert!(is_safe_external("mailto:someone@example.com"));
        assert!(!is_safe_external("file:///c:/windows/system32/calc.exe"));
        assert!(!is_safe_external("velcode://login/auth?token=x"));
        assert!(!is_safe_external("C:\\Windows\\notepad.exe"));
    }
}
