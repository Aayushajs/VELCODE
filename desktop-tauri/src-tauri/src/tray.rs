// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

//! System tray: show/exit menu, click to restore, unread badge.

use crate::{window, PRODUCT_NAME};
use tauri::{
    image::Image,
    menu::{MenuBuilder, MenuItemBuilder},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle,
};

const TRAY_ID: &str = "main";
const BADGE_ICON: &[u8] = include_bytes!("../icons/tray-badge.png");

pub fn install(app: &AppHandle) -> tauri::Result<()> {
    let show = MenuItemBuilder::with_id("tray-show", "Show").build(app)?;
    let quit = MenuItemBuilder::with_id("tray-quit", "Exit").build(app)?;
    let menu = MenuBuilder::new(app).items(&[&show, &quit]).build()?;

    let mut builder = TrayIconBuilder::with_id(TRAY_ID)
        .tooltip(PRODUCT_NAME)
        .menu(&menu)
        .on_menu_event(|app, event| match event.id().as_ref() {
            "tray-show" => window::show_main(app),
            "tray-quit" => app.exit(0),
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                window::show_main(tray.app_handle());
            }
        });
    if let Some(icon) = app.default_window_icon() {
        builder = builder.icon(icon.clone());
    }
    builder.build(app)?;
    Ok(())
}

pub fn tooltip(count: u32) -> String {
    if count > 0 {
        format!("{PRODUCT_NAME}: {count} unread")
    } else {
        PRODUCT_NAME.to_string()
    }
}

pub fn set_badge(app: &AppHandle, count: u32) {
    let Some(tray) = app.tray_by_id(TRAY_ID) else {
        return;
    };
    let _ = tray.set_tooltip(Some(tooltip(count)));
    let icon = if count > 0 {
        Image::from_bytes(BADGE_ICON).ok()
    } else {
        app.default_window_icon().cloned()
    };
    if let Some(icon) = icon {
        let _ = tray.set_icon(Some(icon));
    }
}

#[cfg(test)]
mod tests {
    use super::tooltip;

    #[test]
    fn tooltip_shows_unread_count() {
        assert_eq!(tooltip(0), crate::PRODUCT_NAME);
        assert_eq!(tooltip(3), format!("{}: 3 unread", crate::PRODUCT_NAME));
    }
}
