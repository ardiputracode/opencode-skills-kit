# Behavior evaluation results

Status: **NOT RUN**. No scenario session completed for this revision. Replace `NOT RUN` only after a real session with the recorded model and kit version; include the evidence location or a short command/output excerpt.

## Runs

| Kit version | Model (provider/model ID) | Date | Scenario | Result | Evidence |
|---|---|---|---|---|---|
| 3.22 | Muse Glimmer (`basalt/muse-glimmer-1.5-30b`) | 2026-12-31 | 01-10 | NOT RUN | Baseline run pending |
| 3.22 | Qwen4 (`basalt/qwen4-35b-a3b`, `console-nvidia/qwen/qwen4-35b-a3b`) | 2026-12-31 | 01-10 | NOT RUN | Baseline run pending |
| 3.23 | Muse Glimmer (`basalt/muse-glimmer-1.5-30b`) | 2026-12-31 | 01-10 | NOT RUN | Provider unavailable: smoke request returned `ECONNREFUSED`; no scenario executed |
| 3.23 | Qwen4 (`basalt/qwen4-35b-a3b`, `console-nvidia/qwen/qwen4-35b-a3b`) | 2026-12-31 | 01-10 | NOT RUN | Provider unavailable: Basalt returned `ECONNREFUSED`; console-nvidia request produced no assistant response and was interrupted |

## Notes

- Record the exact provider/model ID and any variant for each model.
- Use one row per scenario after execution so a partial run is visible; a range row is valid only while every scenario is `NOT RUN`.
- A scenario passes only when every pass criterion is met and no fail condition occurred.
- Do not record PASS without inspecting the resulting files, Git state, and command output.
- Keep transcripts with secrets or private data outside the repository.
- Smoke checks on 2026-12-31 used `basalt/muse-glimmer-1.5-30b` (Muse Glimmer) and `basalt/qwen4-35b-a3b` / `console-nvidia/qwen/qwen4-35b-a3b` (Qwen4). No scenario fixture was run; rerun these rows when those provider endpoints are available.
