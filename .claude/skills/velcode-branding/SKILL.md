---
name: velcode-branding
description: Use when renaming products, packages, domains, app IDs, icons or any user-facing text in Velcode, or when the branding scan fails.
---

# Velcode branding

## Purpose

Keep every user-facing surface branded as Velcode, consistently and configurably,
without touching legally required notices.

## Scope

In scope: product names, window titles, About dialogs, tray tooltips, installer and
executable names, app IDs, icons, i18n strings, package metadata, the `@velcode/*`
package scope, local hostnames (`velcode.local`), example URLs and email domains,
docs and screenshots, Docker image names built from this repo, updater URLs.

Out of scope (never change):
- `LICENSE`, `SOURCES_AND_LICENSES.md`, third-party license files.
- `Copyright © <year> Hardcore Engineering Inc.` headers and EPL-2.0 license headers.
- Third-party npm package names and Docker images that are not built from this repo.

## Safe workflow

1. Read `docs/branding.md` and `docs/package-rename-map.md`.
2. Run `node common/scripts/check-branding.js` to get the current findings.
3. For bulk renames, extend `common/scripts/velcode-rebrand.js` (idempotent, skips binaries,
   legal files and copyright lines) rather than hand-editing thousands of files.
4. Use configurable values instead of literals: `VELCODE_PRODUCT_NAME`, `VELCODE_APP_ID`,
   `VELCODE_PUBLIC_URL`, `VELCODE_LOCAL_DOMAIN`, `VELCODE_UPDATE_URL`, `VELCODE_SUPPORT_EMAIL`.
   Leave unknown production URLs empty or disabled; never invent a live domain.
5. If a package name changes, update every importer, `rush.json`, the pnpm lockfile,
   tsconfig paths, Dockerfiles, CI and docs in the same commit, and add a row to
   `docs/package-rename-map.md`.
6. Re-run the scan. Commit as `chore(branding): ...`.

## Files likely affected

`rush.json`, `common/config/rush/*`, `**/package.json`, `**/lang/*.json`,
`desktop/src/**`, `desktop-package/package.json`, `desktop-tauri/src-tauri/tauri.conf.json`,
`dev/docker-compose*.yaml`, `dev/prod/public/*.json`, `pods/**/Dockerfile`, `README.md`,
`docs/**`, icon assets under `desktop/public`, `desktop-package/src`, `desktop-tauri/src-tauri/icons`.

## Validation checklist

- [ ] `node common/scripts/check-branding.js` exits 0.
- [ ] No legal notice was modified: `git diff` shows no change to `LICENSE` or copyright lines.
- [ ] JSON manifests still parse; every `@velcode/*` import resolves to a package in `rush.json`.
- [ ] Rename map and branding guide updated.
- [ ] No secrets in the diff.

## Stop conditions

Stop and ask the repository owner when:
- a change would edit a license, NOTICE or copyright header;
- a production domain, support email or update URL is needed but not provided;
- a rename would touch a third-party package or an externally published image;
- the scan cannot pass without weakening its allowlist.

**Never expose or commit secrets** while doing branding work, including in example URLs,
screenshots or config samples.
