# Sources and licenses

## Velcode

Velcode is distributed under the **Eclipse Public License 2.0** (EPL-2.0); the full
text is in [`LICENSE`](LICENSE).

## Origin of the source code

Velcode contains **modified components that originate from EPL-2.0 licensed source
code** published by Hardcore Engineering Inc. (the "Huly Platform",
<https://github.com/hcengineering/platform>). Velcode is not affiliated with or
endorsed by Hardcore Engineering Inc.

- Original copyright notices (for example `Copyright © 2021 Hardcore Engineering Inc.`
  and `Copyright © 2020 Anticrm Platform Contributors`) are preserved in the source
  files that carry them, as EPL-2.0 requires.
- Velcode modifications are distributed under EPL-2.0 as well. The repository history,
  starting with the baseline import commit, shows what was modified.
- Additional `LICENSE` files inside `foundations/` apply to the code in those folders.

## Third-party dependencies

Third-party packages keep their own licenses:

| Kind | Where the license lives |
|---|---|
| npm packages | each package's `LICENSE` file in `node_modules` after `rush install`; versions pinned in `common/config/rush/pnpm-lock.yaml` |
| Rust crates (`foundations/velcodelake`, `foundations/velcodepulse`, `desktop-tauri/src-tauri`) | crate metadata, see `cargo metadata` / `Cargo.lock`. The `hulyrs` crate is fetched from the upstream GitHub repository under its own license |
| Go modules (`foundations/stream`) | `go.mod` / `go.sum` |
| Fonts in `packages/theme/fonts` | the font projects' own licenses (e.g. SIL Open Font License) |
| MaxMind GeoLite2 databases (`services/analytics-collector/pod-analytics-collector/geodb`) | GeoLite2 End User License Agreement (CC BY-SA 4.0 attribution). Remove them if you do not accept these terms; the collector then disables geolocation |
| Prebuilt container images that have no source here (`velcodekvs`, `velcodegun`, caldav, schedule) | the publishers' terms; see `pods/external/services.d` |

## Rules for contributors

Do not remove or alter copyright, license or attribution notices. Do not describe
Velcode as written from scratch. See [`CLAUDE.md`](CLAUDE.md).
