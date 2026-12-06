# Audit baseline

Snapshot of the imported source taken before any Velcode change (commit
`chore: import EPL-2.0 platform source as Velcode baseline`). Later commits rebrand and
extend it; this file records the starting point. Identifiers are quoted as they
appeared in the baseline.

## 1. Repository state at import

| Item | Finding |
|---|---|
| Git | The source arrived as a plain directory with no `.git`. A fresh repository was created on branch `feat/velcode-tauri-foundation`, with no upstream remote or history |
| Remote | `github.com/Aayushajs/VELCODE` (empty at import) |
| Size | ~237 MB, ~10.7k tracked files, 507 `package.json` files, 483 Rush projects |
| Tooling | Rush 5.158.1, pnpm 10.15.1, Node 22 (`.nvmrc`), TypeScript 5.9, Svelte, webpack; Rust (2 services), Go (stream) |
| `.gitignore` issues fixed | `CLAUDE.md` was ignored; a bare `deploy` rule hid a root `deploy/`; `.env` files were not ignored |
| Existing agent rules | `AGENTS.md`: do not run builds automatically; ask the user to verify manually |
| License | `LICENSE` (EPL-2.0); per-file `Copyright © ... Hardcore Engineering Inc.` headers in ~4,400 files; extra `LICENSE` files in `foundations/core`, `foundations/net`, `foundations/server`, `foundations/hulypulse` |

## 2. Imported modules

All source comes from the upstream EPL-2.0 platform. Top-level areas:

| Area | Contents |
|---|---|
| `foundations/core`, `foundations/server`, `foundations/net`, `foundations/communication`, `foundations/utils` | Core libraries (each was a nested Rush repo upstream; packages are wired into the root `rush.json`) |
| `foundations/hulylake` | Rust (actix-web, tokio-postgres, S3) blob/patch storage service |
| `foundations/hulypulse` | Rust (actix-web, Redis) presence/pub-sub service with Rego policy auth |
| `foundations/stream` | Go 1.24 TUS upload and HLS transcoding service |
| `packages/`, `plugins/`, `models/` | UI libraries, feature plugins, data models |
| `server/`, `server-plugins/`, `pods/`, `services/` | Backend libraries, deployable pods and integration services |
| `dev/` | Docker Compose environments, dev web client (`dev/prod`), tools, base images |
| `desktop/`, `desktop-package/`, `qms-desktop-package/` | Electron 38 client and two electron-builder packages ("Huly", "TraceX") |
| `tests/`, `qms-tests/`, `ws-tests/` | Playwright UI and sanity suites |
| `templates/` | Rush/webpack package templates |

Package scope: 497 internal packages under `@hcengineering/*`. **No external
`@hcengineering/*` dependency exists**: every referenced package is in this repository,
so the whole scope can be renamed.

## 3. Electron-specific features

Electron 38.2.2 main process in `desktop/src/main`, preload bridge `window.electron`
in `desktop/src/ui/preload.ts`, packaged by electron-builder 25.

| Feature | Source | Notes |
|---|---|---|
| Main window, saved bounds, custom Windows title bar | `start.ts`, `titleBarMenu.ts` | `frame:false` on Windows with an HTML title bar |
| Loads bundled UI from `file://`, remote `config.json` and `branding.json` | `start.ts`, `preload.ts`, `config.ts` | `FRONT_URL` from store, packed config, `.env`, CLI `--server` |
| Single instance, Windows jump list, `--jump-to-*` args | `start.ts`, `windowsSpecificSetup.ts` | |
| Tray with unread badge, minimize-to-tray | `tray.ts`, `trayUtils.ts` | Hardcoded `'Huly'` title |
| Badge counts (dock, taskbar overlay) | `start.ts` (`electron-windows-badge`) | |
| Native notifications with click-to-navigate | `start.ts`, `ui/notifications.ts` | |
| Menus: native (mac/Linux), HTML (Windows); Ctrl+W via `globalShortcut` | `standardMenu.ts`, `customMenu.ts` | |
| Find in page (BrowserView overlay) | `findInPage.ts`, `findInPageOverlayHost.ts` | `BrowserView` is deprecated |
| Downloads progress | `start.ts` `will-download` | No save dialog; Electron default path |
| Auth: OAuth redirect intercept, cookie `SameSite` rewrite, HttpOnly front cookie | `start.ts` | Needed because the origin is `file://` |
| Screen share picker (`desktopCapturer` + `chromeMediaSource`) | `start.ts`, `ui/screenShare.ts` | Chromium-only |
| Media permissions | `permissions.ts` | All granted on Windows/Linux |
| Auto-launch at login | `osIntegration.ts` | |
| Auto-update (`electron-updater`, generic feed `https://dist.huly.io`, forced) | `start.ts`, `updater.ts` | `verifyUpdateCodeSignature:false` |
| Deep links | IPC stubs only | **Not implemented**: no protocol registration |
| Backup IPC | `preload.ts` | **Dead code**: no main-side handler |
| webPreferences | all windows | `nodeIntegration:true`, `sandbox:false`, `contextIsolation` default true, DevTools always on |

