# How AI was used on this project

The job posting asks: "If you used AI tools in any projects you show us, briefly describe how you used them."
This log is the raw material for that answer. Claude adds entries; add your own too.

| Date | What AI did | What I did |
|---|---|---|
| 2026-12-13 | Recommended the stack (TypeScript, D3, Vite, Python). Set up the starter project config, the tutor rules in `CLAUDE.md`, and the lesson plan, lesson files and tests | Chose the project idea and the data to collect. Decided to write the app code myself |
| 2026-12-14 | Taught Lesson 0 (npm, Vite vs `tsc` vs Vitest, `tsconfig.json`), using .NET and PHP comparisons. Corrected a few misconceptions (`tsc` checks types, not just syntax; `noEmit`; `h1`). Fixed a PowerShell execution-policy problem. Drafted the LESSONS LEARNED section for each task | Ran every task myself. Read `main.ts` and predicted each line, broke the types on purpose, and ran `npm run check` and `npm test`. Approved or rejected each LESSONS LEARNED item. Set the teaching rules (numbered tasks, Allman braces, label teaching-only code) |
| 2026-12-14 | Started Lesson 1: introduced object shapes (`type` aliases), pointed out what the type tests would say, and read `npm run check` output. Gave hints on `export` and the `public` keyword (not valid on a top-level type). Turned off the app's prompt suggestions at my request, because they showed answers. Missed several `CLAUDE.md` rules (LESSONS LEARNED timing, gating, `PROGRESS.md` and this log) until I pointed them out | Wrote the `Player` type in `src/data/types.ts` (plain string and number fields), fixed the missing `export` after a hint, and found that an unsaved file gives stale `npm run check` results. Noticed Claude skipping rules in `CLAUDE.md` and called it out |
