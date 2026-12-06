# Deploying Velcode

This folder documents deployment. **Nothing here creates infrastructure automatically**:
no cloud accounts, DNS records, OAuth apps or billing. Those are manual steps for the
repository owner.

Architecture and choices: [../docs/free-tier-architecture.md](../docs/free-tier-architecture.md).
Costs and limits: [../docs/cloud-costs-and-limits.md](../docs/cloud-costs-and-limits.md).
Database: [../docs/database-decision.md](../docs/database-decision.md).

## 1. Local (Mode A)

```bash
rush install
rush build
rush docker:min
rush docker:up:min
```

Add `127.0.0.1 velcode.local` to the hosts file and open <http://velcode.local:8087>.
Stop with `cd dev && docker compose -f docker-compose.yaml -f docker-compose.min.yaml down`.

## 2. Single server (Mode B)

Prerequisites (owner actions): a Linux VM with Docker, SSH by key, ports 80/443 open, and
a domain or subdomain pointing at the VM.

1. **Build images** on a build machine (or on the VM):
   ```bash
   rush docker:min
   ```
   For an ARM VM, build `linux/arm64` images (`docker buildx`) or build on the VM.
2. **Copy compose files** `dev/docker-compose.yaml` and `dev/docker-compose.min.yaml` to the VM.
3. **Create the server `.env`** from `../.env.example` on the VM only. Set
   `VELCODE_PUBLIC_URL`, generate a new `SERVER_SECRET` (for example
   `openssl rand -hex 32`), and replace every development default (`secret`,
   `minioadmin`). Change `velcode.local` URLs to the public HTTPS URL.
4. **Reverse proxy** with automatic TLS (for example Caddy) in front of `front`
   (8087) and the WebSocket endpoints. Do not publish the database, Redpanda or MinIO
   ports.
5. **Start**:
   ```bash
   docker compose -f docker-compose.yaml -f docker-compose.min.yaml up -d
   ```
6. **Verify**: sign up, create a workspace, upload a file, restart the stack, and check
   that data is still there.
7. **Backups**: schedule a database dump and a copy of the storage volume to another
   location; test a restore before inviting users.

## 3. Desktop client

- Tauri (Windows): `desktop-tauri/`. Installers are built by the `Desktop (Tauri)`
  workflow as unsigned MSI/NSIS artifacts. Point users at the server with
  `--server=https://<your-domain>` or build with `VELCODE_PUBLIC_URL` set.
- Auto-update is disabled until signing keys and an update feed exist
  (`docs/tauri-security-model.md`).

## Secrets

- Real values live only in the server's `.env` or a secret manager, never in git.
- CI secrets (future): `TAURI_SIGNING_PRIVATE_KEY`, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`,
  code-signing certificate. Add them in the repository settings only when releases are set up.
