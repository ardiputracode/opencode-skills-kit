# Create or Refresh APP-MAP

Read this when `docs/ui/APP-MAP.md` is missing (only `APP-MAP.template.md` exists) or clearly stale.

1. Copy `docs/ui/APP-MAP.template.md` to `docs/ui/APP-MAP.md` (keep the template file).
2. Fill it only from code you read: entry points, routing and navigation, screens, forms, tables, handlers, API calls, persistence, styling system, run/build/test commands. Use `rg` first and read small ranges; the `codebase-guide` skill helps but the code wins.
3. List features as F-001, F-002, ... with the handler or API call behind each. Write `unknown` instead of guessing.
4. Fill the stamp under the H1 (`> Last verified against commit <short-hash> on <YYYY-MM-DD>.`) from `git rev-parse --short HEAD` and the local date; advance it only after the whole file was checked against the code.
5. Do not change UI code in this step.
