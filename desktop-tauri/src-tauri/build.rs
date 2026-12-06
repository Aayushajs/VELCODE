// Declares the app's own commands so each one needs an explicit `allow-<command>`
// permission in capabilities/*.json (nothing is callable by default).
const COMMANDS: &[&str] = &[
    "get_main_config",
    "get_host",
    "set_combined_config",
    "set_title",
    "set_badge",
    "request_attention",
    "send_notification",
    "window_minimize",
    "window_maximize",
    "window_close",
    "is_dark_theme",
    "menu_action",
    "get_minimize_to_tray",
    "get_auto_launch",
    "open_external",
];

fn main() {
    tauri_build::try_build(
        tauri_build::Attributes::new()
            .app_manifest(tauri_build::AppManifest::new().commands(COMMANDS)),
    )
    .expect("failed to run tauri-build");
}
