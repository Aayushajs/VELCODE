// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.

// Prevents an extra console window on Windows in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    velcode_desktop_lib::run();
}