The complete API and IPC inventory is in `docs/electron-to-tauri-map.md`.

## 4. Branding identifiers found

Counts exclude `node_modules` and the root `changelog.md`.

| Identifier | Files | Occurrences | Kind |
|---|---|---|---|
| `@hcengineering/` | 6,411 | 33,474 | Package scope |
| `Hardcore Engineering` | 4,423 | 4,427 | Almost all copyright headers (legal, kept) plus package `author` fields |
| `hardcoreeng/` | 125 | 452 | Docker Hub namespace |
| `huly` / `Huly` / `HULY` | ~600 | ~4,300 | Product name, CSS class prefix `huly*`, services `hulylake`/`hulypulse`/`hulykvs`/`hulygun`, env prefix `HULY_`, HTTP headers `huly-*`, i18n strings |
| `huly.local` | 64 | 522 | Local dev hostname |
| `huly.io`, `huly.app`, `dist.huly.io`, `*.hc.engineering` | ~80 | ~230 | Public URLs, update feed, examples |
| `github.com/hcengineering/*` | ~40 | ~240 | Repository URLs; Go module path `github.com/hcengineering/stream`; Rust git dependency `hulyrs` |
| `TraceX`, `tracex` | 22 | 98 | Second upstream product (QMS desktop package, branding) |
| App IDs | | | `hc.hcengineering.Huly`, `app.huly.TraceX` |
| Session partition | | | `persist:huly` |
| Public GitHub OAuth client IDs | 5 | | Upstream GitHub apps in `dev/prod/public/config*.json` (not secrets, must be replaced) |
| Paths | 210 | | e.g. `foundations/hulylake`, `plugins/huly-mail*`, `models/huly-mail`, `packages/hulypulse-client`, `dev/prod/public/huly/` |

## 5. External services and environment variables

Local dev (`dev/docker-compose.yaml`, env `dev/.env`):

| Service | Image | Default on |
|---|---|---|
| CockroachDB v24.3 | `cockroachdb/cockroach` | **Yes (default DB)** |
| Postgres 16 | `postgres:16` (`docker-compose.pg.yaml`) | Opt-in; disables the communication API |
| MongoDB 7 | legacy compose, tests, ai-bot, telegram | No (deprecated) |
| MinIO-compatible S3 | `pgsty/silo` | Yes |
| Redpanda (Kafka) | `redpandadata/redpanda` | Yes |
| Elasticsearch 7.14 | `elasticsearch` | `full` profile |
| Redis 8 | `redis` | `full` profile (hulypulse only) |
| Jaeger / OTLP | `jaegertracing/all-in-one` | Yes |
| rekoni, collaborator, datalake, stream, hulylake, hulypulse | built from this repo | Yes |
| hulykvs, hulygun, caldav, schedule | **external images, source not in repo** | `full` profile |

Optional third-party integrations (all off unless env vars are set): OpenAI, Deepgram,
Datalab (AI bot, translate); Stripe and Polar (payment); Telegram; GitHub App;
Google/GitHub/OIDC login; Gmail and Google Calendar; SMTP and AWS SES; LiveKit;
PostHog; MaxMind GeoLite2 (bundled `.mmdb`, 61 MB); Web Push VAPID; Intercom.

