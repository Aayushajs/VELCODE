#!/usr/bin/env node
//
// Workspace consistency check (fast, no install needed).
//
//  - every package.json parses
//  - every rush.json project folder exists and its package.json name matches
//  - every internal (@velcode/*) dependency names a package that exists in the repo
//  - every @velcode/* import in source files resolves to a package in the repo
//  - the pnpm lockfile mentions no internal package that does not exist
//
// Usage: node common/scripts/check-workspace.js
'use strict'

const fs = require('fs')
const path = require('path')
const cp = require('child_process')

const ROOT = cp.execSync('git rev-parse --show-toplevel').toString().trim()
process.chdir(ROOT)

const SCOPE = '@velcode/'
const errors = []
// pre-existing upstream quirks: reported, but do not fail the check
const warnings = []

function readJsonc (file) {
  // rush.json allows comments
  const text = fs.readFileSync(file, 'utf8')
  const stripped = text.replace(/("(?:\\.|[^"\\])*")|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (m, str) => str ?? '')
  return JSON.parse(stripped)
}

const files = cp
  .execSync('git ls-files -z', { maxBuffer: 1 << 28 })
  .toString()
  .split('\0')
  .filter((f) => f && fs.existsSync(f))

const names = new Map()
const manifests = []
for (const f of files) {
  if (path.basename(f) !== 'package.json') continue
  try {
    const j = JSON.parse(fs.readFileSync(f, 'utf8'))
    manifests.push([f, j])
    if (j.name) {
      if (names.has(j.name) && j.name.startsWith(SCOPE)) warnings.push(`duplicate package name ${j.name}: ${f} and ${names.get(j.name)}`)
      names.set(j.name, f)
    }
  } catch (e) {
    errors.push(`invalid JSON: ${f}: ${e.message}`)
  }
}

const rush = readJsonc('rush.json')
for (const p of rush.projects) {
  const pj = path.join(p.projectFolder, 'package.json')
  if (!fs.existsSync(pj)) {
    errors.push(`rush.json: missing ${pj} for ${p.packageName}`)
    continue
  }
  const name = JSON.parse(fs.readFileSync(pj, 'utf8')).name
  if (name !== p.packageName) errors.push(`rush.json: ${p.projectFolder} is "${name}", rush.json says "${p.packageName}"`)
}

for (const [f, j] of manifests) {
  for (const k of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    for (const dep of Object.keys(j[k] ?? {})) {
      if (dep.startsWith(SCOPE) && !names.has(dep)) errors.push(`${f}: ${k} ${dep} does not exist in the repo`)
    }
  }
  if (typeof j.template === 'string' && j.template.startsWith(SCOPE) && !names.has(j.template)) {
    warnings.push(`${f}: template ${j.template} does not exist`)
  }
}

const SRC = /\.(ts|tsx|js|cjs|mjs|svelte)$/
const IMPORT = /(?:from\s+|import\s*\(\s*|require\s*\(\s*|jest\.mock\s*\(\s*|import\s+)['"](@velcode\/[a-z0-9._-]+)/g
let checkedImports = 0
for (const f of files) {
  if (!SRC.test(f) || f.includes('node_modules')) continue
  let text
  try {
    text = fs.readFileSync(f, 'utf8')
  } catch {
    continue
  }
  for (const m of text.matchAll(IMPORT)) {
    checkedImports++
    if (!names.has(m[1])) errors.push(`${f}: import ${m[1]} does not resolve to a repo package`)
  }
}

const lock = 'common/config/rush/pnpm-lock.yaml'
if (fs.existsSync(lock)) {
  const text = fs.readFileSync(lock, 'utf8')
  const missing = new Set()
  for (const m of text.matchAll(/(@velcode\/[a-z0-9._-]+)/g)) if (!names.has(m[1])) missing.add(m[1])
  for (const n of missing) errors.push(`${lock}: references unknown package ${n}`)
  // The pre-rename scope, assembled from parts so the rebrand script and the branding
  // scan leave this check intact.
  const oldScope = ['@hc', 'engineering/'].join('')
  if (text.includes(oldScope)) errors.push(`${lock}: still references the pre-rename package scope`)
}

for (const w of warnings) console.warn('WARN ' + w)
console.log(`manifests: ${manifests.length}, rush projects: ${rush.projects.length}, imports checked: ${checkedImports}`)
if (errors.length > 0) {
  for (const e of errors.slice(0, 200)) console.error('ERROR ' + e)
  if (errors.length > 200) console.error(`... and ${errors.length - 200} more`)
  console.error(`${errors.length} problem(s) found`)
  process.exit(1)
}
console.log('workspace OK')
