# ADR 0001: Tauri v2 as a parallel desktop shell

Status: accepted

## Context

The Electron desktop client (`desktop/`) runs the web UI with `nodeIntegration: true`,
ships a full Chromium, and has unsigned auto-updates. The goal is a smaller, more secure
desktop client without rewriting the UI or the backend.

## Decision

- Add `desktop-tauri/` (Tauri v2), loading the existing desktop UI bundle and
  implementing the `window.electron` bridge with typed Tauri commands.
- Rust handles only native concerns (window, tray, menus, notifications, deep links,
  downloads, settings). The backend stays Node.js/TypeScript.
- Windows first. Android and iOS are out of scope.
- Keep `desktop/` and `desktop-package/` until every MVP item in
  `docs/tauri-parity-checklist.md` passes on Windows and the owner approves removal.

## Consequences

- Two desktop clients exist for a while; the contract test keeps the bridge in sync with
  `desktop/src/ui/types.ts`.
- Some Electron features have no direct equivalent (custom screen-share picker, jump
  list, notification click); they are tracked in `docs/electron-to-tauri-map.md`.
- Updates require a signing key pair and feed before they are enabled
  (`docs/tauri-security-model.md`).
