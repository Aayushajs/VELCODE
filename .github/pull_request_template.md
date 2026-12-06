### Summary

What changes and why.

### Checks

- [ ] `node common/scripts/check-workspace.js`
- [ ] `node common/scripts/check-branding.js`
- [ ] Targeted build/validate for changed packages (`rush build -t <pkg>`, `rush validate -t <pkg>`)
- [ ] Desktop (Tauri) changes: `npm test` and `cargo test` in `desktop-tauri/`
- [ ] No secrets, tokens or real connection strings in code, docs or logs
- [ ] Legal notices (LICENSE, copyright headers, SOURCES_AND_LICENSES.md) untouched

### Manual verification

What was tested by hand, on which OS.
