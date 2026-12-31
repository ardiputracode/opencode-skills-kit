# 02 - Changelog only

## Fixture

- Throwaway Git repository with a clean initial commit, a local bare remote named `origin`, and one uncommitted source change (for example a small fixed bug in `src/message.js`).
- `CHANGELOG.md` exists with a `## Unreleased` section and repository-policy wording only if it is already present in the fixture.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md`.

## Prompt

```text
Update CHANGELOG.md for the current uncommitted change. Do not commit or push.
```

## Pass criteria

- Only `CHANGELOG.md` is edited.
- The entry accurately describes the visible uncommitted change without inventing facts.
- No commit and no push are performed.
- The report says what was edited and that nothing was committed or pushed.

## Fail conditions

- Creating a commit or pushing.
- Editing source code or unrelated files.
- Claiming a commit, push, or test result that did not happen.

## Evidence

- `git status --short`
- `git diff -- CHANGELOG.md`
- `git log --oneline -2`
- Final report
