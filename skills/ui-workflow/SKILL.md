---
name: ui-workflow
description: Use when changing how the app looks or is laid out - redesign, restyle, theme, design tokens, CSS, layout, navigation, or UI components and screens. Also use to create or refresh docs/ui/APP-MAP.md. Keeps every existing feature working and verifies the rendered result.
---

# UI Workflow

Follow `token-discipline`. Project UI docs live in `docs/ui/`: `APP-MAP.md` (UI inventory), `DESIGN-SPEC.md` (tokens/rules; created per project by `design-spec`, not shipped), `RULES.md` (redesign rules), `QA.md` (verification), `tools/contrast-check.mjs`. Freshly copied `docs/ui/` has no `DESIGN-SPEC.md`. If `docs/ui/` is missing, tell the user to copy `project-template/docs/ui/` from the kit; do not invent these files.

## Route first

- **A. Small UI change:** one component or screen, low risk, within the `feature-workflow` size threshold, no new navigation or theme work.
- **B. Redesign:** several screens, a new layout or navigation, theme system, or a new design system. This is a large feature: start with `feature-planning` and wait for approval.
- **C. APP-MAP missing** (only `APP-MAP.template.md` exists) or clearly stale: do section C before A or B.
- **Design spec missing (expected on a fresh install) or a custom direction requested:** after APP-MAP is current, use `design-spec` to create/update `docs/ui/DESIGN-SPEC.md` from APP-MAP purpose/tasks, existing code's design system, and user direction; wait for its approval before A or B. Do not invent a spec or apply kit palettes, themes, fonts, or token names automatically. Spec approval is not implementation approval.

## Always (A and B)

1. Read `docs/ui/APP-MAP.md` and `docs/ui/DESIGN-SPEC.md` first. Read `RULES.md` and `QA.md` only for B or when verifying.
2. Use the tokens and theme mechanism defined by `DESIGN-SPEC.md` and the existing code. No hardcoded visual values, no second theme mechanism, and no kit-default modes, fonts, or token names.
3. Preserve every feature in APP-MAP §5: routes, handlers, API calls, validation, persistence. A moved button keeps its behavior. Never replace working UI with a static mockup.
4. Keep existing UI copy. New visible text is English (`AGENTS.md` section 1).
5. Never claim a screen is verified unless it was actually run and, for visuals, the screenshot was actually viewed. Otherwise write `Not Verified` and say why.
6. Follow APP-MAP §8 conventions for new screens/components, and update `docs/ui/APP-MAP.md` in the same change (screens, features, token location, one line in §11).

## Other design skills

If `ui-ux-pro-max` is installed, use it as research input only, never as authority. Read `references/design-research.md` when the user asks for research or a concrete component need cannot be answered from APP-MAP, project spec/code, and user direction.

- Existing project facts, `DESIGN-SPEC.md`, and explicit user choices win; suggestions never override them or add token names, modes, fonts, or values. Add a token only for an uncovered role, following project naming/location and covering every mode defined for that role.
- Never pass `--persist`, `--tokens`, or `--preview` (they create a second token source outside `DESIGN-SPEC.md`). Never install software for it; if its Python 3 runtime is missing, say so and continue without research. Keep queries generic: no secrets, credentials, private data, or local paths.
- This skill's process still applies: APP-MAP updates, QA tiers, `Verified` statuses, branch safety, and the report format.

## A. Small change

1. Restate the change in 3 lines or fewer. Find the existing component, shared styles, and tokens (`rg` first).
2. Implement with existing tokens/shared components. Add a token only if none fits, following project naming/location and covering every defined mode for that role.
3. Check every visual mode the project defines (QA Tier 1 if Playwright exists; otherwise a short manual checklist for the user). If tokens changed, run `node docs/ui/tools/contrast-check.mjs <token css file>` only when it supports the project's names/selectors.
4. Update APP-MAP, then report using the `feature-workflow` report format plus a `UI map:` line (`unchanged` or what was updated).

## B. Redesign

Plan first with `feature-planning` at `docs/plans/ui-redesign.md` (max 8 tasks), wait for approval, then implement through `feature-workflow`, one task per session; the screens task stays unticked until every APP-MAP §4 screen is Verified. Read `references/redesign.md` before planning or implementing a redesign for the task list, phases, session guide, and iteration limits.

- **Safety:** check `git status`; leave uncommitted work alone. Create branch `ui-redesign` once (deemed requested, `AGENTS.md` section 10). Never commit, push, or alter history unless explicitly asked. If not a Git repo, ask for a backup copy first. Add `.ui-review/` to `.gitignore` without overwriting existing rules.
- Run Section C first; ask the user to review APP-MAP §5 before continuing.
- Implement only tokens/theme mechanics from the approved spec/existing code; never invent a palette, theme set, or font mid-redesign. Run `contrast-check.mjs` only if it supports the project's names/selectors and defined pairs.
- At most 3 visual iterations per screen (not Loop Guard fix attempts); critical defects must be fixed. If the Loop Guard fires, stop and use `handoff` WRITE; remaining cosmetic issues go to APP-MAP §9.

## C. Create or refresh APP-MAP

When `docs/ui/APP-MAP.md` is missing or stale, follow `references/app-map.md`: build it only from code read (code wins over `codebase-guide`), list feature IDs with handlers/API calls, write `unknown` instead of guessing, and advance the `Last verified` stamp only after checking the whole file. Do not change UI code in this step.

## Tooling and environment

- Dev-only tooling (Playwright, axe-core) is allowed; runtime dependencies still need approval. Start only the app/dev server needed for a check and stop it before finishing; never leave a server, watcher, or app process running.
- If a browser/Tauri app cannot be attached to, or screenshots cannot be viewed, mark affected items `Not Verified` and ask the user to inspect `.ui-review/screenshots/`.
- Never test destructive actions on real data; use mocks/test data.
- Read `references/qa-tooling.md` for contrast-check behavior, Tauri/Playwright QA, and PowerShell test-script rules.

## Never

- Call a recolor a redesign (section B), or remove a feature to simplify the layout.
- Mark a feature Verified without testing its behavior.
- Hardcode visual values the project draws from tokens, add a second theme mechanism, impose kit theme modes/fonts/token names, or rewrite existing UI copy.
- Commit, push, or alter Git history unless the user explicitly asks.
