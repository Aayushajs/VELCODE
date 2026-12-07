# Release process

How code moves from a pull request to a versioned release, and where each artifact is
published.

## Branches

| Branch | Purpose | Who writes to it |
|---|---|---|
| `dev` | Integration branch. All work lands here through pull requests. | Contributors |
| `main` | Released code and the default branch. Receives reviewed merges from `dev` only. | Maintainers |

No other long-lived branches are kept. Delete feature branches after their pull request is
merged.

## Versioning

Velcode uses [Semantic Versioning](https://semver.org). The version comes from
[Conventional Commits](https://www.conventionalcommits.org) since the last tag, computed by
[git-cliff](https://git-cliff.org) with the rules in `cliff.toml`:

| Commits since the last tag | Next version (0.x) | Next version (1.x and later) |
|---|---|---|
| at least one `feat:` | minor (`0.1.0` → `0.2.0`) | minor |
| only `fix:` | patch (`0.1.0` → `0.1.1`) | patch |
| a breaking change (`feat!:` or `BREAKING CHANGE:`) | minor | major |
| only `docs:`, `chore:`, `ci:`, `style:`, `refactor:`, `test:` | no release | no release |

The first release was `v0.1.0`. Tags are `v<major>.<minor>.<patch>`.

## Automatic release

```mermaid
flowchart LR
    PR["Pull request<br/>to dev"] --> DEV["dev"]
    DEV -->|"reviewed merge"| MAIN["main"]
    MAIN --> CI["CI workflow"]
    CI -->|"success"| REL["Release workflow"]
    REL --> V["Compute version<br/>and notes"]
    V --> D["Draft release"]
    D --> W["Windows installers<br/>MSI + NSIS"]
    D --> I["Service images<br/>GitHub Packages"]
    W --> P["Publish release<br/>(latest)"]
    I --> P
```

When CI succeeds on `main`, `.github/workflows/release.yml`:

1. computes the next version and release notes with git-cliff;
2. creates a draft GitHub Release with those notes;
3. builds the Tauri desktop app with that version (`desktop-tauri/scripts/set-version.mjs`)
   and attaches the MSI and NSIS installers;
4. builds every service image (`rush docker:build`) and the Rust/Go service images, and
   pushes them to GitHub Packages as `ghcr.io/<owner>/velcode-<service>:<version>` and
   `:latest`;
5. publishes the release, marks it as latest and records a `release` deployment.

Nothing is released when there are no `feat:` or `fix:` commits since the last tag.

## Manual release or rebuild

Actions → **Release** → **Run workflow**:

- leave **version** empty to release the computed version;
- enter a new version (for example `v0.3.0`) to force that version;
- enter an existing version (for example `v0.1.0`) to rebuild and re-upload its installers
  and images without creating a new release.

## Changelog

`CHANGELOG.md` is generated from the commit history. After a release, a maintainer runs:

```bash
git-cliff -o CHANGELOG.md
git commit -m "docs: update changelog" CHANGELOG.md
```

The workflow does not commit the changelog itself, so every commit on `main` has a human
author.

## Website

GitHub Pages serves `docs/index.html` (with `docs/assets/`) from the `main` branch. A push
to `main` that changes these files republishes the site at
<https://aayushajs.github.io/VELCODE/>. `docs/.nojekyll` makes Pages serve the files as
they are.

## Checklist before merging dev into main

- [ ] CI is green on `dev` (workspace and branding checks, build, typecheck, tests, format)
- [ ] Desktop (Tauri) workflow is green when `desktop-tauri/` changed
- [ ] Secret scan is green
- [ ] Commit messages use conventional prefixes, so the version and notes are right
- [ ] Documentation reflects the change (README, `docs/`, `.env.example`)

## Requirements

| Item | Needed for | Where |
|---|---|---|
| GitHub Actions enabled for the account | every workflow | Account settings → Billing |
| `GITHUB_TOKEN` with `contents: write` and `packages: write` | releases and images | granted per job in `release.yml` |
| GitHub Pages source `main` / `docs` | website | Repository settings → Pages |
| Signing key, update feed and code-signing certificate | signed desktop updates (not enabled yet) | see [tauri-security-model.md](tauri-security-model.md) |
