#!/usr/bin/env node
//
// Branding scan: fails when user-facing upstream branding remains in tracked files.
//
// Allowed (see docs/branding.md, "Intentional exceptions"):
//   - license / notice files, SOURCES_AND_LICENSES.md, and lines carrying copyright or license notices
//   - historical records: docs/audit-baseline.md, docs/package-rename-map.md
//   - identifiers of third-party artifacts that are not built from this repository
//
// Usage: node common/scripts/check-branding.js [--verbose]
'use strict'

const fs = require('fs')
const path = require('path')
const cp = require('child_process')

const ROOT = cp.execSync('git rev-parse --show-toplevel').toString().trim()
process.chdir(ROOT)

const FORBIDDEN = /huly|hcengineering|hardcoreeng|hc\.engineering|tracex/i

const SKIP_FILES = new Set([
  'SOURCES_AND_LICENSES.md',
  'docs/audit-baseline.md',
  'docs/package-rename-map.md',
  'docs/branding.md',
  'common/scripts/velcode-rebrand.js',
  'common/scripts/check-branding.js'
])
const LEGAL_BASENAME = /^(licen[cs]e|notice|copying)(\.|$|-)/i
const BINARY_EXT =
  /\.(png|jpe?g|gif|ico|icns|bmp|tiff?|woff2?|ttf|otf|eot|mmdb|gz|tgz|zip|7z|p12|pfx|wasm|mp3|mp4|webm|wav|ogg|pdf|webp|avif|bin|node|jar|so|dll|exe)$/i
const LEGAL_LINE = /copyright|©|&copy;|\(c\)\s*\d{4}|spdx-license|eclipse public license|licensed under|hardcore engineering|anticrm/i

// Third-party artifacts with no source in this repository keep their real names.
const ALLOWED = [
  /github\.com\/hcengineering\/hulyrs(?:\.git)?(?:[?#][^\s"']*)?/g,
  /\bhulyrs\b/g,
  /ghcr\.io\/hcengineering\/[\w.-]+(?::[\w.-]+)?/g,
  /hardcoreeng\/service_huly(?:kvs|gun)(?::[\w.-]+)?/g
]
// Environment variables read by those third-party binaries (and by the hulyrs crate).
const ALLOWED_ENV = /\bHULY_[A-Z_*]*/g
const ENV_FILES = new Set(['dev/docker-compose.yaml', 'ARCHITECTURE_OVERVIEW.md', 'docs/free-tier-architecture.md'])

function isRandomToken (tok) {
  const brand = /huly|hcengineering|tracex/i
  return tok.split(/[/+]/).some((piece) => {
    const digits = (piece.match(/\d/g) || []).length
    return piece.length >= 16 && digits >= 2 && /[a-z]/.test(piece) && /[A-Z]/.test(piece) && brand.test(piece)
  })
}

const verbose = process.argv.includes('--verbose')
const files = cp
  .execSync('git ls-files -z -co --exclude-standard', { maxBuffer: 1 << 28 })
  .toString()
  .split('\0')
  .filter((f) => f && fs.existsSync(f))

const findings = []
for (const f of files) {
  if (FORBIDDEN.test(f) && !SKIP_FILES.has(f)) findings.push(`${f}: path contains upstream branding`)
  if (SKIP_FILES.has(f) || LEGAL_BASENAME.test(path.basename(f)) || BINARY_EXT.test(f)) continue
  if (f.startsWith('.claude/')) continue
  let buf
  try {
    // large assets (embedded images) are skipped; lockfiles are always scanned
    if (fs.statSync(f).size > 2 * 1024 * 1024 && !/(pnpm-lock\.yaml|Cargo\.lock|go\.sum)$/.test(f)) continue
    buf = fs.readFileSync(f)
  } catch {
    continue
  }
  if (buf.subarray(0, 8000).includes(0)) continue
  const lines = buf.toString('utf8').split(/\r?\n/)
  lines.forEach((line, i) => {
    if (!FORBIDDEN.test(line) || LEGAL_LINE.test(line)) return
    let s = line
    for (const re of ALLOWED) s = s.replace(re, '')
    if (ENV_FILES.has(f)) s = s.replace(ALLOWED_ENV, '')
    s = s.replace(/[A-Za-z0-9+/]{20,}={0,2}/g, (m) => (isRandomToken(m) ? '' : m))
    if (FORBIDDEN.test(s)) findings.push(`${f}:${i + 1}: ${line.trim().slice(0, 160)}`)
  })
}

if (findings.length > 0) {
  const shown = verbose ? findings : findings.slice(0, 50)
  for (const x of shown) console.error(x)
  if (shown.length < findings.length) console.error(`... ${findings.length - shown.length} more (use --verbose)`)
  console.error(`branding check failed: ${findings.length} finding(s)`)
  process.exit(1)
}
console.log(`branding check passed (${files.length} files scanned)`)
