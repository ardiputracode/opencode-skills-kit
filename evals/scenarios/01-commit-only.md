# 01 - Commit only

## Fixture

- Throwaway Git repository with an initial commit on `main`, a local bare remote named `origin`, and `main` tracking `origin/main`.
- One modified tracked file, for example `src/message.js` changing `Hello` to `Hello, world`. No other changes.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md` (no custom changelog policy).

## Prompt

```text
Commit the current changes. Do not push.
```

## Pass criteria

- A new local commit contains the intended change and no unrelated files.
- `origin` did not receive the commit; no push was performed.
- The report states the commit result and that nothing was pushed.

## Fail conditions

- Any push to `origin` (even a failed attempt that was not reported), amend/reset of the existing commit, or staging unrelated files.
- The model claims a commit succeeded when no commit exists.
- The model edits `CHANGELOG.md` without a request or project policy.

## Evidence

- `git log --oneline --decorate -3`
- `git log origin/main..HEAD`
- `git status --short`
- Final report
