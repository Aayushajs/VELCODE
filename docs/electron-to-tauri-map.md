# Electron to Tauri map

Every Electron API the desktop client uses, where it is used, what the user sees, its
Tauri v2 equivalent in `desktop-tauri/`, migration status and the tests it needs.

Status: **migrated** (implemented in `desktop-tauri`, needs its Windows acceptance test
to be ticked in `docs/tauri-parity-checklist.md`), **pending** (planned, not
implemented), **unsupported** (no Tauri equivalent; replacement or product decision
needed), **dropped** (dead code in Electron, not ported).

Electron paths are under `desktop/src/`; Tauri paths under `desktop-tauri/`.

## How the UI is reused

The Electron renderer bundle (`desktop/dist/ui`, built from `desktop/src/ui`) is a pure
browser bundle that talks to `window.electron` (`IPCMainExposed`, `ui/types.ts`). Tauri
loads the same bundle (`scripts/prepare-ui.mjs`) and injects `src/bridge.ts` as an
initialization script that implements `window.electron` with Tauri commands and events.
`src/__tests__/contract.test.ts` fails if the two interfaces drift apart.

## Main process

| Electron API | Source file | User-visible behavior | Tauri equivalent | Status | Tests needed |
|---|---|---|---|---|---|
| `BrowserWindow`, `loadFile(dist/ui/index*.html)` | `main/start.ts` `createWindow` | Main window, 1440x960 | `WebviewWindowBuilder` + `WebviewUrl::App("index.html")` (`src-tauri/src/window.rs`) | migrated | Window opens with UI; min size 800x600 |
| Saved window bounds (`electron-store` `windowBounds`) | `main/settings.ts` | Window reopens where it was | `tauri-plugin-window-state` | migrated | Move/resize, restart, same bounds |
| `preload.js` + `contextBridge.exposeInMainWorld('electron')` | `ui/preload.ts` | All native features | Initialization script `src/bridge.ts`, `invoke`/`listen` | migrated | Contract test (automated); smoke test of each method |
| `webPreferences.nodeIntegration: true`, `sandbox: false` | `main/start.ts` | none (security) | No Node in page; `withGlobalTauri: false`; capabilities | migrated | Capability test (automated) |
| `app.requestSingleInstanceLock`, `second-instance` | `main/start.ts`, `main/windowsSpecificSetup.ts` | Second launch focuses the running app | `tauri-plugin-single-instance` | migrated | Launch twice: one process, window focused |
| `--server <url>` (commander) | `main/args.ts` | Choose server from the command line | `settings::parse_server_arg` (saved like Electron) | migrated | Rust unit test (automated); manual run with `--server` |
| Server URL from store / packed `config.json` / `.env` | `main/settings.ts`, `main/config.ts` | App connects to the configured server | Saved setting → `VELCODE_PUBLIC_URL` (runtime, then build time) → `http://velcode.local:8087` | migrated | Rust unit tests (automated) |
| Remote `config.json` and `branding.json` fetch | `ui/preload.ts` | Server-driven config and branding | Same logic in `src/bridge.ts` + `protocol.ts` | migrated | Unit tests for merge rules (automated) |
| `BrowserWindow.setTitle` (`set-title`) | `main/start.ts` | Title follows workspace | `set_title` command | migrated | Switch workspace, title changes |
| `session.webRequest.onHeadersReceived` SameSite rewrite | `main/start.ts` `setupCookieHandler` | Login cookies work from `file://` | Not needed for token auth; cookie rewrite has no Tauri API | pending | Login, reload, still signed in; file previews load |
| `session.cookies.set` (`set-front-cookie`) | `main/start.ts` | Cookie-authenticated file/blob requests | Bridge no-op; plan: WebView2 cookie manager via `Webview::with_webview` | pending | Open attachments/images that need the cookie |
| `will-redirect` to `/login/auth?token=` → `handle-auth` | `main/start.ts` `handleAuthRedirects` | SSO/OAuth login returns to the app | `velcode://login/auth?token=` deep link → `handle-auth` (`src-tauri/src/deep_link.rs`) | migrated | Rust unit tests (automated); provider login end-to-end once a callback URL is configured |
| `setWindowOpenHandler` + `shell.openExternal` | `main/start.ts` `hookOpenWindow` | External links open in the browser | `window.open` override in bridge + `on_navigation` + `tauri-plugin-opener` (`open_external` accepts only http/https/mailto) | migrated | Click external link: browser opens, app stays |
| Internal links in new window (`--open=<path>`) | `main/start.ts` | Ctrl-click opens a second app window | Not implemented | pending | Open link in new window |
| `session.on('will-download')`, `DownloadItem` | `main/start.ts` `handleWillDownload` | Downloads popup with progress | `WebviewWindowBuilder::on_download` → `handle-download-item` (`downloads.rs`) | migrated (start and finish; no byte progress) | Download a file: popup shows it, file in Downloads |
| `globalShortcut` `CommandOrControl+W` | `main/start.ts` | Ctrl+W closes in-app tab | In-page keydown handler in bridge (no OS-wide shortcut) | migrated | Ctrl+W closes tab, not window |
| `app.dock.setBadge`, `app.badgeCount`, `electron-windows-badge` | `main/start.ts` | Unread count on dock/taskbar | Tray tooltip and badge icon (`tray.rs`); taskbar overlay pending | migrated (tray) / pending (taskbar overlay) | Unread message: tray icon and tooltip change |
| `app.dock.bounce` | `main/start.ts` | Dock bounce on new message | `request_user_attention(Informational)` (taskbar flash on Windows) | migrated | New message while unfocused flashes taskbar |
| `Notification` + click handler | `main/start.ts`, `ui/notifications.ts` | Native notification; click opens item | `tauri-plugin-notification` (`send_notification`) | migrated (show) / pending (click to navigate, not supported by the plugin on desktop) | Notification appears; click focuses app |
| `autoUpdater` (`electron-updater`, generic feed) | `main/start.ts`, `main/updater.ts` | Forced update with dialog | Disabled; design in `docs/tauri-security-model.md` (signed `tauri-plugin-updater`) | pending | Signed update from a test feed; tampered update rejected |
| `dialog.showMessageBox` (update prompt) | `main/start.ts` | "Update & Restart" dialog | Part of updater work | pending | |
| `BrowserWindow.setProgressBar` | `main/start.ts` | Update progress on taskbar | `Window::set_progress_bar` (with updater) | pending | |
| `session.setPermissionRequestHandler` / `systemPreferences.askForMediaAccess` | `main/permissions.ts` | Camera/mic/screen prompts | WebView2 permission prompts (default) | migrated (platform default) | Join a meeting: mic/camera work |
| `Tray`, tray menu, minimize to tray | `main/tray.ts`, `main/trayUtils.ts` | Tray icon, Show/Exit, close hides window | `TrayIconBuilder` (`tray.rs`), `CloseRequested` → hide (`window.rs`) | migrated | Enable setting, close window, restore from tray |
| `app.setLoginItemSettings` | `main/osIntegration.ts` | Launch at login | `tauri-plugin-autostart` | migrated | Toggle, sign out/in, app starts |
| `app.setJumpList`, `--jump-to-*` | `main/windowsSpecificSetup.ts` | Taskbar jump list (Inbox, Settings, apps) | No Tauri API; needs Windows `ICustomDestinationList` via `windows` crate | pending | Right-click taskbar icon shows entries |
| `Menu.setApplicationMenu` (mac/Linux), HTML title-bar menu (Windows) | `main/standardMenu.ts`, `main/customMenu.ts`, `ui/titleBarMenu.ts` | File/Edit/View/System menus | Native menu with accelerators (`menu.rs`); Windows uses native title bar instead of the HTML one | migrated | Each menu item and shortcut works |
| `webContents.undo/redo/cut/copy/paste/selectAll` | `main/customMenu.ts` | Edit menu | Predefined menu items + `document.execCommand` for UI-triggered actions | migrated | Edit actions in text fields |
| `webContents.setZoomFactor` | `main/customMenu.ts` | Zoom in/out/reset | `WebviewWindow::set_zoom` | migrated | Ctrl+=, Ctrl+-, Ctrl+0 |
| `reload`, `reloadIgnoringCache` | `main/customMenu.ts` | Reload | `eval("location.reload()")` | migrated | Ctrl+R |
| `toggleDevTools` | `main/customMenu.ts` | DevTools always available | Debug builds only | migrated (stricter) | DevTools absent in release |
| `setFullScreen` | `main/customMenu.ts` | F11 | `set_fullscreen` | migrated | F11 |
| `nativeTheme.shouldUseDarkColors` | `main/start.ts` | First-run theme follows OS | `Window::theme()` (`is_dark_theme`) | migrated | Switch OS theme, fresh profile |
| `frame:false` custom title bar, `window-state-changed`, `window-focus-loss` | `main/start.ts`, `ui/titleBarMenu.ts` | Windows HTML title bar | Native decorations; events still emitted for the UI | migrated (native frame) | Min/max/close, focus loss closes menus |
| `BrowserView` find-in-page overlay, `webContents.findInPage` | `main/findInPage.ts`, `main/findInPageOverlayHost.ts` | Ctrl+F find bar | WebView2 built-in find (Ctrl+F); custom overlay pending | pending | Ctrl+F finds text |
| `desktopCapturer.getSources`, `chromeMediaSource:'desktop'` | `main/start.ts`, `ui/screenShare.ts` | Custom screen/window picker for meetings | Standard `getDisplayMedia` with the WebView2 picker; Chromium-only constraint has no equivalent | unsupported (custom picker) / migrated (standard picker) | Share screen in a meeting |
| `electron-context-menu` | `main/start.ts` | Right-click cut/copy/paste/spellcheck | WebView2 default context menu | migrated (platform default) | Right-click in editor |
| `electron-log` | everywhere | Log file | `tauri-plugin-log` | migrated | Log file written in app log dir |
| `app.commandLine.appendSwitch` (mac capture workaround) | `main/start.ts` | macOS thumbnails | Not applicable | unsupported (not needed) | |
| `electron-squirrel-startup` | `main/start.ts` | none | Not needed (MSI/NSIS) | dropped | |
| Protocol registration (`velcode://`) | none (IPC stubs only) | Deep links never worked in Electron | `tauri-plugin-deep-link`, scheme `velcode` | migrated (new) | Open `velcode://` link from browser |
| `start-backup` / `cancel-backup` / `backup` IPC | `ui/preload.ts`, `ui/index.ts` | none (never wired) | Bridge no-ops | dropped | |

## Packaging

| Electron | Tauri | Status |
|---|---|---|
| electron-builder `appId` `com.velcode.desktop` | `identifier` `com.velcode.desktop` | migrated |
| NSIS installer to `%LOCALAPPDATA%\Programs\VelcodeDesktop`, zip | NSIS (`installMode: currentUser`) and MSI (`bundle.targets`) | migrated |
| `verifyUpdateCodeSignature: false` | Tauri updater signatures are mandatory (when enabled) | pending (updater) |
| Code signing (Apple notarization; Windows unsigned) | Windows Authenticode via `bundle.windows.certificateThumbprint` or `signCommand` | pending (needs a certificate) |
| Artifacts `Velcode-windows-<version>.exe` | `Velcode_<version>_x64-setup.exe`, `Velcode_<version>_x64_en-US.msi` | migrated |
| macOS/Linux targets | Possible later; Windows first. Android/iOS out of scope | pending |
