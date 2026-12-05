# OpenCode Skills — Full Set (v3.8)

A coordinated set of eight reusable skills for repository Q&A, feature planning and implementation, bug fixing, UI redesign, model handoff, token discipline, and Git operations, plus `templates/AGENTS.project.md` (the always-on rules you copy into each project as `AGENTS.md`) and a `project-template/` folder with the UI docs.

## Repository layout and maintenance

This repository is the kit itself. Two different `AGENTS.md` files are involved:

- `AGENTS.md` (repo root): rules for the AI that **maintains this repository** (consistency, versions, changelog). OpenCode reads it automatically when you open this repo.
- `templates/AGENTS.project.md`: the **product**. Copy it into each project you work on, as that project's `AGENTS.md`.

```text
AGENTS.md                      maintenance rules for this repo
README.md  CHANGELOG.md  VERSION
skills/<id>/SKILL.md           the 8 workflow skills
tasks/                         Create/Update prompts for codebase-guide
templates/AGENTS.project.md    AGENTS.md to copy into projects
project-template/docs/ui/      UI docs to copy into projects
scripts/check-consistency.mjs  repo consistency check
extras/                        archive, not installed
```

Before committing a change to the kit: `node scripts/check-consistency.mjs`. It checks skill frontmatter, that all skill IDs appear in the template, the task prompts and this README, task cross-references, and that `VERSION`, the README title and `CHANGELOG.md` agree. Test skill changes in a throwaway project, not in this repo.

## What changed in v3.8

