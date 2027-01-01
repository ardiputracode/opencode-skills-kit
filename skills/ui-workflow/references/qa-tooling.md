# QA Tooling and Environment

Read this when running visual QA, contrast checks, or Tauri/browser verification.

- Dev-only tooling (Playwright, axe-core) is allowed for this skill; runtime dependencies still need approval. `contrast-check.mjs` needs only Node and supports one or both supported theme blocks; it exits non-zero on FAIL or when zero pairs are checked (`Not Verified`).
- For QA, start only the app/dev server needed for the check and stop it before finishing; never leave a server, watch mode, or app process running. `QA.md` covers Tauri: Playwright over WebView2 CDP on Windows or `tauri-driver`, with Not Verified when the route or driver is unavailable.
- If a browser or the Tauri app cannot be attached to, or screenshots cannot be viewed, mark the affected items `Not Verified` and ask the user to inspect `.ui-review/screenshots/`.
- On Windows/PowerShell: create test scripts with the write tool (no heredocs), run commands one at a time, and check the result before continuing.
- Never test destructive actions on real data; use mocks or test data.
