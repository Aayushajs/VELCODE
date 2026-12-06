// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! Forwards WebView downloads to the in-app downloads popup (plugins/desktop-downloads).
//! Files go to the WebView's default location (the user's Downloads folder).

use serde::Serialize;
use tauri::{webview::DownloadEvent, AppHandle, Emitter, Url};

#[derive(Debug, Clone, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct DownloadItem {
    pub key: String,
    pub state: &'static str,
    pub file_name: String,
    pub received_bytes: u64,
    pub total_bytes: u64,
    pub url: String,
    pub save_path: String,
}

pub fn file_name_from_url(url: &Url) -> String {
    url.path_segments()
        .and_then(|mut s| s.next_back())
        .filter(|s| !s.is_empty())
        .unwrap_or("download")
        .to_string()
}

pub fn handle(app: &AppHandle, event: DownloadEvent<'_>) -> bool {
    #[allow(unreachable_patterns)]
    let item = match event {
        DownloadEvent::Requested { url, destination } => DownloadItem {
            key: url.to_string(),
            state: "progressing",
            file_name: destination
                .file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_else(|| file_name_from_url(&url)),
            received_bytes: 0,
            total_bytes: 0,
            url: url.to_string(),
            save_path: destination.to_string_lossy().into_owned(),
        },
        DownloadEvent::Finished { url, path, success } => {
            let save_path = path
                .as_ref()
                .map(|p| p.to_string_lossy().into_owned())
                .unwrap_or_default();
            DownloadItem {
                key: url.to_string(),
                state: if success { "completed" } else { "interrupted" },
                file_name: path
                    .as_ref()
                    .and_then(|p| p.file_name())
                    .map(|n| n.to_string_lossy().into_owned())
                    .unwrap_or_else(|| file_name_from_url(&url)),
                received_bytes: 0,
                total_bytes: 0,
                url: url.to_string(),
                save_path,
            }
        }
        _ => return true,
    };
    if let Err(e) = app.emit("handle-download-item", item) {
        log::warn!("cannot report download: {e}");
    }
    true
}

#[cfg(test)]
mod tests {
    use super::file_name_from_url;
    use tauri::Url;

    #[test]
    fn file_name_from_last_segment() {
        let url = Url::parse("https://files.example/a/report.pdf?x=1").unwrap();
        assert_eq!(file_name_from_url(&url), "report.pdf");
        let url = Url::parse("https://files.example/").unwrap();
        assert_eq!(file_name_from_url(&url), "download");
    }
}