Secret-like variables (names only): `SERVER_SECRET`, `SECRET`, `MAIL_AUTH_TOKEN`,
`*_CLIENT_SECRET`, `PRIVATE_KEY`, `WEBHOOK_SECRET`, `OPENAI_API_KEY`, `DEEPGRAM_API_KEY`,
`DATALAB_API_KEY`, `STRIPE_API_KEY`, `STRIPE_WEBHOOK_SECRET`, `POLAR_ACCESS_TOKEN`,
`POLAR_WEBHOOK_SECRET`, `TELEGRAM_API_HASH`, `BOT_TOKEN`, `LIVEKIT_API_SECRET`,
`SMTP_PASSWORD`, `SES_SECRET_KEY`, `PUSH_PRIVATE_KEY`, `CERTIFICATE_PASSWORD`,
`POSTHOG_API_KEY`, `HULY_TOKEN_SECRET`, `HULY_REDIS_PASSWORD`, `AWS_SECRET_ACCESS_KEY`,
`MINIO_SECRET_KEY`, `S3_SECRET_KEY`, `Credentials` (Google OAuth JSON).

### Secrets check

- No real production secret found. Tracked `.env` files hold only local docker
  defaults (`minioadmin`, `postgres:postgres`, `secret`) and test JWTs signed with the dev secret.
- `services/sign/pod-sign/debug/certificate.p12` is a debug signing certificate mounted by
  dev compose. Treat it as public test material; never use it in production.
- Weak code defaults: GitHub `WEBHOOK_SECRET='secret'`, ai-bot `PASSWORD='password'`,
  hulylake/hulypulse `token_secret="secret"`. Production deployments must override them.

## 6. CI at import

`.github/workflows/main.yml` (build, svelte-check, format, test, 4 UI suites, Docker
build/push to Docker Hub `hardcoreeng`, signed Electron builds uploaded to Cloudflare R2,
npm publish), `baseimage.yaml`, `publish-npm.yml`, disabled `integrations._yml`, plus
sub-repo workflows under `foundations/*/.github`. All depend on upstream secrets and
registries (`DOCKER_ACCESS_TOKEN`, Apple signing, `R2_*`, `NPM_TOKEN`) and cannot run in
this repository. They are replaced by Velcode workflows.

## 7. Database compatibility (summary)

- Account service: chooses Mongo for `mongodb://`, otherwise Postgres, and detects
  CockroachDB vs Postgres with `SELECT version()`. Plain Postgres is supported.
- Transactor and server Postgres adapter: standard Postgres SQL only.
- **CockroachDB-only**: `foundations/communication/packages/cockroach/src/init.ts`
  (`unique_rowid()`), `services/billing` (`STRING(255)`, `UPSERT INTO`), `dev/tool/src/db.ts`
  (rejects `postgres://`). Details in `docs/database-decision.md`.

## 8. Build and deployment risks

1. **Scale of the rename.** About 6,400 files reference the package scope. The rename is
   scripted and consistent, but it is only proven by `rush install` + `rush build`, which
   the owner has to run.
2. **Docker images.** Pod Dockerfiles build `FROM hardcoreeng/base*`. After the rename,
   base images must be built locally first (`dev/base-image/build.sh`).
3. **External images without source** (`hulykvs`, `hulygun`, caldav, schedule) are pulled
   from upstream registries and expect the `HULY_*` env names.
4. **Rust git dependency** `hulyrs` is fetched from the upstream GitHub repository at build time.
5. **No Rust toolchain on the dev machine at import**: Tauri and Rust services are
   verified in CI (Windows runner) until Rust is installed locally.
6. **Large binaries**: GeoLite2 `.mmdb` (61 MB) triggers GitHub's large-file warning;
   MaxMind license terms apply.
7. **Updater**: Electron forced updates against `dist.huly.io` with signature verification
   off. Must be disabled until Velcode has its own signed feed.
8. **Security posture of Electron**: `nodeIntegration:true`, `sandbox:false`, DevTools in
   production, all media permissions granted on Windows.
9. **CockroachDB default**: a Neon or plain-Postgres cloud deployment needs the
   communication API disabled or its schema ported.
