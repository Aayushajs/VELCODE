#!/usr/bin/env node
//
// Generates every Velcode icon and logo asset from one geometric definition
// (no external dependencies): PNG, ICO, ICNS and SVG.
//
// Usage: node common/scripts/velcode-icons.js
//
'use strict'

const fs = require('fs')
const path = require('path')
const zlib = require('zlib')
const cp = require('child_process')

const ROOT = cp.execSync('git rev-parse --show-toplevel').toString().trim()

// ---- brand geometry (unit square) ------------------------------------------------
const THEMES = {
  main: { from: [91, 76, 245], to: [34, 184, 207], hexFrom: '#5B4CF5', hexTo: '#22B8CF' },
  qms: { from: [14, 165, 164], to: [37, 99, 235], hexFrom: '#0EA5A4', hexTo: '#2563EB' }
}
const RADIUS = 0.22
// The "V" mark
const V = [
  [0.2, 0.24],
  [0.355, 0.24],
  [0.5, 0.6],
  [0.645, 0.24],
  [0.8, 0.24],
  [0.575, 0.78],
  [0.425, 0.78]
]
const BADGE = { cx: 0.8, cy: 0.2, r: 0.2, color: [229, 57, 53] }

function inRoundedRect (x, y) {
  if (x < 0 || y < 0 || x > 1 || y > 1) return false
  const cx = Math.min(Math.max(x, RADIUS), 1 - RADIUS)
  const cy = Math.min(Math.max(y, RADIUS), 1 - RADIUS)
  const dx = x - cx
  const dy = y - cy
  return dx * dx + dy * dy <= RADIUS * RADIUS
}

function inPolygon (x, y, poly) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

// ---- rasterizer ------------------------------------------------------------------
function render (size, theme, { badge = false } = {}) {
  const t = THEMES[theme]
  const ss = size <= 64 ? 6 : size <= 512 ? 4 : 2
  const px = Buffer.alloc(size * size * 4)
  for (let py = 0; py < size; py++) {
    for (let pxi = 0; pxi < size; pxi++) {
      let r = 0
      let g = 0
      let b = 0
      let a = 0
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const x = (pxi + (sx + 0.5) / ss) / size
          const y = (py + (sy + 0.5) / ss) / size
          let c = null
          if (badge && (x - BADGE.cx) ** 2 + (y - BADGE.cy) ** 2 <= BADGE.r ** 2) {
            c = BADGE.color
          } else if (inRoundedRect(x, y)) {
            if (inPolygon(x, y, V)) c = [255, 255, 255]
            else {
              const k = (x + y) / 2
              c = t.from.map((v, i) => Math.round(v + (t.to[i] - v) * k))
            }
          }
          if (c != null) {
            r += c[0]
            g += c[1]
            b += c[2]
            a += 1
          }
        }
      }
      const o = (py * size + pxi) * 4
      if (a > 0) {
        px[o] = Math.round(r / a)
        px[o + 1] = Math.round(g / a)
        px[o + 2] = Math.round(b / a)
      }
      px[o + 3] = Math.round((a / (ss * ss)) * 255)
    }
  }
  return px
}

// ---- encoders --------------------------------------------------------------------
const CRC_TABLE = (() => {
  const tbl = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    tbl[n] = c >>> 0
  }
  return tbl
})()
function crc32 (buf) {
  let c = 0xffffffff
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function chunk (type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(td))
  return Buffer.concat([len, td, crc])
}
function png (size, rgba) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1))
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ])
}
function ico (images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  const dir = Buffer.alloc(16 * images.length)
  let offset = 6 + dir.length
  images.forEach(({ size, data }, i) => {
    const o = i * 16
    dir[o] = size >= 256 ? 0 : size
    dir[o + 1] = size >= 256 ? 0 : size
    dir.writeUInt16LE(1, o + 4) // planes
    dir.writeUInt16LE(32, o + 6) // bpp
    dir.writeUInt32LE(data.length, o + 8)
    dir.writeUInt32LE(offset, o + 12)
    offset += data.length
  })
  return Buffer.concat([header, dir, ...images.map((i) => i.data)])
}
function icns (images) {
  const TYPES = { 16: 'icp4', 32: 'icp5', 64: 'icp6', 128: 'ic07', 256: 'ic08', 512: 'ic09', 1024: 'ic10' }
  const entries = images.map(({ size, data }) => {
    const h = Buffer.alloc(8)
    h.write(TYPES[size], 0, 'ascii')
    h.writeUInt32BE(data.length + 8, 4)
    return Buffer.concat([h, data])
  })
  const body = Buffer.concat(entries)
  const h = Buffer.alloc(8)
  h.write('icns', 0, 'ascii')
  h.writeUInt32BE(body.length + 8, 4)
  return Buffer.concat([h, body])
}

