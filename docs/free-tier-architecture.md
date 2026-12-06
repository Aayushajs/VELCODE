# Free-tier architecture

How to run Velcode at no cost: **Mode A** on your own machine, and **Mode B**, a small
cloud MVP built only from free tiers. Nothing in this repository creates cloud resources.
Every account, domain, OAuth app or billing step in Mode B is a manual action that needs
the repository owner's approval.

Related: [database-decision.md](database-decision.md),
[cloud-costs-and-limits.md](cloud-costs-and-limits.md), [../deploy/README.md](../deploy/README.md).

## Components

The platform is a set of Node.js services plus infrastructure. The minimal set
(`dev/docker-compose.min.yaml`) is enough for documents, tracker, chat and files.

| Component | Role | Needed in minimal mode | Free option |
|---|---|---|---|
| `front` | Serves the web app and config (port 8087 in dev) | yes | container |
| `account` | Accounts, login, workspaces list | yes | container |
| `workspace` | Creates and upgrades workspaces | yes | container |
| `transactor` | Real-time document server (WebSocket) | yes | container (long-lived process, needs about 1 GB RAM) |
| `collaborator` | Collaborative editing | yes | container |
| `datalake` / `minio` | File and blob storage | yes | MinIO container or an S3-compatible free tier |
| `stream`, `media` | Video/stream processing | optional | container |
| Database | Core data | yes | CockroachDB container, CockroachDB Cloud free allowance, or Postgres/Neon with limits |
| `redpanda` (Kafka API) | Event queue between services | yes | container |
| `elastic` + `fulltext` | Full-text search | no (excluded in min) | container when needed |
| `redis`, `velcodepulse`, `velcodekvs`, `velcodegun`, billing, payment, print, sign, backup, rating, preview, stats | Extra features | no | add one by one |

## Mode A: local free mode (recommended starting point)

Everything runs in Docker on one machine; no accounts are needed.

```
Browser or Velcode desktop (Tauri/Electron)
        │  http://velcode.local:8087
        ▼
 front ─ account ─ workspace ─ transactor ─ collaborator
        │                │            │
        ▼                ▼            ▼
   minio/datalake    CockroachDB    redpanda
```

Requirements: Docker Desktop (or Docker Engine), Node 22, 16 GB RAM recommended
(minimal mode runs on about 8 GB), 30 GB free disk.

```bash
rush install
rush build
rush docker:min        # build images for the minimal set
rush docker:up:min     # start it
# hosts file: 127.0.0.1 velcode.local
# open http://velcode.local:8087
```

Variants:

- `rush docker:up` runs all services.
- `rush docker:up:pg` uses PostgreSQL instead of CockroachDB (communication API off, see
  [database-decision.md](database-decision.md)).
- The desktop client connects with `--server=http://velcode.local:8087` or the default
  `VELCODE_PUBLIC_URL`.

Secrets in `dev/.env` and the compose files are development defaults (for example
`SERVER_SECRET=secret`, `minioadmin`). They are only safe on a local machine.

## Mode B: free-tier cloud MVP

Goal: a small, always-on instance for a team to try Velcode, at no monthly cost, with
upgrade paths. Use it for evaluation, not production data, until backups and monitoring
are in place.

### Recommended topology

```
        Users (browser, desktop app)
                 │ HTTPS (443)
                 ▼
   ┌──────────────────────────────────────┐
   │ Free-tier VM (e.g. ARM, 4 vCPU/24 GB) │
   │ Caddy/Traefik: TLS (Let's Encrypt)    │
   │ docker compose (minimal set):         │
   │  front, account, workspace,           │
   │  transactor, collaborator, datalake,  │
   │  redpanda, CockroachDB (single node)  │
   └──────────────┬───────────────────────┘
                  │ S3 API (optional)
                  ▼
     S3-compatible free tier for files
     (or MinIO on the VM disk)
```

Why a single VM:

- The transactor and collaborator keep WebSocket connections and in-memory state. Free
  "sleep when idle" platforms disconnect users and cold-start slowly.
- The minimal stack needs several GB of RAM; most free container platforms give 256–512 MB
  per service.
- One VM keeps services on a private Docker network; only the reverse proxy is public.

### Pieces and choices

| Piece | First choice | Alternative | Notes |
|---|---|---|---|
| Compute | Always-free ARM VM from a major cloud | Any small paid VM later (same compose files) | Images must be built for `linux/arm64` when the VM is ARM (`docker buildx`) |
| TLS and domain | Free subdomain or the owner's domain + Let's Encrypt via Caddy | Cloudflare proxy (free) | Domain purchase or DNS changes are owner actions |
| Database | CockroachDB on the VM (single node, persistent volume) | CockroachDB Cloud free allowance; Neon (Postgres limits apply) | Managed DB moves backups off the VM |
| File storage | MinIO on the VM disk | S3-compatible free tier (`STORAGE_CONFIG` with S3 settings) | Object storage survives VM loss |
| Email (sign-up, invites) | Disabled; invite links shared manually | Free SMTP relay tier | Needs owner account and domain verification |
| Backups | Nightly `cockroach dump`/volume snapshot copied off the VM | Managed DB backups | Required before storing real data |
| Desktop updates | Disabled (see `docs/tauri-security-model.md`) | GitHub Releases feed | Needs signing keys |

### Configuration

All values come from an untracked `.env` on the server, based on `.env.example`:

- `VELCODE_PUBLIC_URL=https://<your-domain>`, used for links and the desktop default
- `SERVER_SECRET`: long random value, generated on the server, never committed
- `DB_URL`: database URL (CockroachDB: `postgresql://...`)
- `STORAGE_CONFIG`: MinIO or S3 settings
- `ACCOUNTS_URL`, `FRONT_URL`, `UPLOAD_URL`, `FILES_URL` with the public HTTPS URL

### Upgrade path

1. More users: a larger VM; move the database to a managed service.
2. Search: enable `elastic` + `fulltext` (about 2 GB RAM more).
3. High availability: split the stateless services (front, account, workspace) from the
   stateful ones (transactor, collaborator) and add a load balancer with sticky sessions.

### Security baseline for Mode B

- Only ports 80/443 open; SSH by key only; database, Redpanda and MinIO not exposed.
- Replace every development default secret (`secret`, `minioadmin`, sample tokens).
- Keep the VM patched and enable automatic security updates.
- Run `gitleaks` (CI) and never commit `.env` files.

## Not in scope

- Kubernetes manifests and Helm charts.
- Paid managed services and multi-region setups.
- Android and iOS clients.
