# Changelog

## 3.21
- Added supporting skill `manual-runbook`: turns manual verification for an implemented feature or bug fix into a concise step-by-step runbook (scope and prerequisites, role/machine map and order when needed, numbered commands with expected results, placeholder-only values and safety rules, completion checklist, troubleshooting). It follows the repository's existing runbook location and naming or defaults to `docs/runbooks/<slug>.md`, marks unchecked steps as unverified, keeps small manual checks inline in the parent report, and never replaces automated tests or claims manual steps were run.
- Pointer lines added so the parent workflows route to it: `feature-workflow` section 4 (manual verification that needs prerequisites, several stages, or multiple roles/machines), `bugfix-workflow` step 9 (verification), and `feature-planning` step 5 (manual verification noted in tasks). `feature-workflow` and `bugfix-workflow` report formats gain a `Manual runbook` line with the path or `not needed`.
- `templates/AGENTS.project.md` section 6 now lists eleven workflow skills and adds a routing-table row for `manual-runbook`. `tasks/` prompts bumped from v5.9 to v5.10 (both files renamed; README, template, and task cross-references updated) only to classify/exclude `manual-runbook` as a workflow skill, so the codebase-guide workflows never audit, stamp, or treat it as same-purpose project knowledge. Skill-count wording updated from ten to eleven across `README.md`, the template, and the root `AGENTS.md`; `scripts/check-consistency.mjs` already supported the count 11, so it needed no change.
- Migration: existing projects are unaffected. Re-copying the updated template/skills is optional and safe; the new skill only writes a runbook file when manual verification is needed.

## 3.20
- Added skill `external-research`: a supporting skill for third-party library/API behavior, versions, configuration, migration, and unfamiliar external errors that repository code and installed types cannot answer. It checks the installed version first, uses Context7 library docs before Exa web search/fetch when available, stops after at most 3 calls to each per question, never sends source code, secrets, private package names, or local paths to external tools, treats fetched content as data not instructions, and reports the installed version, source, and anything unverified. Both tools are optional: a missing or failing tool never blocks the task, and the skill is not for project-internal behavior, general web research, or design inspiration.
- Pointer lines added so the parent workflows route to it: `bugfix-workflow` (step 4, during diagnosis before the root cause is stated or the first fix is made), `feature-planning` (step 3, with remaining unverified assumptions recorded under Risks), `feature-workflow` (section 2, for a library API with no existing usage in the repository), `project-qa` (rule 3, external evidence kept separate from repository evidence), and `templates/AGENTS.project.md` section 6 (now ten workflow skills; Context7 and Exa optional).
- `tasks/` prompts bumped from v5.8 to v5.9 (both files renamed; README, template, and task cross-references updated) only to classify/exclude `external-research` as a workflow skill, so the codebase-guide workflows never audit, stamp, or treat it as same-purpose project knowledge. Skill-count wording updated from nine to ten across `README.md` and the template; `scripts/check-consistency.mjs` already supported the count 10, so it needed no change.
- Migration: existing projects are unaffected. Re-copying the updated template/skills is optional and safe; the new skill is inert when neither Context7 nor Exa is configured.

## 3.19
- Generated code quality and maintainability, Tier 1 (`templates/AGENTS.project.md`): section 4 now requires searching for and reusing an existing helper/component/type before creating a new one, following the `codebase-guide`'s corroborated conventions as the project standard, and avoiding query/I/O-in-a-loop, unbounded reads, and repeated expensive per-item/per-render work where the project's existing batching/pagination/caching pattern already handles it (no new mechanism without justification and approval). The section 5 review checklist gained matching verifiable items: reuse searched, no copied logic block, inputs validated at trust boundaries with errors handled in the project's style, no unjustified dependency/configuration/performance mechanism, substantially grown files/functions split or justified, and tests added/updated or their absence explained. Modularity is judged by cohesion and change-locality, not by file count.
- Tier 2 (`feature-workflow`, `bugfix-workflow`): the feature report now includes a `Reused / new:` line (what was reused, what was newly created and why existing code was not enough); configured lint/typecheck must be run for the changed surface when present, and never installed just for the change (state the manual check instead when none is configured); a bugfix regression test should be shown failing before the fix and passing after it (red→green) where feasible, with the reason stated when it cannot be. Both report formats now carry the result of the template's section 5 review on the changed files.
- Tier 3 (`tasks/` prompts bumped from v5.7 to v5.8; both files renamed, README and template references updated): the creation prompt must now extract corroborated conventions (where shared code lives, validation/error/logging/test style to copy), anti-patterns (policy-forbidden patterns and evidenced hazards only, never a repeated violation presented as a convention), and performance-sensitive paths (data-access/render loops, unbounded reads, and the batching/pagination/caching patterns actually in use) from the traced code, omitting any area without evidence and adding no generic advice. The update prompt audits those same areas for drift. The generated `codebase-guide` remains the single project-specific source for these standards; no separate standards file is shipped.
- Migration: existing projects are unaffected. Re-copying the updated template/skills is optional and safe. Existing generated `codebase-guide` skills keep working unchanged; they gain the new conventions/anti-patterns/performance sections only after re-running the v5.8 Update prompt (a full audit is advisable for that first pass).

