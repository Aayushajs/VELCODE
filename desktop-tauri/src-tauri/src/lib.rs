// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! Velcode desktop shell (Tauri v2).
//!
//! The shell hosts the existing desktop web UI and provides the native features it
//! used to get from Electron. The backend stays the Node.js platform; nothing here
//! talks to databases or services directly.

mod commands;
mod deep_link;
mod downloads;
mod menu;
mod settings;
mod tray;
mod window;

use tauri::Manager;

/// User-facing product name (VELCODE_PRODUCT_NAME at build time, "Velcode" by default).
pub const PRODUCT_NAME: &str = match option_env!("VELCODE_PRODUCT_NAME") {
    Some(name) => name,
    None => "Velcode",
};

/// Label of the main window. Capabilities are scoped to it.
pub const MAIN_WINDOW: &str = "main";

pub fn run() {
    tauri::Builder::default()
        // Must be registered first: a second launch focuses the running instance and
        // forwards deep links to it.
        .plugin(tauri_plugin_single_instance::init(|app, _argv, _cwd| {
            window::show_main(app);
        }))
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_log::Builder::new().build())
        .plugin(tauri_plugin_window_state::Builder::default().build())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            None,
        ))
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let handle = app.handle().clone();
            let state = settings::AppState::load(&handle);
            if let Some(server) = settings::parse_server_arg(std::env::args().skip(1)) {
                state.set_server(server);
            }
            app.manage(state);
            window::create_main(&handle)?;
            menu::install(&handle)?;
            tray::install(&handle)?;
            deep_link::install(&handle);
            Ok(())
        })
        .on_window_event(window::on_window_event)
        .on_menu_event(|app, event| menu::perform(app, event.id().as_ref()))
        .invoke_handler(tauri::generate_handler![
            commands::get_main_config,
            commands::get_host,
            commands::set_combined_config,
            commands::set_title,
            commands::set_badge,
            commands::request_attention,
            commands::send_notification,
            commands::window_minimize,
            commands::window_maximize,
            commands::window_close,
            commands::is_dark_theme,
            commands::menu_action,
            commands::get_minimize_to_tray,
            commands::get_auto_launch,
            commands::open_external,
        ])
        .run(tauri::generate_context!())
        .expect("error while running the Velcode desktop client");
}
