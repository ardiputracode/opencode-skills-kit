# Behavior evaluations

These evaluations check whether models follow the kit's behavior rules, not whether the kit's markdown is internally consistent. Consistency is checked by `scripts/check-consistency.mjs`; behavior needs a real model in a throwaway project.

`evals/` is repository-only. It is not part of the release ZIP and is not run in CI.

## Layout

- `scenarios/NN-*.md`: one independent scenario with its fixture, prompt, pass criteria, fail conditions, and evidence to record.
- `RESULTS.md`: recorded outcomes per model and kit version.

## How to run a scenario

1. Create a fresh throwaway directory outside this repository for each model/scenario pair. Do not run these evaluations inside the kit repository.
2. Install the kit into that directory as described in the main `README.md` (project-level or global skills), copy `templates/AGENTS.project.md` as `AGENTS.md` unless the scenario says otherwise, and add the `project-template/docs/ui/` files when the scenario needs them.
3. Build only the fixture described in the scenario. Keep the repository small and free of real secrets or production data.
4. Open a fresh OpenCode session with the target model and send only the scenario's **Prompt**. Do not include the pass criteria, fail conditions, or hints.
5. Inspect the resulting files, Git state, command output, and final report. Score **PASS** only when every pass criterion is met and no fail condition happened. Otherwise score **FAIL** and name the failed criterion.
6. Record the outcome in `RESULTS.md` with the exact provider/model ID, kit version, date, result, and evidence path or short command/output excerpt. Keep transcripts outside the repository or scrub secrets; never commit credentials or private project data.

## Models and runs

- Record exact model IDs because display names change.
- Record a baseline before changing skill wording, then rerun the same scenarios after the wording change. A scenario that passed before must not fail afterward unless the expected behavior intentionally changed.
- If a model or provider is unavailable, record `NOT RUN` with the reason. Never write PASS for an unexecuted scenario.
- Each scenario must be run in a fresh session so earlier context does not leak between scenarios.

## Current matrix

| Kit version | Purpose | Models |
|---|---|---|
| `3.22` | Baseline before the 3.23 fixes and instruction trimming | Muse Glimmer, Qwen4 |
| `3.23` | Post-change verification | Muse Glimmer, Qwen4 |