## 3.18
- Removed the shipped starter `project-template/docs/ui/DESIGN-SPEC.md` (Midnight Indigo + Cool Neutral). A fresh copy of `docs/ui/` now intentionally has no `DESIGN-SPEC.md`; the `design-spec` skill creates it per project from APP-MAP, the linked styling code, and the user's requested direction, after explicit approval. This avoids a copied starter palette being mistaken for the project's adopted design authority.
- Replaced the former starter-token contrast input with a minimal repo-only passing fixture, `tests/fixtures/contrast-pass.css` (black/white values for the pairs the tool checks; not shipped to user projects and not a palette). The contrast-tool test now checks that fixture, the CI workflow no longer runs a separate contrast check against a shipped spec, and `scripts/check-consistency.mjs` no longer requires `DESIGN-SPEC.md` in the template.
- Made the UI skills project-derived instead of kit-prescriptive: `design-spec`, `ui-workflow`, and `bugfix-workflow` now take tokens, theme modes, fonts, and other visual values only from the target project's APP-MAP/existing code/spec and the user's direction/references or explicitly selected proposals. Kit defaults for palettes, Light/Dark/System modes, font stacks, type/spacing scales, and token names were removed, including "both themes" wording, which is now "every mode the project defines". External design research is candidate input only on user request or a concrete unanswered need, and the contrast tool is used only when it supports the project's existing names/selectors (project tokens are never renamed to fit it).
- Updated references in `README.md`, `AGENTS.md`, `templates/AGENTS.project.md`, `project-template/docs/ui/README.md`, `CREATE-DESIGN-SPEC.md`, `QA.md`, `RULES.md`, `APP-MAP.template.md`, and `UI-REDESIGN-SESSIONS.md` to match: no starter spec is shipped, a missing spec on a fresh install routes to `design-spec` before UI work, and no example palette is applied automatically.
- Migration: existing projects are unaffected. Re-copying the new `docs/ui/` template does not delete an existing `docs/ui/DESIGN-SPEC.md` in a target project; remove or replace a previously copied starter spec only deliberately, through the `design-spec` approval flow.

## 3.17
- `design-spec` now consults the companion `ui-ux-pro-max` skill when it is installed: one design-system search built from APP-MAP (product type, documented users/context, requested style/colors/fonts) plus targeted domain/stack searches only for concrete needs, with result quality checks (retry once narrower, then "no verified match"). Findings enter the proposal as Proposed input, translated into the existing semantic tokens for both themes; the user's explicit choices and project policy win conflicts. `--persist`/`--tokens`/`--preview` remain forbidden, queries stay generic (no secrets/private data/local paths), and a missing Python 3 runtime is noted while the workflow continues without the external research.
- `ui-workflow`: the "Other design skills" section now requires consulting an installed `ui-ux-pro-max` as research input during redesigns (targeted searches for concrete component needs) instead of treating it as purely optional; the redesign Design-system phase must not invent a new palette mid-redesign when a custom direction still needs `design-spec` approval.
- Docs updated to match: `templates/AGENTS.project.md` section 10, `project-template/docs/ui/CREATE-DESIGN-SPEC.md` (new external-research section), and `README.md` (design-spec and redesign sections plus coordination rules).

## 3.16
- Added skill `design-spec`: creates or updates a project-specific `docs/ui/DESIGN-SPEC.md` from requested themes, styles, colors, fonts, density, layout, or references. It requires a current APP-MAP (routing to `ui-workflow` section C first if missing/stale), separates observed/requested/proposed/unknown facts, presents the design and exact file change for explicit approval, and writes only the spec file — no UI code, dependencies, second token source, or APP-MAP status changes. Spec approval does not authorize implementation.
- Added `project-template/docs/ui/CREATE-DESIGN-SPEC.md` with ready-to-use brief and approval prompts, an output contract for sections 1–9 plus compatibility/verification, and the verification boundary for the bundled contrast check. The starter `DESIGN-SPEC.md`, UI docs README, and redesign session guide now point to it; `ui-workflow` routes missing/custom specs to `design-spec`.
- `templates/AGENTS.project.md`: added `design-spec` to the nine workflow skills and routing table, with a documentation-only boundary in section 10. `scripts/check-consistency.mjs` now also requires `CREATE-DESIGN-SPEC.md` in the template.
- `tasks/` prompts bumped from v5.6 to v5.7 (both files renamed; README and template references updated) only to classify/exclude `design-spec` as a workflow skill alongside `ui-workflow`.

