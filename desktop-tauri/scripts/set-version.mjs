// Copyright © 2026 Velcode contributors. Licensed under the Eclipse Public License 2.0.
//
// Sets the desktop app version in package.json, tauri.conf.json and Cargo.toml.
// Used by the release workflow: `node scripts/set-version.mjs v1.2.3`.
// MSI requires a plain numeric MAJOR.MINOR.PATCH version.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const input = process.argv[2] ?? ''
const version = input.replace(/^v/, '')

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`invalid version "${input}": expected v<major>.<minor>.<patch>`)
  process.exit(1)
}
if (Number(version.split('.')[0]) > 255) {
  console.error('MSI supports major versions up to 255')
  process.exit(1)
}

function updateJson (file) {
  const path = join(root, file)
  const data = JSON.parse(readFileSync(path, 'utf8'))
  data.version = version
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n')
}

function updateCargo (file) {
  const path = join(root, file)
  const text = readFileSync(path, 'utf8')
  // Only the first `version = "..."` line, which belongs to [package].
  const next = text.replace(/^version = "[^"]*"/m, `version = "${version}"`)
  if (next === text && !text.includes(`version = "${version}"`)) {
    console.error(`no [package] version found in ${file}`)
    process.exit(1)
  }
  writeFileSync(path, next)
}

updateJson('package.json')
updateJson('src-tauri/tauri.conf.json')
updateCargo('src-tauri/Cargo.toml')
console.log(`desktop version set to ${version}`)
