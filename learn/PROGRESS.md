# Progress

**Current lesson:** 2, Don't trust the data
**Current step:** Task 2 (`parsePlayer`) done, 15 of 18 tests pass, LESSONS LEARNED for Tasks 1 and 2 written. Next: Task 3 (`parsePlayers`), gated on Question 30 (what a type guard's signature should say). Then the new Task 4 (`highSchool` and a nullable `state`; its tests wait in `learn/lessons/02-dont-trust-the-data/task-4/`)

## Plan changes

- 2026-12-17: from what the AI-built map (`CatGrizMapV1`) taught: Lesson 2 gained Task 4, Lesson 1's data section
  gained `highSchool` and a nullable `state`, and `learn/ROADMAP.md` was reordered (data pipeline before Load the
  data, phone layout in Lesson 6, taps in Lessons 7-8, Lesson 9 is the tap panel), with notes for writing
  Lessons 3 to 11.

## Finished lessons

- Lesson 0, Toolchain tour (2026-12-14). Stretch goal (show today's date on the page) skipped for now.
- Lesson 1, Model a player (2026-12-15), including the stretch goal and /review.

## Review later

Concepts to revisit, added by `/quiz` and `/review`.

- Types are erased before code runs (why `expectTypeOf` lines "pass" under `npm test`). Needed several hints in Lesson 0.
- `tsc` vs Vite vs Vitest: which tool does what. Vite and Vitest don't type-check; only `tsc` does.
- `index.html` is invisible to `tsc`, so `querySelector` has to return `T | null`.