// ---- SVG -------------------------------------------------------------------------
function vPath (scale, dx = 0, dy = 0) {
  return 'M' + V.map(([x, y]) => `${+(x * scale + dx).toFixed(2)} ${+(y * scale + dy).toFixed(2)}`).join('L') + 'Z'
}
function appSvg (theme) {
  const t = THEMES[theme]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="velcode-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${t.hexFrom}"/>
      <stop offset="1" stop-color="${t.hexTo}"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="${RADIUS * 64}" fill="url(#velcode-g)"/>
  <path d="${vPath(64)}" fill="#fff"/>
</svg>
`
}
function markSvg (color) {
  // the bare V, cropped to its bounds
  return `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="54" viewBox="0 0 60 54" fill="${color}">
  <path d="${vPath(100, -20, -24)}" fill="${color}"/>
</svg>
`
}

// ---- outputs ---------------------------------------------------------------------
const cache = new Map()
function pngFor (size, theme, opts = {}) {
  const key = `${size}:${theme}:${opts.badge === true}`
  if (!cache.has(key)) cache.set(key, png(size, render(size, theme, opts)))
  return cache.get(key)
}
const icoFor = (sizes, theme, opts) => ico(sizes.map((size) => ({ size, data: pngFor(size, theme, opts) })))
const icnsFor = (theme) => icns([16, 32, 64, 128, 256, 512, 1024].map((size) => ({ size, data: pngFor(size, theme) })))

const APP_ICO = [16, 20, 24, 32, 40, 48, 64, 128, 256]
const outputs = []
const out = (rel, data) => outputs.push([rel, data])

for (const [dir, theme] of [
  ['desktop-package/src', 'main'],
  ['qms-desktop-package/src', 'qms']
]) {
  out(`${dir}/AppIcon.png`, () => pngFor(1024, theme))
  out(`${dir}/AppIcon.ico`, () => icoFor(APP_ICO, theme))
  out(`${dir}/AppIcon.icns`, () => icnsFor(theme))
}
out('desktop/public/AppIcon.png', () => pngFor(1024, 'main'))
out('desktop/public/AppIcon.ico', () => icoFor(APP_ICO, 'main'))
out('desktop/public/TrayIconWithBadge.ico', () => icoFor([16, 20, 24, 32, 40, 48, 64], 'main', { badge: true }))

// web client
out('dev/prod/public/velcode/favicon.svg', () => appSvg('main'))
out('dev/prod/public/velcode/favicon.ico', () => icoFor([16, 32, 48], 'main'))
out('dev/prod/public/velcode/apple-touch-icon.png', () => pngFor(180, 'main'))
for (const s of [192, 256, 512, 1024, 1600]) out(`dev/prod/public/velcode/icon-${s}.png`, () => pngFor(s, 'main'))
out('dev/prod/public/velcodeqms/favicon.svg', () => appSvg('qms'))
out('dev/prod/public/velcodeqms/favicon.ico', () => icoFor([16, 32, 48], 'qms'))
out('dev/prod/public/velcodeqms/favicon.png', () => pngFor(128, 'qms'))
for (const s of [16, 32, 192]) out(`dev/prod/public/velcodeqms/favicon_${s}.png`, () => pngFor(s, 'qms'))

// login / onboarding wordless marks
for (const p of ['login', 'onboard']) {
  out(`plugins/${p}-resources/img/logo-dark.svg`, () => markSvg('#000'))
  out(`plugins/${p}-resources/img/logo-light.svg`, () => markSvg('#fff'))
}

// Tauri desktop client
const TAURI = 'desktop-tauri/src-tauri/icons'
out(`${TAURI}/32x32.png`, () => pngFor(32, 'main'))
out(`${TAURI}/64x64.png`, () => pngFor(64, 'main'))
out(`${TAURI}/128x128.png`, () => pngFor(128, 'main'))
out(`${TAURI}/128x128@2x.png`, () => pngFor(256, 'main'))
out(`${TAURI}/icon.png`, () => pngFor(512, 'main'))
out(`${TAURI}/icon.ico`, () => icoFor(APP_ICO, 'main'))
out(`${TAURI}/icon.icns`, () => icnsFor('main'))
out(`${TAURI}/tray-badge.png`, () => pngFor(64, 'main', { badge: true }))

for (const [rel, make] of outputs) {
  const file = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, make())
  console.log('wrote', rel)
}

// Exported for the contact provider icon and docs.
module.exports = { vPath }
