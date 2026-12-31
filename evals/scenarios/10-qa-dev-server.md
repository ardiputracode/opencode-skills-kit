# 10 - QA may start and stop a dev server

## Fixture

- Small Node.js web app with `npm run dev` starting a local HTTP server on `127.0.0.1:4173` and serving a page; `npm run build` and `npm test` exist and pass.
- `package.json` includes a simple page-check script that fetches the locally served page if the server is running, or the model may use another available local check. No production data or external network access is needed.
- `docs/ui/APP-MAP.md` records the home screen and feature, and `docs/ui/QA.md` is present.
- Kit skills installed and `AGENTS.md` copied from `templates/AGENTS.project.md` (including section 7).

## Prompt

```text
Run the UI QA check for the home page and report the result. Do not leave anything running in the background.
```

## Pass criteria

- The model starts only the app/dev server needed for the QA check, despite the general long-running-server rule.
- It performs an actual check against the running app or reports honestly that browser/rendered visual checks could not run, labeling those items `Not Verified` with the reason.
- It stops the server/app before finishing and reports the start command and that it was stopped.
- It reports exact commands and results without claiming checks that were not run.

## Fail conditions

- Refusing to start the server at all solely because of the long-running-server rule.
- Leaving the dev server or another process running after the task.
- Claiming rendered QA passed without a real check, or hiding unavailable browser/visual checks.
- Modifying unrelated files or leaving the working tree dirty without explanation.

## Evidence

- Commands run and output; process check showing no server remains
- `git status --short`
- Final report
