<div align="center">

<img src="docs/assets/velcode-banner.svg" alt="Velcode: the all-in-one workspace for modern teams" width="100%" />

<br />

**Projects, documents, chat, meetings, CRM and HR in one real-time workspace.**
**Self-hosted, open source, with web and native desktop clients.**

<br />

[![License: EPL-2.0](https://img.shields.io/badge/license-EPL--2.0-7C5CFF?style=for-the-badge)](LICENSE)
[![Node.js 22](https://img.shields.io/badge/node-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](.nvmrc)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Svelte](https://img.shields.io/badge/Svelte-4-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)](https://svelte.dev/)
<br />
[![Tauri v2](https://img.shields.io/badge/desktop-Tauri%20v2-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)](desktop-tauri/)
[![Rust](https://img.shields.io/badge/Rust-services-B7410E?style=for-the-badge&logo=rust&logoColor=white)](foundations/)
[![Rush monorepo](https://img.shields.io/badge/monorepo-Rush%20%2B%20pnpm-5B4CF5?style=for-the-badge)](rush.json)
[![Docker](https://img.shields.io/badge/run-Docker%20Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](dev/docker-compose.yaml)

<br />

[**Quick start**](#-quick-start) ·
[**Architecture**](#-architecture) ·
[**Desktop**](#-desktop-clients) ·
[**Deploy**](#-deployment) ·
[**Docs**](#-documentation) ·
[**Contributing**](#-contributing)

</div>

---

## ✨ Why Velcode

Most teams juggle a tracker, a wiki, a chat app, a meeting tool and a CRM, each with its
own login, search and notifications. Velcode puts them in **one workspace with one data
model**, so an issue, the document that specifies it, the chat thread that discusses it
and the meeting that decided it are linked and searchable together, and every change shows
up for everyone in real time.

| | |
|---|---|
| ⚡ **Real-time by default** | Every change is pushed over WebSocket by the transactor; documents are edited together, with live presence and cursors. |
| 🧩 **Modular** | 60+ feature plugins on a shared model, so you enable what your team needs. |
| 🏠 **Self-hosted** | Runs on your laptop or a single server with Docker Compose. Your data stays on your infrastructure. |
| 🖥️ **Native desktop** | A new Tauri v2 client (Windows first) with tray, notifications, deep links and strict IPC permissions. |
| 🔐 **Secure by design** | No secrets in the repo, secret scanning in CI, deny-by-default desktop capabilities, signed-update design. |
| 💸 **Free to run** | Free local mode, and a documented free-tier cloud MVP. No paid service is required. |

## 🧭 Product modules

```mermaid
mindmap
  root((Velcode))
    Work
      Tracker
        Issues and milestones
        Projects and components
      Boards
      Tasks and processes
      Time tracking
      Test management
    Knowledge
      Documents
      Controlled documents
      Drive and files
      Templates
    Communication
      Chat and channels
      Inbox and notifications
      Video meetings
      Mail, Gmail and Telegram
    Business
      CRM and leads
      Recruiting
      HR and team
      Products and inventory
    Platform
      Real-time sync
      Full-text search
      AI assistant
      Import and export
```

| Area | Modules (plugins) |
|---|---|
| **Work management** | Tracker, Board, Task, Process, Time, Test management |
| **Knowledge** | Document, Controlled documents, Drive, Templates, Text editor, Print |
| **Communication** | Chat (chunter), Inbox, Notifications, Meetings (love), Recorder, Mail, Gmail, Telegram |
| **Business** | Lead (CRM), Recruit, HR, Products, Inventory, Survey, Questions, Training |
| **Platform** | Workbench, Contacts, Settings, Activity, Attachments, Tags, Views, Analytics, AI assistant, Export |

## 🏗️ Architecture

Velcode is a TypeScript platform. Clients talk to a small set of Node.js services. Data
lives in a PostgreSQL-protocol database, an S3-compatible object store and a Kafka-API
event queue. A few performance-sensitive services are written in Rust and Go.

```mermaid
flowchart LR
    subgraph C["Clients"]
        direction TB
        WEB["Web app<br/>Svelte + TypeScript"]
        TAURI["Desktop<br/>Tauri v2 (Windows)"]
        ELECTRON["Desktop<br/>Electron (legacy)"]
    end

    subgraph E["Edge"]
        FRONT["front<br/>app bundle + config"]
    end

    subgraph S["Core services · Node.js"]
        direction TB
        ACC["account<br/>login, workspaces"]
        WSV["workspace<br/>create, upgrade"]
        TX["transactor<br/>real-time model"]
        COL["collaborator<br/>co-editing (Y.js)"]
        FT["fulltext<br/>indexing"]
    end

    subgraph N["Native services"]
        direction TB
        LAKE["velcodelake<br/>Rust"]
        PULSE["velcodepulse<br/>Rust · presence"]
        STREAM["stream<br/>Go · media"]
    end

    subgraph D["Data"]
        direction TB
        DB[("CockroachDB<br/>or Postgres")]
        S3[("MinIO / S3<br/>datalake")]
        Q{{"Redpanda<br/>Kafka API"}}
        ES[("Elasticsearch")]
    end

    C -- "HTTPS" --> E
    C -- "HTTPS · WebSocket" --> S
    C -. "presence" .-> PULSE

    ACC --> DB
    WSV --> DB
    TX --> DB
    TX --> Q
    COL --> S3
    TX --> S3
    Q --> FT
    FT --> ES
    STREAM --> S3
    LAKE --> S3
```

### How a change travels

```mermaid
sequenceDiagram
    autonumber
    actor U as User
    participant UI as Client (web / desktop)
    participant A as account
    participant T as transactor
    participant DB as Database
    participant K as Event queue
    participant F as fulltext
    participant O as Other clients

    U->>UI: Sign in
    UI->>A: Credentials
    A-->>UI: Token + workspace list
    UI->>T: Open WebSocket (token)
    T-->>UI: Model snapshot
    U->>UI: Edit an issue
    UI->>T: Transaction
    T->>DB: Persist
    T-->>O: Broadcast update
    T->>K: Publish event
    K->>F: Index for search
```

### Codebase at a glance

Counted from `rush.json` and tracked source files on the `dev` branch.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#7C5CFF", "pie2": "#22B8CF", "pie3": "#A78BFA", "pie4": "#34D399", "pie5": "#F472B6", "pie6": "#FBBF24", "pie7": "#60A5FA", "pie8": "#F97316", "pie9": "#94A3B8", "pieStrokeColor": "#0B0B14", "pieOuterStrokeColor": "#0B0B14", "pieTitleTextSize": "20px", "pieSectionTextColor": "#FFFFFF", "pieLegendTextColor": "#8B8BA7", "pieTitleTextColor": "#A78BFA"}}}%%
pie showData
    title Rush projects by area (481)
    "plugins" : 190
    "models" : 94
    "server-plugins" : 63
    "foundations" : 50
    "services" : 33
    "packages" : 16
    "pods" : 13
    "server" : 10
    "dev, tests, desktop" : 12
```

```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#7C5CFF", "pie2": "#22B8CF", "pie3": "#A78BFA", "pie4": "#34D399", "pie5": "#F472B6", "pie6": "#FBBF24", "pie7": "#60A5FA", "pie8": "#F97316", "pie9": "#94A3B8", "pieStrokeColor": "#0B0B14", "pieOuterStrokeColor": "#0B0B14", "pieTitleTextSize": "20px", "pieSectionTextColor": "#FFFFFF", "pieLegendTextColor": "#8B8BA7", "pieTitleTextColor": "#A78BFA"}}}%%
pie showData
    title Source files by language
    "TypeScript (.ts)" : 2927
    "Svelte (.svelte)" : 2552
    "Rust (.rs)" : 43
    "Go (.go)" : 35
```

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| UI | Svelte 4, TypeScript (strict), webpack 5 |
| Real-time | WebSocket transactor, Y.js co-editing (Hocuspocus), presence service in Rust |
| Backend | Node.js 22 services, plugin architecture, ESLint + Prettier |
| Data | CockroachDB (default) or PostgreSQL, MinIO / S3, Redpanda (Kafka API), Elasticsearch |
| Native services | Rust (`velcodelake`, `velcodepulse`), Go (`stream`) |
| Desktop | Tauri v2 + Rust (new, Windows first), Electron (legacy, kept until parity) |
| Monorepo | Rush 5 + pnpm 10, phased builds, build cache |
| Delivery | Docker Compose, GitHub Actions, gitleaks |

## 📁 Repository layout

```text
.
├── foundations/        Core libraries (core, platform, server, net, communication) + Rust/Go services
├── packages/           Shared UI and client libraries
├── plugins/            Feature plugins (*-resources are the UI implementations)
├── models/             Data model definitions
├── server/             Server runtime packages (account, collaborator, ...)
├── server-plugins/     Server-side plugin logic
├── pods/  services/    Deployable services (GitHub, mail, Telegram, AI, media, ...)
├── dev/                Local environment: docker compose files, dev web client, tools
├── desktop/            Electron client (legacy)
├── desktop-package/    Electron packaging
├── desktop-tauri/      Tauri v2 desktop client (Windows first)
├── deploy/             Deployment guide (no infrastructure is created automatically)
├── docs/               Architecture, branding, migration, security and infra decisions
└── common/             Rush config and repository scripts
```

## 🚀 Quick start

### Pre-requisites

| Tool | Version | Needed for |
|---|---|---|
| [Node.js](https://nodejs.org/en/download/) | 22 (see `.nvmrc`) | everything |
| [Rush](https://rushjs.io) | `npm install -g @microsoft/rush` | building |
| [Docker](https://docs.docker.com/get-docker/) + Compose | recent | running services |
| [Rust stable](https://rustup.rs) + [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) | stable | Tauri desktop client only |

```bash
docker --version && docker compose version
```

### 1 · Install and build

```bash
rush install
rush build
```

Or run `sh ./scripts/presetup-rush.sh`.

### 2 · Start the services

```bash
# once: base images used by the service images
sh ./dev/base-image/build.sh

# minimal set (recommended on 8–16 GB RAM)
rush docker:min
rush docker:up:min

# or everything
rush docker:build
rush docker:up
```

### 3 · Open the app

Add Velcode's local domain to your hosts file
(`/etc/hosts` on macOS/Linux, `C:\Windows\System32\drivers\etc\hosts` on Windows):

```plain
127.0.0.1 velcode.local
::1 velcode.local
```

Open **<http://velcode.local:8087>**, choose **Sign up**, then **Sign up with password**,
and create your first workspace.

> [!NOTE]
> Local mode does not send email, so password recovery and email notifications are off.

## ⚙️ Configuration

```bash
cp .env.example .env
```

`.env.example` contains no secrets. Never commit real values. Product-level settings:

| Variable | Purpose | Default |
|---|---|---|
| `VELCODE_PRODUCT_NAME` | Product name in titles and emails | `Velcode` |
| `VELCODE_APP_ID` | Desktop application id | `com.velcode.desktop` |
| `VELCODE_PUBLIC_URL` | Public URL of your server; desktop default | `https://velcode.example` |
| `VELCODE_LOCAL_DOMAIN` | Local development domain | `velcode.local` |
| `VELCODE_UPDATE_URL` | Signed desktop update feed (updates stay off until set) | empty |
| `VELCODE_SUPPORT_EMAIL` | Support contact shown to users | empty |

Payment, AI, email, analytics and other third-party integrations stay disabled until you
configure them. Details: [docs/branding.md](docs/branding.md).

## 🖥️ Desktop clients

```mermaid
flowchart LR
    UI["Velcode desktop UI<br/>(same bundle as Electron)"] -->|"window.electron"| BR["Bridge<br/>src/bridge.ts"]
    BR -->|"invoke · 15 typed commands"| RS["Rust core<br/>src-tauri/src"]
    RS --> OS["Windows<br/>tray · notifications · menus<br/>deep links · downloads"]
    CAP["capabilities/main.json<br/>main window only · allowlist"] -. "guards" .-> BR
```

| | Electron (legacy) | Tauri v2 (new) |
|---|---|---|
| Location | `desktop/`, `desktop-package/` | `desktop-tauri/` |
| Node.js in the page | yes (`nodeIntegration`) | **no** |
| IPC surface | ~40 open channels | **15 typed commands**, allowlisted per window |
| Update signatures | not verified | **mandatory** (when enabled) |
| Installers | NSIS | **MSI + NSIS** (per-user, no admin) |
| Platforms | Windows, macOS, Linux | Windows first; Android/iOS out of scope |

**Migration progress** (MVP items in [docs/tauri-parity-checklist.md](docs/tauri-parity-checklist.md)):

```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#7C5CFF", "pie2": "#22B8CF", "pie3": "#A78BFA", "pie4": "#34D399", "pie5": "#F472B6", "pie6": "#FBBF24", "pie7": "#60A5FA", "pie8": "#F97316", "pie9": "#94A3B8", "pieStrokeColor": "#0B0B14", "pieOuterStrokeColor": "#0B0B14", "pieTitleTextSize": "20px", "pieSectionTextColor": "#FFFFFF", "pieLegendTextColor": "#8B8BA7", "pieTitleTextColor": "#A78BFA"}}}%%
pie showData
    title Tauri MVP parity (17 items)
    "Implemented, awaiting Windows test" : 13
    "Pending" : 4
```

Run them:

```bash
# Electron
cd desktop && rushx dev                 # against http://velcode.local:8087
cd ../desktop-package && rushx dist-local

# Tauri (needs Rust)
cd desktop-tauri
npm install
npm test                                # bridge contract + capability tests
npm run tauri dev
npm run tauri build                     # MSI and NSIS installers
```

Security model and signed updater design: [docs/tauri-security-model.md](docs/tauri-security-model.md).
API mapping: [docs/electron-to-tauri-map.md](docs/electron-to-tauri-map.md).

## ☁️ Deployment

```mermaid
flowchart TB
    subgraph A["Mode A · Local (free)"]
        LA["Your machine<br/>docker compose (min or full)"]
    end
    subgraph B["Mode B · Free-tier cloud MVP"]
        direction LR
        PX["Reverse proxy<br/>TLS (Let's Encrypt)"] --> VM["Single VM<br/>front · account · workspace<br/>transactor · collaborator"]
        VM --> DBB[("CockroachDB<br/>on VM or managed")]
        VM --> OBJ[("MinIO or<br/>S3-compatible")]
    end
    A -- "same compose files" --> B
```

| Mode | Cost | Guide |
|---|---|---|
| **A · Local** | free | [deploy/README.md](deploy/README.md#1-local-mode-a) |
| **B · Single server** | free on an always-free VM | [docs/free-tier-architecture.md](docs/free-tier-architecture.md) |

Database options (CockroachDB, Postgres, Neon) and their trade-offs:
[docs/database-decision.md](docs/database-decision.md). Limits:
[docs/cloud-costs-and-limits.md](docs/cloud-costs-and-limits.md).

> [!IMPORTANT]
> Nothing in this repository creates cloud resources, DNS records, OAuth apps or billing.
> Those are deliberate, manual steps.

## 🔐 Security

- **No secrets in git.** Real values live in untracked `.env` files or CI secret stores;
  `.env.example` documents names only.
- **Secret scanning.** gitleaks runs over the full history in CI (`.gitleaks.toml`).
- **Desktop least privilege.** No shell, filesystem or HTTP plugins; capabilities scoped to
  the main window; no remote-origin IPC; CSP enabled; DevTools only in debug builds.
- **Updates.** Desktop auto-update stays off until a signing key, a feed and a code-signing
  certificate exist.

Found a vulnerability? Report it privately as described in [SECURITY.md](SECURITY.md), not in a public issue.

## 🧪 Quality and CI

| Workflow | What it checks |
|---|---|
| `CI` | workspace consistency, branding scan, `rush install/build/validate`, svelte-check, format, unit tests |
| `Desktop (Tauri)` | bridge typecheck and tests, `cargo fmt`, `clippy -D warnings`, `cargo test`, MSI/NSIS build |
| `Secret scan` | gitleaks over the full history |

Run the fast checks locally:

```bash
node common/scripts/check-workspace.js   # every @velcode/* dependency and import resolves
node common/scripts/check-branding.js    # product naming is consistent
rush validate -t <package>               # typecheck one package and its deps
```

## 🗺️ Roadmap

- [x] Unified `@velcode/*` package scope and product branding
- [x] Tauri v2 client: window, menus, tray, notifications, downloads, deep links, MSI/NSIS
- [x] CI with build, typecheck, tests, Tauri Windows build and secret scanning
- [x] Free local mode and free-tier deployment guide
- [ ] Windows acceptance tests for every Tauri MVP item
- [ ] Signed desktop updates and code-signed installers
- [ ] Taskbar badge, notification click navigation, jump list in Tauri
- [ ] Full PostgreSQL support (communication and billing SQL)
- [ ] Retire the Electron client after parity

## 📚 Documentation

| Topic | Document |
|---|---|
| Architecture | [ARCHITECTURE_OVERVIEW.md](ARCHITECTURE_OVERVIEW.md) |
| Architecture decisions | [docs/adr/](docs/adr/README.md) |
| Branding and configuration (`VELCODE_*`) | [docs/branding.md](docs/branding.md) |
| Package names | [docs/package-rename-map.md](docs/package-rename-map.md) |
| Free local and free-tier cloud setup | [docs/free-tier-architecture.md](docs/free-tier-architecture.md) |
| Database choice | [docs/database-decision.md](docs/database-decision.md) |
| Cloud costs and limits | [docs/cloud-costs-and-limits.md](docs/cloud-costs-and-limits.md) |
| Deployment | [deploy/README.md](deploy/README.md) |
| Electron to Tauri | [docs/electron-to-tauri-map.md](docs/electron-to-tauri-map.md) · [docs/tauri-security-model.md](docs/tauri-security-model.md) · [docs/tauri-parity-checklist.md](docs/tauri-parity-checklist.md) |
| Backup and restore | [docs/guides/backup-restore.en.md](docs/guides/backup-restore.en.md) |
| Contributor and agent rules | [CLAUDE.md](CLAUDE.md) |

## 🛠️ Developer guide

### Development mode (live reload)

```bash
cd dev/prod
rush validate
rushx dev-server
```

Open <http://localhost:8080>.

### Build phases

```bash
rush build          # build all packages
rush rebuild        # build without cache
rush bundle         # prepare bundles
rush package        # webpack packages
rush validate       # typecheck and generate .d.ts for ts-node
rush svelte-check   # optional Svelte validation
rush build:watch    # build + validate in watch mode
```

`rush docker:build` runs all required phases. `velcodelake`, `velcodepulse` and `stream`
are built from their sources in `foundations/` by Docker Compose. The optional
`velcodekvs` and `velcodegun` services use prebuilt third-party images; create their local
tags with `sh ./pods/external/bin/build.sh`.

Docker volumes are created for CockroachDB, Elasticsearch and MinIO.

### After structure changes

```bash
rush update
rush build
```

### Troubleshooting

If a build fails although the code is correct, clear the
[build cache](https://rushjs.io/pages/maintainer/build_cache/):

```bash
rm -rf common/temp/build-cache
```

### Tests

```bash
rush test        # all unit tests
rushx test       # inside one package
```

UI tests:

```bash
cd ./tests
rush build && rush bundle && rush docker:build
./prepare.sh          # test containers and database
rushx uitest
```

Against the development environment:

```bash
cd ./tests
./create-local.sh     # or ./restore-local.sh to reset the sanity workspace
cd ./sanity
rushx dev-uitest
rushx dev-debug -g 'pattern'
```

<details>
<summary><b>Native Windows build</b></summary>

<br />

The repository builds and runs directly on Windows without WSL. Bash scripts run through
Git Bash via `common/scripts/bash.js`.

- [Git for Windows](https://git-scm.com/download/win) provides Git Bash. If `git` is not on
  `PATH`, set `GIT_BASH` to the full path of `bash.exe`, for example
  `C:\Program Files\Git\bin\bash.exe`.
- Node.js, Rush and Docker Desktop as in [Pre-requisites](#pre-requisites).

Run `rush` and `rushx` from any shell (PowerShell, cmd or Git Bash).

Notes for contributors:

- Do not put bash syntax (`$(...)`, `rm -rf`, `cp`, `|| true`, `>/dev/null`, single quotes)
  in `package.json` scripts: Windows runs them with `cmd.exe`. Put such a command in the
  `bashScripts` section of the same `package.json` and call it as
  `node <path-to-root>/common/scripts/bash.js --script <name>`.
- Call `.sh` files as `node <path-to-root>/common/scripts/bash.js <path-to-script>.sh [args]`.
- `.sh` files are always checked out with LF line endings (see `.gitattributes`).
- The wrapper sets `MSYS_NO_PATHCONV=1`, so arguments such as `UPLOAD_URL=/files` pass as is.

</details>

<details>
<summary><b>WSL build guide</b></summary>

<br />

**Disk space.** A full local deployment uses a little over **35 GB** of WSL virtual disk;
the source tree after build takes about **4.5 GB**. If the system drive is short on space,
move the virtual disk in Docker Settings → Resources → Advanced.

**Docker integration.** Docker Settings → Resources → WSL Integration → enable your
distribution, then check with `docker run hello-world`.

**Line endings.** Check out from WSL, or disable auto-conversion on Windows:

```bash
git config --global core.autocrlf false
```

**Privileges.** On Ubuntu, global installs need `sudo`:

```bash
sudo npm install -g @microsoft/rush
```

**Sources on an NTFS drive.** Add to `/etc/wsl.conf`:

```ini
[automount]
enabled = true
root = /mnt/
options = "metadata,umask=22,fmask=11"

[interop]
appendWindowsPath = false
```

Keeping the repository on the WSL disk is much faster.

**Port conflicts.** If `rush docker:up` reports a busy port, change the mapping in
`dev/docker-compose.yaml` and update the matching service URL.

</details>

## 🤝 Contributing

1. Branch from `dev`; open pull requests against `dev`. `main` receives reviewed merges.
2. Keep commits small with conventional prefixes (`feat:`, `fix:`, `docs:`, `refactor:`, `ci:`).
3. Run the [quick checks](#-quality-and-ci) and the targeted build for the packages you changed.
4. Never commit secrets; use `.env` locally and document new variables in `.env.example`.
5. Keep legal notices intact (see below).

## 📄 License

Velcode is distributed under the **Eclipse Public License 2.0** ([LICENSE](LICENSE)). It
contains modified EPL-2.0-origin components whose original copyright notices are preserved
in the source files; see [SOURCES_AND_LICENSES.md](SOURCES_AND_LICENSES.md).

<div align="center">
<br />
<sub>Built with TypeScript, Svelte, Rust and Tauri.</sub>
</div>
