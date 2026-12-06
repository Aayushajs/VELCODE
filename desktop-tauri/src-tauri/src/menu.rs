// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! Application menu, keyboard shortcuts and menu actions.
//!
//! Actions mirror the Electron menu (desktop/src/main/customMenu.ts, standardMenu.ts).
//! Navigation actions are forwarded to the UI as the same commands Electron sent.

use crate::{settings::AppState, MAIN_WINDOW};
use tauri::{
    menu::{CheckMenuItemBuilder, MenuBuilder, MenuItemBuilder, SubmenuBuilder},
    AppHandle, Emitter, Manager,
};
use tauri_plugin_autostart::ManagerExt as _;

const ZOOM_STEP: f64 = 0.1;
const ZOOM_MIN: f64 = 0.5;
const ZOOM_MAX: f64 = 3.0;

pub fn install(app: &AppHandle) -> tauri::Result<()> {
    let state = app.state::<AppState>();
    let minimize_to_tray = state.settings().minimize_to_tray;
    let auto_launch = app.autolaunch().is_enabled().unwrap_or(false);

    let settings = MenuItemBuilder::with_id("settings", "Settings")
        .accelerator("CmdOrCtrl+,")
        .build(app)?;
    let select_workspace =
        MenuItemBuilder::with_id("select-workspace", "Select workspace").build(app)?;
    let logout = MenuItemBuilder::with_id("logout", "Log out").build(app)?;
    let exit = MenuItemBuilder::with_id("exit", "Exit")
        .accelerator("CmdOrCtrl+Q")
        .build(app)?;
    let file = SubmenuBuilder::new(app, "File")
        .items(&[&settings, &select_workspace, &logout])
        .separator()
        .item(&exit)
        .build()?;

    let find = MenuItemBuilder::with_id("find", "Find")
        .accelerator("CmdOrCtrl+F")
        .build(app)?;
    let edit = SubmenuBuilder::new(app, "Edit")
        .undo()
        .redo()
        .separator()
        .cut()
        .copy()
        .paste()
        .select_all()
        .separator()
        .item(&find)
        .build()?;

    let reload = MenuItemBuilder::with_id("reload", "Reload")
        .accelerator("CmdOrCtrl+R")
        .build(app)?;
    let force_reload = MenuItemBuilder::with_id("force-reload", "Force reload")
        .accelerator("CmdOrCtrl+Shift+R")
        .build(app)?;
    let zoom_in = MenuItemBuilder::with_id("zoom-in", "Zoom in")
        .accelerator("CmdOrCtrl+=")
        .build(app)?;
    let zoom_out = MenuItemBuilder::with_id("zoom-out", "Zoom out")
        .accelerator("CmdOrCtrl+-")
        .build(app)?;
    let restore_size = MenuItemBuilder::with_id("restore-size", "Actual size")
        .accelerator("CmdOrCtrl+0")
        .build(app)?;
    let fullscreen = MenuItemBuilder::with_id("toggle-fullscreen", "Toggle full screen")
        .accelerator("F11")
        .build(app)?;
    let view = SubmenuBuilder::new(app, "View")
        .items(&[&reload, &force_reload])
        .separator()
        .items(&[&zoom_in, &zoom_out, &restore_size])
        .separator()
        .item(&fullscreen)
        .build()?;

    let tray_item = CheckMenuItemBuilder::with_id("toggle-minimize-to-tray", "Minimize to tray")
        .checked(minimize_to_tray)
        .build(app)?;
    let auto_launch_item = CheckMenuItemBuilder::with_id("toggle-auto-launch", "Launch at login")
        .checked(auto_launch)
        .build(app)?;
    let system = SubmenuBuilder::new(app, "System")
        .items(&[&tray_item, &auto_launch_item])
        .build()?;

    let menu = MenuBuilder::new(app)
        .items(&[&file, &edit, &view, &system])
        .build()?;
    app.set_menu(menu)?;
    Ok(())
}

fn emit(app: &AppHandle, event: &str) {
    if let Err(e) = app.emit(event, ()) {
        log::warn!("cannot emit {event}: {e}");
    }
}

/// Executes a menu action by id. Unknown ids (including tray items) are ignored.
pub fn perform(app: &AppHandle, action: &str) {
    let Some(window) = app.get_webview_window(MAIN_WINDOW) else {
        return;
    };
    match action {
        "settings" => emit(app, "open-settings"),
        "select-workspace" => emit(app, "select-workspace"),
        "logout" => emit(app, "logout"),
        "exit" => app.exit(0),
        "undo" | "redo" | "cut" | "copy" | "paste" | "delete" | "select-all" => {
            let command = if action == "select-all" {
                "selectAll"
            } else {
                action
            };
            let _ = window.eval(&format!("document.execCommand('{command}')"));
        }
        "find" => emit(app, "open-find-bar"),
        "reload" | "force-reload" => {
            let _ = window.eval("window.location.reload()");
        }
        "toggle-devtools" => {
            #[cfg(debug_assertions)]
            {
                if window.is_devtools_open() {
                    window.close_devtools();
                } else {
                    window.open_devtools();
                }
            }
        }
        "zoom-in" | "zoom-out" | "restore-size" => {
            let state = app.state::<AppState>();
            let mut zoom = state.zoom.lock().unwrap_or_else(|e| e.into_inner());
            *zoom = next_zoom(*zoom, action);
            if let Err(e) = window.set_zoom(*zoom) {
                log::warn!("cannot set zoom: {e}");
            }
        }
        "toggle-fullscreen" => {
            if let Ok(full) = window.is_fullscreen() {
                let _ = window.set_fullscreen(!full);
            }
        }
        "toggle-minimize-to-tray" => {
            let enabled = app.state::<AppState>().toggle_minimize_to_tray();
            let _ = app.emit("minimize-to-tray-setting-changed", enabled);
        }
        "toggle-auto-launch" => {
            let launcher = app.autolaunch();
            let enabled = launcher.is_enabled().unwrap_or(false);
            let result = if enabled {
                launcher.disable()
            } else {
                launcher.enable()
            };
            match result {
                Ok(()) => {
                    let _ = app.emit("auto-launch-setting-changed", !enabled);
                }
                Err(e) => log::warn!("cannot change launch at login: {e}"),
            }
        }
        _ => {}
    }
}

pub fn next_zoom(current: f64, action: &str) -> f64 {
    let next = match action {
        "zoom-in" => current + ZOOM_STEP,
        "zoom-out" => current - ZOOM_STEP,
        _ => 1.0,
    };
    (next.clamp(ZOOM_MIN, ZOOM_MAX) * 100.0).round() / 100.0
}

#[cfg(test)]
mod tests {
    use super::next_zoom;

    #[test]
    fn zoom_steps_and_bounds() {
        assert_eq!(next_zoom(1.0, "zoom-in"), 1.1);
        assert_eq!(next_zoom(1.0, "zoom-out"), 0.9);
        assert_eq!(next_zoom(1.7, "restore-size"), 1.0);
        assert_eq!(next_zoom(3.0, "zoom-in"), 3.0);
        assert_eq!(next_zoom(0.5, "zoom-out"), 0.5);
    }
}
