# Velcode documentation

Start with the [project README](../README.md) for an overview and quick start. This folder
holds the detailed documents, grouped by what you want to do.

## Run and deploy

| Document | Read it when you want to |
|---|---|
| [../deploy/README.md](../deploy/README.md) | Deploy Velcode locally or on a free server, and see what is needed |
| [free-tier-architecture.md](free-tier-architecture.md) | Understand the local and free-tier cloud topologies |
| [cloud-costs-and-limits.md](cloud-costs-and-limits.md) | Check resource needs, free-tier limits and what would cost money |
| [database-decision.md](database-decision.md) | Choose between CockroachDB, PostgreSQL and Neon |
| [guides/backup-restore.en.md](guides/backup-restore.en.md) | Back up and restore a workspace |
| [disableFeatures.md](disableFeatures.md) | Turn individual modules off |

## Build and release

| Document | Read it when you want to |
|---|---|
| [release-process.md](release-process.md) | Understand branches, versions, releases, packages, the changelog and the website |
| [branding.md](branding.md) | Change product name, URLs or other `VELCODE_*` settings |
| [package-rename-map.md](package-rename-map.md) | Map an old package or folder name to its current name |
| [../CHANGELOG.md](../CHANGELOG.md) | See what changed in each version |

## Desktop

| Document | Read it when you want to |
|---|---|
| [tauri-parity-checklist.md](tauri-parity-checklist.md) | See which desktop features work in the Tauri client and how they are accepted |
| [electron-to-tauri-map.md](electron-to-tauri-map.md) | Port an Electron feature to Tauri |
| [tauri-security-model.md](tauri-security-model.md) | Review desktop permissions, CSP and the signed-update design |
| [../desktop-tauri/README.md](../desktop-tauri/README.md) | Build and run the Tauri client |

## Architecture and decisions

| Document | Read it when you want to |
|---|---|
| [../ARCHITECTURE_OVERVIEW.md](../ARCHITECTURE_OVERVIEW.md) | Understand services, data flow and the plugin model |
| [adr/README.md](adr/README.md) | Read the architecture decision records |
| [audit-baseline.md](audit-baseline.md) | See the state of the code base when Velcode started |

## Contributing and security

| Document | Read it when you want to |
|---|---|
| [../CLAUDE.md](../CLAUDE.md) | Follow the repository rules for contributors and automation |
| [../SECURITY.md](../SECURITY.md) | Report a vulnerability |
| [../SOURCES_AND_LICENSES.md](../SOURCES_AND_LICENSES.md) | Check licenses and attributions |

## Website

`index.html` and `assets/` in this folder are the project website, served by GitHub Pages at
<https://aayushajs.github.io/VELCODE/>. See [release-process.md](release-process.md#website).
