# Tauri parity checklist

Acceptance checklist for replacing the Electron client with `desktop-tauri` on
**Windows** (first target). Android and iOS are out of scope.

`desktop/` and `desktop-package/` are deleted only when every **MVP** row is ✅ on a
Windows machine with the real desktop UI bundle, and the owner agrees.

Legend: ✅ verified on Windows · 🟡 implemented, awaiting Windows acceptance test ·
⬜ pending · ❌ unsupported (decision needed)

## Automated checks (CI)

| Check | Command | Status |
|---|---|---|
| Bridge mirrors `IPCMainExposed` | `npm test` (contract.test.ts) | ✅ |
| Every command registered and allowlisted; capability strict | `npm test` | ✅ |
| Bridge helpers (config merge, link rules, shortcut) | `npm test` (protocol.test.ts) | ✅ |
| TypeScript | `npm run typecheck` | ✅ |
| Rust format, lint, unit tests (13) | `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo test` | ✅ locally (Windows, gnullvm toolchain); CI (`desktop-tauri.yml`) |
| Windows MSI + NSIS build | `npm run tauri build` | ✅ locally (MSI 2.1 MB, NSIS 1.4 MB; app starts); CI (`desktop-tauri.yml`) |

## MVP (in implementation order)

| # | Feature | Status | Acceptance test |
|---|---|---|---|
| 1 | Window loads the Velcode desktop UI | 🟡 | Build UI (`rush build -t @velcode/desktop`, `cd desktop && rushx webpack`), `npm run tauri dev`, login screen appears; no CSP errors in the log |
| 1a | Server selection (`--server`, `VELCODE_PUBLIC_URL`, saved) | 🟡 | `velcode-desktop.exe --server=http://velcode.local:8087` connects and is remembered |
| 2 | Login and session persistence | 🟡 | Sign in, quit, restart: still signed in (WebView2 profile in `%LOCALAPPDATA%\com.velcode.desktop`) |
| 2a | Cookie-authenticated files (`setFrontCookie`) | ⬜ | Images and attachments that need the cookie load |
| 3 | Menus and keyboard shortcuts | 🟡 | Every File/Edit/View/System item; Ctrl+, Ctrl+R Ctrl+= Ctrl+- Ctrl+0 F11 Ctrl+Q; Ctrl+W closes a tab |
| 4 | Tray, minimize to tray, restore | 🟡 | Enable "Minimize to tray", close window, tray click restores; tray Exit quits; second launch focuses |
| 4a | Unread badge | 🟡 | Unread message changes tray icon and tooltip |
| 4b | Taskbar overlay badge | ⬜ | Taskbar icon shows unread overlay |
| 5 | Native notifications | 🟡 | New message while unfocused shows a Windows notification and flashes the taskbar |
| 5a | Notification click navigates | ⬜ | Clicking opens the related item (plugin lacks desktop click events; needs a custom WinRT toast handler) |
| 6 | File picker | 🟡 | Attach a file through the upload dialog |
| 6a | Downloads | 🟡 | Download an attachment: appears in downloads popup and in the Downloads folder |
| 6b | Clipboard | 🟡 | Copy/paste text and images in the editor |
| 7 | Deep links and login callbacks | 🟡 | `velcode://workbench/...` opens the app at that location; `velcode://login/auth?token=...` signs in (needs the server's OAuth redirect pointed at `velcode://login/auth`) |
| 8 | Screen sharing | 🟡 / ❌ | Standard picker works in a meeting; the custom thumbnail picker is unsupported |
| 9 | Signed updater | ⬜ | See `docs/tauri-security-model.md`; blocked on signing key, feed URL and certificate |
| 10 | MSI and NSIS packaging | 🟡 | CI artifacts install, start, uninstall cleanly; per-user NSIS needs no admin |

## After MVP

| Feature | Status |
|---|---|
| Windows jump list (Inbox, Settings, apps) | ⬜ |
| Custom find-in-page overlay (WebView2 built-in find works meanwhile) | ⬜ |
| Open internal links in a new window | ⬜ |
| Launch at login | 🟡 |
| Window bounds restored | 🟡 |
| macOS and Linux packages | ⬜ |
| Code-signed installers | ⬜ (needs certificate) |

## Removal gate for Electron

- [ ] All MVP rows ✅ on Windows 10 and Windows 11
- [ ] Updater (row 9) live with a signed test release
- [ ] Desktop CI builds only Tauri for one release cycle without regressions
- [ ] Owner approval recorded in the pull request that deletes `desktop/` and `desktop-package/`
