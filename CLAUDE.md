# Velcode: guidance for AI agents and contributors

Velcode is a collaboration platform: a Rush + pnpm TypeScript/Svelte monorepo with a
Node.js backend, a web client, an Electron desktop client (`desktop/`, `desktop-package/`)
and a Tauri v2 desktop client in progress (`desktop-tauri/`).

Velcode contains modified components that originate from EPL-2.0 licensed source.
See `SOURCES_AND_LICENSES.md`.

## Non-negotiable rules

1. **Preserve legal notices.** Never remove or rewrite `LICENSE`, `SOURCES_AND_LICENSES.md`,
   third-party licenses, or existing `Copyright © ... Hardcore Engineering Inc.` file headers.
   New files may carry a Velcode copyright line *in addition*, never instead.
   Never claim the code was written from scratch.
2. **Never hardcode or commit secrets.** No tokens, passwords, private keys, signing
   certificates, OAuth client secrets or real connection strings in code, docs, tests,
   commit messages or tool output. Real values live only in untracked `.env` files or
   CI secret stores. Document new variables in `.env.example` files only, with empty or
   obviously fake values.
3. **Small, reviewable commits.** One logical change per commit, conventional commit
   prefixes (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `ci:`). No `--no-verify`,
   no force-push, no history rewriting on shared branches.
4. **Test before deleting Electron code.** `desktop/` and `desktop-package/` stay until every
   item in `docs/tauri-parity-checklist.md` is `migrated` and its acceptance test passes.
5. **Tauri is a parallel desktop shell, not a backend rewrite.** The Node backend, pods,
   services and data model stay in TypeScript. Rust code lives only in
   `desktop-tauri/src-tauri/` and handles native desktop concerns.
6. **Branding.** User-facing text says "Velcode". Configurable values come from the
   `VELCODE_*` variables documented in `docs/branding.md`. Run
   `node common/scripts/check-branding.js` before committing branding-related changes.
7. **No cloud or paid actions without the repository owner's explicit approval**: no account
   creation, billing, deployment, DNS/custom domains, OAuth apps or payment providers.

## Repository map

| Path | What it is |
|---|---|
| `foundations/` | Core platform libraries (`@velcode/core`, `@velcode/platform`, server, net, communication) plus Rust services `velcodelake` and `velcodepulse` |
| `packages/` | Shared UI and client libraries |
| `plugins/` | Feature plugins (`*-resources` are UI implementations) |
| `models/` | Data model definitions |
| `server/`, `server-plugins/`, `pods/`, `services/` | Backend services and deployable pods |
| `dev/` | Local development: docker compose, dev web client (`dev/prod`) |
| `desktop/`, `desktop-package/` | Electron desktop client and its electron-builder packaging (legacy, kept until parity) |
| `desktop-tauri/` | Tauri v2 desktop client (Windows first) |
| `deploy/` | Deployment notes; no live infrastructure is created from this repo automatically |
| `docs/` | Audit, branding, migration, security and infrastructure decision records |

## Working rules

- Do not run full builds (`rush build`, `rush docker:build`, full Docker Compose) automatically.
  Prefer targeted checks (single-package `rushx validate`, `tsc --noEmit`, `cargo check`,
  the branding scan). Ask before expensive or networked actions.
- When finishing work, state what was verified and ask the user to verify the rest manually.
- Internal packages use the `@velcode/*` scope. Do not rename third-party npm packages.
- Never weaken `desktop-tauri/src-tauri/capabilities/*.json`: no unrestricted shell,
  filesystem or remote-URL IPC access. See `docs/tauri-security-model.md`.
- Mobile targets (Android/iOS) are out of scope for the Tauri client.

## Skills

Project skills in `.claude/skills/`:

- `velcode-branding`: renaming, user-facing branding, the branding scan
- `tauri-migration`: moving Electron features to `desktop-tauri`
- `free-tier-infra`: local and free-tier cloud infrastructure decisions
- `security-and-secrets`: secrets handling, scanning, Tauri permissions
- `verification`: what to run before claiming something works

## Key docs

`docs/audit-baseline.md`, `docs/package-rename-map.md`, `docs/branding.md`,
`docs/electron-to-tauri-map.md`, `docs/tauri-security-model.md`,
`docs/tauri-parity-checklist.md`, `docs/free-tier-architecture.md`,
`docs/database-decision.md`, `docs/cloud-costs-and-limits.md`, `docs/release-process.md`,
`deploy/README.md`. Index: `docs/README.md`.

Keep these documents true to the code: when a change affects behavior, configuration,
workflows or deployment, update the matching document in the same pull request.
`docs/index.html` and `docs/assets/` are the GitHub Pages website.
