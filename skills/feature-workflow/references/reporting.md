# Feature Report Format

Use this format for the final report. Report only what was actually done and verified.

- **Added/changed:** one-line summary of the feature.
- **Files:** created and changed paths.
- **Reused / new:** existing helpers, components, utilities, constants, or types reused; anything newly created and why the existing ones were not enough. Write `new: none` when nothing new was created.
- **Try it:** how to use or exercise the feature.
- **Verified:** exact checks run and results mapped to the done-criteria; state what was not run, and list blocked checks with their commands and reasons separately from `manual-only` checks.
- **Manual runbook:** path to the generated runbook, or `not needed` when automated checks and a short `Try it` check cover the change (or no inherently manual check remains).
- **Review:** result of the project `AGENTS.md` section 5 checklist on the created/changed files; name any item not met and why. Omit this line only when the project has no such checklist.
- **Codebase guide:** only if the project has one. Write `unchanged`, or `may need an update` with the affected area when the feature changed structure, modules, schema, public contracts, conventions, or documented commands, so the update workflow can be run. Omit this line when there is no guide.
- **UI map:** only if the change touched UI and the project has `docs/ui/APP-MAP.md`. Write `unchanged` or what was updated.
- **Follow-ups:** known gaps or risks, if any.
