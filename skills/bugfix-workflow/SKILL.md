---
name: bugfix-workflow
description: Use when the user reports a bug, error, crash, failing test, or incorrect behavior. Reproduce, identify the root cause, make a minimal fix, verify, and report. Not for adding features.
---

# Bugfix Workflow

Follow `token-discipline` throughout.

If the failure appeared while verifying a feature you just implemented in this session, use the “When verification fails” process in `feature-workflow` instead. It starts from your own diff and avoids an unnecessary codebase-wide bug hunt.

For a visual or layout defect, also follow `ui-workflow` section A: use the project's design tokens, check every visual mode the project defines, and update `docs/ui/APP-MAP.md` if the UI structure changes.

## Steps

1. **Capture the symptom.** Record the exact error, stack trace, input, expected result, and actual result. If a critical detail is missing and cannot be inferred safely, ask one focused question.
2. **Reproduce cheaply.** Prefer an automated reproduction first: the narrowest existing failing test, or a small scripted/CLI/API/headless reproduction using the repository's existing tooling. If no automated reproduction exists, use the smallest safe manual reproduction. Do not use real production data. If commands cannot be run, trace statically and clearly say the bug was not reproduced.
3. **If reproduction fails, do not guess.** Try at most two materially different, low-cost ways to reproduce or inspect the reported condition. If it remains unreproduced, report what was checked and ask for the missing input/environment/logs. Do not apply a speculative fix.
4. **Locate the cause.** If the project has a codebase guide (normally `codebase-guide`), load it once to find the relevant modules and data flow, per `token-discipline`. If the error involves third-party library behavior that the repository and installed types cannot answer, use `external-research` (when Context7 or Exa is available) during this diagnosis, before stating the root cause or making the first fix. Start from the error text, stack trace, or incorrect output and follow the relevant call path. Inspect enough files to establish the data/control flow; use about 5 relevant files as a starting guideline, not a hard limit.
5. **State the root cause before editing.** Name the file and function/component, explain why the incorrect behavior occurs, and distinguish the root cause from the visible symptom. If the cause is upstream, fix it at the source rather than hiding the downstream failure.
6. **Check the blast radius.** Search for direct callers, shared usage, and tests of the code being changed. Report similar patterns elsewhere. Fix other instances only when they are clearly part of the user's requested scope.
7. **Make the minimal fix.** Change only what is needed. Do not refactor unrelated code, upgrade dependencies, swallow exceptions, disable checks, or delete tests to hide the failure.
8. **Add a regression test** when the repository has relevant test tooling (unit, integration, e2e, CLI/API, headless). Follow the nearest test convention; a new test framework or dependency needs approval. Where feasible, run it against the unfixed code first and confirm it fails (red), then confirm it passes after the fix (green). If the red state cannot be demonstrated or the defect cannot be automated with existing tooling, say why in the report instead of treating it as manual-only by default. Do not weaken the test to make it pass.
9. **Verify automatically first.** Map each fix done-criterion to an automated check or a `manual-only` reason. Run the regression test plus all applicable automated checks for the changed surface: related/neighboring tests and configured typecheck/lint/build. Run the full suite when shared code, a shared contract, configuration, or risk warrants it, or when the repository defines it as the standard pre-merge check. If a required automated check cannot run in the current environment (missing runtime, service, browser, database, credentials, or permission), report it as **blocked** with the exact command and reason; do not convert it into a manual-only step or claim it passed. When confirmation genuinely needs manual action that automated tests cannot cover (prerequisites, several stages, or more than one role or machine), use `manual-runbook` only after the automated checks; a small manual check stays inline in the report.
10. **Handle failed verification.** Re-running the same check after a meaningful fix is expected. Attempt limits, stop signals, and the stop procedure come from the `token-discipline` Loop Guard; do not apply different limits here. When it fires, stop and use `handoff` WRITE if available.
11. **Report** using the format below.

## If the bug cannot be reproduced

State:

- What input, environment, logs, tests, and code paths were checked.
- Whether static analysis found a plausible cause (label it unverified).
- What exact additional information is needed.

Do not change code merely to see whether a guess works.

## Never

- Commit, push, deploy, or change Git history unless explicitly asked.
- Run destructive commands, touch real production data, or apply database migrations without explicit approval.
- Print or expose secrets, tokens, credentials, or `.env` contents.
- Disable/delete tests, loosen lint/type rules, or suppress exceptions just to make the failure disappear.

## Report format

- **Cause:** file + function/component; state whether confirmed or suspected.
- **Fix:** what changed and which files were touched.
- **Verified:** exact commands/checks and results mapped to the fix's done-criteria; state what was not run, and list blocked checks with their commands and reasons separately from `manual-only` checks.
- **Manual runbook:** path to the generated runbook, or `not needed` when automated checks and a short inline check cover the fix (or no inherently manual check remains).
- **Review:** result of the project `AGENTS.md` section 5 checklist on the changed files; name any item not met and why. Omit this line only when the project has no such checklist.
- **Notes:** related risks, similar patterns, or required follow-up.
