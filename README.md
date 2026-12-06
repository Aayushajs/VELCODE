# Velcode

Velcode is a self-hostable collaboration platform: chat, project and task tracking,
documents, CRM, HR and recruiting, video meetings and more, in one workspace. It ships
as a web client, a desktop client and a set of Docker services you can run on your own
machine for free.

- **Web client:** Svelte + TypeScript, served by the `front` service.
- **Backend:** Node.js services (transactor, account, collaborator, fulltext, workspace,
  and more) plus small Rust and Go services, all run by Docker Compose.
- **Desktop:** an Electron client today (`desktop/`, `desktop-package/`) and a Tauri v2
  client in progress (`desktop-tauri/`, Windows first). See
  [docs/tauri-parity-checklist.md](docs/tauri-parity-checklist.md).

> Velcode contains modified components that originate from EPL-2.0 licensed source.
> See [SOURCES_AND_LICENSES.md](SOURCES_AND_LICENSES.md) and [LICENSE](LICENSE).

## Documentation

| Topic | Document |
|---|---|
| Architecture | [ARCHITECTURE_OVERVIEW.md](ARCHITECTURE_OVERVIEW.md) |
| Branding and configuration (`VELCODE_*`) | [docs/branding.md](docs/branding.md) |
| Package names | [docs/package-rename-map.md](docs/package-rename-map.md) |
| Free local and free-tier cloud setup | [docs/free-tier-architecture.md](docs/free-tier-architecture.md) |
| Database choice (CockroachDB, Postgres, Neon) | [docs/database-decision.md](docs/database-decision.md) |
| Cloud costs and limits | [docs/cloud-costs-and-limits.md](docs/cloud-costs-and-limits.md) |
| Deployment | [deploy/README.md](deploy/README.md) |
| Electron to Tauri migration | [docs/electron-to-tauri-map.md](docs/electron-to-tauri-map.md), [docs/tauri-security-model.md](docs/tauri-security-model.md) |
| Architecture decisions | [docs/adr/](docs/adr/README.md) |
| Backup and restore | [docs/guides/backup-restore.en.md](docs/guides/backup-restore.en.md) |
| Contributor and agent rules | [CLAUDE.md](CLAUDE.md) |

## Table of Contents

