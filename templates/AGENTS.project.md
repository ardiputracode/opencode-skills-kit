# Project Coding Guidelines

Kit version: 3.26

These instructions apply to coding agents that create, modify, or refactor code in this project, including OpenCode and Claude Code. Follow the project's existing architecture and conventions. The actual code is the primary source of truth.

## 1. Language Conventions

1. **Function, variable, class, module, and parameter names:** use clear, descriptive English.
2. **Comments inside source code:** MUST be written in short, clear, natural English.
3. **File, class, and function documentation in source code:** write in English; keep identifiers and technical terms in English.
4. **Error messages and logs:** use English consistently.
5. **All user-visible application text:** MUST be English (including buttons, labels, menus, placeholders, tooltips, dialogs, notifications, validation messages, status text, onboarding, installer, and help text).
6. **All other written output:** plans (`docs/plans/`), handoff notes, changelog entries, commit messages (subject and body), and project documents MUST be written in English, unless the user explicitly asks for Indonesian in that request.

> The code example in section 2 contains English comments on purpose: it shows the required comment language.

### User-facing text exceptions

- Do not translate user data, product names, file names, external content, or official terms.
- Follow the project's localization rules when they are explicitly defined.
- Do not change UI outside the scope of the task just to translate text.

## 2. Mandatory File Header Comments (MANDATORY)

**Every new source file MUST have an explanatory top comment.** When editing/refactoring an existing source file, add a missing header or review/update an inaccurate one. It must state **Purpose** (why the file exists), **Responsibility** (feature/process/component handled), and, if relevant, **Flow / important integration** (dependencies, inputs/outputs, side effects).

- **English**, in the language's comment format, concise (usually **2–6 lines**), placed as early as possible **after** any shebang, encoding/copyright/license header, or directive (e.g. `#Requires`), without breaking syntax/ordering.
- Describe **actual behavior**, not plans/unimplemented claims; no generic "Utility file" headers.
- No duplicate headers; update old headers when file function changes.
- **Exceptions:** formats without comments (e.g. JSON) and generated/minified/vendor/third-party files; document elsewhere.

Comment formats: JS/TS JSDoc `/** ... */`; PowerShell `<# ... #>`; Rust `//!` (file), `///` (items); Python docstrings/`#`.

```javascript
/** Purpose: Sync files.
 * Responsibility: Validate paths, verify copies.
 * Side effects: Writes destination files. */
```

## 3. Function, Method, and Logic Comments

- **Function documentation:** **new or changed** functions/methods with nontrivial logic, important parameters, cross-module use, or side effects MUST document purpose/use, important parameters, return value (if any), side effects, and error behavior in the idiomatic format (JSDoc, docstrings, PowerShell comment-based help, Rust `///`, XML docs), in **English** with English identifiers. Very simple functions (e.g. one-line getters) need no long comment when the name is clear.
- **Code comments:** comment before **important or non-obvious logic blocks** (security validation, multi-step/data processing, algorithm decisions, fallbacks, error handling, cleanup, external integrations). Explain **why/context**, not obvious syntax; do not comment every line or repeat comments; when logic changes, **update or remove** comments that no longer match.

## 4. Modularity and Maintainability

- One main responsibility per function/class/module; split only for clarity, reuse, testability, I/O or side-effect isolation, or a clear contract; prefer cohesion/change-locality over file count; avoid overengineering.
- Separate UI, business logic, data access, config, and external integrations; minimize hidden dependencies/global state; keep related code together.
- Reuse existing code: search helpers/components/utilities/constants/types first; extract real duplication without needless abstractions; new abstractions need a concrete reason (no fit, wrong contract, or duplication); never copy a logic block.
- Descriptive names and simple flow; clear inputs, outputs, side effects, and failure modes; keep APIs stable; separate core logic from I/O when it helps testing; add/update tests on behavior changes; avoid unrelated changes or breaking working behavior; sync comments/headers with implementation, not old docs.
- Follow `codebase-guide` corroborated conventions (shared code location, error handling/logging, validation, test style, layering) over generic stack patterns; if guide conflicts with code, code wins — report drift (section 7).
- Avoid data-access/I/O in loops, unbounded fetches/reads, and repeated expensive per-item/render work where existing code batches/paginates/limits/caches/defers; use that mechanism; no new caching/pagination/batching without justification/approval (section 7); no generic performance advice against the code.

## 5. Mandatory Review Before Finishing

Before reporting done, check the source files you **created or changed**:

- [ ] Headers/docs/comments follow sections 2–3 (accurate, English, params/output/side effects as needed, no excessive/stale comments).
- [ ] Identifiers, error messages, logs, and user-visible text use **English**.
- [ ] Structure follows section 4 (modular, no overengineering, reuse searched, new abstractions justified, no copied logic).
- [ ] Inputs validated at trust boundaries; errors handled/logged in project style (no swallowed errors, hardcoded secrets, or misplaced config values).
- [ ] No new dependency/config/performance mechanism (caching, pagination, batching) without justification/approval; no query/I/O-in-a-loop or unbounded fetch/read where the project pattern avoids it.
- [ ] Substantially grown files/functions split along existing boundaries or report why they stay cohesive.
- [ ] Tests added/updated in nearest style for changed behavior — or report why none.
- [ ] Every done-criterion maps to an automated check or stated `manual-only` reason; required automated checks for the changed surface (tests, configured typecheck/lint/build) ran. Per `token-discipline`: blocked checks reported with exact command/reason (never manual-only/claimed passed); limits/unrun checks reported honestly, no unverified pass.

**Code running is not "done": required headers/comments are part of the deliverable.**

## 6. Workflow Skills and Rule Priority

