#!/usr/bin/env node
//
// Velcode rebranding tool.
//
// Usage:
//   node common/scripts/velcode-rebrand.js --scope [--dry-run]   rename @hcengineering/* -> @velcode/*
//   node common/scripts/velcode-rebrand.js --brand [--dry-run]   user-facing branding, domains, images, paths
//
// The tool is idempotent. It works on git-tracked files only and never touches:
//   - license / notice files and SOURCES_AND_LICENSES.md
//   - lines that carry copyright or license notices (copyright headers are preserved)
//   - binary files and large assets
//   - identifiers of third-party artifacts that are not built from this repository
//     (see PROTECTED below and docs/branding.md)
//
'use strict'

const fs = require('fs')
const path = require('path')
const cp = require('child_process')

const args = new Set(process.argv.slice(2))
const MODE_SCOPE = args.has('--scope')
const MODE_BRAND = args.has('--brand')
const DRY = args.has('--dry-run')
if (!MODE_SCOPE && !MODE_BRAND) {
  console.error('Specify --scope and/or --brand')
  process.exit(2)
}

const ROOT = cp.execSync('git rev-parse --show-toplevel').toString().trim()
process.chdir(ROOT)

const BINARY_EXT =
  /\.(png|jpe?g|gif|ico|icns|bmp|tiff?|woff2?|ttf|otf|eot|mmdb|gz|tgz|zip|7z|p12|pfx|wasm|mp3|mp4|webm|wav|ogg|pdf|webp|avif|bin|node|jar|so|dll|exe|lockb)$/i
const MAX_TEXT_BYTES = 2 * 1024 * 1024

const SKIP_FILES = new Set([
  'changelog.md',
  'CLAUDE.md',
  'SOURCES_AND_LICENSES.md',
  'docs/audit-baseline.md',
  'docs/package-rename-map.md',
  'docs/branding.md',
  'common/scripts/velcode-rebrand.js',
  'common/scripts/check-branding.js'
])
const SKIP_PREFIXES = ['.claude/']
const LEGAL_BASENAME = /^(licen[cs]e|notice|copying)(\.|$|-)/i

// A line that carries a legal notice is never rewritten.
const LEGAL_LINE =
  /copyright|©|&copy;|\(c\)\s*\d{4}|spdx-license|eclipse public license|licensed under|hardcore engineering|anticrm/i
// ...except UI footers of the upstream product, which are product branding, not source notices.
const BRANDING_FOOTER = /huly labs/i

function isLegalLine (line) {
  return LEGAL_LINE.test(line) && !BRANDING_FOOTER.test(line)
}

// Third-party artifacts that are not built from this repository keep their real names.
const PROTECTED = [
  /github\.com\/hcengineering\/hulyrs(?:\.git)?/g, // Rust git dependency
  /\bhulyrs\b/g, // crate name used in Rust code
  /ghcr\.io\/hcengineering\/[\w.-]+(?::[\w.-]+)?/g, // external caldav / schedule images
  /hardcoreeng\/service_huly(?:kvs|gun)(?::[\w.-]+)?/g // external kvs / gun images (no source here)
]

// Embedded base64 data (e.g. images inside SVG) can contain "huly" by chance.
// A piece counts as random when it is long and mixes digits with both letter cases.
function isRandomToken (tok) {
  const brand = /huly|hcengineering|tracex/i
  if (!brand.test(tok)) return false
  return tok.split(/[/+]/).some((piece) => {
    const digits = (piece.match(/\d/g) || []).length
    return piece.length >= 16 && digits >= 2 && /[a-z]/.test(piece) && /[A-Z]/.test(piece) && brand.test(piece)
  })
}

function protect (line) {
  const saved = []
  const keep = (m) => {
    saved.push(m)
    return `\u0000${saved.length - 1}\u0000`
  }
  for (const re of PROTECTED) line = line.replace(re, keep)
  line = line.replace(/[A-Za-z0-9+/]{20,}={0,2}/g, (m) => (isRandomToken(m) ? keep(m) : m))
  return { line, restore: (s) => s.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]) }
}

function caseMap (word, lower, upper, title) {
  return (m) => (m === m.toUpperCase() ? upper : m === m.toLowerCase() ? lower : title)
}

