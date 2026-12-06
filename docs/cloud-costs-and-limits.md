# Cloud costs and limits

What the Mode B free-tier MVP ([free-tier-architecture.md](free-tier-architecture.md))
costs, which limits matter, and what triggers paid usage.

> Free-tier terms change often. The figures below are approximate and only a guide.
> Check each provider's current pricing page before creating an account. Nothing is
> created from this repository; every account is opened by the repository owner.

## Resource needs (minimal stack)

| Service group | RAM (typical) | CPU | Disk |
|---|---|---|---|
| front, account, workspace | 0.5–1 GB total | low | small |
| transactor | 1–2 GB, grows with active workspaces | medium | small |
| collaborator | 0.3–0.5 GB | low | small |
| CockroachDB (single node) | 1–2 GB | medium | grows with data |
| Redpanda | 0.5–1 GB | low | 1–5 GB |
| MinIO / datalake | 0.2–0.5 GB | low | grows with files |
| **Total** | **about 4–7 GB** | 2–4 vCPU | 20 GB + data |

Adding search (`elastic` + `fulltext`) adds about 2 GB RAM.

## Free-tier options

| Need | Option type | Typical free allowance | Limits that matter | Paid trigger |
|---|---|---|---|---|
| Compute (VM) | Always-free ARM VM (large cloud) | A few vCPUs and up to ~24 GB RAM in total, ~200 GB block storage | Capacity in popular regions can be unavailable; idle instances may be reclaimed under some policies; ARM images required | Larger shapes, extra storage, x86 instances |
| Compute (VM) | Small always-free x86 VM | ~1 GB RAM | Too small for the minimal stack | n/a |
| Container platforms | Free web-service tiers | ~512 MB RAM per service, sleep when idle | WebSockets drop on sleep; cold starts; RAM too low for the transactor | Always-on instances |
| Database | CockroachDB Cloud free allowance | Monthly request units and a few GB of storage | Throttling when request units run out; network latency to the VM | Usage above the allowance (set a spend limit of 0) |
| Database | Neon free plan | One project, small storage, compute that suspends when idle | Postgres limits (communication API off), cold starts | Larger storage or always-on compute |
| Object storage | S3-compatible free tier | ~10 GB storage, free egress on some providers | Request-count limits | Storage or requests above the free tier |
| TLS certificates | Let's Encrypt | Free | Rate limits per domain | none |
| DNS / CDN proxy | Free DNS and proxy plans | Free | WebSocket support must be enabled | none for basic use |
| CI | GitHub Actions on a public repository | Free standard runners | Account must be in good standing (billing issues block all jobs) | Private repos beyond included minutes, larger runners |
| Desktop code signing | Authenticode certificate | none | SmartScreen warnings without it | Yearly certificate cost |
| Domain | Registrar | none (free subdomains possible) | | Yearly fee |

## Guardrails

- Set spend limits and budget alerts to zero on every provider before creating resources.
- Prefer providers that stop at the free limit instead of billing overage.
- Keep data you can afford to lose on the free MVP until backups are tested.
- Record each account the owner creates (provider, purpose, owner contact) in a private
  place, not in this repository.

## Expected monthly cost

| Setup | Expected cost |
|---|---|
| Mode A (local) | 0 |
| Mode B on an always-free VM, MinIO on the VM, self-hosted CockroachDB | 0 (domain optional) |
| Mode B with managed DB and object storage inside free allowances | 0 while usage stays in the allowance |
| Desktop releases with code signing | certificate cost per year |

## Decisions needed from the owner

- Which cloud account (if any) to use for the VM, and its region.
- Domain name, or a free subdomain for evaluation.
- Whether files go to MinIO on the VM or to an object storage free tier.
- Whether to buy a Windows code-signing certificate for desktop releases.
