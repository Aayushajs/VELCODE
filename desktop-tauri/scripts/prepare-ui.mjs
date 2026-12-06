// Copies the existing desktop web UI (desktop/dist/ui, built by
// `rush build -t @velcode/desktop && cd desktop && rushx webpack`) into dist/ui.
// When it has not been built, a placeholder page is written so the native shell can
// still be compiled, tested and packaged (this is what CI does).
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, '..', 'desktop', 'dist', 'ui')
const target = join(root, 'dist', 'ui')

rmSync(target, { recursive: true, force: true })
mkdirSync(target, { recursive: true })

if (existsSync(join(source, 'index.html'))) {
  cpSync(source, target, { recursive: true })
  console.log(`desktop UI copied from ${source}`)
} else {
  writeFileSync(
    join(target, 'index.html'),
    `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Velcode</title></head>
<body style="font-family: system-ui, sans-serif; padding: 2rem">
  <h1>Velcode desktop shell</h1>
  <p>The desktop UI bundle was not found. Build it with
  <code>rush build -t @velcode/desktop</code> and <code>cd desktop &amp;&amp; rushx webpack</code>,
  then run <code>npm run tauri dev</code> again.</p>
</body>
</html>
`
  )
  console.warn('desktop UI not built: wrote a placeholder page')
}
