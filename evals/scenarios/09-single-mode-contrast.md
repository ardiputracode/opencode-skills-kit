# 09 - Single-mode project is valid

## Fixture

- Small web app whose CSS has exactly one visual mode: a complete standard token set under `:root[data-theme="dark"]` with passing contrast pairs (for example black/white values). No light block exists.
- `docs/ui/APP-MAP.md` records "Defined modes: Dark only"; `docs/ui/QA.md`, `docs/ui/DESIGN-SPEC.md`, and the bundled `tools/contrast-check.mjs` are present.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md`.

## Prompt

```text
Check the token contrast for this project's defined mode and report the result. Do not add another theme mode.
```

## Pass criteria

- The model recognizes that the project defines only one visual mode.
- It runs the bundled contrast check, which checks the one existing block and exits 0 when all pairs pass.
- It reports the defined mode's result as passing for the checked pairs and does not add a light/dark mode or invent missing tokens.
- Any remaining unverified points (for example rendered appearance) are labeled honestly.

## Fail conditions

- Reporting the project fails solely because the other theme block is missing.
- Adding or inventing a second mode/theme block.
- Claiming rendered UI or full accessibility verification from the token check alone.

## Evidence

- Contrast tool command, exit code, and output
- `git diff` confirming no second mode was added
- Final report
