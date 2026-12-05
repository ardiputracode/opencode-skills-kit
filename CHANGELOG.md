# Changelog

## 3.9
- Completed the 3.8 entry with the details that were previously only in the README.
- Fixed broken references: the 3.2 entry now points to the Git safety section in `README.md`; removed the nonexistent `PROMPT.md` reference from `project-template/docs/ui/RULES.md`; corrected `AGENTS.md` so it no longer claims the skill list is stored in `scripts/check-consistency.mjs`.
- README: restored the guidance for using the workflow skills together with generated codebase skills, added requirements, quick start, and a `git clone` install option, moved the changelog pointer next to the intro, and moved the repository layout/maintenance section to the end.
- Added `LICENSE` (MIT), `.editorconfig`, and a GitHub Actions workflow that runs the consistency check, the design-token contrast check, and the tests.
- Added `tests/contrast-check.test.mjs` with a failing-token fixture; fixed `scripts/check-consistency.mjs` so the UI-docs check no longer prints PASS when files are missing.
- Added `skills/ui-workflow/UI-REDESIGN-SESSIONS.md`, a standalone one-session-per-phase guide with explicit plan-approval and per-screen tick rules; linked it from the skill and README.

## 3.8
- Added skill `ui-workflow` with three routes: A small UI change, B full redesign (planned through `feature-planning`, one task per session, with `handoff` between sessions), C create or refresh `docs/ui/APP-MAP.md`. It keeps every feature working, uses design tokens only, checks Light and Dark, and updates APP-MAP in the same change.
- Added `project-template/docs/ui/`: `DESIGN-SPEC.md` (Midnight Indigo dark + Cool Neutral light tokens, theme mechanics, anti-flash), `RULES.md`, `QA.md`, `APP-MAP.template.md` (the project's UI memory), and `tools/contrast-check.mjs` (WCAG check from the CSS tokens, Node only, no dependencies). All token pairs in the spec pass the script.
- Added `tasks/` with the Create/Update prompts for `codebase-guide` (v5.5), previously shipped separately. Changes from v5.4: `ui-workflow` joins the workflow skills the prompts never audit, stamp, or treat as a same-purpose skill (without this, the Update prompt would audit `ui-workflow` as if it were project knowledge); both prompts read `docs/ui/APP-MAP.md` when present, the guide links to it instead of duplicating it, and the Update prompt recommends refreshing it via `ui-workflow` section C. Everything else is unchanged.
- Small edits to existing skills: `feature-workflow` (step 9 and a `UI map:` report line), `bugfix-workflow` (UI defects follow `ui-workflow` section A), `feature-planning` (pointer for UI redesign plans). No other rule changed.
- `templates/AGENTS.project.md` is now the extended version (sections 1–10: language and header-comment rules, skills routing, efficiency, Loop Guard, Git, UI work). The short English v3.7 file is kept as `extras/AGENTS.v3.7.en.md`; if you use the short one, copy section 10 of the new file into it. The repo root `AGENTS.md` is separate and guides maintenance of this repository.
- Added `scripts/check-consistency.mjs`.

## 3.7
- **PowerShell command-chaining rule.** In PowerShell 5.1 agents no longer use `&&` or `||`, nor chain dependent steps with `;` (which continues after a failure). They run commands one at a time and check `$LASTEXITCODE` before continuing, especially commit before push. The rule is in `AGENTS.md` and in `token-discipline` (rule 12, which opens "Commands and verification"; later rules shifted by one).

## 3.6
- **File-writing rule for Windows/PowerShell.** Multi-line text files are written with the edit/write tools, not shell heredocs, redirects, or `-replace`, and existing encoding and line endings are kept. The rule is in `AGENTS.md` (always on), in `token-discipline` (rule 11), and in `git-commit-push` (the temporary commit-message file is created with the write tool).

## 3.5
- **`feature-workflow` flags guide drift.** Its final report has a `Codebase guide` line (only when the project has a guide): `unchanged`, or `may need an update` with the affected area, so you know when to run the update workflow.

## 3.4
- **Fuller commit messages.** `git-commit-push` previously asked only for a short body, and only when several change types were involved, so single-type changes got a subject line alone. The body is now required (overview plus grouped `Added:` / `Fixed:` / `Improved:` bullets taken from the staged diff) unless the change is trivial, and it no longer shrinks to match a terse commit history.
- **Multi-line messages are committed through a temporary file** (`git commit -F`), because a multi-line `-m` string is often cut down to the subject by shell quoting, especially in PowerShell.
- **Changelog entries and the final report** carry the same level of detail as the commit body, and the report shows the full commit message.

## 3.3
- **One consistent way to use the project's codebase guide.** `token-discipline`, `project-qa`, `feature-planning`, `feature-workflow`, and now `bugfix-workflow` load it once if present, and refer to `token-discipline` for the details. The wording is "the project's codebase guide (normally `codebase-guide`)", so a project-qualified ID such as `<project-slug>-codebase-guide` still works.
- **Load only when it pays off.** The guide is skipped for commits, handoffs, and trivial edits, and specialized skills are reached through the guide's own pointers instead of being listed here.
- **Code wins.** If the guide conflicts with code you read, trust the code and report the drift so the guide can be updated.
- **`AGENTS.md`** has one extra line with the same rule, so it applies even when the model never loads a skill.

## 3.2
- **Shorter `AGENTS.md`.** The routing table now points to the skills for thresholds instead of repeating them, and the Git rule is one line.
- **Less duplication.** Feature-planning thresholds live only in the skills, and the changelog rule lives only in `git-commit-push` section 4. This README and `AGENTS.md` refer to them.
- **`git-commit-push` is hidden from the model's skill list** (`opencode/autoinvoke: "false"`), so the model does not pick it on its own. You invoke it explicitly. See the Git safety section in `README.md`.
- **Permission rules** for `git push`, `git commit`, and `git reset` (V2 format) are documented in `README.md`.

## 3.1 and earlier
- v3.1 made resolved handoffs non-resumable without an explicit reopen and made changelog edits opt-in.
- v3 fixed the plan-approval deadlock, added path re-checks and the class D routing, made `token-discipline` the single source for the Loop Guard, and introduced `AGENTS.md`.
