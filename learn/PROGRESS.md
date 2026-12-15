# Progress

**Current lesson:** 2 (not started)
**Current step:** Lesson 1 finished. Commit, then run /lesson to start Lesson 2

## Finished lessons

- Lesson 0, Toolchain tour (2026-12-14). Stretch goal (show today's date on the page) skipped for now.
- Lesson 1, Model a player (2026-12-15), including the stretch goal and /review.

## Review later

Concepts to revisit, added by `/quiz` and `/review`.

- Types are erased before code runs (why `expectTypeOf` lines "pass" under `npm test`). Needed several hints in Lesson 0.
- `tsc` vs Vite vs Vitest: which tool does what. Vite and Vitest don't type-check; only `tsc` does.
- `index.html` is invisible to `tsc`, so `querySelector` has to return `T | null`.
