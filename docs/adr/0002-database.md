# ADR 0002: Database

Status: accepted

## Context

The platform uses the PostgreSQL wire protocol. Some packages use CockroachDB-only SQL
(`unique_rowid()`, `STRING`, `UPSERT`). Free managed Postgres (Neon) is attractive for a
cloud MVP.

## Decision

- CockroachDB remains the default for development, tests and deployments.
- PostgreSQL and Neon are supported for the core platform with
  `COMMUNICATION_API_ENABLED=false` and without the billing service.
- MongoDB is not supported for new deployments.

## Consequences

- Full Postgres support needs the code changes listed in `docs/database-decision.md`.
- A Neon trial follows the checklist in that document before any default changes.
