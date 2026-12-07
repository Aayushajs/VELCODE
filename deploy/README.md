# Deploying Velcode

How to run Velcode for real users at no cost. **Nothing in this repository creates
infrastructure automatically**: cloud accounts, DNS records, OAuth apps and billing are
manual steps for the repository owner.

Background: [../docs/free-tier-architecture.md](../docs/free-tier-architecture.md) ·
limits: [../docs/cloud-costs-and-limits.md](../docs/cloud-costs-and-limits.md) ·
database: [../docs/database-decision.md](../docs/database-decision.md).

## What you need

| # | Item | Free option | Who provides it | Status |
|---|---|---|---|---|
| 1 | A server with 4+ vCPU and 16+ GB RAM, 100 GB disk | Oracle Cloud **Always Free** Ampere A1 VM (up to 4 OCPU, 24 GB RAM, 200 GB disk) | Owner creates the account (a card is required for identity verification; Always Free resources are not charged) | needed |
| 2 | A domain name pointing at the server | Free subdomain from [DuckDNS](https://www.duckdns.org) (for example `velcode.duckdns.org`), or your own domain | Owner | needed |
| 3 | HTTPS certificate | Let's Encrypt, issued automatically by Caddy | automatic | ready once 1 and 2 exist |
| 4 | Service images | Built on the server (`rush docker:build`) or pulled from GitHub Packages after a release | repository | images on GitHub Packages need GitHub Actions running |
| 5 | Database | CockroachDB in a container on the same server | repository | ready |
| 6 | File storage | MinIO in a container on the same server | repository | ready |
| 7 | Production compose and reverse proxy configuration | `deploy/` (single domain, TLS, no development secrets) | repository | in progress, see below |
| 8 | Email for invitations and password reset (optional) | Free SMTP relay tier (for example Brevo) | Owner | optional |
| 9 | Backups (strongly recommended) | Oracle Always Free object storage (20 GB) or another free bucket | Owner | optional |

Total cost with these choices: **0** per month. A paid domain (about one year's fee) is
the only optional expense.

## Mode A: local (free, no accounts)

```bash
rush install
rush build
sh ./dev/base-image/build.sh   # local base images, once
rush docker:min                # build the minimal set of service images
rush docker:up:min             # start them
```

Add `127.0.0.1 velcode.local` to the hosts file and open <http://velcode.local:8087>.
Stop with `cd dev && docker compose -f docker-compose.yaml -f docker-compose.min.yaml down`.

The development compose files contain fixed development values (`SERVER_SECRET=secret`,
`minioadmin`, `velcode.local` URLs written into each service). They are safe only on a
local machine and **must not** be exposed to the internet.

## Mode B: one free server on the internet

### Owner steps (accounts)

1. Create an Oracle Cloud account and choose a home region with Ampere A1 capacity.
2. Create a VM: shape **VM.Standard.A1.Flex** with 4 OCPU and 24 GB RAM, Ubuntu 24.04,
   boot volume 100–200 GB, your SSH public key.
3. In the VM's network security list, allow inbound TCP 22 (SSH, your IP only), 80 and 443.
4. Create a DuckDNS subdomain and point it at the VM's public IP.

### Server steps

1. Install Docker Engine with the Compose plugin, Node.js 22 and Rush:
   ```bash
   curl -fsSL https://get.docker.com | sh
   sudo usermod -aG docker $USER   # log out and in again
   # Node.js 22 from nodejs.org or nvm, then:
   npm install -g @microsoft/rush
   ```
2. Clone and build on the server (native `arm64` images):
   ```bash
   git clone https://github.com/Aayushajs/VELCODE.git
   cd VELCODE
   rush install
   sh ./dev/base-image/build.sh
   rush docker:min
   ```
3. Configure and start the production stack from `deploy/` (single public URL, TLS by
   Caddy, generated secrets, no development defaults). See the status note below.
4. Verify: sign up, create a workspace, upload a file, restart the server, and check that
   the data is still there.
5. Back up the CockroachDB data and the MinIO volume on a schedule, and test a restore
   before inviting users.

> [!IMPORTANT]
> **Status of item 7.** The production compose file and proxy configuration for Mode B are
> being written and tested end to end. Until they are committed here, do not expose the
> development compose files to the internet: they use fixed development secrets.

## Desktop client

- Tauri (Windows): `desktop-tauri/`. The Release workflow attaches unsigned MSI and NSIS
  installers to each GitHub Release. Point the app at your server with
  `--server=https://<your-domain>` or the `VELCODE_PUBLIC_URL` variable.
- Auto-update stays disabled until a signing key and an update feed exist
  ([../docs/tauri-security-model.md](../docs/tauri-security-model.md)).

## Secrets

- Real values live only in the server's `.env` or a secret manager, never in git.
- Generate `SERVER_SECRET` and storage keys on the server, for example
  `openssl rand -hex 32`.
- Future CI secrets for signed desktop releases: `TAURI_SIGNING_PRIVATE_KEY`,
  `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` and a code-signing certificate.
