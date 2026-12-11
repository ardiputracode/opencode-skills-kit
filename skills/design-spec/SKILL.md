---
name: design-spec
description: Use when creating or updating docs/ui/DESIGN-SPEC.md from requested themes, styles, colors, fonts, or visual references. Reads APP-MAP first, proposes a project-specific design, and waits for approval before writing documentation without changing UI code.
---

# Design Spec

Follow `token-discipline`. All `docs/ui/` paths below are relative to the **target project root**, not this skill's directory. This is a design-documentation workflow, not UI implementation.

## Boundary

- Write only `docs/ui/DESIGN-SPEC.md`, and only after the approval gate below. Preserve existing work; never overwrite a spec blindly.
- Do not change source, assets, dependencies, APP-MAP, QA rules, screen statuses, or other project files. Do not install/download fonts or tooling, start the app, create a branch, commit, or push.
- Spec approval does not approve implementation. Later UI work uses `ui-workflow`; large changes still need `feature-planning` approval.

## 1. Read APP-MAP first

1. Read `docs/ui/APP-MAP.md` to learn the product, documented users/context, platform, screens, primary tasks, feature inventory, and existing token/theme/font locations. Do not make the user describe facts already recorded there.
2. If APP-MAP is absent, still an unfilled template, or materially stale, **stop before proposing a design**. Ask the user to run `ui-workflow` section C to create/refresh it without UI code changes, then resume this workflow. If the UI docs are missing, ask them to copy/merge `project-template/docs/ui/` from the skills kit first, preserving existing files.
3. Cross-check only the relevant files APP-MAP points to: routing, shared tokens/themes, fonts, and representative main-screen code. A changed commit hash alone does not prove drift. On a material mismatch, report evidence and return to section C; do not silently repair APP-MAP here.
4. Read any existing `docs/ui/DESIGN-SPEC.md`, then `docs/ui/CREATE-DESIGN-SPEC.md` for the output contract and `RULES.md` / `QA.md` for constraints. If the contract guide or required rules are missing, ask for the missing kit docs rather than inventing replacements.

## 2. Build the brief

- Extract the user's requested style/theme, primary/secondary/neutral colors, fonts, theme modes/default, density, radius, shadows, icons, motion, responsive needs, and screenshot/link references.
- Use APP-MAP's tasks to choose compositions; do not assume every product is a dashboard. Link screen/feature IDs rather than duplicating the inventory.
- Ask a short, grouped set of questions only for consequential gaps or conflicts (brand identity, unknown audience, mandatory font, incompatible theme requirements). Offer labelled recommendations for unspecified details.
- Separate **Observed** (with paths), **Requested**, **Proposed**, and **Unknown**. A reference is visual input, not evidence of the app's functionality or permission to copy assets.
- Treat the bundled Indigo spec as a starter, not a required brand. Keep the project's token names, selectors, and theme/storage contract unless an explicit migration is proposed. Preserve required Light/Dark/System support; if the user requests fewer modes or conflicts with project policy, ask for resolution rather than silently changing policy.
- Record font assets/weights, fallbacks, and loading/licensing unknowns; do not claim a font is installed or licensed without evidence.

### External research with `ui-ux-pro-max` (when installed)

- If the `ui-ux-pro-max` skill is available in this session, load it and consult it as research input before proposing. Build ONE design-system query from APP-MAP (product type + documented users/context + requested style/colors/fonts) and run that skill's search without writing files. Add targeted domain searches (`color`, `typography`, `style`, `chart`, `ux`, `icons`) or a stack search (`--stack` from APP-MAP §2) only for a concrete need.
- Quality-control each result: verify the returned domain/category and top match fit this product and platform. If empty or off-topic, retry once with a narrower query; if it still fails, record "no verified match" instead of forcing a result.
- Never run its `--persist`, `--tokens`, `--preview`, or `--page` modes, and never install software for it. Its search script needs Python 3 (`python --version` on Windows, `python3 --version` elsewhere); if Python is unavailable, note that and continue without the external research. Keep queries generic: no secrets, credentials, private data, or local paths.
- Treat findings as **Proposed** input only. The user's explicit requests and project policy win conflicts; translate adopted ideas into the existing semantic tokens for BOTH themes and verify them (section 5). `DESIGN-SPEC.md` stays the single authority.

## 3. Propose and wait

Present in chat, before writing any file:

1. A brief product/task summary from APP-MAP, followed by the requested direction and unresolved questions.
2. A concrete preview: semantic palette for both themes, font families/weights/scale, spacing/density/radius/shadows, key-screen compositions and responsive behavior, component states, icons, and motion.
3. Compatibility: existing token/theme contracts kept; proposed value changes, new roles, or migrations and affected code paths. Changing brand values is allowed after approval; never force the old palette by only adding tokens.
4. The exact destination `docs/ui/DESIGN-SPEC.md`, whether it is a new file or an update/replacement, the intended changes to an existing spec, verification limits, and whether `ui-ux-pro-max` research was used or skipped (and why).

**Stop and ask for explicit approval of this proposal and file operation.** An initial request to create a spec, silence, or a general acknowledgement is not approval of an unseen design. If scope, palette, fonts, theme policy, or token contracts change materially, present the revision and wait again. Keep unapproved drafts in chat, not files.

## 4. Write the approved spec

1. Recheck the destination against what you read; if it changed, reconcile with the user before editing.
2. Follow `docs/ui/CREATE-DESIGN-SPEC.md`'s output contract. Keep sections 1–9 compatible with existing UI-doc references. Include concrete values and usage rules, not just mood words or a list of hex codes.
3. Record approved decisions, evidence paths, unknowns, and any migration needs without presenting them as implemented facts. Do not alter feature behavior, routes, handlers, or existing UI copy.
4. Keep a single design authority: `docs/ui/DESIGN-SPEC.md`. `ui-ux-pro-max` (when consulted) and other optional design skills may suggest ideas, but must not write another system with `--persist` / `--tokens` / `--preview` or install software.

## 5. Check and report

- For the kit's standard token/selectors, run `node docs/ui/tools/contrast-check.mjs docs/ui/DESIGN-SPEC.md`; it can read the CSS blocks in Markdown without creating a CSS file.
- Check expected tokens/pairs in both themes. A zero exit code with missing/unparsable-token warnings is **not** complete verification. Report unsupported custom pairs/selectors and missing tooling as `Not Verified`, with the reason.
- Record actual results in the spec's verification section. On failure, report the pairs and propose a correction; obtain revised approval for design changes rather than weakening checks.
- Token contrast checks do not verify rendered UI, font loading, keyboard behavior, theme persistence, or responsive layouts. Leave those `Not Verified` until implementation is actually tested; do not advance APP-MAP statuses.
- Report the written path (or pending approval/blocker), approval outcome, compatibility/migration notes, checks run, and remaining limits. Stop; do not start UI implementation.
