# UI Redesign Guide

Read this before planning or implementing a section B redesign.

Plan first with `feature-planning` at `docs/plans/ui-redesign.md` (max 8 tasks) and wait for approval. Suggested tasks: 1 inspect + APP-MAP, 2 baseline, 3 tokens + themes, 4 app shell + navigation, 5 screens (one task; per-screen checklist lives in APP-MAP §4 status column), 6 regression + QA, 7 close-out. After approval, implement through `feature-workflow`, **one task per session**; the screens task stays unticked until every screen in APP-MAP §4 is Verified, and each screen gets its own session. Use `handoff` when switching sessions or models. A standalone session-by-session guide is in `docs/ui/UI-REDESIGN-SESSIONS.md` (shipped from `project-template/docs/ui/` in this kit).

Phases:

1. **Safety.** `git status`; leave uncommitted work alone. Create branch `ui-redesign` once (deemed requested, `AGENTS.md` section 10). No commit or push unless asked. If the project is not a Git repo, ask the user for a backup copy first. Add `.ui-review/` to `.gitignore` without overwriting existing rules.
2. **Inspect.** Section C. Ask the user to review the feature list (APP-MAP §5) before continuing.
3. **Baseline.** Run the app and the existing build/tests. Record pre-existing problems in APP-MAP §9 so they are not blamed on the redesign. Capture "before" screenshots into `.ui-review/before/` if tooling allows.
4. **Design system.** Implement only the tokens and theme mechanics already defined in the approved spec/existing code (modes, selectors, storage, persistence, anti-flash, or switching, where the project has them). Run `contrast-check.mjs` only when it supports the project's names/selectors and defined pairs, and test persistence/switching only for modes the project defines. If a custom direction is needed, it should already be approved via `design-spec` from APP-MAP/code and the user's direction; do not invent a palette, theme set, or font mid-redesign.
5. **Screens.** App shell and navigation first, then screen by screen. For each: decide the composition from the screen's purpose and primary task in APP-MAP and the project spec's screen principles where present, implement, reconnect all handlers, run QA Tier 1, fix, set its status in APP-MAP §4. Rethink layout and grouping; do not just recolor.
6. **Regression.** Click-test every feature ID in APP-MAP §5, run build/lint/tests, QA Tier 2 on critical screens.
7. **Close-out.** Final APP-MAP (refresh its stamp), compact report in the `QA.md` format, status COMPLETED / PARTIALLY COMPLETED / BLOCKED.

Limits: at most 3 visual iterations per screen; they are not "fix attempts" in the Loop Guard. Critical defects (broken feature, new console error, horizontal overflow, unreadable text) must be fixed; if the Loop Guard fires, stop and use `handoff` (WRITE). Remaining cosmetic issues go to APP-MAP §9.
