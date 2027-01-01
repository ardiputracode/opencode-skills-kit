# Design Research with `ui-ux-pro-max`

Read this when the `ui-ux-pro-max` skill is installed and the user asks for design research/references or a concrete component need (chart type, icons, form validation, focus behavior) cannot be answered from APP-MAP, the project spec/code, and the user's direction.

- Consult external design research only for that request or need. Verify any returned domain/category fits this product's purpose, tasks, and platform; retry once narrower if off-topic, then proceed without forcing a match.
- Keep queries generic: no secrets, credentials, private data, or local paths.
- Existing project facts, `DESIGN-SPEC.md`, and the user's explicit choices win. Suggestions alone cannot override them or introduce token names, theme modes, fonts, or values. Use `design-spec` for an approved change of visual direction.
- If no token fits, add one following the project's existing naming/location and mode coverage, then run `contrast-check.mjs` only if it supports the project's names/selectors.
- Never pass `--persist`, `--tokens`, or `--preview`: they create a second token source outside `DESIGN-SPEC.md` and can erode the project's design identity. Add new tokens only for roles that have no token yet (for example chart series colors), covering every mode the project already defines for that role; do not invent additional modes.
- This skill's process still applies: APP-MAP updates, QA tiers, `Verified` statuses, branch safety, and the report format.
- Never install software for it. Its search script needs Python 3; if Python is missing, say so and continue without the external research.
