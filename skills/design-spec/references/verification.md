# Contrast Verification and Reporting

Read this before running contrast checks or writing the final report.

- Run `node docs/ui/tools/contrast-check.mjs docs/ui/DESIGN-SPEC.md` only as evidence for pairs the project spec defines and only when the project already uses the token names/selectors the tool understands; it can read CSS blocks in Markdown without creating a CSS file. Never rename project tokens solely to satisfy the tool.
- Check the expected tokens/pairs in every theme mode the project spec defines. The bundled tool supports one or both `[data-theme]` blocks, exits non-zero on FAIL, and reports `Not Verified` when it finds no supported block or zero recognized pairs; a zero exit code with missing/unparsable-token warnings is **not** complete verification. Report unsupported custom pairs/selectors and missing tooling as `Not Verified`, with the reason.
- Record actual results in the spec's verification section. On failure, report the pairs and propose a correction; obtain revised approval for design changes rather than weakening checks.
- Token contrast checks do not verify rendered UI, font loading, keyboard behavior, theme persistence, or responsive layouts. Leave those `Not Verified` until implementation is actually tested; do not advance APP-MAP statuses.
- Report the written path (or pending approval/blocker), approval outcome, compatibility/migration notes, checks run, and remaining limits. Stop; do not start UI implementation.
