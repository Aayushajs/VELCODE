# Tauri security model

How the Velcode Tauri client (`desktop-tauri/`) limits what web content can do, and
how updates will be secured.

## Threat model

- The UI is bundled with the app (served from `http://tauri.localhost`) and talks to a
  Velcode server over HTTPS/WSS. Server responses, user content (messages, documents,
  previews) and third-party links are untrusted.
- The main risk is that injected or malicious content gains native capabilities
  (running programs, reading files) through the IPC bridge, as `nodeIntegration: true`
  allowed in the Electron client.

## Controls

| Control | Setting | Where |
|---|---|---|
| No Node.js or global Tauri API in the page | `app.withGlobalTauri: false`; the bridge bundles only `invoke`/`listen` | `tauri.conf.json`, `src/bridge.ts` |
| Bridge object cannot be replaced | `window.electron` is a frozen, non-writable, non-configurable property; main frame only | `src/bridge.ts` |
| Remote origins get no IPC | Capability has no `remote` section; only the local app origin can call commands | `capabilities/main.json` |
| Deny by default for app commands | `build.rs` declares commands in an app manifest, so each needs `allow-<command>` | `src-tauri/build.rs` |
| Window scoping | Capability applies to the window labeled `main` only | `capabilities/main.json` |
| No shell, filesystem or HTTP plugins | None registered; file picking, clipboard and downloads use standard WebView features | `Cargo.toml` |
| Narrow commands | Commands take plain values (title, count, menu action id, URL); no paths, scripts or shell arguments | `src-tauri/src/commands.rs` |
| External URLs | `open_external` and navigation handler allow only `http`, `https`, `mailto`; other navigations are blocked | `commands.rs`, `window.rs` |
| Deep links | Only `velcode://`; login tokens checked against a strict character set and length | `deep_link.rs` |
| Content Security Policy | `default-src 'self'`; scripts only from the bundle (`'wasm-unsafe-eval'` for WebAssembly); `object-src 'none'`; network limited to `https:`/`wss:` plus `velcode.local` and `localhost` for development | `tauri.conf.json` |
| DevTools | Only in debug builds | `menu.rs` |
| Input limits | Titles 256 chars, notification text 1024 chars | `commands.rs` |

### Granted permissions

| Permission | Why |
|---|---|
| `core:event:allow-listen`, `core:event:allow-unlisten` | The bridge receives events (auth callback, downloads, menu commands) |
| `allow-get-main-config`, `allow-get-host`, `allow-set-combined-config` | Server configuration bootstrap (same as Electron preload) |
| `allow-set-title`, `allow-set-badge`, `allow-request-attention`, `allow-send-notification` | Window title, unread badge, attention, notifications |
| `allow-window-minimize`, `allow-window-maximize`, `allow-window-close`, `allow-is-dark-theme` | Window controls and theme detection |
| `allow-menu-action` | UI-triggered menu actions (fixed list, unknown ids ignored) |
| `allow-get-minimize-to-tray`, `allow-get-auto-launch` | Read settings shown in the UI |
| `allow-open-external` | Open http/https/mailto links in the default browser |

`src/__tests__/contract.test.ts` fails if a capability gains `shell:`, `fs:` or `http:`
permissions, a `remote` section, or another window, or if `withGlobalTauri` is enabled.

### Known gaps

- **CSP `https:` for `connect-src`/`img-src`**: the server URL is user-configurable, so
  the policy cannot list a single host. Tighten it when a fixed public URL exists
  (`VELCODE_PUBLIC_URL`).
- **`style-src 'unsafe-inline'`**: required by Svelte's runtime styles.
- **Cookies** for file requests are not set yet (see parity checklist).

## Signed updater design

Auto-update stays **disabled** until all of these exist (they need the owner's accounts):

1. **Signing key pair** for Tauri updates, generated offline with
   `npx tauri signer generate -w <path outside the repo>`. The private key and its
   password are stored only as CI secrets (`TAURI_SIGNING_PRIVATE_KEY`,
   `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`). The public key goes into
   `plugins.updater.pubkey` in `tauri.conf.json` (public, safe to commit).
2. **Update feed** at `VELCODE_UPDATE_URL` (static JSON per channel, HTTPS only), for
   example a GitHub Releases `latest.json` or object storage.
3. **Windows code-signing certificate** (Authenticode) so SmartScreen trusts the
   installer; configured through `bundle.windows.signCommand` in CI.

Then:

- Add `tauri-plugin-updater`, set `bundle.createUpdaterArtifacts: true`, and configure
  `plugins.updater.endpoints: ["<VELCODE_UPDATE_URL>/{{target}}/{{arch}}/{{current_version}}"]`
  and `pubkey`.
- The release workflow builds MSI/NSIS on a tag, signs the update bundles with the CI
  secret, uploads installers, `.sig` files and `latest.json`.
- The client checks on start and every few hours, verifies the minisign signature
  (mandatory in Tauri), and asks before installing (no forced update without a
  version policy).
- Required test: an update signed with a different key must be rejected.

## Electron comparison

| | Electron (current) | Tauri |
|---|---|---|
| Node in renderer | `nodeIntegration: true`, `sandbox: false` | none |
| IPC surface | ~40 channels, any page script | 15 typed commands, allowlisted per window |
| DevTools | always on | debug builds only |
| Update signature | `verifyUpdateCodeSignature: false` | mandatory minisign signature |
| Global shortcuts | OS-wide Ctrl+W | in-page only |
