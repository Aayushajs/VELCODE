<div align="center">

<img src="docs/assets/velcode-hero.png" alt="Velcode: Everything App for your Teams" width="100%" />

<br />
<br />

<h3>One workspace for projects, documents, chat, meetings, CRM and HR</h3>

Real-time collaboration on a single data model. Self-hosted, open source, with web and
native desktop clients.

<br />

[![Latest release](https://img.shields.io/github/v/release/Aayushajs/VELCODE?style=for-the-badge&color=7C5CFF&label=release)](https://github.com/Aayushajs/VELCODE/releases)
[![License: EPL-2.0](https://img.shields.io/badge/license-EPL--2.0-5B4CF5?style=for-the-badge)](LICENSE)
[![Node.js 22](https://img.shields.io/badge/node-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](.nvmrc)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
<br />
[![Svelte](https://img.shields.io/badge/Svelte-4-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)](https://svelte.dev/)
[![Tauri v2](https://img.shields.io/badge/desktop-Tauri%20v2-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)](desktop-tauri/)
[![Rust](https://img.shields.io/badge/Rust-services-B7410E?style=for-the-badge&logo=rust&logoColor=white)](foundations/)
[![Docker](https://img.shields.io/badge/run-Docker%20Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](dev/docker-compose.yaml)

<br />

[Website](https://aayushajs.github.io/VELCODE/) ·
[Overview](#overview) ·
[Features](#features) ·
[Architecture](#architecture) ·
[Getting started](#getting-started) ·
[Desktop](#desktop-clients) ·
[Releases](#releases-and-versioning) ·
[Packages](#container-packages) ·
[Deployment](#deployment) ·
[Contributing](#contributing)

</div>

---

## Table of contents

- [Overview](#overview)
- [Highlights](#highlights)
- [Features](#features)
- [Architecture](#architecture)
  - [System overview](#system-overview)
  - [How a change travels](#how-a-change-travels)
  - [Plugin model](#plugin-model)
  - [Services and ports](#services-and-ports)
  - [Codebase at a glance](#codebase-at-a-glance)
- [Tech stack](#tech-stack)
- [Repository layout](#repository-layout)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Desktop clients](#desktop-clients)
- [Releases and versioning](#releases-and-versioning)
- [Container packages](#container-packages)
- [Deployment](#deployment)
- [Security](#security)
- [Quality and CI](#quality-and-ci)
- [Developer guide](#developer-guide)
- [Troubleshooting and FAQ](#troubleshooting-and-faq)
- [Roadmap](#roadmap)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Most teams spread their work across a tracker, a wiki, a chat app, a meeting tool, a CRM
and an HR system. Each has its own login, search, notifications and permissions, and the
links between them break as soon as something moves.

Velcode puts all of it in **one workspace with one data model**. An issue, the document
that specifies it, the chat thread that discusses it, the meeting that decided it and the
customer who asked for it are linked records in the same database. Search covers all of
them, permissions apply to all of them, and every change reaches every open client in real
time.

Velcode runs on your own machine or server with Docker Compose, so your data stays on your
infrastructure. It ships as a web application and as native desktop apps.

## Highlights

| Capability | What it means |
|---|---|
| **Real-time by default** | Every change is broadcast over WebSocket by the transactor. Documents are co-edited with live presence and cursors. No refresh, no sync conflicts. |
| **One data model** | Issues, documents, messages, contacts and candidates are typed records with relations, so cross-linking and search work everywhere. |
| **Modular** | More than 60 feature plugins. Each one adds its own model, UI, server logic and translations, and can be enabled per workspace. |
| **Self-hosted** | A single `docker compose` command starts the whole stack on a laptop or a small server. |
| **Native desktop** | A new Tauri v2 client for Windows with tray, notifications, deep links, downloads and a strict permission model, next to the existing Electron client. |
| **Multilingual** | The interface ships in 14 languages, including English, German, French, Spanish, Portuguese, Russian, Japanese, Korean and Chinese. |
| **Secure by design** | No secrets in the repository, secret scanning in CI, deny-by-default desktop capabilities and a signed-update design. |
| **Free to run** | Free local mode and a documented free-tier cloud setup. No paid service is required. |

## Features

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

### Work management

- **Tracker.** Issues with sub-issues, priorities, labels, estimates and relations;
  projects, components and milestones; saved views as list, board or timeline.
- **Boards and tasks.** Kanban boards, task templates and configurable processes with
  states and automation.
- **Time.** Planning, time reports and work logs linked to issues.
- **Test management.** Test cases, suites and test runs connected to the tracker.

### Knowledge

- **Documents.** Collaborative rich-text editing with mentions, embeds, comments and
  version history.
- **Controlled documents.** Review and approval workflows, versions and training for
  regulated teams.
- **Drive.** Files and folders with previews, shared in the same workspace.
- **Templates.** Reusable document, message and issue templates.

### Communication

- **Chat.** Channels, direct messages and threads, attached to any record.
- **Inbox.** One place for notifications, mentions and updates across all modules.
- **Meetings.** Video meetings and recordings inside the workspace.
- **Integrations.** Mail, Gmail and Telegram connectors and a GitHub sync service.

### Business

- **CRM.** Leads, customers, funnels and activity history.
- **Recruiting.** Vacancies, candidates, applications and interview pipelines.
- **HR.** Departments, team structure, requests and time off.
- **Products and inventory.** Catalogues, variants and stock.

### Platform

- **Search.** Full-text search over every module.
- **AI assistant.** Optional assistant and bot services, disabled until configured.
- **Import and export.** Workspace import tools and data export.
- **Administration.** Workspace settings, roles and permissions, invitations, backups.

| Area | Plugins |
|---|---|
| Work management | Tracker, Board, Task, Process, Time, Test management |
| Knowledge | Document, Controlled documents, Drive, Templates, Text editor, Print |
| Communication | Chat (chunter), Inbox, Notifications, Meetings (love), Recorder, Mail, Gmail, Telegram |
| Business | Lead (CRM), Recruit, HR, Products, Inventory, Survey, Questions, Training |
| Platform | Workbench, Contacts, Settings, Activity, Attachments, Tags, Views, Analytics, AI assistant, Export |

## Architecture

Velcode is a TypeScript platform. Clients talk to a small set of Node.js services. Data
lives in a PostgreSQL-protocol database, an S3-compatible object store and a Kafka-API
event queue. A few performance-sensitive services are written in Rust and Go.

### System overview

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
        LAKE["velcodelake<br/>Rust · storage"]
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

| Service | Role |
|---|---|
| `front` | Serves the web application, its configuration and branding |
| `account` | Sign-up, login, tokens, workspace membership |
| `workspace` | Creates workspaces and runs model upgrades |
| `transactor` | Holds the live data model, applies transactions, broadcasts changes |
| `collaborator` | Real-time co-editing of rich text (Y.js / Hocuspocus) |
| `fulltext` | Consumes events and maintains the search index |
| `velcodepulse` | Shared "whiteboard" for presence, typing and cursor events (REST and WebSocket) |
| `velcodelake` | Storage service for workspace data |
| `stream` | Media upload (TUS), recording and transcoding |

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

### Plugin model

Every feature is built from the same five kinds of packages. Adding a feature means adding
these packages, not changing the core.

```mermaid
flowchart LR
    M["models/tracker<br/>data model: classes,<br/>attributes, relations"] --> P["plugins/tracker<br/>public API and ids"]
    P --> R["plugins/tracker-resources<br/>Svelte UI components"]
    P --> A["plugins/tracker-assets<br/>icons and 14 languages"]
    P --> SP["server-plugins/tracker(-resources)<br/>triggers and server logic"]
    R --> W["workbench<br/>loads plugins on demand"]
```

| Package kind | Folder | Contains |
|---|---|---|
| Model | `models/<feature>` | Classes, mixins, attributes and default data |
| Plugin API | `plugins/<feature>` | Typed identifiers other plugins can depend on |
| Resources | `plugins/<feature>-resources` | Svelte components, actions and views |
| Assets | `plugins/<feature>-assets` | Icons and translations |
| Server plugin | `server-plugins/<feature>*` | Triggers that run on the server when data changes |

### Services and ports

Default ports of the local development stack (`dev/docker-compose.yaml`):

| Service | Port | Service | Port |
|---|---|---|---|
| front (web app) | **8087** | account | 3000 |
| transactor | 3332 | collaborator | 3078 |
| fulltext | 4702 | datalake | 4030 |
| stream | 1080 | velcodepulse | 8099 |
| velcodelake | 8096 | preview | 4040 |
| CockroachDB SQL / console | 26257 / 8089 | MinIO API / console | 9000 / 9001 |
| Redpanda (Kafka API) | 19092 | Redpanda console | 8000 |
| Elasticsearch | 9200 | Jaeger tracing | 16686 |

### Codebase at a glance

Counted from `rush.json` and tracked source files.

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
%%{init: {"theme": "base", "themeVariables": {"pie1": "#7C5CFF", "pie2": "#22B8CF", "pie3": "#A78BFA", "pie4": "#34D399", "pieStrokeColor": "#0B0B14", "pieOuterStrokeColor": "#0B0B14", "pieTitleTextSize": "20px", "pieSectionTextColor": "#FFFFFF", "pieLegendTextColor": "#8B8BA7", "pieTitleTextColor": "#A78BFA"}}}%%
pie showData
    title Source files by language
    "TypeScript (.ts)" : 2927
    "Svelte (.svelte)" : 2552
    "Rust (.rs)" : 43
    "Go (.go)" : 35
```

## Tech stack

| Layer | Technology |
|---|---|
| UI | Svelte 4, TypeScript (strict), webpack 5 |
| Real-time | WebSocket transactor, Y.js co-editing (Hocuspocus), presence service in Rust |
| Backend | Node.js 22 services, plugin architecture |
| Data | CockroachDB (default) or PostgreSQL, MinIO / S3, Redpanda (Kafka API), Elasticsearch |
| Native services | Rust (`velcodelake`, `velcodepulse`), Go (`stream`) |
| Desktop | Tauri v2 + Rust (Windows first), Electron (legacy, kept until parity) |
| Monorepo | Rush 5 + pnpm 10, phased builds, build cache |
| Quality | ESLint, Prettier, svelte-check, Jest, cargo clippy |
| Delivery | Docker Compose, GitHub Actions, GitHub Releases, GitHub Packages (GHCR), gitleaks |

## Repository layout

```text
.
├── foundations/        Core libraries (core, platform, server, net, communication)
│                       and the Rust/Go services (velcodelake, velcodepulse, stream)
├── packages/           Shared UI and client libraries
├── plugins/            Feature plugins (*-resources = UI, *-assets = icons and strings)
├── models/             Data model definitions
├── server/             Server runtime packages (account, collaborator, ...)
├── server-plugins/     Server-side triggers per feature
├── pods/, services/    Deployable services (GitHub, mail, Telegram, AI, media, ...)
├── dev/                Local environment: docker compose files, dev web client, tools
├── desktop/            Electron client (legacy)
├── desktop-package/    Electron packaging
├── desktop-tauri/      Tauri v2 desktop client (Windows first)
├── deploy/             Deployment guide (no infrastructure is created automatically)
├── docs/               Architecture, branding, migration, security and infra decisions
└── common/             Rush configuration and repository scripts
```

## Getting started

### Pre-requisites

| Tool | Version | Needed for |
|---|---|---|
| [Node.js](https://nodejs.org/en/download/) | 22 (see `.nvmrc`) | everything |
| [Rush](https://rushjs.io) | `npm install -g @microsoft/rush` | building |
| [Docker](https://docs.docker.com/get-docker/) with Compose | recent | running the services |
| [Rust stable](https://rustup.rs) and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) | stable | the Tauri desktop client only |

Hardware: 16 GB RAM recommended (the minimal stack runs on about 8 GB) and 35 GB of free
disk for images and volumes.

```bash
docker --version && docker compose version
```

### 1. Install and build

```bash
rush install
rush build
```

Or run `sh ./scripts/presetup-rush.sh`. For a one-shot setup, `sh ./scripts/fast-start.sh`.

### 2. Start the services

```bash
# once: base images used by the service images
sh ./dev/base-image/build.sh

# minimal set (recommended on 8 to 16 GB RAM)
rush docker:min
rush docker:up:min

# or the full set
rush docker:build
rush docker:up
```

The minimal set leaves out preview, link-preview, search, redis, stats, payment, billing,
print, sign, presence, backup and rating services. Add them later as needed.

### 3. Open the app

Add the local domain to your hosts file
(`/etc/hosts` on macOS and Linux, `C:\Windows\System32\drivers\etc\hosts` on Windows):

```plain
127.0.0.1 velcode.local
::1 velcode.local
```

Open **<http://velcode.local:8087>**, choose **Sign up**, then **Sign up with password**,
and create your first workspace.

> [!NOTE]
> Local mode does not send email, so password recovery and email notifications are off.

## Configuration

```bash
cp .env.example .env
```

`.env.example` contains no secrets. Never commit real values.

| Variable | Purpose | Default |
|---|---|---|
| `VELCODE_PRODUCT_NAME` | Product name in titles and emails | `Velcode` |
| `VELCODE_APP_ID` | Desktop application id | `com.velcode.desktop` |
| `VELCODE_PUBLIC_URL` | Public URL of your server; desktop default server | `https://velcode.example` |
| `VELCODE_LOCAL_DOMAIN` | Local development domain | `velcode.local` |
| `VELCODE_UPDATE_URL` | Signed desktop update feed (updates stay off until set) | empty |
| `VELCODE_SUPPORT_EMAIL` | Support contact shown to users | empty |
| `SERVER_SECRET` | Token signing secret, generate a long random value per server | empty |
| `DB_URL` | Database connection (`postgresql://...`) | local CockroachDB |
| `STORAGE_CONFIG` | Object storage (MinIO or S3) | local MinIO |

Payment, AI, email, analytics and other third-party integrations stay disabled until you
configure them. Full reference: [docs/branding.md](docs/branding.md) and
[.env.example](.env.example).

## Desktop clients

Velcode has two desktop clients that load the same desktop UI. The new Tauri client
replaces the Electron one feature by feature.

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
| IPC surface | about 40 open channels | **15 typed commands**, allowlisted per window |
| DevTools | always available | debug builds only |
| Update signatures | not verified | **mandatory** (when enabled) |
| Installers | NSIS | **MSI and NSIS** (per user, no admin) |
| Platforms | Windows, macOS, Linux | Windows first; Android and iOS are out of scope |

**Feature status** (MVP items in [docs/tauri-parity-checklist.md](docs/tauri-parity-checklist.md)):

| Feature | Status |
|---|---|
| Window, server selection, login and session | implemented, awaiting Windows acceptance test |
| Menus and keyboard shortcuts | implemented, awaiting Windows acceptance test |
| Tray, minimize to tray, unread badge | implemented, awaiting Windows acceptance test |
| Native notifications, taskbar attention | implemented, awaiting Windows acceptance test |
| File picker, downloads, clipboard | implemented, awaiting Windows acceptance test |
| Deep links (`velcode://`) and login callback | implemented, awaiting Windows acceptance test |
| Screen sharing (standard picker) | implemented, awaiting Windows acceptance test |
| MSI and NSIS packaging | implemented, built by the release workflow |
| Taskbar overlay badge, notification click, cookie files | pending |
| Signed auto-update | pending (needs signing key and feed) |

```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#7C5CFF", "pie2": "#94A3B8", "pieStrokeColor": "#0B0B14", "pieOuterStrokeColor": "#0B0B14", "pieTitleTextSize": "20px", "pieSectionTextColor": "#FFFFFF", "pieLegendTextColor": "#8B8BA7", "pieTitleTextColor": "#A78BFA"}}}%%
pie showData
    title Tauri MVP parity (17 items)
    "Implemented, awaiting Windows test" : 13
    "Pending" : 4
```

Run and build:

```bash
# Electron
cd desktop && rushx dev                 # against http://velcode.local:8087
cd ../desktop-package && rushx dist-local

# Tauri (needs Rust)
cd desktop-tauri
npm install
npm test                                # bridge contract and capability tests
npm run tauri dev
npm run tauri build                     # MSI and NSIS installers
```

Point the desktop app at a server with `--server=https://your-server` or the
`VELCODE_PUBLIC_URL` variable. Security model and the signed-updater design:
[docs/tauri-security-model.md](docs/tauri-security-model.md). API mapping:
[docs/electron-to-tauri-map.md](docs/electron-to-tauri-map.md).

## Releases and versioning

Velcode follows [Semantic Versioning](https://semver.org) and
[Conventional Commits](https://www.conventionalcommits.org). Releases are fully automatic.

```mermaid
gitGraph
    commit id: "baseline"
    branch dev
    checkout dev
    commit id: "feat: ..."
    commit id: "fix: ..."
    checkout main
    merge dev id: "merge" tag: "v0.1.0"
    checkout dev
    commit id: "feat: next"
    checkout main
    merge dev tag: "v0.2.0"
```

1. Work lands on **`dev`** through pull requests. CI runs on every push.
2. `dev` is reviewed and merged into **`main`**.
3. CI runs on `main`. When it passes, the **Release** workflow:
   - computes the next version from the commits since the last tag (`cliff.toml`):
     `feat:` raises the minor version, `fix:` the patch version, and the first release is `v0.1.0`;
   - writes release notes grouped into Features, Bug Fixes, Documentation and more;
   - builds the Windows installers with that version and attaches them to the release;
   - publishes the container images to GitHub Packages;
   - publishes the GitHub Release and marks it as latest.

If there are no `feat:` or `fix:` commits since the last tag, nothing is released. A
release can also be started by hand from the Actions tab (**Release → Run workflow**),
optionally with an explicit version.

Downloads: [github.com/Aayushajs/VELCODE/releases](https://github.com/Aayushajs/VELCODE/releases).
Full details, manual releases and the changelog: [docs/release-process.md](docs/release-process.md).

## Container packages

Each release publishes Docker images for every Velcode service to GitHub Packages
(`ghcr.io/aayushajs/velcode-<service>`), tagged with the release version and `latest`.
They appear under **Packages** on the repository page.

| Group | Images |
|---|---|
| Core | `velcode-front`, `velcode-account`, `velcode-transactor`, `velcode-workspace`, `velcode-collaborator`, `velcode-fulltext` |
| Storage and media | `velcode-datalake`, `velcode-lake`, `velcode-stream`, `velcode-preview`, `velcode-print` |
| Real-time and events | `velcode-pulse`, `velcode-events-processor`, `velcode-stats` |
| Integrations | `velcode-github`, `velcode-gmail`, `velcode-telegram-bot`, `velcode-calendar`, `velcode-ai-bot`, and more |
| Operations | `velcode-backup-api`, `velcode-export`, `velcode-analytics-collector` |

```bash
docker pull ghcr.io/aayushajs/velcode-transactor:latest
docker pull ghcr.io/aayushajs/velcode-front:latest
```

The full list for a release is on the [Packages page](https://github.com/Aayushajs?tab=packages&repo_name=VELCODE).
Images are built by the Release workflow with `rush docker:build`; the same command builds
them locally (see [Getting started](#getting-started)).

## Deployment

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
| A · Local | free | [deploy/README.md](deploy/README.md#1-local-mode-a) |
| B · Single server | free on an always-free VM | [docs/free-tier-architecture.md](docs/free-tier-architecture.md) |

Database options (CockroachDB, Postgres, Neon) and their trade-offs are in
[docs/database-decision.md](docs/database-decision.md); limits and costs in
[docs/cloud-costs-and-limits.md](docs/cloud-costs-and-limits.md).

> [!IMPORTANT]
> Nothing in this repository creates cloud resources, DNS records, OAuth apps or billing.
> Those are deliberate, manual steps.

## Security

- **No secrets in git.** Real values live in untracked `.env` files or CI secret stores;
  `.env.example` documents names only.
- **Secret scanning.** gitleaks scans the full history on every push (`.gitleaks.toml`).
- **Desktop least privilege.** No shell, filesystem or HTTP plugins; capabilities scoped to
  the main window; no IPC for remote origins; Content Security Policy; DevTools only in
  debug builds.
- **External links.** Only `http`, `https` and `mailto` open outside the app.
- **Updates.** Desktop auto-update stays off until a signing key, a feed and a
  code-signing certificate exist.

Found a vulnerability? Report it privately as described in [SECURITY.md](SECURITY.md), not
in a public issue.

## Quality and CI

| Workflow | Trigger | What it does |
|---|---|---|
| **CI** | push and pull request on `dev` and `main` | workspace consistency, branding scan, `rush install/build/validate`, svelte-check, format check, unit tests |
| **Desktop (Tauri)** | changes in `desktop-tauri/` | bridge typecheck and tests, `cargo fmt`, `clippy -D warnings`, `cargo test`, MSI/NSIS build |
| **Secret scan** | push and pull request | gitleaks over the full history |
| **Release** | CI success on `main`, or manual | version, notes, installers, service images, GitHub Release |
| **Pages** | push to `main` | GitHub Pages serves the website from `docs/index.html` |

Fast checks to run locally before a pull request:

```bash
node common/scripts/check-workspace.js   # every @velcode/* dependency and import resolves
node common/scripts/check-branding.js    # product naming is consistent
rush validate -t <package>               # typecheck one package and its dependencies
```

## Developer guide

### Development mode with live reload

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
rush svelte-check   # Svelte validation
rush build:watch    # build and validate in watch mode
rush format         # format and lint-fix all projects
```

`rush docker:build` runs all required phases. `velcodelake`, `velcodepulse` and `stream`
are built from their sources in `foundations/` by Docker Compose. The optional
`velcodekvs` and `velcodegun` services use prebuilt third-party images; create their local
tags with `sh ./pods/external/bin/build.sh`.

### After structure changes

```bash
rush update
rush build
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

</details>

## Troubleshooting and FAQ

**A build fails although the code is correct.** Clear the
[build cache](https://rushjs.io/pages/maintainer/build_cache/) and build again:

```bash
rm -rf common/temp/build-cache
```

**`rush docker:up` reports a busy port.** Change the mapping in `dev/docker-compose.yaml`
and update the matching service URL. See [Services and ports](#services-and-ports).

**The app does not open at `velcode.local`.** Check the hosts file entries and that the
`front` container is running: `docker compose -f dev/docker-compose.yaml ps front`.

**Can I use plain PostgreSQL or Neon instead of CockroachDB?** Yes for the core platform,
with the communication API disabled. See [docs/database-decision.md](docs/database-decision.md).

**Is there a mobile app?** No. The web app works in mobile browsers; native Android and iOS
clients are out of scope.

**Why does Windows warn about the installer?** The installers are not code-signed yet.
Code signing is planned once a certificate is available.

## Roadmap

- [x] Unified `@velcode/*` package scope and product branding
- [x] Tauri v2 client: window, menus, tray, notifications, downloads, deep links, MSI/NSIS
- [x] CI with build, typecheck, tests, Tauri Windows build and secret scanning
- [x] Automatic semantic versioning, GitHub Releases and container packages
- [x] Free local mode and free-tier deployment guide
- [ ] Windows acceptance tests for every Tauri MVP item
- [ ] Signed desktop updates and code-signed installers
- [ ] Taskbar badge, notification click navigation and jump list in Tauri
- [ ] Full PostgreSQL support (communication and billing SQL)
- [ ] Retire the Electron client after parity

## Documentation

| Topic | Document |
|---|---|
| Documentation index | [docs/README.md](docs/README.md) |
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
| Release process | [docs/release-process.md](docs/release-process.md) |
| Changelog | [CHANGELOG.md](CHANGELOG.md) · [GitHub Releases](https://github.com/Aayushajs/VELCODE/releases) |
| Contributor and agent rules | [CLAUDE.md](CLAUDE.md) |

## Contributing

1. Branch from **`dev`** and open pull requests against `dev`. `main` only receives
   reviewed merges from `dev`.
2. Use conventional commit prefixes (`feat:`, `fix:`, `docs:`, `refactor:`, `ci:`,
   `chore:`). They decide the next version and the release notes.
3. Keep commits small and focused; run the [fast checks](#quality-and-ci) and the targeted
   build for the packages you changed.
4. Never commit secrets. Use `.env` locally and document new variables in `.env.example`.
5. Keep legal notices intact (see [License](#license)).

## License

Velcode is distributed under the **Eclipse Public License 2.0** ([LICENSE](LICENSE)). It
contains modified EPL-2.0-origin components whose original copyright notices are preserved
in the source files; see [SOURCES_AND_LICENSES.md](SOURCES_AND_LICENSES.md).

<div align="center">
<br />
<sub>Built with TypeScript, Svelte, Rust and Tauri.</sub>
</div>
