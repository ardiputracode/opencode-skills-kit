---
name: code-review
description: Use when the user explicitly asks to review a diff or completed work. Read-only; compares the change with its plan or done-criteria and reports evidence-based findings by severity. Not for questions about how code works (use `project-qa`).
---

# Code Review

Follow `token-discipline`. Strictly read-only: review the change, change nothing. For an independent check, suggest running this review in a new session, preferably with a different model from the author.

## When to use

Only on an explicit request to review a diff (uncommitted changes, a branch, a PR, or a patch) or completed work. Not for questions about how the code works — that is `project-qa`.

## Steps

1. **Get the diff.** For a working-tree review, run `git status --short`, `git diff HEAD` (staged and unstaged), and `git ls-files --others --exclude-standard` to list untracked files, then read those files. For a branch review, run `git diff <base>...HEAD` and also report uncommitted and untracked work. Use the patch the user supplied when given. Say "nothing to review" only when all of these are empty. Never open untracked secret files (`.env*`, keys, tokens); name them only.
2. **Get the contract.** Locate the plan or done-criteria the work was supposed to meet (plan file under `docs/plans/`, the task statement, handoff note, or the user's request). If none exists, review for general correctness only and say the review was not checked against a plan.
3. **Read the diff with the contract in mind.** Look for:
   - bugs and broken behavior in the changed code and its callers;
   - weakened, skipped, or deleted tests, or tests edited to match the code instead of the spec;
   - scope creep: unrelated changes, drive-by refactors, unapproved dependencies;
   - leftover debug code (`DEBUG-TEMP` logs, commented-out code, stray prints);
   - verification claims without evidence, or checks claimed but not run.
4. **Stay read-only.** Reads, search, and read-only Git commands (`git status`, `git diff`, `git log`) are fine. You may run the existing test suite if it is quick — report the result honestly, pass or fail. Never edit files, even to fix a small thing; never commit, push, stash, reset, rebase, or otherwise write Git state.
5. **Report.** Findings by severity (blocker / major / minor / nit), each with `path/to/file:line`, the evidence, and the expected behavior. Obtain line numbers from the current files; do not invent them. Separate confirmed issues from suspicions (label the latter unverified). "No findings" is a valid result — say it, and state what was checked.

## Report format

- **Verdict:** approve / request changes / cannot tell (and why).
- **Confirmed issues:** severity, `file:line`, evidence, what to change.
- **Suspicions (unverified):** same fields, labelled unverified.
- **Checked:** diff range, plan or done-criteria used, commands run.
- **Not checked:** what was out of scope or could not be verified.

## Never

- Edit files, modify tests, or write code — report findings instead.
- Run Git commands that write state.
- Claim a check passed that was not run.
- Present a suspicion as a confirmed issue.
