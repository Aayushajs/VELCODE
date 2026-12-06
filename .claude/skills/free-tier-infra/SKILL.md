---
name: free-tier-infra
description: Use when changing local development infrastructure, Docker Compose, databases, storage, or evaluating free-tier cloud services for Velcode.
---

# Free-tier infrastructure

## Purpose

Keep Velcode runnable for free: fully local with Docker Compose, and optionally on a
free-tier cloud MVP, without adding paid dependencies or rewriting the backend.

## Scope

In scope: `dev/docker-compose*.yaml`, `.env.example` files, `deploy/`,
`docs/free-tier-architecture.md`, `docs/database-decision.md`,
`docs/cloud-costs-and-limits.md`, infrastructure decision records under `docs/adr/`.
Out of scope: rewriting the Node backend, changing the data model to fit a vendor.

## Safe workflow

1. Read `docs/free-tier-architecture.md` and `docs/database-decision.md` first.
2. For any new service write an ADR in `docs/adr/` (context, options, decision, limits,
   exit plan) before wiring it in.
3. Configure services only through environment variables, documented in `.env.example`
   with empty or local-only values.
4. Keep payment, AI, email, analytics and third-party integrations **disabled by default**.
5. Do not assume database compatibility. CockroachDB SQL is not automatically Neon or
   Postgres compatible, and MongoDB is not a drop-in replacement. Prove compatibility with
   the steps in `docs/database-decision.md` before switching.
6. Validate compose files with `docker compose config` (no image pulls) before asking the
   owner to run them.

## Files likely affected

`dev/docker-compose.yaml`, `dev/.env`, `.env.example`, `deploy/README.md`, `docs/adr/*`,
`docs/free-tier-architecture.md`, `docs/database-decision.md`, `docs/cloud-costs-and-limits.md`.

## Validation checklist

- [ ] Local mode needs no cloud account and no paid service.
- [ ] Every new variable is in `.env.example` with no real value.
- [ ] Optional integrations default to off.
- [ ] Free-tier limits and the cost when exceeded are recorded in `docs/cloud-costs-and-limits.md`.
- [ ] `docker compose config` succeeds.

## Stop conditions

Stop and ask the repository owner before: creating any cloud account, enabling billing,
deploying, attaching a custom domain, creating OAuth applications, configuring payment
providers, or running a full Docker build or a migration against a remote database.

**Never expose or commit secrets**: connection strings, access keys and API keys go
into untracked `.env` files or the hosting provider's secret store only.
