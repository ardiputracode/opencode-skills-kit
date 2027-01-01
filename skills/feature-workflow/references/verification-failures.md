# When Verification Fails

Read this when a verification check fails and the failure is likely caused by the feature just implemented. Start from your own diff rather than launching a repository-wide bug hunt.

1. Read `git diff --stat`, then inspect only the changed lines/files relevant to the failure. Do not discard, stash, reset, or revert work to create a clean comparison.
2. Classify the failure:
   - **A — New-code defect:** incorrect logic, typo, missing wiring/registration, wrong type, or import.
   - **B — Contract regression:** the change broke an existing caller, signature, behavior, shared state, or configuration contract.
   - **C — Outdated expectation:** the test expectation conflicts with an intentional behavior specified by the user or approved plan.
   - **D — Unrelated/pre-existing:** the failure does not involve the changed code or feature contract.
3. Respond by class:
   - **A:** correct the new code.
   - **B:** preserve the old contract where possible; change callers only when the contract change is intended and in scope. Search for affected callers before editing them.
   - **C:** update the test only when the requirement or approved plan clearly changes the expected behavior. Explain the change.
   - **D:** do not fix it as part of this feature. Record it, tell the user, and offer to handle it with `bugfix-workflow` as a separate task. Continue only if the feature can be safely verified independently.
4. Re-run the same failing check after a meaningful fix. This is expected verification, not an unchanged retry.
5. Apply the `token-discipline` Loop Guard (limits, stop signals, and stop procedure are defined there). Record each fix attempt briefly: `Attempt N — class: ... — change: ... — result: ...`.
6. When the Loop Guard fires, stop and follow its stop procedure (`handoff` WRITE if available).
7. If a fix requires files or behavior outside the approved scope, pause and ask before expanding the change.
8. If an approved plan exists, tick a task only after its verification passes. Add a short fix note when the task required a correction.
