//
// Copyright © 2026 Velcode contributors.
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//

/**
 * Typed contract between the reused desktop UI (desktop/src/ui) and the Tauri shell.
 *
 * The UI talks to `window.electron`, an object of type `IPCMainExposed`
 * (desktop/src/ui/types.ts). This file mirrors that interface with plain types so the
 * Tauri bridge can implement it without depending on Electron or platform packages.
 * `src/__tests__/contract.test.ts` fails when the two drift apart.
 */

export interface MainConfig {
  CONFIG_URL: string
  FRONT_URL: string
  INITIAL_URL: string
  MODEL_VERSION: string
  VERSION: string
}

export type DesktopConfig = Record<string, any> & MainConfig & { UPLOAD_URL: string, BRANDING_URL?: string }

export interface Branding {
  title?: string
  [key: string]: unknown
}

export interface NotificationParams {
  title: string
  body: string
  silent: boolean
  application: string
  cardId?: string
  objectId?: string
  objectClass?: string
}

export interface DownloadItem {
  key: string
  state: 'paused' | 'completed' | 'cancelled' | 'interrupted' | 'progressing'
  fileName: string
  receivedBytes: number
  totalBytes: number
  url: string
  savePath: string
}

export interface ScreenSource {
  id: string
  name: string
  thumbnailURL: string
  appIconURL?: string
}

export interface JumpListSpares {
  applications: Array<{ title: string, id: string, alias: string }>
  settingsLabel: string
  inboxLabel: string
}

export interface FindInPageOptions {
  forward?: boolean
  findNext?: boolean
  matchCase?: boolean
  wordStart?: boolean
  medialCapitalAsWordStart?: boolean
}

export interface FoundInPageResult {
  requestId: number
  activeMatchOrdinal: number
  matches: number
  finalUpdate: boolean
}

export type MenuBarAction =
  | 'settings'
  | 'select-workspace'
  | 'logout'
  | 'exit'
  | 'undo'
  | 'redo'
  | 'cut'
  | 'copy'
  | 'paste'
  | 'delete'
  | 'find'
  | 'select-all'
  | 'reload'
  | 'force-reload'
  | 'toggle-devtools'
  | 'zoom-in'
  | 'zoom-out'
  | 'restore-size'
  | 'toggle-fullscreen'
  | 'toggle-minimize-to-tray'
  | 'toggle-auto-launch'

/** Mirror of IPCMainExposed. Keep method names identical. */
export interface DesktopBridge {
  setBadge: (badge: number) => void
  setTitle: (title: string) => void
  config: () => Promise<DesktopConfig>
  branding: () => Promise<Branding>
  on: (event: string, op: (channel: any, args: any) => void) => void
  handleDeepLink: (callback: (url: string) => void) => void
  handleNotificationNavigation: (callback: (params: NotificationParams) => void) => void
  handleUpdateDownloadProgress: (callback: (progress: number) => void) => void
  setFrontCookie: (host: string, name: string, value: string) => Promise<void>
  dockBounce: () => void
  sendNotification: (params: NotificationParams) => void
  getScreenAccess: () => Promise<boolean>
  getScreenSources: () => Promise<ScreenSource[]>
  handleAuth: (callback: (token: string) => void) => void
  handleDownloadItem: (callback: (item: DownloadItem) => void) => void
  cancelBackup: () => void
  startBackup: (token: string, endpoint: string, workspace: string) => void
  minimizeWindow: () => void
  maximizeWindow: () => void
  closeWindow: () => void
  onWindowStateChange: (callback: (event: unknown, newState: string) => void) => void
  onWindowFocusLoss: (callback: () => void) => void
  isOsUsingDarkTheme: () => Promise<boolean>
  executeMenuBarAction: (action: MenuBarAction) => void
  rebuildJumpList: (spares: JumpListSpares) => void
  isMinimizeToTrayEnabled: () => Promise<boolean>
  onMinimizeToTraySettingChanged: (callback: (enabled: boolean) => void) => void
  isAutoLaunchEnabled: () => Promise<boolean>
  onAutoLaunchSettingChanged: (callback: (enabled: boolean) => void) => void
  onOpenFindBar: (callback: () => void) => void
  findInPage: (text: string, options?: FindInPageOptions) => Promise<number>
  stopFindInPage: (action: 'clearSelection' | 'keepSelection' | 'activateSelection') => Promise<void>
  onFindInPageResult: (callback: (result: FoundInPageResult) => void) => void
  notifyFindOverlayLayout: (visible: boolean) => void
}

/** Rust commands (desktop-tauri/src-tauri/src/commands.rs). Names are the invoke identifiers. */
export const Commands = {
  getMainConfig: 'get_main_config',
  getHost: 'get_host',
  setCombinedConfig: 'set_combined_config',
  setTitle: 'set_title',
  setBadge: 'set_badge',
  requestAttention: 'request_attention',
  sendNotification: 'send_notification',
  windowMinimize: 'window_minimize',
  windowMaximize: 'window_maximize',
  windowClose: 'window_close',
  isDarkTheme: 'is_dark_theme',
  menuAction: 'menu_action',
  getMinimizeToTray: 'get_minimize_to_tray',
  getAutoLaunch: 'get_auto_launch',
  openExternal: 'open_external'
} as const

export type CommandName = (typeof Commands)[keyof typeof Commands]

/** Events emitted by Rust (names match the Electron IPC channels the UI already uses). */
export const Events = {
  handleAuth: 'handle-auth',
  handleDeepLink: 'handle-deep-link',
  handleDownloadItem: 'handle-download-item',
  handleNotificationNavigation: 'handle-notification-navigation',
  handleUpdateDownloadProgress: 'handle-update-download-progress',
  windowStateChanged: 'window-state-changed',
  windowFocusLoss: 'window-focus-loss',
  minimizeToTraySettingChanged: 'minimize-to-tray-setting-changed',
  autoLaunchSettingChanged: 'auto-launch-setting-changed',
  openFindBar: 'open-find-bar',
  findInPageResult: 'find-in-page-result'
} as const

/** UI commands sent through the generic `on()` channel (desktop/src/ui/types.ts). */
export const UiCommands = [
  'open-settings',
  'open-inbox',
  'open-office',
  'open-planner',
  'select-workspace',
  'logout',
  'open-application',
  'close-tab'
] as const
