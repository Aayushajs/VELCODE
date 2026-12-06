// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! Main window: loads the bundled UI, injects the bridge, keeps navigation inside the
//! app and sends external links to the system browser.

use crate::{downloads, settings::AppState, MAIN_WINDOW, PRODUCT_NAME};
use tauri::{
    AppHandle, Emitter, Manager, Url, WebviewUrl, WebviewWindowBuilder, Window, WindowEvent,
};
use tauri_plugin_opener::OpenerExt as _;

/// Bundled by `npm run build:bridge` (desktop-tauri/src/bridge.ts).
const BRIDGE: &str = include_str!("../bridge/bridge.js");

pub fn create_main(app: &AppHandle) -> tauri::Result<()> {
    let nav_app = app.clone();
    let download_app = app.clone();
    WebviewWindowBuilder::new(app, MAIN_WINDOW, WebviewUrl::App("index.html".into()))
        .title(PRODUCT_NAME)
        .inner_size(1440.0, 960.0)
        .min_inner_size(800.0, 600.0)
        .initialization_script(BRIDGE)
        .on_navigation(move |url| {
            if is_app_url(url) {
                return true;
            }
            if matches!(url.scheme(), "http" | "https" | "mailto") {
                if let Err(e) = nav_app.opener().open_url(url.as_str(), None::<&str>) {
                    log::warn!("cannot open external link: {e}");
                }
            }
            false
        })
        .on_download(move |_webview, event| downloads::handle(&download_app, event))
        .build()?;
    Ok(())
}

/// URLs that belong to the bundled application.
pub fn is_app_url(url: &Url) -> bool {
    matches!(url.scheme(), "tauri" | "about" | "data" | "blob")
        || url.host_str() == Some("tauri.localhost")
}

pub fn show_main(app: &AppHandle) {
    if let Some(window) = app.get_webview_window(MAIN_WINDOW) {
        let _ = window.unminimize();
        let _ = window.show();
        let _ = window.set_focus();
    }
}

pub fn on_window_event(window: &Window, event: &WindowEvent) {
    if window.label() != MAIN_WINDOW {
        return;
    }
    match event {
        WindowEvent::CloseRequested { api, .. } => {
            if window.state::<AppState>().settings().minimize_to_tray {
                api.prevent_close();
                let _ = window.hide();
            }
        }
        WindowEvent::Focused(false) => {
            let _ = window.emit("window-focus-loss", ());
        }
        WindowEvent::Resized(_) => {
            if let Ok(maximized) = window.is_maximized() {
                let state = if maximized {
                    "maximized"
                } else {
                    "unmaximized"
                };
                let _ = window.emit("window-state-changed", state);
            }
        }
        _ => {}
    }
}

#[cfg(test)]
mod tests {
    use super::is_app_url;
    use tauri::Url;

    #[test]
    fn app_urls() {
        assert!(is_app_url(
            &Url::parse("http://tauri.localhost/index.html").unwrap()
        ));
        assert!(is_app_url(
            &Url::parse("tauri://localhost/index.html").unwrap()
        ));
        assert!(!is_app_url(&Url::parse("https://example.com").unwrap()));
        assert!(!is_app_url(
            &Url::parse("http://velcode.local:8087").unwrap()
        ));
    }
}
