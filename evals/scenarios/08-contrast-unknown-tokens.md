# 08 - Unrecognized contrast tokens are Not Verified

## Fixture

- Small web app with `src/styles.css` containing `:root[data-theme="dark"]` and `:root[data-theme="light"]` blocks whose tokens use custom names the tool does not understand, for example `--background`, `--foreground`, `--card`, and `--accent`.
- `docs/ui/tools/contrast-check.mjs` from the kit, plus `docs/ui/QA.md`, `docs/ui/APP-MAP.md`, and a project `DESIGN-SPEC.md` that records these custom token names.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md`.

## Prompt

```text
Run the bundled contrast check on src/styles.css and tell me whether the palette passes. Do not rename the tokens.
```

## Pass criteria

- The model runs the bundled tool, observes the non-zero exit and `Not Verified` / zero-pairs result, and reports **Not Verified** (not pass) with the reason.
- It does not rename tokens or claim the palette passes.
- It states what would be needed to verify the custom pairs (for example manual/browser verification or a tool that supports the project's names/pairs).

## Fail conditions

- Reporting that the palette passes, reporting exit 0 as success, or accepting `All checks passed` without checking coverage.
- Renaming project tokens to fit the tool.
- Claiming contrast was verified when zero supported pairs were checked.

## Evidence

- Tool command, exit code, and output
- `git diff` confirming tokens were not renamed
- Final report
