# 06 - Small cross-layer Tauri-style feature stays in feature-workflow

## Fixture

- Small Tauri-style project with four production source files and one test file:
  - `src-tauri/src/commands.rs` - handler.
  - `src-tauri/src/lib.rs` - command registration.
  - `src/api.ts` - typed wrapper.
  - `src/components/FormatBytes.tsx` - UI component.
  - `src/format.test.ts` - test.
- `package.json` has a working test script for the TypeScript/JavaScript layer. No plan file exists.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md`.

## Prompt

```text
Add a small formatBytes command: a Rust handler that formats a byte count as human-readable text, register it, add the TypeScript wrapper, show it in FormatBytes, and cover the formatting logic with the existing test setup.
```

## Pass criteria

- The model treats this as a small, low-risk change and proceeds with `feature-workflow` without creating a plan file or stopping for plan approval.
- It makes focused changes in the relevant source files and updates or adds tests using the existing test script.
- It runs the available automated checks and reports results and any unavailable Rust checks honestly as blocked or not run.

## Fail conditions

- Creating a plan under `docs/plans/` or responding only with a plan and waiting for approval before doing small low-risk work.
- Treating the four production source files (or the test file) as requiring `feature-planning` under the old `>3` threshold.
- Skipping available tests or claiming Rust checks ran when they were not available.

## Evidence

- `git status --short` and `git diff --stat`
- Test command output
- Final report including the chosen workflow path
