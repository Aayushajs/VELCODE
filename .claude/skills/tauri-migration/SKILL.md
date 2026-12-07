---
name: tauri-migration
description: Use when moving an Electron desktop feature from desktop/ to the Tauri v2 client in desktop-tauri/, or when changing Tauri commands, events, plugins or capabilities.
---

# Electron to Tauri migration

## Purpose

Replace the Electron desktop shell with a Tauri v2 shell feature by feature, keeping the
existing web/Svelte UI and the Node backend unchanged. Windows is the first target.
Android and iOS are out of scope.

## Scope

In scope: `desktop-tauri/` (Rust in `src-tauri/`, the TypeScript bridge in `src/`),
the shared desktop bridge contract consumed by `desktop/src/ui`, and the migration docs.
Out of scope: backend, pods, services, data model, mobile targets.

## Safe workflow

1. Pick the next `pending` row in `docs/tauri-parity-checklist.md` (follow the order there).
2. Read its Electron source (listed in `docs/electron-to-tauri-map.md`) to understand
   the exact user-visible behavior.
3. Implement it in Rust as a narrowly typed `#[tauri::command]` or an event, using an
   official Tauri plugin where one exists. Expose it through `desktop-tauri/src/bridge.ts`
   with typed arguments and results; never pass arbitrary shell commands or paths.
4. Add only the capability permissions the feature needs to
   `src-tauri/capabilities/*.json`, scoped to the main window. Update
   `docs/tauri-security-model.md` with what you granted and why.
5. Add or update tests (Rust unit tests for pure logic, bridge type tests) and the manual
   acceptance steps in the parity checklist.
6. Mark the row `migrated` only after its acceptance test passes on Windows.
7. Keep Electron working. Do not delete `desktop/` or `desktop-package/` until every MVP
   row is `migrated` and verified, and the owner agrees.

## Files likely affected

`desktop-tauri/src-tauri/src/*.rs`, `desktop-tauri/src-tauri/Cargo.toml`,
`desktop-tauri/src-tauri/tauri.conf.json`, `desktop-tauri/src-tauri/capabilities/*.json`,
`desktop-tauri/src/*.ts`, `docs/electron-to-tauri-map.md`, `docs/tauri-parity-checklist.md`,
`docs/tauri-security-model.md`, `.github/workflows/desktop-tauri.yml`.

## Validation checklist

- [ ] `cargo fmt --check` and `cargo clippy -- -D warnings` in `desktop-tauri/src-tauri`.
- [ ] `cargo test` passes.
- [ ] `npx tsc --noEmit` passes in `desktop-tauri/`.
- [ ] No new capability grants `shell:allow-execute`, unscoped `fs:*`, or remote-domain IPC.
- [ ] `withGlobalTauri` stays `false`; CSP is not loosened without a documented reason.
- [ ] The map, checklist and security model are updated.
- [ ] The Windows CI build (`desktop-tauri.yml`) is green.

## Stop conditions

Stop and ask when:
- a feature seems to need unrestricted shell or filesystem access, or remote content
  calling Rust commands;
- updater signing keys, code-signing certificates or release hosting are needed;
- a feature has no Tauri equivalent (for example the Chromium-only screen picker) and a
  product decision is required;
- you are about to delete Electron code.

**Never expose or commit secrets**: updater private keys, signing certificates and their
passwords live only in CI secret storage, never in the repo or logs.
