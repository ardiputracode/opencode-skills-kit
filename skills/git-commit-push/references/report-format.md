# Git Report Format

Report only actions that actually completed:

- **Mode:** changelog only / commit only / push only / commit and push.
- **Changes:** summary grouped as Added / Fixed / Improved, at the same level of detail as the commit body.
- **Changelog:** file and the entry text added/updated, or why none was changed.
- **Commit:** short hash and the full message (subject and body) in a code block, or “not created”.
- **Push:** remote/branch and result, or “not pushed” with the reason.
- **Remaining:** hook failures, rejected pushes, unresolved branch/remote decisions, or other blockers.
