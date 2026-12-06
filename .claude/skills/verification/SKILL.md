---
name: verification
description: Use before claiming any Velcode change works, before committing, and before opening a pull request; lists the cheap targeted checks to run and what needs the owner's approval.
---

# Verification

## Purpose

Back every "done" with evidence from targeted, safe checks, and say clearly what was
not verified.

## Scope

All changes in this repository. Full builds and Docker image builds are expensive and
must not run without the owner's approval.

## Safe workflow

Pick the checks that match what changed:

| Changed | Check |
|---|---|
| Any manifest / rename | `node common/scripts/check-branding.js` and `node common/scripts/check-workspace.js` (JSON parses, every `@velcode/*` dependency exists in `rush.json`) |
| One TS package | `cd <pkg> && rushx validate` (or `npx tsc --noEmit`) after `rush install` |
| Svelte package | `rushx svelte-check` in that package |
| desktop-tauri Rust | `cargo fmt --check && cargo clippy -- -D warnings && cargo test` in `desktop-tauri/src-tauri` |
| desktop-tauri TS | `npx tsc --noEmit` in `desktop-tauri` |
| Compose files | `docker compose -f dev/docker-compose.yaml config -q` |
| Secrets | gitleaks (CI `secret-scan`), plus a `git diff --cached` review |
| Formatting | `rush fast-format` or `prettier --check` on changed files |

Then:
1. Run the checks and read their output. Do not infer success from silence or partial runs.
2. Report what passed, what failed (with output), and what was skipped and why.
3. Ask the owner to verify manually anything that needs a full build, Docker, a GUI,
   Windows packaging or credentials.

## Files likely affected

None: this skill reads and runs checks. Fix failures in the files they point to.

## Validation checklist

- [ ] Every claim in the summary points to a command that was actually run.
- [ ] Failures are reported verbatim, not paraphrased away.
- [ ] Skipped checks are listed with a reason.
- [ ] No secret values appear in captured output.

## Stop conditions

Stop and ask before: `rush build` of the whole repo, `rush docker:build`, a full Docker
Compose start, anything that pulls large images, any cloud or paid action, or deleting
code because a check passed.

**Never expose or commit secrets**: redact any secret that appears in command output
before quoting it.
