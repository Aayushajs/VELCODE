// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! `velcode://` deep links and login callbacks.
//!
//! `velcode://login/auth?token=<token>` delivers an SSO/OAuth login token (the same
//! `handle-auth` event Electron sent after intercepting the redirect). Any other
//! `velcode://` URL is passed to the UI as a deep link.

use crate::window;
use tauri::{AppHandle, Emitter, Url};
use tauri_plugin_deep_link::DeepLinkExt as _;

pub const SCHEME: &str = "velcode";
const MAX_TOKEN_LEN: usize = 8192;

#[derive(Debug, PartialEq, Eq)]
pub enum Route {
    Auth(String),
    Link(String),
    Ignore,
}

pub fn classify(url: &Url) -> Route {
    if url.scheme() != SCHEME {
        return Route::Ignore;
    }
    let target = format!("{}{}", url.host_str().unwrap_or(""), url.path());
    if target.trim_end_matches('/') == "login/auth" {
        return url
            .query_pairs()
            .find(|(k, _)| k == "token")
            .map(|(_, v)| v.into_owned())
            .filter(|t| is_valid_token(t))
            .map(Route::Auth)
            .unwrap_or(Route::Ignore);
    }
    Route::Link(url.to_string())
}

pub fn is_valid_token(token: &str) -> bool {
    !token.is_empty()
        && token.len() <= MAX_TOKEN_LEN
        && token
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || "-_.~+/=".contains(c))
}

fn route(app: &AppHandle, url: &Url) {
    let result = match classify(url) {
        Route::Auth(token) => app.emit("handle-auth", token),
        Route::Link(link) => app.emit("handle-deep-link", link),
        Route::Ignore => return,
    };
    if let Err(e) = result {
        log::warn!("cannot deliver deep link: {e}");
    }
    window::show_main(app);
}

pub fn install(app: &AppHandle) {
    // Installers register the scheme; register it at runtime for development builds.
    #[cfg(all(debug_assertions, any(windows, target_os = "linux")))]
    {
        if let Err(e) = app.deep_link().register_all() {
            log::warn!("cannot register the {SCHEME}:// scheme: {e}");
        }
    }

    let handle = app.clone();
    app.deep_link().on_open_url(move |event| {
        for url in event.urls() {
            route(&handle, &url);
        }
    });

    // The app may have been started by a deep link.
    if let Ok(Some(urls)) = app.deep_link().get_current() {
        for url in urls {
            route(app, &url);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn url(s: &str) -> Url {
        Url::parse(s).unwrap()
    }

    #[test]
    fn auth_callback_extracts_token() {
        assert_eq!(
            classify(&url("velcode://login/auth?token=abc.DEF-123_x")),
            Route::Auth("abc.DEF-123_x".into())
        );
        assert_eq!(
            classify(&url("velcode://login/auth/?token=t0k")),
            Route::Auth("t0k".into())
        );
    }

    #[test]
    fn auth_callback_rejects_bad_tokens() {
        assert_eq!(classify(&url("velcode://login/auth")), Route::Ignore);
        assert_eq!(classify(&url("velcode://login/auth?token=")), Route::Ignore);
        assert_eq!(
            classify(&url("velcode://login/auth?token=%3Cscript%3E")),
            Route::Ignore
        );
    }

    #[test]
    fn other_links_and_schemes() {
        assert_eq!(
            classify(&url("velcode://workbench/ws/tracker")),
            Route::Link("velcode://workbench/ws/tracker".into())
        );
        assert_eq!(
            classify(&url("https://example.com/login/auth?token=x")),
            Route::Ignore
        );
    }
}
