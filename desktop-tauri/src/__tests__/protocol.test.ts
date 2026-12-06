import { test } from 'node:test'
import assert from 'node:assert/strict'
import { combineConfig, concatLink, fetchJsonWithRetry, isCloseTabShortcut, isExternalUrl } from '../protocol.ts'

test('concatLink joins with exactly one slash', () => {
  assert.equal(concatLink('http://a', 'b'), 'http://a/b')
  assert.equal(concatLink('http://a/', '/b'), 'http://a/b')
  assert.equal(concatLink('http://a/', 'b'), 'http://a/b')
  assert.equal(concatLink('http://a', '/b'), 'http://a/b')
})

test('combineConfig keeps main values and resolves relative upload URL', () => {
  const main = { CONFIG_URL: 'config.json', FRONT_URL: 'http://velcode.local:8087', INITIAL_URL: '', MODEL_VERSION: '1', VERSION: '2' }
  const cfg = combineConfig({ UPLOAD_URL: '/files', FRONT_URL: 'http://other', MODEL_VERSION: '9' }, main)
  assert.equal(cfg.FRONT_URL, 'http://velcode.local:8087')
  assert.equal(cfg.UPLOAD_URL, 'http://velcode.local:8087/files')
  assert.equal(cfg.MODEL_VERSION, '9')
  assert.equal(cfg.VERSION, '2')
  const abs = combineConfig({ UPLOAD_URL: 'https://cdn.example/up' }, main)
  assert.equal(abs.UPLOAD_URL, 'https://cdn.example/up')
  assert.equal(abs.MODEL_VERSION, '1')
})

test('isExternalUrl only matches other http(s) origins', () => {
  const base = 'http://tauri.localhost/index.html'
  assert.equal(isExternalUrl('https://example.com/x', base), true)
  assert.equal(isExternalUrl('/workbench', base), false)
  assert.equal(isExternalUrl('http://tauri.localhost/other', base), false)
  assert.equal(isExternalUrl('javascript:alert(1)', base), false)
  assert.equal(isExternalUrl('file:///c:/x', base), false)
})

test('close-tab shortcut', () => {
  const k = (o: Partial<{ key: string, ctrlKey: boolean, metaKey: boolean, altKey: boolean, shiftKey: boolean }>): any => ({ key: 'w', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...o })
  assert.equal(isCloseTabShortcut(k({ ctrlKey: true }), false), true)
  assert.equal(isCloseTabShortcut(k({ ctrlKey: true, shiftKey: true }), false), false)
  assert.equal(isCloseTabShortcut(k({ metaKey: true }), true), true)
  assert.equal(isCloseTabShortcut(k({ metaKey: true }), false), false)
})

test('fetchJsonWithRetry retries until success', async () => {
  let calls = 0
  const fake = (async () => {
    calls++
    if (calls < 2) throw new Error('offline')
    return { json: async () => ({ ok: true }) }
  }) as unknown as typeof fetch
  const res = await fetchJsonWithRetry('http://x/config.json', 1, fake)
  assert.deepEqual(res, { ok: true })
  assert.equal(calls, 2)
})
