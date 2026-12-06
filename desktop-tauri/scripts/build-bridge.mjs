// Bundles src/bridge.ts into the initialization script the Rust shell injects
// (src-tauri/bridge/bridge.js, generated, not committed).
import { build } from 'esbuild'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outfile = join(root, 'src-tauri', 'bridge', 'bridge.js')
mkdirSync(dirname(outfile), { recursive: true })
await build({
  entryPoints: [join(root, 'src', 'bridge.ts')],
  outfile,
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2021',
  minify: true,
  legalComments: 'none',
  logLevel: 'info'
})
