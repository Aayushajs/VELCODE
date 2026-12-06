// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! Persistent desktop settings and server URL resolution.

use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf, sync::Mutex};
use tauri::{AppHandle, Manager};
use url::Url;

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(default, rename_all = "camelCase")]
pub struct Settings {
    /// Front (web) server URL chosen by the user or with `--server`.
    pub server: Option<String>,
    pub minimize_to_tray: bool,
}

pub struct AppState {
    settings: Mutex<Settings>,
    pub zoom: Mutex<f64>,
    pub combined_config: Mutex<Option<serde_json::Value>>,
    path: Option<PathBuf>,
}

impl AppState {
    pub fn load(app: &AppHandle) -> Self {
        let path = app
            .path()
            .app_config_dir()
            .ok()
            .map(|dir| dir.join("settings.json"));
        let settings = path
            .as_ref()
            .and_then(|p| fs::read_to_string(p).ok())
            .and_then(|text| serde_json::from_str(&text).ok())
            .unwrap_or_default();
        Self {
            settings: Mutex::new(settings),
            zoom: Mutex::new(1.0),
            combined_config: Mutex::new(None),
            path,
        }
    }

    pub fn settings(&self) -> Settings {
        self.settings
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .clone()
    }

    fn update(&self, change: impl FnOnce(&mut Settings)) {
        let snapshot = {
            let mut guard = self.settings.lock().unwrap_or_else(|e| e.into_inner());
            change(&mut guard);
            guard.clone()
        };
        let Some(path) = &self.path else { return };
        if let Some(dir) = path.parent() {
            let _ = fs::create_dir_all(dir);
        }
        match serde_json::to_string_pretty(&snapshot) {
            Ok(json) => {
                if let Err(e) = fs::write(path, json) {
                    log::warn!("cannot save settings: {e}");
                }
            }
            Err(e) => log::warn!("cannot serialize settings: {e}"),
        }
    }

    pub fn set_server(&self, server: String) {
        self.update(|s| s.server = Some(server));
    }

    /// Toggles minimize-to-tray and returns the new value.
    pub fn toggle_minimize_to_tray(&self) -> bool {
        let mut value = false;
        self.update(|s| {
            s.minimize_to_tray = !s.minimize_to_tray;
            value = s.minimize_to_tray;
        });
        value
    }

    pub fn front_url(&self) -> String {
        let runtime = std::env::var("VELCODE_PUBLIC_URL").ok();
        let local = std::env::var("VELCODE_LOCAL_DOMAIN").ok();
        resolve_front_url(
            self.settings().server.as_deref(),
            runtime.as_deref(),
            option_env!("VELCODE_PUBLIC_URL"),
            local.as_deref(),
        )
    }
}

/// Returns a normalized http(s) URL, or `None` for anything else.
pub fn sanitize_url(raw: &str) -> Option<String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return None;
    }
    let url = Url::parse(trimmed).ok()?;
    if url.scheme() != "http" && url.scheme() != "https" {
        return None;
    }
    url.host_str()?;
    Some(trimmed.trim_end_matches('/').to_string())
}

/// Server URL priority: saved setting, runtime `VELCODE_PUBLIC_URL`, build-time
/// `VELCODE_PUBLIC_URL`, then the local development server.
pub fn resolve_front_url(
    saved: Option<&str>,
    runtime_env: Option<&str>,
    build_env: Option<&str>,
    local_domain: Option<&str>,
) -> String {
    [saved, runtime_env, build_env]
        .into_iter()
        .flatten()
        .find_map(sanitize_url)
        .unwrap_or_else(|| {
            let domain = local_domain
                .map(str::trim)
                .filter(|d| {
                    !d.is_empty()
                        && d.chars()
                            .all(|c| c.is_ascii_alphanumeric() || c == '.' || c == '-')
                })
                .unwrap_or("velcode.local");
            format!("http://{domain}:8087")
        })
}

/// Parses `--server <url>`, `--server=<url>` or `-s <url>`.
pub fn parse_server_arg(args: impl IntoIterator<Item = String>) -> Option<String> {
    let mut iter = args.into_iter();
    while let Some(arg) = iter.next() {
        if let Some(value) = arg.strip_prefix("--server=") {
            return sanitize_url(value);
        }
        if arg == "--server" || arg == "-s" {
            return iter.next().and_then(|v| sanitize_url(&v));
        }
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sanitize_accepts_http_and_strips_trailing_slash() {
        assert_eq!(
            sanitize_url(" https://velcode.example/ "),
            Some("https://velcode.example".into())
        );
        assert_eq!(
            sanitize_url("http://velcode.local:8087"),
            Some("http://velcode.local:8087".into())
        );
    }

    #[test]
    fn sanitize_rejects_other_schemes() {
        assert_eq!(sanitize_url("file:///c:/windows"), None);
        assert_eq!(sanitize_url("javascript:alert(1)"), None);
        assert_eq!(sanitize_url(""), None);
        assert_eq!(sanitize_url("not a url"), None);
    }

    #[test]
    fn resolve_priority() {
        assert_eq!(
            resolve_front_url(
                Some("https://saved.example"),
                Some("https://env.example"),
                None,
                None
            ),
            "https://saved.example"
        );
        assert_eq!(
            resolve_front_url(None, Some(""), Some("https://build.example"), None),
            "https://build.example"
        );
        assert_eq!(
            resolve_front_url(None, None, None, None),
            "http://velcode.local:8087"
        );
        assert_eq!(
            resolve_front_url(None, None, None, Some("dev.velcode.test")),
            "http://dev.velcode.test:8087"
        );
        assert_eq!(
            resolve_front_url(None, None, None, Some("bad/domain")),
            "http://velcode.local:8087"
        );
    }

    #[test]
    fn server_argument_forms() {
        let args = |v: &[&str]| v.iter().map(|s| s.to_string()).collect::<Vec<_>>();
        assert_eq!(
            parse_server_arg(args(&["--server=https://a.example/"])),
            Some("https://a.example".into())
        );
        assert_eq!(
            parse_server_arg(args(&["-s", "http://b.example"])),
            Some("http://b.example".into())
        );
        assert_eq!(parse_server_arg(args(&["--server", "ftp://x"])), None);
        assert_eq!(parse_server_arg(args(&["--other"])), None);
    }
}
