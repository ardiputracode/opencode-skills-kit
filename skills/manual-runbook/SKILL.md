---
name: manual-runbook
description: Use when a feature or bug fix needs manual verification that automated tests cannot cover, or when the user asks for a manual test guide or runbook. Produces a concise step-by-step runbook with exact commands, expected results, safety rules, and a completion checklist; not a replacement for automated tests.
---

# Manual Runbook

Follow `token-discipline`. This supporting skill turns manual verification for an implemented feature or bug fix into a runbook a person can follow. It writes only the runbook file; it does not replace automated tests.

## When to use

Use it when the done-criteria include manual actions automated tests cannot perform, for example:

- multiple machines, roles, or accounts (for example dev, server, and client PCs);
- builds, installers, signing keys, secrets, or published artifacts;
- external accounts or services, or OS/network behaviour;
- migrations, backups, or destructive and hard-to-reverse steps;
- real UI flows that need visual or real-device checks.

Also use it when the user asks for a runbook or manual test guide, or when the parent workflow cannot verify the change locally.

Skip it when automated tests cover the change. A small check (a few commands or clicks) stays inline in the parent workflow's `Try it` line; write a runbook file when the steps need prerequisites, several stages, or more than one role or machine.

## Steps

1. **Collect facts.** Read the diff, approved plan, tests, config, and the code that produces each message or artifact. Use only commands that exist in the repository or its documented tooling. Never invent commands, paths, output, or defaults. Mark anything you could not check as `(unverified)`.
2. **Define scope and order.** Map each item the reader will verify to the change's done-criteria, including the important failure or edge cases. Say what is out of scope and which build or version must contain the change. When more than one role, machine, or account is involved, add a role map and the correct order; state which role owns which secret.
3. **Write numbered steps per role or phase.** Each step says where it runs, the exact command or action, and the expected result (output, UI state, or file). Group steps under headings by role, machine, or phase; use copy-paste code blocks for commands.
4. **Add safety rules.** Use `<placeholders>` for values the reader must supply (for example `<repo-root>`, `<server-ip>`). Never write real keys, tokens, passwords, private keys, or personal data. When keys or credentials exist, add a table of what may be shared and what must stay private, plus a short "must not do" list. Warn before irreversible or production-affecting steps.
5. **Finish the document.** End with a completion checklist mapped to the done-criteria, a troubleshooting table (`Symptom | Likely cause | Fix`) for failures predictable from the code, and remaining follow-ups. Omit sections that do not apply.
6. **Save and report.** Follow the repository's existing runbook location and naming; otherwise write `docs/runbooks/<slug>.md`. Write in English unless the user explicitly asks for Indonesian. In the parent report use `Manual runbook: <path>`, or `not needed` when an inline check is enough, and do not claim the runbook was executed unless it actually was.

## Template

````markdown
# <Change or phase> — Manual Runbook

Scope: <what this verifies>
Prerequisites: <build containing the change, tools, accounts, placeholders>

## Roles and order        (only when more than one role, machine, or account)
| Role / machine | Job | Secret that lives here |

## <Role or phase> — <goal>
1. <action> — expected: <result>
   ```powershell
   <exact command>
   ```

## Must not do
- <unsafe action and why>

## Completion checklist
- [ ] <done-criterion>

## Troubleshooting
| Symptom | Likely cause | Fix |
|---|---|---|
````

## Never

- Replace automated tests with manual steps when the change is testable.
- Include real secrets, keys, tokens, passwords, or personal data.
- Invent commands or expected output; mark unverified steps instead.
- Claim manual verification passed when it was not run or observed.
