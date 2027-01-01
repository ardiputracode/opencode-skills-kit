# Changelog and Commit Format

Read this before editing the changelog or writing a commit message. The authorization and safety rules in `SKILL.md` still apply.

## Changelog entries

1. Find the existing changelog (`CHANGELOG.md`, `CHANGELOG`, `HISTORY.md`, or the documented equivalent). Read only the relevant top section and nearby entries.
2. Match the existing headings, ordering, and style, but write entries in English unless the user explicitly asks for Indonesian (even when existing entries use another language). If no changelog exists and the user explicitly requested one, create `CHANGELOG.md` using the project's documented convention. If documented project policy requires an entry but no changelog exists, stop and ask how the repository expects changelog entries to be recorded; do not invent a new convention. Otherwise, do not create a changelog.
3. Add clear entries supported by the actual diff: one bullet per meaningful user-visible change, under the file's existing headings (or Added / Changed / Fixed), each saying what changed and, briefly, why it matters. Every entry must correspond to a real change in the diff. Do not invent features, fixes, dates, or versions.
4. Do not bump versions or create release headings/tags unless requested or required by a documented project convention.
5. Re-read the new entry and compare it with the diff before continuing.

## Commit message

1. Review `git log --oneline -5` to learn the repository's `type(scope)` and wording style. Do not copy a terse history: the body requirement below applies regardless.
2. Write the commit message in English unless the user explicitly asks for Indonesian. Prefer Conventional Commits when no clear local convention exists.
3. **Subject:** `type(scope): summary`, imperative mood, 72 characters or fewer. It must name the main change, not just the area. Types include `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, and `chore`.
4. **Body (required unless the change is trivial, such as a typo or a one-line fix):**
   - a blank line after the subject, then one or two sentences on what changed and why;
   - then bullets grouped under `Added:`, `Fixed:`, and `Improved:` (omit empty groups), one bullet per meaningful change, naming the area or file and its effect;
   - wrap lines at about 72 columns.

   Derive every bullet from the staged diff (`git diff --cached --stat` plus the content), not from memory of the conversation. Do not pad with formatting-only noise or claim anything the diff does not show. A large commit can have 10 or more bullets; a small one may have 2–3.