This project uses twelve workflow skills: `token-discipline`, `project-qa`, `feature-planning`, `feature-workflow`, `bugfix-workflow`, `manual-runbook`, `handoff`, `git-commit-push`, `code-review`, `design-spec`, `ui-workflow`, and `external-research`. Sections 6–10 govern use.

- **Priority:** sections 1–5 apply in every workflow and win over any skill/rule in sections 6–10 unless the user explicitly says otherwise.
- Headers/docs/comments (sections 2–3) in changed/created files are deliverable, not scope creep; don't touch other files to add them. Read a file's top when editing to check its header.
- `feature-workflow`/`bugfix-workflow` must run the section 5 review before done, with its result in the final report. `project-qa`/`code-review` are read-only. `git-commit-push` doesn't edit source: if a file to be committed violates sections 2–3, report and ask first, never edit/commit silently.
- Section 4 applies to created/changed code; no unrelated refactors.
- Without a skill, still follow sections 7–10.
- For third-party library facts with Context7/Exa, load `external-research`; optional, repo evidence wins, missing tool never blocks.

### Choosing a skill

| Task | Skill |
|---|---|
| Project question | `project-qa` |
| Large/cross-module/risky/unclear feature | `feature-planning` (wait for approval) |
| Small low-risk feature/approved plan | `feature-workflow` |
| Create/update design spec | `design-spec` (approve first) |
| UI redesign/theme/layout/CSS | `ui-workflow` (`feature-planning` first for redesign) |
| Bug/error/crash/failing test | `bugfix-workflow` |
| Explicit diff/completed-work review | `code-review` (prefer new model/session) |
| Residual manual-only verification after automated checks | `manual-runbook` |
| Switch model/session/resume | `handoff` (WRITE/READ) |
| Changelog/commit/push, explicitly requested only | `git-commit-push` (load by ID) |

Project-knowledge skills (`codebase-guide` etc.) use `TASK_Analyze_Codebase_and_Generate_SKILL_v5_11.md` or `TASK_Update_Existing_Skills_from_Code_Changes_v5_11.md` from the kit repo's `tasks/` folder, not this project. Run only on explicit request in a separate session (never with `ui-workflow` or other work); creation stops at its Phase 3.5 approval gate and writes nothing until user approves inventory. Not skills.

## 7. Exploration and Execution Efficiency

Full version + verification gate: `token-discipline`.

- Search first (`rg`/grep) before opening files; read small ranges; don't re-read unchanged files or repeat searches without evidence. Never read/print `.env`, credentials, keys, tokens.
- Load `codebase-guide` once before exploring for project-knowledge tasks, then follow its pointers to specialized skills/references; skip for commits, handoffs, trivial edits. Its corroborated conventions/anti-patterns, performance-sensitive paths, and configured verification commands are the sections 4–5 standard; apply them over generic advice. If it conflicts with code, code wins: report drift and suggest update-skill workflow.
- Make the smallest change: no incidental refactors, new dependency/config/performance mechanism without justification/approval, or scope expansion without asking.
- Find test/build/lint commands in repo (manifest, scripts, Makefile, CI, codebase guide); never invent them. Run the narrowest check first, limit output, follow `token-discipline`'s verification gate before reporting done.
- No long-running servers/watchers unless requested; `ui-workflow`/QA may start the app or dev server for a check and must stop it before finishing. No destructive commands/deployments/production data changes without explicit approval.

## 8. Loop Guard

- At most 3 substantially different fix attempts per problem. Re-running a check after a real change is fine; repeating without a change is not. Fixing a header or comment is not a fix attempt. Undoing a failed attempt is not a flip-flop; repeated runs to measure an intermittent failure rate are not unjustified retries.
- Stop when: 3 attempts fail, the same edit is flip-flopped (A → B → A), the diff grows without progress, or a required decision/permission is missing.
- When stopping: make no further code changes, do not delete or weaken tests to make them pass, then use the `handoff` skill (WRITE) or report the goal, attempts, hypotheses, and what is needed.

## 9. Git

- Do only the Git actions the user requested: "commit" is not permission to push, and "update the changelog" is not permission to commit. Edit the changelog only when asked or required by project policy.
- Do not run `git add .` or `git add -A`. Do not force-push, amend, rebase, or reset unless explicitly asked.
- Do not stage `.opencode/handoff.md`.
- Write commit messages in English with a subject and a body (a change summary plus `Added:`, `Fixed:`, `Improved:` bullets taken from the staged diff), unless the change is trivial or the user explicitly asks for Indonesian.

## 10. UI Work Rules

Applies to every UI, CSS, layout, or theme change, including redesigns through `ui-workflow`. Sections 1–5 still win if they conflict. The full procedure, QA, and design-research rules live in `ui-workflow` and `docs/ui/` (`APP-MAP.md`, `DESIGN-SPEC.md`, `RULES.md`, `QA.md`).

- Before **any UI/CSS/layout change**, read `docs/ui/APP-MAP.md` and `docs/ui/DESIGN-SPEC.md`. If APP-MAP is missing or stale, run `ui-workflow` section C first. If the spec is missing or a custom direction is requested, use `design-spec` after APP-MAP is current and wait for explicit approval before writing only `docs/ui/DESIGN-SPEC.md`; spec approval does not authorize UI implementation. Never invent a palette, mode, font, or token name.
- Use only the project's existing design tokens and theme mechanism. Preserve every feature in APP-MAP §5 and update APP-MAP in the same change. New runtime dependencies need justification and approval per section 7; QA dev tooling, `ui-ux-pro-max` research, and branch/QA rules are in `ui-workflow`.
- A large redesign is a large feature: plan first with `feature-planning`, work one task per session, use `handoff` across sessions, and work on branch `ui-redesign` (creating it is requested when the user asks for a redesign). Do not leave QA servers running; commits/pushes still only when explicitly requested (section 9).
