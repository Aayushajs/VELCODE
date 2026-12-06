// Keeps the Tauri bridge contract in sync with the Electron one the UI was written for.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..', '..')

function interfaceMembers (source: string, name: string): string[] {
  const start = source.indexOf(`export interface ${name} {`)
  assert.notEqual(start, -1, `interface ${name} not found`)
  const body = source.slice(source.indexOf('{', start) + 1)
  let depth = 1
  let end = 0
  for (; end < body.length && depth > 0; end++) {
    if (body[end] === '{') depth++
    if (body[end] === '}') depth--
  }
  const text = body.slice(0, end - 1).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
  return [...text.matchAll(/^\s{2}(\w+)\??\s*[:(]/gm)].map((m) => m[1]).sort()
}

test('DesktopBridge mirrors IPCMainExposed', () => {
  const electron = interfaceMembers(readFileSync(join(root, 'desktop', 'src', 'ui', 'types.ts'), 'utf8'), 'IPCMainExposed')
  const tauri = interfaceMembers(readFileSync(join(here, '..', 'contract.ts'), 'utf8'), 'DesktopBridge')
  assert.deepEqual(tauri, electron)
})

test('every bridge Rust command is registered and has a capability permission', () => {
  const contract = readFileSync(join(here, '..', 'contract.ts'), 'utf8')
  const block = contract.slice(contract.indexOf('export const Commands = {'), contract.indexOf('} as const'))
  const commands = [...block.matchAll(/:\s*'([a-z_]+)'/g)].map((m) => m[1])
  assert.ok(commands.length > 5)
  const lib = readFileSync(join(here, '..', '..', 'src-tauri', 'src', 'lib.rs'), 'utf8')
  const build = readFileSync(join(here, '..', '..', 'src-tauri', 'build.rs'), 'utf8')
  const capability = JSON.parse(readFileSync(join(here, '..', '..', 'src-tauri', 'capabilities', 'main.json'), 'utf8'))
  for (const c of commands) {
    assert.match(lib, new RegExp(`commands::${c}\\b`), `${c} missing from invoke_handler`)
    assert.match(build, new RegExp(`"${c}"`), `${c} missing from build.rs app manifest`)
    assert.ok(capability.permissions.includes(`allow-${c.replace(/_/g, '-')}`), `${c} missing from capability`)
  }
})

test('capability stays strict', () => {
  const capability = JSON.parse(readFileSync(join(here, '..', '..', 'src-tauri', 'capabilities', 'main.json'), 'utf8'))
  const perms: string[] = capability.permissions.map((p: unknown) => (typeof p === 'string' ? p : (p as { identifier: string }).identifier))
  assert.deepEqual(capability.windows, ['main'])
  assert.equal(capability.remote, undefined, 'remote origins must not get IPC access')
  for (const p of perms) {
    assert.ok(!p.startsWith('shell:'), `forbidden permission ${p}`)
    assert.ok(!p.startsWith('fs:'), `forbidden permission ${p}`)
    assert.ok(!p.startsWith('http:'), `forbidden permission ${p}`)
  }
  const conf = JSON.parse(readFileSync(join(here, '..', '..', 'src-tauri', 'tauri.conf.json'), 'utf8'))
  assert.equal(conf.app.withGlobalTauri, false)
  assert.ok(typeof conf.app.security.csp === 'object' || typeof conf.app.security.csp === 'string')
  assert.equal(conf.identifier, 'com.velcode.desktop')
})
