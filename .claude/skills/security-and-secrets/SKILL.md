---
name: security-and-secrets
description: Use when handling credentials, environment files, signing keys, CI secrets, secret scanning, Tauri permissions, or reviewing a change for security impact in Velcode.
---

# Security and secrets

## Purpose

Prevent credential leaks and keep the desktop and backend attack surface small.

## Scope

`.env*` files, `.gitignore`, `.gitleaks.toml`, `.github/workflows/*`, signing and
updater keys, OAuth configuration, `desktop-tauri/src-tauri/capabilities/*`,
`desktop-tauri/src-tauri/tauri.conf.json` (CSP), Electron `webPreferences`.

## Safe workflow

1. **Never expose or commit secrets.** Do not print secret values in tool output, logs,
   commit messages, PR text or docs. Refer to secrets by variable name only.
2. Real values live in untracked `.env` files (ignored by `.gitignore`) or in CI secret
   stores. Only `.env.example` files are added, with empty or fake values.
   The tracked dev files listed in `.gitignore` may contain only local docker defaults.
3. Before every commit: `git diff --cached` review, then run gitleaks
   (`gitleaks protect --staged --config .gitleaks.toml` locally if installed; CI always runs it).
4. If a real secret is found in the tree or history: stop, tell the owner which file
   and variable (not the value), and recommend rotating it. Do not rewrite shared
   history yourself.
5. Tauri: grant the minimum capability set, scoped to named windows; keep
   `withGlobalTauri: false`, a strict CSP, no `shell:allow-execute`, no unscoped `fs`,
   no remote URL access to IPC. Document every grant in `docs/tauri-security-model.md`.
6. Electron (until removed): do not widen `nodeIntegration`, disable `contextIsolation`
   or add IPC channels that accept arbitrary paths or commands.

## Files likely affected

`.gitignore`, `.gitleaks.toml`, `.github/workflows/secret-scan.yml`, `**/.env.example`,
`desktop-tauri/src-tauri/capabilities/*.json`, `docs/tauri-security-model.md`, `SECURITY.md`.

## Validation checklist

- [ ] `git ls-files | grep -E '\.env($|\.)'` shows only `.env.example` files and the
      documented dev-default files.
- [ ] gitleaks reports no findings (CI `secret-scan` job green).
- [ ] No key, certificate or token material (`*.pem`, `*.key`, `*.p12`, `*.pfx`) added.
- [ ] Capability diff reviewed; no permission broadened without a documented reason.

## Stop conditions

Stop and ask when: a real credential is discovered; a task requires creating or
rotating credentials, OAuth apps or signing keys; a feature would need broader Tauri
permissions; or a CI change would expose secrets to pull requests from forks.
