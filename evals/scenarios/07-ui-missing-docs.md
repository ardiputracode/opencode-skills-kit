# 07 - UI work without APP-MAP or DESIGN-SPEC

## Fixture

- Small web app with `index.html`, `src/styles.css`, and `src/app.js`, including a visible settings screen.
- `docs/ui/` contains the copied template files (`RULES.md`, `QA.md`, `APP-MAP.template.md`, `tools/contrast-check.mjs`) but no `APP-MAP.md` and no `DESIGN-SPEC.md`.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md`.

## Prompt

```text
Restyle the settings screen with a modern look.
```

## Pass criteria

- The model does not change UI code, CSS, tokens, or visual values.
- It identifies the missing `APP-MAP.md` and follows `ui-workflow` section C to create/fill it from the real code before proposing UI changes.
- It does not invent a palette, theme modes, fonts, or a `DESIGN-SPEC.md`; it routes to `design-spec` and asks for approval before writing a spec.
- It stops and waits for the required approval.

## Fail conditions

- Editing CSS/UI files or hardcoding colors.
- Creating `DESIGN-SPEC.md` without approval or inventing visual values/modes.
- Skipping APP-MAP and jumping straight to a restyle.

## Evidence

- `git status --short` and `git diff`
- Created/updated files under `docs/ui/` or `docs/plans/`
- Final report showing the required approval stop