const SCOPE_RULES = [[/@hcengineering(?=[/:+\\'"`\s]|$)/g, '@velcode']]

const GH_REPO = 'github.com/Aayushajs/VELCODE'
const BRAND_RULES = [
  // upstream footers on service status pages
  [/<a href="https:\/\/hulylabs\.com">Huly Labs<\/a>/g, 'Velcode'],
  [/https?:\/\/hulylabs\.com/g, 'https://velcode.example'],
  [/Huly Labs/g, 'Velcode'],
  // app identifiers
  [/hc\.hcengineering\.Huly/g, 'com.velcode.desktop'],
  [/app\.huly\.TraceX/g, 'com.velcode.qms.desktop'],
  // MIME vendor prefix (before domain rules)
  [/vnd\.huly\./g, 'vnd.velcode.'],
  // repositories
  [/github\.com\/hcengineering\/stream/g, 'github.com/velcode/stream'], // Go module path
  [/https:\/\/github\.com\/hcengineering\/huly-selfhost/g, `https://${GH_REPO}/tree/main/deploy`],
  [/github\.com\/hcengineering\/[A-Za-z0-9_-]+(?:\.(?!git\b)[A-Za-z0-9_-]+)*(\.git)?(?![A-Za-z0-9_-])/g, (m, git) => GH_REPO + (git || '')],
  [/raw\.githubusercontent\.com\/hcengineering\/[A-Za-z0-9_.-]+/g, `raw.githubusercontent.com/Aayushajs/VELCODE`],
  // public domains -> non-resolving placeholders (configure real ones via VELCODE_* variables)
  [/dist\.huly\.io/g, 'updates.velcode.example'],
  [/tracex\.co\b/gi, 'qms.velcode.example'],
  [/\b((?:[a-z0-9-]+\.)*)(?:hc\.engineering|huly\.io|huly\.app|huly\.dev|huly\.so)\b/gi, (m, sub) => `${sub.toLowerCase()}velcode.example`],
  [/hardcoreeng\.com/g, 'velcode.example'],
  // docker namespace and organisation identifiers
  [/hardcoreeng/g, 'velcode'],
  [/hcengineering/gi, caseMap('hcengineering', 'velcode', 'VELCODE', 'Velcode')],
  // second upstream product
  [/tracex/gi, caseMap('tracex', 'velcodeqms', 'VELCODEQMS', 'VelcodeQMS')],
  // product name
  [/huly/gi, (m) => (m === 'HULY' ? 'VELCODE' : m === 'huly' ? 'velcode' : m[0] === 'H' ? 'Velcode' : m === 'hULY' ? 'vELCODE' : 'velcode')]
]

function rewriteLine (line, rules) {
  if (isLegalLine(line)) return line
  const p = protect(line)
  let s = p.line
  for (const [re, rep] of rules) s = s.replace(re, rep)
  return p.restore(s)
}

function rewriteText (text, rules) {
  const parts = text.split(/(\r?\n)/)
  for (let i = 0; i < parts.length; i += 2) parts[i] = rewriteLine(parts[i], rules)
  return parts.join('')
}

function rewritePath (p, rules) {
  return p
    .split('/')
    .map((seg) => {
      let s = seg
      for (const [re, rep] of rules) {
        // only name-like rules apply to paths
        if (String(re).includes('github') || String(re).includes('<a ')) continue
        s = s.replace(re, rep)
      }
      return s
    })
    .join('/')
}

function shouldSkip (f) {
  if (SKIP_FILES.has(f)) return true
  if (SKIP_PREFIXES.some((p) => f.startsWith(p))) return true
  if (LEGAL_BASENAME.test(path.basename(f))) return true
  return false
}

const rules = [...(MODE_SCOPE ? SCOPE_RULES : []), ...(MODE_BRAND ? BRAND_RULES : [])]
// All tracked files (even ones matching an ignore rule) plus untracked, non-ignored files,
// limited to those that exist in the working tree, so the tool is safe to re-run.
const list = (cmd) => cp.execSync(cmd, { maxBuffer: 1 << 28 }).toString().split('\0')
const files = [...new Set([...list('git ls-files -z'), ...list('git ls-files -z -o --exclude-standard')])].filter(
  (f) => f && fs.existsSync(f)
)

let changedFiles = 0
const renames = []
for (const f of files) {
  // legal files keep their content but still move with their directory
  const target = rewritePath(f, rules)
  if (target !== f && !SKIP_FILES.has(f)) renames.push([f, target])
  if (shouldSkip(f)) continue
  if (BINARY_EXT.test(f)) continue
  let buf
  try {
    const st = fs.statSync(f)
    if (st.size > MAX_TEXT_BYTES && !/(pnpm-lock\.yaml|Cargo\.lock|go\.sum)$/.test(f)) continue
    buf = fs.readFileSync(f)
  } catch {
    continue
  }
  if (buf.subarray(0, 8000).includes(0)) continue
  const text = buf.toString('utf8')
  const out = rewriteText(text, rules)
  if (out !== text) {
    changedFiles++
    if (!DRY) fs.writeFileSync(f, out)
  }
}

for (const [from, to] of renames) {
  if (DRY) continue
  fs.mkdirSync(path.dirname(to), { recursive: true })
  fs.renameSync(from, to)
}
// remove directories left empty by renames
if (!DRY) {
  const dirs = new Set()
  for (const [from] of renames) {
    let d = path.dirname(from)
    while (d && d !== '.') {
      dirs.add(d)
      d = path.dirname(d)
    }
  }
  for (const d of [...dirs].sort((a, b) => b.length - a.length)) {
    try {
      if (fs.readdirSync(d).length === 0) fs.rmdirSync(d)
    } catch {}
  }
}

console.log(`${DRY ? '[dry-run] ' : ''}files rewritten: ${changedFiles}, paths renamed: ${renames.length}`)
if (args.has('--list-renames')) for (const [a, b] of renames) console.log(`${a} -> ${b}`)
