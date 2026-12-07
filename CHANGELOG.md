# Changelog

All notable changes to Velcode are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Velcode branding across the web client, desktop clients, services, Docker images and docs.
- Centralized branding configuration (`VELCODE_*` variables, `.env.example`, `docs/branding.md`).
- Branding scan (`common/scripts/check-branding.js`) and workspace check (`common/scripts/check-workspace.js`).
- Tauri v2 desktop client foundation in `desktop-tauri/` (Windows first), with strict capabilities.
- Documentation: audit baseline, Electron-to-Tauri map, Tauri security model and parity checklist,
  free-tier architecture, database decision, cloud costs and limits, deployment notes.
- CI: formatting, type checks, tests, Tauri Windows build and secret scanning.

### Changed

- Internal package scope renamed to `@velcode/*` (see `docs/package-rename-map.md`).
- Local development hostname is `velcode.local`.
- `velcodelake`, `velcodepulse` and `stream` are built from source by Docker Compose.
- Electron auto-update is disabled until a signed Velcode update feed is configured.

### Removed

- Upstream CI workflows, publishing targets, update endpoints and OAuth app identifiers.