- **New skill `ui-workflow`.** Three routes: A small UI change, B full redesign (planned through `feature-planning`, one task per session, with `handoff` between sessions), C create or refresh `docs/ui/APP-MAP.md`. It keeps every feature working, uses design tokens only, checks Light and Dark, and updates APP-MAP in the same change.
- **`project-template/docs/ui/`.** `DESIGN-SPEC.md` (Midnight Indigo dark + Cool Neutral light tokens, theme mechanics, anti-flash), `RULES.md`, `QA.md`, `APP-MAP.template.md` (the project's UI memory, so later changes are not blind) and `tools/contrast-check.mjs` (WCAG check from the CSS tokens, Node only, no dependencies). All token pairs in the spec pass the script.
- **Codebase prompts included (`tasks/`, v5.5).** The two prompts for creating and updating `codebase-guide` (previously shipped separately) are now in the package. Changes from v5.4: `ui-workflow` is added to the workflow skills they never audit, stamp, or treat as a same-purpose skill (without this, the Update prompt would audit `ui-workflow` as if it were project knowledge); both prompts read `docs/ui/APP-MAP.md` when present, the guide links to it instead of duplicating it, and the Update prompt recommends refreshing it via `ui-workflow` section C. Everything else is unchanged. See "Keeping codebase-guide current".
- **Small edits to existing skills.** `feature-workflow` (step 9 and a `UI map:` report line), `bugfix-workflow` (UI defects follow `ui-workflow` section A), `feature-planning` (pointer for UI redesign plans). No other rule changed.
- **`templates/AGENTS.project.md` is now the extended version** (sections 1–10: language and header-comment rules, skills routing, efficiency, Loop Guard, Git, UI work). The short English v3.7 file is kept as `extras/AGENTS.v3.7.en.md`. If you use the short one, copy section 10 of the new file into it.

## What changed in v3.7

- **PowerShell command-chaining rule.** In PowerShell 5.1 agents no longer use `&&` or `||`, nor chain dependent steps with `;` (which continues after a failure). They run commands one at a time and check `$LASTEXITCODE` before continuing, especially commit before push. The rule is in `AGENTS.md` and in `token-discipline` (rule 12, which opens "Commands and verification"; later rules shifted by one).

## What changed in v3.6

- **File-writing rule for Windows/PowerShell.** Multi-line text files are written with the edit/write tools, not shell heredocs, redirects, or `-replace`, and existing encoding and line endings are kept. The rule is in `AGENTS.md` (always on), in `token-discipline` (rule 11), and in `git-commit-push` (the temporary commit-message file is created with the write tool).

## What changed in v3.5

- **`feature-workflow` flags guide drift.** Its final report has a `Codebase guide` line (only when the project has a guide): `unchanged`, or `may need an update` with the affected area, so you know when to run the update workflow.

### Using these skills with generated codebase skills

The codebase prompts (`tasks/TASK_Analyze_Codebase_and_Generate_SKILL_v5_5.md` and `tasks/TASK_Update_Existing_Skills_from_Code_Changes_v5_5.md`) generate project knowledge into `<repo>/.opencode/skills/`. Recommended layout: install these eight workflow skills **globally** (`~/.config/opencode/skills/`) and keep the project folder for generated skills only. The v5.5 prompts also exclude these eight skills explicitly, so a project-level install is safe too. Dependencies run one way: the workflow skills load the project's codebase guide if present; the generated guide does not refer to them.

## What changed in v3.4

- **Fuller commit messages.** `git-commit-push` previously asked only for a short body, and only when several change types were involved, so single-type changes got a subject line alone. The body is now required (overview plus grouped `Added:` / `Fixed:` / `Improved:` bullets taken from the staged diff) unless the change is trivial, and it no longer shrinks to match a terse commit history.
- **Multi-line messages are committed through a temporary file** (`git commit -F`), because a multi-line `-m` string is often cut down to the subject by shell quoting, especially in PowerShell.
- **Changelog entries and the final report** carry the same level of detail as the commit body, and the report shows the full commit message.

## What changed in v3.3

- **One consistent way to use the project's codebase guide.** `token-discipline`, `project-qa`, `feature-planning`, `feature-workflow`, and now `bugfix-workflow` load it once if present, and refer to `token-discipline` for the details. The wording is "the project's codebase guide (normally `codebase-guide`)", so a project-qualified ID such as `<project-slug>-codebase-guide` still works.
- **Load only when it pays off.** The guide is skipped for commits, handoffs, and trivial edits, and specialized skills are reached through the guide's own pointers instead of being listed here.
- **Code wins.** If the guide conflicts with code you read, trust the code and report the drift so the guide can be updated.
- **`AGENTS.md`** has one extra line with the same rule, so it applies even when the model never loads a skill.

## What changed in v3.2

- **Shorter `AGENTS.md`.** The routing table now points to the skills for thresholds instead of repeating them, and the Git rule is one line.
- **Less duplication.** Feature-planning thresholds live only in the skills, and the changelog rule lives only in `git-commit-push` section 4. This README and `AGENTS.md` refer to them.
- **`git-commit-push` is hidden from the model's skill list** (`opencode/autoinvoke: "false"`), so the model does not pick it on its own. You invoke it explicitly. See [Git safety](#git-safety-opencode-v2).
- **Permission rules** for `git push`, `git commit`, and `git reset` (V2 format) are included below.

Earlier versions: v3.6 added the file-writing rule for Windows/PowerShell. v3.5 added the `Codebase guide` line to the `feature-workflow` report. v3.4 required a full commit-message body. v3.3 unified how workflows use the project's codebase guide. v3.2 shortened `AGENTS.md`, removed duplicated rules, and added the Git permission rules and the explicit-only `git-commit-push`. v3.1 made resolved handoffs non-resumable without an explicit reopen and made changelog edits opt-in. v3 fixed the plan-approval deadlock, added path re-checks and the class D routing, made `token-discipline` the single source for the Loop Guard, and introduced `AGENTS.md`.

## Included skills

| Skill | Use it when | Main boundary |
|---|---|---|
| `token-discipline` | Any coding, debugging, refactoring, or code-review task | Keeps exploration, edits, output, and retries focused; does not replace task-specific instructions. |
| `project-qa` | Asking how the current project works, where code lives, or what a change affects | Read-only; never edits files. |
| `feature-planning` | A feature is large, cross-cutting, risky, or not yet clear | Creates a concise plan and waits for explicit approval; does not implement. |
| `feature-workflow` | Adding or extending a feature | Implements small, low-risk changes directly; routes larger work through an approved plan. |
| `bugfix-workflow` | Fixing a defect, error, crash, or failing test | Reproduces and diagnoses before making the smallest justified fix. |
| `handoff` | The user requests a handoff, or work must stop under the Loop Guard | Writes or reads `.opencode/handoff.md`; does not reset or clean the working tree. |
| `git-commit-push` | The user explicitly requests changelog, commit, push, or a clearly specified combination | Performs only the Git actions the user authorized; never assumes push. |
| `ui-workflow` | Redesigning or restyling the UI, themes, layout, tokens, components; creating `docs/ui/APP-MAP.md` | Preserves all features; tokens only; verifies rendered result; never claims Verified without a test. |

`codebase-guide` and any project-generated skills are not included. If a repository has a codebase guide, the workflows load it once as optional project context (see `token-discipline`, rule 2).

## Install

Extract the ZIP first. Run the commands below from the extracted `opencode-skills-full-v3.7` directory.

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

### UI docs (needed only for `ui-workflow`)

Copy `project-template\docs\ui` into the repository as `docs\ui` (PowerShell):

```powershell
New-Item -ItemType Directory -Force -Path "<your-repo>\docs" | Out-Null
Copy-Item -Recurse -Force ".\project-template\docs\ui" "<your-repo>\docs\ui"
```

Then ask the agent to run `ui-workflow` section C to fill `docs/ui/APP-MAP.md` from the real code. Check the feature list (APP-MAP §5) yourself before any redesign starts. The `ui-workflow` skill itself goes in the skills folder like the other seven; the UI docs are per project.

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
    { "action": "shell", "resource": "git reset *", "effect": "ask" }
  ]
}
```

The last matching rule wins, and `git push *` also matches a bare `git push`. When prompted, choose **Allow once**: **Allow always** saves a permanent pattern for the project. Use `"deny"` instead of `"ask"` for anything the agent should never run.

**2. Explicit-only Git skill.** `git-commit-push` sets `metadata.opencode/autoinvoke: "false"`. In V2 this hides it from the model's available-skill list; it can still be loaded by ID. Invoke it yourself with `@git-commit-push`. In V1 the field is ignored and the skill is listed normally, so the "only when explicitly requested" rule in the skill is the only guard there.

## Recommended workflow

### Small feature

```text
Use the feature-workflow skill: add a Copy button to the result panel.
```

A low-risk change touching at most three files can proceed with a brief plan. Larger or cross-cutting work is routed to `feature-planning` and pauses until the plan is explicitly approved.

### Larger feature

```text
Use the feature-planning skill: add user accounts with email login.
```

Review the generated plan (normally under `docs/plans/`). Approve or request changes. After approval:

```text
The plan is approved. Use feature-workflow to implement it.
```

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

Repeat per task in a new session. See the next section for the full sequence. Run the contrast check yourself at any time: `node docs/ui/tools/contrast-check.mjs <token css file>`.

### Keeping codebase-guide current (tasks/)

Two prompts maintain the project knowledge skills in `<repo>/.opencode/skills/` (`codebase-guide` and, rarely, a few specialized ones). They are prompts, not skills, and you run them explicitly:

- **Create** (once per project): `tasks/TASK_Analyze_Codebase_and_Generate_SKILL_v5_5.md`
- **Update** (after structural, schema, policy, or public-contract changes): `tasks/TASK_Update_Existing_Skills_from_Code_Changes_v5_5.md`

```text
Read @tasks/TASK_Analyze_Codebase_and_Generate_SKILL_v5_5.md and execute it. Start at Phase 0.
```

(Use `@` with the file path, or paste the file's content. Edit `OUTPUT_LANGUAGE` at the top first if you want Bahasa Indonesia prose.)

Rules of thumb:

- **One prompt per session, and never together with `ui-workflow`.** Both prompts are read-only analysis (no builds, no running the app, no Git changes besides reads) and only write under `.opencode/skills/`; `ui-workflow` runs the app and edits code and `docs/ui/`.
- **Commit your source first** if you can. Both prompts stamp the result with the commit hash, and a clean tree makes the stamp reproducible.
- **When to run which.** No `codebase-guide` yet: run Create. `feature-workflow` reported `Codebase guide: may need an update`, or a big redesign just finished: run Update.
- **Division of labor.** `codebase-guide` explains how the code works (modules, flows, conventions, checks). `docs/ui/APP-MAP.md` is the UI inventory and regression baseline. The guide links to APP-MAP and does not copy it; the Update prompt never edits APP-MAP and will tell you when to refresh it with `ui-workflow` section C.
- **Recommended around a redesign:** Create the guide before Session 1 (cheaper, better inspection), run Update after the last redesign session, and refresh APP-MAP with section C.

### UI redesign, step by step (one session per phase)

Local or small-context models lose the rules in a long session, so a redesign is split into short sessions. Persistent memory between sessions is the files, not the chat: `docs/ui/APP-MAP.md` (what the UI contains, status per screen), `docs/plans/ui-redesign.md` (tasks with checkboxes) and, if a session stopped mid-task, `.opencode/handoff.md`. Start every session in **Build** mode from the repository root.

Optional before Session 1: create `codebase-guide` with the Create prompt (see "Keeping codebase-guide current"). Optional after the last session: run the Update prompt in its own session.

**Session 1 — Inspect (APP-MAP, no UI code changes)**

```text
Use the ui-workflow skill, section C: create docs/ui/APP-MAP.md from the code. Do not change UI code.
```

Before continuing, check APP-MAP §5 (feature list) yourself. Missing features here mean missing regression tests later. Ask the agent to add anything it missed.

**Session 2 — Plan**

```text
Use the ui-workflow skill, section B: redesign the whole app. Start with feature-planning and save the plan to docs/plans/ui-redesign.md. Do not implement anything yet.
```

Read the plan (max 8 tasks: baseline, tokens + themes, app shell + navigation, screens in groups, regression + QA, close-out). Request changes, or approve in the next session.

**Sessions 3, 4, 5, ... — one plan task per session**

```text
The plan is approved. Use feature-workflow to implement task <N> only, following ui-workflow. Stop after its verification and report.
```

Typical order: baseline (task 1 or 2) → tokens, Light/Dark/System, anti-flash → app shell and navigation → screens, one group per session → regression. The agent ticks a task only after its verification passes. For a very large screen, give it its own session.

**Last session — Regression and close-out**

```text
Use ui-workflow: finish the remaining plan tasks. Click-test every feature ID in docs/ui/APP-MAP.md section 5, run QA Tier 2 on the critical screens, update APP-MAP, then give the compact final report from docs/ui/QA.md.
```

**Starting a new session after a break**

```text
Read docs/plans/ui-redesign.md and docs/ui/APP-MAP.md. Continue with the next unchecked task using ui-workflow. Do not re-explore the whole project.
```

If the previous session stopped on a failure (Loop Guard), use instead: `Use the handoff skill in READ mode and continue from .opencode/handoff.md.`

Tips:

- **Checkpoint per task.** After you have reviewed a task, commit it yourself: `@git-commit-push Commit the current task changes. Do not push.` That gives you a rollback point per phase.
- **Context.** If a session slows down or the agent forgets rules, run `/compact` or open a new session with the "after a break" prompt above.
- **Model choice.** Inspection (session 1) and regression (last session) benefit most from a stronger model; the middle sessions are mostly mechanical and run fine on a local model.
- **No browser or no vision.** The agent marks screens `Not Verified` instead of pretending. Open the screenshots in `.ui-review/screenshots/` yourself.
- **Small project** (a single-page web app): you can merge tokens, shell and screens into one session and use QA Tier 1 only.

### Bug

```text
Use the bugfix-workflow skill: <paste the exact error or observed behavior>.
```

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
- `handoff` records the current state and prior attempts. It must not erase, stash, reset, or silently revert work.
- `git-commit-push` obeys the user's exact authorization: a request to commit is not permission to push, and a request to update the changelog is not permission to commit. The changelog rule itself is in the skill, section 4.

## Notes

- Changelog entries follow the language and format already used by the repository. Commit messages are in English.
- Do not put secrets, access tokens, credentials, or `.env` contents in plans, reports, logs, or handoff notes.
- Do not run destructive commands, deploy, modify production data, or change Git history unless the user explicitly authorizes the specific action.
- If a skill does not appear, check the path, exact filename `SKILL.md`, folder name, frontmatter, and OpenCode skill permissions/configuration.
- When maintaining this package, preserve the eight skill IDs unless a deliberate migration is intended.