- [Pre-requisites](#pre-requisites)
- [Configuration](#configuration)
- [Fast start](#fast-start)
- [Installation](#installation)
- [Build and run](#build-and-run)
- [Run in development mode](#run-in-development-mode)
- [Desktop clients](#desktop-clients)
- [Update project structure and database](#update-project-structure-and-database)
- [Troubleshooting](#troubleshooting)
- [Build & Watch](#build--watch)
- [Tests](#tests)
- [Repository checks](#repository-checks)
- [Native Windows build](#native-windows-build)
- [WSL build guide](#wsl-build-guide)

## Pre-requisites

- [Node.js](https://nodejs.org/en/download/) 22 (see `.nvmrc`; run `nvm use` in the repo)
- [Docker](https://docs.docker.com/get-docker/) with [Docker Compose](https://docs.docker.com/compose/install/)
- [Rush](https://rushjs.io): `npm install -g @microsoft/rush`
- For the Tauri desktop client only: the [Rust stable toolchain](https://rustup.rs) and the
  [Tauri v2 prerequisites](https://v2.tauri.app/start/prerequisites/) (on Windows: WebView2
  and the MSVC build tools)

Check Docker:

```bash
docker --version
docker compose version
```

## Configuration

Copy the example environment file and adjust it. It contains no secrets; never commit
real values.

```bash
cp .env.example .env
```

All product-level values (`VELCODE_PRODUCT_NAME`, `VELCODE_APP_ID`, `VELCODE_PUBLIC_URL`,
`VELCODE_LOCAL_DOMAIN`, `VELCODE_UPDATE_URL`, `VELCODE_SUPPORT_EMAIL`) are described in
[docs/branding.md](docs/branding.md). Payment, AI, email, analytics and other third-party
integrations are disabled unless you configure them.

## Fast start

```bash
sh ./scripts/fast-start.sh
```

## Installation

You need Microsoft's [rush](https://rushjs.io) to install the application.

1. Install Rush globally using the command:

```bash
npm install -g @microsoft/rush
```

2. Navigate to the repository root and run the following commands:

```bash
rush install
rush build
```

Alternatively, you can just execute:

```bash
sh ./scripts/presetup-rush.sh
```

## Build and run

Development environment setup requires Docker to be installed on system.

Support is available for both amd64 and arm64 containers on Linux and macOS.

```bash
cd ./dev/
rush build    # Will build all the required packages.
# rush rebuild  # could be used to omit build cache.
rush bundle   # Will prepare bundles.
rush package  # Will build all webpack packages.
rush validate # Will validate all sources with typescript and generate d.ts files required for ts-node execution.
rush svelte-check # Optional. svelte files validation using svelte-check.
rush docker:build   # Will build Docker containers for all applications in the local Docker environment.
rush docker:up # Will set up all the containers
```

Be aware `rush docker:build` will automatically execute all required phases like build, bundle, package.

The service images build `FROM velcode/base*` images. Build those once before the first `rush docker:build`:

```bash
sh ./dev/base-image/build.sh
```

`velcodelake`, `velcodepulse` and `stream` are built from their sources in `foundations/` by Docker Compose. The optional `velcodekvs` and `velcodegun` services use prebuilt third-party images; create their local tags with `sh ./pods/external/bin/build.sh`.

> **Note:** For resource-constrained machines, you can use the minified variants `rush docker:min` and `rush docker:up:min` to build and run only the required services (excludes velcodepulse, redis, process, backup, rating, preview, link-preview, elastic, fulltext, payment, stats, print, sign, velcodegun, velcodekvs).

Alternatively, you can just execute:

```bash
sh ./scripts/build.sh
```

Docker volumes are created for CockroachDB, Elasticsearch and the MinIO-compatible object storage. CockroachDB is the default database; see [docs/database-decision.md](docs/database-decision.md) for plain Postgres.

Add the following lines to your hosts file:

- **macOS / Linux:** `/etc/hosts`
- **Windows:** `C:\Windows\System32\drivers\etc\hosts`

```plain
127.0.0.1 velcode.local
::1 velcode.local
```

Accessing the URL <http://velcode.local:8087> will lead you to the app in development mode.

Limitations:

- Local installation does not support sending emails, thus disabling functionalities such as password recovery and email notifications.

## Run in development mode

Development mode allows for live reloading and a smoother development process.

```bash
cd dev/prod
rush validate
rushx dev-server
```

Then go to <http://localhost:8080>

Select "Sign up" on the right panel and click the "Sign up with password" link at the bottom. Enter the new user's credentials, then proceed to create a workspace for them.

## Desktop clients

Electron (current):

```bash
cd desktop
rushx dev        # run against http://velcode.local:8087
cd ../desktop-package
rushx dist-local # unsigned local installers in desktop-package/deploy
```

Tauri v2 (in progress, Windows first; needs Rust):

```bash
cd desktop-tauri
npm install
npm run tauri dev
npm run tauri build   # MSI and NSIS installers
```

Auto-update is disabled until `VELCODE_UPDATE_URL` points to a signed Velcode update feed.

## Update project structure and database

If the project's structure is updated, it may be necessary to relink and rebuild the projects.

```bash
rush update
rush build
```

## Troubleshooting

If a build fails, but the code is correct, try to delete the [build cache](https://rushjs.io/pages/maintainer/build_cache/) and retry.

```bash
# from the project root
rm -rf common/temp/build-cache
```

## Build & Watch

For development purpose `rush build:watch` action could be used.

It includes build and validate phases in watch mode.

## Tests

### Unit tests

```bash
rush test # To execute all tests

rushx test # For individual test execution inside a package directory
```

### UI tests

```bash
cd ./tests
rush build
rush bundle
rush docker:build
## creates test Docker containers and sets up test database
./prepare.sh
## runs UI tests
rushx uitest
```

To execute tests in the development environment, please follow these steps:

```bash
cd ./tests
./create-local.sh ## use ./restore-local.sh if you only want to restore the workspace to a predefined initial state for sanity.
cd ./sanity
rushx dev-uitest # To execute all tests against the development environment.
rushx dev-debug -g 'pattern' # To execute tests in debug mode with only the matching test pattern.
```

## Repository checks

```bash
node common/scripts/check-workspace.js   # every @velcode/* dependency and import resolves
node common/scripts/check-branding.js    # no leftover upstream branding outside legal notices
```

## Native Windows build

The repository can be built and run directly on Windows, without WSL. Build and run scripts are written in bash; on Windows they are executed with Git Bash through `common/scripts/bash.js`, so no extra setup is needed beyond the usual prerequisites:

- [Git for Windows](https://git-scm.com/download/win) (it provides Git Bash). If it is installed in a non-standard location and `git` is not on `PATH`, set `GIT_BASH` to the full path of `bash.exe`, e.g. `C:\Program Files\Git\bin\bash.exe`.
- Node.js, Rush and Docker Desktop as described in [Pre-requisites](#pre-requisites).

Run `rush` and `rushx` commands from any shell (PowerShell, cmd or Git Bash).

Notes for contributors:

- Do not put bash syntax (`$(...)`, `rm -rf`, `cp`, `|| true`, `>/dev/null`, single quotes) directly into `package.json` scripts: Windows runs them with `cmd.exe`. Put such a command into the `bashScripts` section of the same `package.json` and call it as `node <path-to-root>/common/scripts/bash.js --script <name>`.
- Call `.sh` files as `node <path-to-root>/common/scripts/bash.js <path-to-script>.sh [args]`, not directly.
- `.sh` files are always checked out with LF line endings (see `.gitattributes`).
- On Windows the wrapper disables Git Bash path conversion (`MSYS_NO_PATHCONV=1`), so arguments such as `UPLOAD_URL=/files` are passed as is.

## WSL build guide

This guide describes the nuances of building and running the application from source code located on your NTFS drive, which is accessible from both Windows and WSL.

### Prerequisites

#### Disk Space Requirements

Ensure you have sufficient disk space available:
- A fully deployed local application in clean Docker will consume slightly more than **35 GB** of WSL virtual disk space
- The application folder after build (sources + artifacts) will occupy **4.5 GB**

If there's insufficient space on your system drive (usually `C:\`), you can change the virtual disk location in Docker Settings → Resources → Advanced.

#### Docker WSL Integration

Make sure Docker is accessible from WSL:

1. Go to Docker Settings → Resources → Advanced → WSL Integration
2. Select the distribution where you'll be building and running the application
3. Verify integration works by running this command in WSL:
   ```bash
   docker run hello-world
   ```

### Common Issues and Solutions

#### Git Line Endings on Windows

Windows Git often automatically replaces line endings. Since most build scripts are `.sh` files, ensure your Windows checkout doesn't break them.

**Solution options:**
- Checkout from WSL instead of Windows
- Configure Git on Windows to disable auto-replacement:
  ```bash
  git config --global core.autocrlf false
  ```
  This disables auto-replacement for all repositories on your machine.

#### Elevated Privileges in WSL

Some commands in the instructions require elevated privileges when working in WSL. If you're using Ubuntu distribution, prefix commands with `sudo`:

```bash
sudo npm install -g @microsoft/rush
```

#### WSL Configuration

If the source code is located on a Windows NTFS drive, then edit the `/etc/wsl.conf` file in WSL (e.g., `sudo nano /etc/wsl.conf`) and add the following content if it doesn't exist:

```ini
[automount]
enabled = true
root = /mnt/
options = "metadata,umask=22,fmask=11"

[interop]
appendWindowsPath = false
```

However, we recommend storing the repository on a WSL disk, as this dramatically improves build and maintenance operations.

### Running the Application

After these preparations, the build instructions should work without issues.

#### Port Conflicts

When starting the application (`rush docker:up`), some network ports in Windows might be occupied. You can fix port mapping in the `\dev\docker-compose.yaml` file.

**Important:** Depending on which port you change, you'll need to:
1. Find what's using that port
2. Update the new address in the corresponding service configuration

## License

Velcode is distributed under the Eclipse Public License 2.0 ([LICENSE](LICENSE)). It contains modified EPL-2.0-origin components whose original copyright notices are preserved in the source files; see [SOURCES_AND_LICENSES.md](SOURCES_AND_LICENSES.md).
