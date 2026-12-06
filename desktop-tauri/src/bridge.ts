//
// Copyright © 2026 Velcode contributors.
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//

// Injected into the main webview as an initialization script (bundled by
// scripts/build-bridge.mjs). It exposes `window.electron` with the same shape the
// existing desktop UI expects, implemented with Tauri commands and events.
// No Node.js APIs exist in the page: this is the replacement for Electron's preload.

import { invoke } from '@tauri-apps/api/core'
import { listen } from '@tauri-apps/api/event'
import {
  Commands,
  Events,
  type Branding,
  type DesktopBridge,
  type DesktopConfig,
  type MainConfig,
  type NotificationParams
} from './contract.ts'
import { combineConfig, concatLink, fetchJsonWithRetry, isCloseTabShortcut, isExternalUrl } from './protocol.ts'

function log (message: string, error?: unknown): void {
  console.warn(`[velcode-desktop] ${message}`, error ?? '')
}

function fire (command: string, args?: Record<string, unknown>): void {
  invoke(command, args).catch((e) => {
    log(`command ${command} failed`, e)
  })
}

function subscribe<T> (event: string, callback: (payload: T) => void): void {
  listen<T>(event, (e) => {
    try {
      callback(e.payload)
    } catch (err) {
      log(`handler for ${event} failed`, err)
    }
  }).catch((e) => {
    log(`cannot listen to ${event}`, e)
  })
}

// Generic `on()` channel: commands come from Rust (menus, tray, deep links) and from
// local shortcuts, so handlers are kept in one registry.
const handlers = new Map<string, Array<(channel: any, args: any) => void>>()
function dispatch (event: string, payload: unknown): void {
  for (const op of handlers.get(event) ?? []) op(null, payload)
}

let configPromise: Promise<DesktopConfig> | undefined

const bridge: DesktopBridge = {
  setBadge: (badge) => {
    fire(Commands.setBadge, { count: Math.max(0, Math.floor(badge)) })
  },
  setTitle: (title) => {
    fire(Commands.setTitle, { title: String(title) })
  },
  dockBounce: () => {
    fire(Commands.requestAttention)
  },
  sendNotification: (params: NotificationParams) => {
    fire(Commands.sendNotification, { params })
  },

  config: async () => {
    if (configPromise === undefined) {
      configPromise = (async () => {
        const main = await invoke<MainConfig>(Commands.getMainConfig)
        const server = await fetchJsonWithRetry(concatLink(main.FRONT_URL, main.CONFIG_URL))
        const combined = combineConfig(server, main)
        fire(Commands.setCombinedConfig, { config: combined })
        return combined
      })()
    }
    return await configPromise
  },
  branding: async () => {
    const cfg = await bridge.config()
    const res = await fetch(cfg.BRANDING_URL ?? concatLink(cfg.FRONT_URL, 'branding.json'), { keepalive: true })
    const map = (await res.json()) as Record<string, Branding>
    const host = await invoke<string>(Commands.getHost)
    return map[host] ?? {}
  },

  on: (event, op) => {
    const list = handlers.get(event)
    if (list !== undefined) {
      list.push(op)
      return
    }
    handlers.set(event, [op])
    subscribe<unknown>(event, (payload) => {
      dispatch(event, payload)
    })
  },

  handleDeepLink: (callback) => {
    subscribe<string>(Events.handleDeepLink, (url) => {
      if (typeof url === 'string' && url !== '') callback(url)
    })
  },
  handleNotificationNavigation: (callback) => {
    subscribe(Events.handleNotificationNavigation, callback)
  },
  handleUpdateDownloadProgress: (callback) => {
    subscribe(Events.handleUpdateDownloadProgress, callback)
  },
  handleAuth: (callback) => {
    subscribe<string>(Events.handleAuth, (token) => {
      if (typeof token === 'string' && token !== '') callback(token)
    })
  },
  handleDownloadItem: (callback) => {
    subscribe(Events.handleDownloadItem, callback)
  },

  // Pending in Tauri (see docs/tauri-parity-checklist.md): the token cookie for
  // cookie-authenticated file requests.
  setFrontCookie: async () => {},

  // Screen sharing uses the WebView's standard getDisplayMedia picker in Tauri.
  getScreenAccess: async () => true,
  getScreenSources: async () => [],

  // Backup IPC was never wired in the Electron main process either.
  cancelBackup: () => {},
  startBackup: () => {},

  minimizeWindow: () => {
    fire(Commands.windowMinimize)
  },
  maximizeWindow: () => {
    fire(Commands.windowMaximize)
  },
  closeWindow: () => {
    fire(Commands.windowClose)
  },
  onWindowStateChange: (callback) => {
    subscribe<string>(Events.windowStateChanged, (state) => {
      callback(null, state)
    })
  },
  onWindowFocusLoss: (callback) => {
    subscribe(Events.windowFocusLoss, () => {
      callback()
    })
  },
  isOsUsingDarkTheme: async () => await invoke<boolean>(Commands.isDarkTheme),
  executeMenuBarAction: (action) => {
    fire(Commands.menuAction, { action })
  },

  // Windows jump list: pending.
  rebuildJumpList: () => {},

  isMinimizeToTrayEnabled: async () => await invoke<boolean>(Commands.getMinimizeToTray),
  onMinimizeToTraySettingChanged: (callback) => {
    subscribe(Events.minimizeToTraySettingChanged, callback)
  },
  isAutoLaunchEnabled: async () => await invoke<boolean>(Commands.getAutoLaunch),
  onAutoLaunchSettingChanged: (callback) => {
    subscribe(Events.autoLaunchSettingChanged, callback)
  },

  // Find in page: WebView2 provides its own Ctrl+F find bar; the custom overlay is pending.
  onOpenFindBar: (callback) => {
    subscribe(Events.openFindBar, () => {
      callback()
    })
  },
  findInPage: async () => 0,
  stopFindInPage: async () => {},
  onFindInPageResult: (callback) => {
    subscribe(Events.findInPageResult, callback)
  },
  notifyFindOverlayLayout: () => {}
}

function install (): void {
  if (window.top !== window) return // main frame only
  Object.defineProperty(window, 'electron', { value: Object.freeze(bridge), writable: false, configurable: false })

  // Ctrl+W closes the in-app tab while the window is focused (Electron used a global shortcut).
  const isMac = navigator.userAgent.includes('Mac OS')
  window.addEventListener(
    'keydown',
    (e) => {
      if (isCloseTabShortcut(e, isMac)) {
        e.preventDefault()
        dispatch('close-tab', undefined)
      }
    },
    true
  )

  // External links open in the system browser, never inside the app webview.
  const originalOpen = window.open.bind(window)
  window.open = (url?: string | URL, target?: string, features?: string) => {
    const href = url?.toString() ?? ''
    if (href !== '' && isExternalUrl(href, window.location.href)) {
      fire(Commands.openExternal, { url: new URL(href, window.location.href).toString() })
      return null
    }
    return originalOpen(url, target, features)
  }
}

install()
