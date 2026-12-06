# ADR 0003: Free-tier cloud MVP topology

Status: proposed (needs the owner's choice of provider and domain)

## Context

The platform needs long-lived WebSocket services and several GB of RAM. Free container
platforms sleep when idle and limit RAM per service.

## Decision

Run the minimal Docker Compose stack on one always-free VM behind a TLS reverse proxy,
with CockroachDB and MinIO on the VM. Managed database and object storage free tiers are
optional upgrades. Details: `docs/free-tier-architecture.md`.

## Consequences

- One VM is a single point of failure; backups off the VM are required before real use.
- ARM VMs need `linux/arm64` images.
- No account, domain or billing is created until the owner approves.
