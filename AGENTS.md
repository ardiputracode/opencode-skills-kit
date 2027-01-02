# AGENTS.md — Guide for AI agents maintaining this repository

This repository is an **OpenCode skills kit**, not an application. It contains Markdown and dependency-free Node scripts. There is no build. The kit is installed into other projects.

## Two kinds of AGENTS.md (do not mix them up)

| File | Who it is for | Notes |
|---|---|---|
| `AGENTS.md` (this file, repo root) | AI agents editing this repository | Maintenance rules for the kit |
| `templates/AGENTS.project.md` | Other projects that use the kit | The shipped product; users copy it to their project root as `AGENTS.md` |

- Do not apply the rules in `templates/AGENTS.project.md` to this repository, and do not copy this file's content into the template.
- Editing `templates/AGENTS.project.md` means changing the product: follow the change rules below.

## Repository map

- `skills/<id>/SKILL.md`: 12 workflow skills (English, kept short because they are loaded into model context); conditional detail goes in `skills/<id>/references/*.md`.
- `install.ps1`: Windows installer for the skill folders (shipped in the release ZIP).
- `tasks/`: Create and Update prompts for `codebase-guide` (the version is in the file name).
- `templates/AGENTS.project.md`: always-on rules for user projects.
- `project-template/docs/ui/`: UI docs copied into each project (`CREATE-DESIGN-SPEC`, `RULES`, `QA`, `APP-MAP.template`, `tools/contrast-check.mjs`; no shipped starter `DESIGN-SPEC` — the `design-spec` skill creates it per project).
- `scripts/check-consistency.mjs`: repository consistency checker.
- `tests/`: tests for the shipped contrast tool.
- `evals/`: behavior evaluation scenarios and recorded model results (repo only, not shipped).
- `.github/workflows/`: CI checks (consistency, contrast, tests).
- `extras/`: archive, not installed.
- `README.md` (user documentation), `CHANGELOG.md`, `VERSION`, `LICENSE`.

## Language

Everything in this repository is written in **English**, unless the user explicitly asks for Indonesian in that request. Do not add Indonesian text otherwise.

## Change rules

1. **The actual content is the source of truth.** Read the file you will change and the relevant README section before editing. Do not invent OpenCode behavior; if unsure, mark it unverified.
2. **One fact, one place.** The skill list appears in `templates/AGENTS.project.md` (section 6), both `tasks/` files (workflow-skill list / `EXCLUDED_SKILLS`), and `README.md`; `scripts/check-consistency.mjs` verifies it dynamically. When you add, rename, or remove a skill, update those documents in the same change.
3. **Skill rules.** `name` equals the directory name; kebab-case ID; `description` is 1–3 sentences and at most 1024 characters; minimal frontmatter. Do not add `metadata.opencode/autoinvoke` or `disable-model-invocation` (only `git-commit-push` uses them). Do not rename a skill ID unless the migration is deliberate and recorded. Keep skill bodies short. Use `references/*.md` only for detail needed in some runs (a failure path, an optional tool), and state in `SKILL.md` exactly when to read it. Content needed in almost every run stays in `SKILL.md`; moving it out saves no tokens. Safety, permission, and "Never" rules always stay in `SKILL.md`. Do not state the same rule in both files.
4. **`tasks/`.** Edit as little as possible and keep CRLF. If a rule inside changes, bump the version in the file name, the title, and every cross-reference.
5. **Template AGENTS.** Keep it in English (see the Language section). Keep it at or under 13,000 bytes, but never drop a safety rule to meet the size. References to `tasks/` inside it must make clear that those files live in the kit repository, not in the user's project.
6. **Documentation.** Every behavior change needs a `CHANGELOG.md` entry and a `README.md` update when usage changes. Versions are always `X.Y` (major: rename or remove a skill; minor: every other change, including wording). Keep `VERSION`, the README title `(vX.Y)` and release-folder name, and the template's `Kit version:` line in sync.
7. **`.mjs` scripts.** English header comment (purpose, responsibility, side effects), English identifiers and messages, no dependencies.
8. **Windows/PowerShell.** Write multi-line files with the edit/write tools, not heredocs or redirects. Keep the existing encoding and line endings. Run commands one at a time and check each result.
9. **Installer.** `install.ps1` must stay compatible with Windows PowerShell 5.1, preview by default (write only with `-Apply`), touch only this kit's skill folders, and never modify a project's `AGENTS.md`.
10. **Git.** Only the actions the user requested. No automatic commit or push, no `git add .`. Commit messages in English (subject plus body), unless the user explicitly asks for Indonesian.
11. **Be honest about verification.** The skills are untested in real OpenCode unless the user reports test results. Do not write "tested" without evidence. Test in a throwaway project, not by running the skills in this repository.

## Before reporting done

- [ ] `node scripts/check-consistency.mjs` passes (or the failures are explained).
- [ ] `node --test tests/contrast-check.test.mjs` passes.
- [ ] The skill list is identical everywhere (rule 2).
- [ ] `CHANGELOG.md`, `VERSION`, the README title and release-folder name, and the template's `Kit version:` line agree.
- [ ] If `install.ps1` or the files inside a skill folder changed, the installer was tested on a temporary folder (preview, `-Apply`, second run, a non-kit skill untouched), or reported as blocked.
- [ ] Behavior changes have eval scenario updates and recorded results, unless the task excludes them; then name the affected scenarios in the report. Use `NOT RUN` for anything not executed; never claim an unexecuted pass.
- [ ] No changes outside the request; changes to `tasks/` and `templates/` are named explicitly in the report.

## Release zip

From the repository root (PowerShell), after the checks pass and only when the user asks for a release:

```powershell
$v = (Get-Content VERSION).Trim()
New-Item -ItemType Directory -Force dist | Out-Null
Compress-Archive -Force -DestinationPath "dist\opencode-skills-full-v$v.zip" -Path skills,tasks,templates,project-template,extras,README.md,CHANGELOG.md,VERSION,LICENSE,install.ps1
```