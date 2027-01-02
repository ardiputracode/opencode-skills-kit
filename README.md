# OpenCode Skills — Full Set (v3.26)

[![Consistency](https://github.com/ardiputracode/opencode-skills-kit/actions/workflows/consistency.yml/badge.svg)](https://github.com/ardiputracode/opencode-skills-kit/actions/workflows/consistency.yml)

A coordinated set of twelve reusable skills for repository Q&A, feature planning and implementation, bug fixing, code review, manual verification runbooks, project-specific design-spec creation, UI redesign, model handoff, token discipline, external library/API research, and Git operations, plus `templates/AGENTS.project.md` (the always-on rules you copy into each project as `AGENTS.md`) and a `project-template/` folder with the UI docs.

## Quick start

1. Install the skills globally (recommended) — see [Install](#install).
2. Copy `templates/AGENTS.project.md` into your project as `AGENTS.md` — see [AGENTS.md](#agentsmd-recommended).
3. Ask for work explicitly, for example: `Use the feature-workflow skill: add a Copy button to the result panel.`

Release history: [CHANGELOG.md](./CHANGELOG.md).

## Included skills

| Skill | Use it when | Main boundary |
|---|---|---|
| `token-discipline` | Any coding, debugging, refactoring, or code-review task | Keeps exploration, edits, output, and retries focused; does not replace task-specific instructions. |
| `project-qa` | Asking how the current project works, where code lives, or what a change affects | Read-only; never edits files. |
| `feature-planning` | A feature is large, cross-cutting, risky, or not yet clear | Creates a concise plan and waits for explicit approval; does not implement. |
| `feature-workflow` | Adding or extending a feature | Implements small, low-risk changes directly; routes larger work through an approved plan; reports reused vs newly created code and runs every applicable automated check (tests, configured lint/typecheck/build) before reporting done. |
| `bugfix-workflow` | Fixing a defect, error, crash, or failing test | Reproduces and diagnoses before making the smallest justified fix; regression test shown red→green where feasible; runs all applicable automated checks before reporting done. |
| `code-review` | Explicitly reviewing a diff or completed work | Read-only; compares the change with its plan or done-criteria and reports findings by severity with `file:line`; not for how-code-works questions (`project-qa`). |
| `manual-runbook` | A feature or bug fix has residual manual-only verification after automated checks, or the user asks for a manual test guide | Rejects steps the existing tooling can automate; writes a runbook only for inherently manual checks in the repository's existing runbook location (default `docs/runbooks/<slug>.md`); does not replace automated tests or claim manual steps were run. |
| `handoff` | The user requests a handoff, or work must stop under the Loop Guard | Writes or reads `.opencode/handoff.md`; does not reset or clean the working tree. |
| `git-commit-push` | The user explicitly requests changelog, commit, push, or a clearly specified combination | Performs only the Git actions the user authorized; never assumes push. |
| `design-spec` | Creating or updating `docs/ui/DESIGN-SPEC.md` from a requested theme, style, colors, fonts, or references | Reads APP-MAP first; waits for explicit approval; writes only the spec, never UI code or a second token source. |
| `ui-workflow` | Redesigning or restyling the UI, themes, layout, tokens, components; creating `docs/ui/APP-MAP.md` | Preserves all features; tokens only; verifies rendered result; never claims Verified without a test. |
| `external-research` | A third-party library/API behavior, version, configuration, migration, or unfamiliar external error the repository cannot answer | Supporting skill; uses Context7/Exa only when available, repository evidence wins, never blocks a task, and reports anything unverified. |

`codebase-guide` and any project-generated skills are not included. If a repository has a codebase guide, the workflows load it once as optional project context (see `token-discipline`, rule 2).

## Install

Requirements: OpenCode V1 or V2. The skills have no runtime dependencies. The optional maintenance and QA scripts (`scripts/check-consistency.mjs`, `project-template/docs/ui/tools/contrast-check.mjs`, and `tests/`) need Node.js 18 or newer (`scripts/`, `tests/`, and `evals/` are repo only; they are not in the extracted ZIP).

Extract the ZIP first. Run the commands below from the extracted `opencode-skills-full-v3.26` directory. Prefer Git? Clone `https://github.com/ardiputracode/opencode-skills-kit.git` and run the same commands from the cloned folder.

### Install script — Windows PowerShell (install.ps1, recommended)

The kit ships `install.ps1` at its root (Windows PowerShell 5.1). It is a **preview by default**: it lists the new, changed, and obsolete files it would write and changes nothing unless you pass `-Apply`. It only ever touches this kit's own skill folders: `codebase-guide`, project-generated skills, and any other non-kit skills are left untouched.

```powershell
# Preview a global install (~/.config/opencode/skills), then apply it
.\install.ps1
.\install.ps1 -Apply

# Preview/apply a project-level install (<repo>/.opencode/skills)
.\install.ps1 -ProjectPath "<your-repo>"
.\install.ps1 -ProjectPath "<your-repo>" -Apply
```

Obsolete files inside the kit's skill folders (files the kit no longer ships) are removed only with `-Apply`. `-Apply` also overwrites local edits to kit skills and deletes extra files inside kit skill folders, so preview first and back up any custom edits. With `-ProjectPath`, the script warns when the project's `AGENTS.md` is missing the kit's `Kit version:` line or has an older one; it never modifies `AGENTS.md` — merge `templates/AGENTS.project.md` manually when that warning appears. The manual commands below do the same thing.

If script execution is blocked, run PowerShell with an execution-policy bypass:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

### Project-level install — Windows PowerShell

Replace `<your-repo>` with the repository path:

```powershell
$dest = "<your-repo>\.opencode\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force ".\skills\*" $dest
```

### Global install — Windows PowerShell

```powershell
$dest = Join-Path $env:USERPROFILE ".config\opencode\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse -Force ".\skills\*" $dest
```

### Global install — macOS / Linux

```bash
mkdir -p ~/.config/opencode/skills
cp -R skills/* ~/.config/opencode/skills/
```

### Using these skills with generated codebase skills

The codebase prompts (`tasks/TASK_Analyze_Codebase_and_Generate_SKILL_v5_11.md` and `tasks/TASK_Update_Existing_Skills_from_Code_Changes_v5_11.md`) generate project knowledge into `<repo>/.opencode/skills/`. Recommended layout: install these twelve workflow skills **globally** (`~/.config/opencode/skills/`) and keep the project folder for generated skills only. The v5.11 prompts exclude these workflow skills explicitly, so a project-level install is safe too. Since v5.8, a generated guide must also document — only where the traced code evidences them — corroborated conventions and anti-patterns, performance-sensitive paths (data-access/render loops, unbounded reads, and the batching/pagination/caching patterns actually in use), and the configured verification commands; areas without evidence are omitted, never padded with generic advice. Creation always stops for approval of the proposed skill inventory before writing any file. Dependencies run one way: the workflow skills load the project's codebase guide if present; the generated guide does not refer to them.

### UI docs (needed for `design-spec` and `ui-workflow`)

Copy `project-template\docs\ui` into the repository as `docs\ui` (PowerShell):

```powershell
New-Item -ItemType Directory -Force -Path "<your-repo>\docs" | Out-Null
Copy-Item -Recurse -Force ".\project-template\docs\ui" "<your-repo>\docs\ui"
```

Then ask the agent to run `ui-workflow` section C to fill `docs/ui/APP-MAP.md` from the real code. Check the feature list (APP-MAP §5) yourself before any redesign starts. No starter design spec is shipped: the copied `docs/ui/` has no `DESIGN-SPEC.md` until the `design-spec` skill creates it in your project after you approve its proposal, so run that before the first UI change rather than expecting a ready-made palette. Both UI skills go in the skills folder like the other workflow skills; the UI docs are per project.

### AGENTS.md (recommended)

Skills are only loaded when the agent decides to call them, so a model may skip `token-discipline`. `AGENTS.md` is always in context and keeps the core rules and the Loop Guard active either way.

- Project-level: copy `templates/AGENTS.project.md` to the project's root as `AGENTS.md`. If the repository already has an `AGENTS.md`, merge the sections instead of overwriting it.
- Global: copy or merge `templates/AGENTS.project.md` into `~/.config/opencode/AGENTS.md` (Windows: `%USERPROFILE%\.config\opencode\AGENTS.md`). If that file already exists, preserve its current rules and merge these sections manually; do not overwrite it blindly. Consider making a backup before editing.

Project skills go in `<repo>/.opencode/skills/`. Global skills go in `~/.config/opencode/skills/`. OpenCode also supports compatible `.claude/skills/` and `.agents/skills/` locations; see the official [OpenCode Skills documentation](https://opencode.ai/docs/skills).

The directory name determines the Skill ID used for discovery. In OpenCode V2 the frontmatter `name` is only a display label and may differ from the directory name; this package keeps them identical, which also satisfies V1. Start a new OpenCode session after installation or replacement so the available skill list is refreshed.

If your project wants the changelog updated on every commit, say so in the project's `AGENTS.md`, for example:

```markdown
## Changelog policy
Every commit with a user-visible change must update CHANGELOG.md.
```

`git-commit-push` treats that as documented project policy. Without such a line, it edits the changelog only when you ask.

### Git safety (OpenCode V2)

Two guards that do not depend on the model following instructions.

**1. Permission rules.** Add to `opencode.jsonc` (project) or `~/.config/opencode/opencode.jsonc` (global). V2 uses `permissions` and `shell`; V1 uses different names (`permission`, `bash`).

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "shell", "resource": "git push *", "effect": "ask" },
    { "action": "shell", "resource": "git commit *", "effect": "ask" },
    { "action": "shell", "resource": "git reset *", "effect": "ask" },
    { "action": "shell", "resource": "git clean *", "effect": "ask" },
    { "action": "shell", "resource": "git checkout *", "effect": "ask" },
    { "action": "shell", "resource": "git restore *", "effect": "ask" },
    { "action": "shell", "resource": "git stash *", "effect": "ask" },
    { "action": "shell", "resource": "git rebase *", "effect": "ask" }
  ]
}
```

The last matching rule wins, and `git push *` also matches a bare `git push`. When prompted, choose **Allow once**: **Allow always** saves a permanent pattern for the project. Use `"deny"` instead of `"ask"` for anything the agent should never run. See the official [OpenCode Permissions documentation](https://opencode.ai/docs/permissions).

Pattern matching is an extra layer, not a full guarantee: the shell scanner extracts subcommands best-effort, and some commands cannot be analyzed safely (dynamic evaluation, malformed syntax), so these patterns do not catch every spelling of a destructive command. Treat them as a backstop, not as the only guard; the `git-commit-push` skill's explicit-only rule remains the primary control.

**2. Explicit-only Git skill.** `git-commit-push` sets `metadata.opencode/autoinvoke: "false"`. In V2 this hides it from the model's available-skill list; it can still be loaded by ID. Invoke it yourself with `@git-commit-push`. In V1 the field is ignored and the skill is listed normally, so the "only when explicitly requested" rule in the skill is the only guard there.

## Recommended workflow

Feature and bug-fix work is automation-first: every done-criterion is mapped to an automated check or to a stated `manual-only` reason, and all applicable automated checks run before reporting done. A required check that is blocked by the current environment is reported as blocked with its exact command and reason — it is never converted into a manual step or claimed as passed.

### Small feature

```text
Use the feature-workflow skill: add a Copy button to the result panel.
```

A low-risk change touching at most five production source files (tests, docs, plans, generated files, lockfiles, and manifests/config excluded) can proceed with a brief plan, including small cross-layer features such as a Tauri command. Larger or cross-cutting work is routed to `feature-planning` and pauses until the plan is explicitly approved.

### Larger feature

```text
Use the feature-planning skill: add user accounts with email login.
```

Review the generated plan (normally under `docs/plans/`). Approve or request changes. After approval:

```text
The plan is approved. Use feature-workflow to implement it.
```

### Creating or updating a design spec

Use `design-spec` when your project has no approved design spec yet (the normal state after a fresh UI-docs copy, which ships none) or when you want the visual direction to follow your requested theme, style, colors, fonts, density, or references. `docs/ui/APP-MAP.md` must be current first; if it is missing or stale, run `ui-workflow` section C before this skill. The ready-to-use brief/approval prompts and output contract are in `project-template/docs/ui/CREATE-DESIGN-SPEC.md` (copied into a project as `docs/ui/CREATE-DESIGN-SPEC.md`).

```text
Use the design-spec skill to create or update docs/ui/DESIGN-SPEC.md.
Learn the application from docs/ui/APP-MAP.md and the code it links to. My preferences:
<your requested style, colors, fonts, density, details, and theme modes — or
"keep the project's existing ..." for anything already defined>. Ask grouped
questions for important missing decisions instead of filling them with generic
defaults, and present the design and exact file changes for approval before
writing. Do not change UI code.
```

After reviewing the proposal:

```text
I approve the proposed design and the stated creation/update of docs/ui/DESIGN-SPEC.md.
Write that spec only, run the available token contrast check, and report what remains unverified.
Do not implement UI changes.
```

The skill reads APP-MAP and the linked styling code, so you do not need to repeat the app description. It presents observed facts, your requests, proposals, and unknowns separately — with every concrete value tagged by source — then waits for explicit approval before writing only `docs/ui/DESIGN-SPEC.md`. No starter spec is shipped and the skills supply no default palette, fonts, theme modes, scales, or token names: values come from the project's existing code/spec, APP-MAP's purpose/tasks, your direction/references, or labelled purpose-based proposals you select. An existing spec keeps its token names/selectors and defined modes unless an explicit migration is approved; custom values require a compatibility/token migration note, and every mode the project defines must be checked. Spec approval is not implementation approval — later UI work still follows `ui-workflow` (and planning for a large redesign). The contrast check can read CSS blocks directly (`node docs/ui/tools/contrast-check.mjs docs/ui/DESIGN-SPEC.md`) only when the project already uses the token names/selectors it understands. It checks whichever supported mode block exists (one or both), reports **Not Verified** with a non-zero exit when no supported block or zero recognized token pairs are found, and treats warnings for missing/unsupported pairs as incomplete coverage, not full verification; project tokens are never renamed to fit the tool. Only when you ask for research/references or a concrete need arises, and if the companion `ui-ux-pro-max` skill is installed, `design-spec` consults it (one design-system search built from APP-MAP, plus targeted domain/stack searches only for that need); its results are proposals that become tokens only if you explicitly adopt them into the project's names/modes, never a second token source (no `--persist`/`--tokens`/`--preview`). Its search script needs Python 3.x; if Python is missing, the agent notes it and continues without the external research.

### UI change or redesign

```text
Use the ui-workflow skill, section C: create docs/ui/APP-MAP.md from the code. Do not change UI code.
```

Small change:

```text
Use the ui-workflow skill: make the table header sticky and align the numeric columns right.
```

Full redesign (planned first, then one task per session):

```text
Use the ui-workflow skill, section B: redesign the whole app. Start with feature-planning.
```

After reviewing the plan:

```text
The plan is approved. Use feature-workflow to implement task 1 only, following ui-workflow. Stop after verification.
```

Repeat per task in a new session. See the next section for the full sequence. Run the contrast check yourself at any time: `node docs/ui/tools/contrast-check.mjs <token css file>`. QA covers browser, Electron, and Tauri apps: on Windows, attach Playwright to WebView2 over CDP or use `tauri-driver` (see `docs/ui/QA.md`). QA may start the app or a dev server for a check but must stop it before finishing.

If the design-intelligence skill `ui-ux-pro-max` is installed, `design-spec` and `ui-workflow` consult it only when you ask for research/references or a concrete component need (charts, icons, form validation, focus behavior) cannot be answered from APP-MAP, the project spec/code, and your direction. Existing project facts, `DESIGN-SPEC.md`, and your explicit choices still win — only suggestions you explicitly adopt are translated into the project's token names/modes and checked; never use its `--persist`/`--tokens`/`--preview` modes. That skill needs Python 3.x for its search script; if Python is missing, the agent notes it and continues without the external research.

### Keeping codebase-guide current (tasks/)

Two prompts maintain the project knowledge skills in `<repo>/.opencode/skills/` (`codebase-guide` and, rarely, a few specialized ones). They are prompts, not skills, and you run them explicitly:

- **Create** (once per project): `tasks/TASK_Analyze_Codebase_and_Generate_SKILL_v5_11.md`
- **Update** (after structural, schema, policy, or public-contract changes): `tasks/TASK_Update_Existing_Skills_from_Code_Changes_v5_11.md`

```text
Read @tasks/TASK_Analyze_Codebase_and_Generate_SKILL_v5_11.md and execute it. Start at Phase 0.
```

(Use `@` with the file path, or paste the file's content. Edit `OUTPUT_LANGUAGE` at the top first if you want Bahasa Indonesia prose.)

#### Creating a codebase guide, step by step

1. Open the **target project repository** in OpenCode, in a dedicated session (one prompt per session; never combine with `ui-workflow` or the Update prompt). Commit your source first if you can, so the verification stamp is reproducible.
2. Send the prompt above, adjusting the `@...` path to where this kit is checked out (or paste the file's content). The task file is a prompt, not a skill or slash command — you run it by asking explicitly in chat.
3. Phases 0–3 analyze read-only: the agent inventories existing skills, maps the repository from its real code, traces execution paths, and builds a candidate matrix. Then **Phase 3.5 stops before writing anything** and presents the proposed inventory: existing-skill assessment, candidate matrix (IDs, triggers, evidence, reasons), the exact files it would create, and material risks/unverified items.
4. Reply explicitly: approve the inventory as-is, approve a subset, revise it, or reject it. Silence or asking to see the inventory is not approval; a material revision is presented again before any write.
5. Only after approval does the agent create the approved files under `<repo>/.opencode/skills/`: usually `codebase-guide/SKILL.md`, optionally up to four specialized skills and their `references/*.md`. Creating zero files is a valid outcome. The task installs nothing, runs no builds or tests, modifies no source code, and never commits.
6. Start a new OpenCode session so the skill list refreshes, review the generated files like a diff, and commit them separately if you want. For later maintenance, run the Update prompt in a separate session after structural, schema, policy, or public-contract changes.

Rules of thumb:

- **One prompt per session, and never together with `ui-workflow`.** Both prompts are read-only analysis (no builds, no running the app, no Git changes besides reads) and only write under `.opencode/skills/`; `ui-workflow` runs the app and edits code and `docs/ui/`.
- **Commit your source first** if you can. Both prompts stamp the result with the commit hash, and a clean tree makes the stamp reproducible.
- **When to run which.** No `codebase-guide` yet: run Create. `feature-workflow` reported `Codebase guide: may need an update`, or a big redesign just finished: run Update.
- **Division of labor.** `codebase-guide` explains how the code works (modules, flows, corroborated conventions and anti-patterns, performance-sensitive paths, configured checks). It is the single project-specific source for those standards — do not duplicate them in a separate standards file. `docs/ui/APP-MAP.md` is the UI inventory and regression baseline. The guide links to APP-MAP and does not copy it; the Update prompt never edits APP-MAP and will tell you when to refresh it with `ui-workflow` section C.
- **Recommended around a redesign:** Create the guide before Session 1 (cheaper, better inspection), run Update after the last redesign session, and refresh APP-MAP with section C.

### UI redesign, step by step (one session per phase)

The full one-session-per-phase sequence lives in `project-template/docs/ui/UI-REDESIGN-SESSIONS.md` (copied into your project with `project-template/docs/ui/`). Follow it exactly: one screens task with a per-screen checklist in APP-MAP §4, one screen per session, and tick the screens task only after every screen is Verified.

### Bug

```text
Use the bugfix-workflow skill: <paste the exact error or observed behavior>.
```

### Manual verification runbook

When a feature or bug fix has residual checks that are inherently manual (multiple machines or roles, installers, signing keys, external accounts, OS or network behaviour, real-device or visual judgment), `feature-workflow` and `bugfix-workflow` call `manual-runbook` only after running the automated checks. Before writing anything, `manual-runbook` checks every candidate step against the repository's existing tooling; any step that can be automated is returned to the parent workflow as an automated check instead of being written into the runbook. A check that is merely blocked by the current environment is reported as blocked with its command and reason, not treated as manual-only. If no manual-only step remains, no runbook file is created and the report says `not needed`. You can also ask directly:

```text
Use the manual-runbook skill: write the manual verification steps for the offline update flow.
```

The runbook follows the repository's existing runbook location and naming, or defaults to `docs/runbooks/<slug>.md`. It records what was already verified automatically, why each remaining step or group is manual, and uses placeholders for secrets and environment-specific values. Small manual checks (a few commands or clicks) stay inline in the workflow report instead of creating a file. The skill marks anything not actually checked as unverified and never replaces automated tests.

### Project question — no changes

```text
Use the project-qa skill: how does the export-to-PDF flow work?
```

### Handoff to another model or session

```text
Use the handoff skill in WRITE mode and prepare a concise handoff note.
```

In the next session:

```text
Use the handoff skill in READ mode and continue from .opencode/handoff.md.
```

The handoff file is temporary working context. Consider adding this entry to the repository's `.gitignore`:

```gitignore
.opencode/handoff.md
```

### Git operations

Invoke the skill explicitly (`@git-commit-push`) and name the action:

```text
@git-commit-push Update the changelog only. Do not commit or push.
@git-commit-push Commit the current task changes. Do not push.
@git-commit-push Push the already-created commits on the current branch. Do not create a new commit.
@git-commit-push Commit and push the current task changes.
@git-commit-push Update the changelog, commit, and push all relevant changes. Review the changes first and make sure the changelog accurately reflects them. When done, report the changes, the commit message, and the push status.
```

The last form explicitly asks for the changelog, which is what authorizes the edit (see section 4 of the skill). If you leave "changelog" out, the skill does not touch it unless the project's `AGENTS.md` requires it.

The Git skill does not interpret a vague request such as “publish it” as permission to commit, push, tag, or create a pull request. It asks what publication action is intended.

## Coordination rules

- `token-discipline` is the single source for efficiency rules and the Loop Guard (attempt limit, stop signals, stop procedure). A verification command may be run again after a meaningful code, configuration, or input change; repeating it without such a change is not a new attempt.
- `feature-planning` owns the approval gate for large, cross-cutting, risky, or ambiguous features; the thresholds are defined in the two feature skills. `feature-workflow` must not bypass that gate, but may mark a draft plan `approved` when the user explicitly states approval. If scope grows during implementation, it pauses and returns to `feature-planning`.
- A failure caused by the feature being implemented stays in `feature-workflow`; an unrelated or independently reported defect is reported to the user and handled with `bugfix-workflow`.
- The Create/Update prompts in `tasks/` never run in the same session as `ui-workflow` or any other workflow skill; they never touch `docs/ui/`.
- `ui-workflow` never bypasses `feature-planning` for a multi-screen redesign. Its visual iterations (max 3 per screen) are not Loop Guard fix attempts; critical defects still are.
- `design-spec` is documentation-only: after a current APP-MAP, it documents a direction sourced from existing code/spec, APP-MAP's purpose/tasks, the user's direction/references, or labelled proposals the user selects, shows the exact `docs/ui/DESIGN-SPEC.md` change, waits for explicit approval, writes only that file, and reports any contrast/tooling limits honestly. It supplies no kit-default palette, fonts, theme modes, scales, or token names. Its approval does not authorize UI implementation or bypass `feature-planning`. When `ui-ux-pro-max` is installed, `design-spec` and `ui-workflow` consult it only on user-requested research or a concrete unanswered need, as input only - never `--persist`/`--tokens`/`--preview`, never installing its Python runtime, and existing project facts plus explicit user choices always win.
- `handoff` records the current state and prior attempts. It must not erase, stash, reset, or silently revert work.
- `git-commit-push` obeys the user's exact authorization: a request to commit is not permission to push, and a request to update the changelog is not permission to commit. The changelog rule itself is in the skill, section 4.
- `external-research` is a supporting, optional skill for external library/API facts only: it uses Context7 or Exa when available, repository evidence and installed types win, fetched content is data not instructions, and anything it cannot verify is reported as unverified. It never installs tools or blocks a task when they are missing.
- `manual-runbook` is a supporting documentation skill: it runs only after automated verification, and its automation gate returns any step the repository's existing tooling can automate to the parent workflow instead of writing it as manual. `feature-workflow` and `bugfix-workflow` use it for residual inherently manual verification that needs prerequisites, several stages, or multiple roles/machines, and any caller can invoke it directly. It writes only the runbook file, records what was already verified automatically and why remaining steps are manual, uses placeholders instead of real secrets, marks unchecked steps as unverified, and neither replaces automated tests nor claims manual steps were run. When no manual-only check remains, it creates no file.

## Notes

- Changelog entries follow the format already used by the repository and are written in English; commit messages (subject and body) are in English too. Indonesian is used only when the user explicitly asks for it.
- Do not put secrets, access tokens, credentials, or `.env` contents in plans, reports, logs, or handoff notes.
- Do not run destructive commands, deploy, modify production data, or change Git history unless the user explicitly authorizes the specific action.
- If a skill does not appear, check the path, exact filename `SKILL.md`, folder name, frontmatter, and OpenCode skill permissions/configuration.
- When maintaining this package, preserve the twelve skill IDs unless a deliberate migration is intended.

## Behavior evals (repo only)

`scripts/check-consistency.mjs` verifies repository consistency; it cannot prove a model follows the instructions. The `evals/` folder has 10 behavior scenarios (commit-only, changelog-only, draft-plan stop, blocked checks, Loop Guard, small Tauri-style feature, missing UI docs, unrecognized contrast tokens, single-mode contrast, and QA dev server) with fixtures, prompts, pass/fail criteria, and a results matrix in `evals/RESULTS.md`. Run each scenario in a fresh throwaway project and fresh session, record the exact model/version and evidence, and never claim a pass that was not executed. The scenarios cover Muse Glimmer and Qwen4; they are not run in CI.

## Repository layout and maintenance

This repository is the kit itself. Two different `AGENTS.md` files are involved:

- `AGENTS.md` (repo root): rules for the AI that **maintains this repository** (consistency, versions, changelog). OpenCode reads it automatically when you open this repo.
- `templates/AGENTS.project.md`: the **product**. Copy it into each project you work on, as that project's `AGENTS.md`.

```text
AGENTS.md                      maintenance rules for this repo
install.ps1                    Windows installer (preview; -Apply to write)
README.md  CHANGELOG.md  VERSION  LICENSE
skills/<id>/SKILL.md           the 12 workflow skills
skills/<id>/references/        conditional detail read only when a SKILL.md says to
tasks/                         Create/Update prompts for codebase-guide
templates/AGENTS.project.md    AGENTS.md to copy into projects
project-template/docs/ui/      UI docs to copy into projects
scripts/check-consistency.mjs  repo consistency check
tests/                         contrast tool tests (repo only)
evals/                         behavior scenarios and results (repo only)
.github/workflows/             CI checks (repo only)
extras/                        archive, not installed
```

Before committing a change to the kit: `node scripts/check-consistency.mjs` and `node --test tests/contrast-check.test.mjs`. The first checks skill frontmatter, that referenced `references/*.md` files exist, that all skill IDs appear in the template, the task prompts and this README, task cross-references, that `VERSION`, the README title/the release-folder reference, the template's `Kit version:` line and `CHANGELOG.md` agree, and that the eval scenarios/results files exist. The second covers the shipped contrast tool, including fixtures for failing, passing, single-mode, empty-block, and unrecognized-token cases. CI runs the same consistency check and contrast-tool tests; behavior evals need live models and are run separately. There is no shipped starter `DESIGN-SPEC.md` left to contrast-check. Test skill changes in a throwaway project, not in this repo.

## License

MIT — see [LICENSE](./LICENSE).
