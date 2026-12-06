//
// Copyright © 2026 Velcode contributors.
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//

// Pure helpers shared by the bridge. No Tauri imports here, so they are unit-testable in Node.

import type { DesktopConfig, MainConfig } from './contract.ts'

export function concatLink (host: string, path: string): string {
  if (!host.endsWith('/') && !path.startsWith('/')) return `${host}/${path}`
  if (host.endsWith('/') && path.startsWith('/')) return `${host}${path.slice(1)}`
  return `${host}${path}`
}

/** Same merge rules as the Electron preload (desktop/src/ui/preload.ts). */
export function combineConfig (serverConfig: Record<string, any>, mainConfig: MainConfig): DesktopConfig {
  const upload = String(serverConfig.UPLOAD_URL ?? '')
  return {
    ...serverConfig,
    ...mainConfig,
    INITIAL_URL: mainConfig.INITIAL_URL ?? '',
    UPLOAD_URL: upload.includes('://') ? upload : concatLink(mainConfig.FRONT_URL, upload),
    MODEL_VERSION: serverConfig.MODEL_VERSION ?? mainConfig.MODEL_VERSION,
    VERSION: mainConfig.VERSION
  }
}

/** Absolute http(s) URL that is not part of the bundled app. */
export function isExternalUrl (raw: string, base: string): boolean {
  try {
    const url = new URL(raw, base)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
    return url.origin !== new URL(base).origin
  } catch {
    return false
  }
}

/** Ctrl+W (Cmd+W on macOS) without other modifiers closes the current in-app tab. */
export function isCloseTabShortcut (e: { key: string, ctrlKey: boolean, metaKey: boolean, altKey: boolean, shiftKey: boolean }, isMac: boolean): boolean {
  const primary = isMac ? e.metaKey : e.ctrlKey
  return primary && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'w'
}

export async function fetchJsonWithRetry (url: string, maxDelayMs = 5000, fetchImpl: typeof fetch = fetch): Promise<any> {
  let attempt = 1
  while (true) {
    try {
      const res = await fetchImpl(url, { keepalive: true })
      return await res.json()
    } catch (e) {
      attempt++
      await new Promise((resolve) => setTimeout(resolve, Math.min(maxDelayMs, 1000 * attempt)))
    }
  }
}