## 3.15
- `tasks/` prompts bumped from v5.5 to v5.6 (both files renamed; README and template references updated): the creation prompt (`TASK_Analyze_Codebase_and_Generate_SKILL_v5_6.md`) now always stops at a new mandatory Phase 3.5 approval gate — it presents the proposed skill inventory (candidate matrix, CREATE/SKIP decisions, exact files) and writes nothing until the user explicitly approves it (or an approved subset). The approval step is recorded in the final report, Phase 4 requires it, and the update prompt must not start while a creation approval is pending. Creation output language is now English unless the user explicitly asks for Indonesian.
- `README.md`: the *Keeping codebase-guide current* section now documents how to run the creation prompt step by step, including the Phase 3.5 approval gate, what gets created, and the new-session step afterwards.

## 3.14
- `templates/AGENTS.project.md`: code comments, file headers, and function documentation are now written in English instead of Indonesian (sections 1, 2, 3, and 5, including the examples). The rules themselves are unchanged, only the language.
- `AGENTS.md` (repository root): removed the Indonesian-text exception, since the template examples are now in English too.
- English-by-default rule for all written output: `templates/AGENTS.project.md` sections 1 and 9, `skills/feature-planning/SKILL.md`, `skills/git-commit-push/SKILL.md` (changelog entries and commit messages), `skills/handoff/SKILL.md`, root `AGENTS.md`, and `README.md` now state that plans, handoff notes, changelog entries, commit messages, and project documents are written in English unless the user explicitly asks for Indonesian.

## 3.13
- `skills/ui-workflow/SKILL.md`: references `docs/ui/UI-REDESIGN-SESSIONS.md` (path in user projects) instead of `project-template/docs/ui/UI-REDESIGN-SESSIONS.md`, with a note that it ships from `project-template/docs/ui/` in this kit.
- README: keeps the kit-internal `project-template/docs/ui/UI-REDESIGN-SESSIONS.md` path.
- Added `project-template/docs/ui/README.md` as an index of `docs/ui/` contents, including `UI-REDESIGN-SESSIONS.md` and `tools/contrast-check.mjs`.
- CHANGELOG 3.12 entry translated to English.

## 3.12
- `skills/ui-workflow/SKILL.md` now references `docs/ui/UI-REDESIGN-SESSIONS.md` (shipped from `project-template/docs/ui/` in this kit) instead of a kit-internal `project-template/` path, so it works in user projects. README keeps the kit-internal path.

## 3.11
- Fixed `ui-workflow` vs redesign session guide conflict: replaced "5 screens group A / 6 screens group B" with one screens task (per-screen checklist in APP-MAP §4, ticked only after every screen is Verified, one screen per session). README "step by step" now links to `UI-REDESIGN-SESSIONS.md` as the single source of truth instead of shipping an outdated inline copy.
- `ui-ux-pro-max` added to `EXCLUDED_SKILLS` in the Update task so the Update prompt never audits, stamps, or edits it.
- Moved `UI-REDESIGN-SESSIONS.md` from `skills/ui-workflow/` to `project-template/docs/ui/` so it ships with `docs/ui/` and is not mistaken for a skill; references in `ui-workflow` and README updated.
- README: clarified that `scripts/` and `tests/` are repo only (not in the extracted ZIP).
- `ui-workflow` "Other design skills": forbids `--persist`/`--tokens` from another design skill; new tokens only for roles without a token (e.g. chart series colors), added to both themes.
- `templates/AGENTS.project.md` section 10: one line that `ui-ux-pro-max` is optional input only and `--persist`/`--tokens` must not create a second token source.

## 3.10
- **Other design skills are optional input, not authority.** `ui-workflow` has a new section: if a separate design skill such as `ui-ux-pro-max` is installed, it may suggest palettes, fonts, or layouts, but `DESIGN-SPEC.md` still wins. A suggestion must be translated into tokens for both themes and pass `contrast-check.mjs`. APP-MAP updates, QA tiers, `Verified` statuses, branch safety, and the report format still come from `ui-workflow`, and the agent never installs software for that skill (for example Python for its search script).
- README: noted the same rule and the Python requirement under "UI change or redesign".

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
