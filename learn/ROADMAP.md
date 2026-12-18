# Roadmap

Each lesson builds one piece of the map. The TypeScript concepts come from what that piece needs.

The order changed on 2026-12-17, after the AI-built version of the map (`CatGrizMapV1`) showed what works better:
the data pipeline (Lesson 10) now comes right before Load the data, phone layout starts in Lesson 6, taps come in
Lessons 7 and 8, and Lesson 9 is the tap panel. The lessons keep their numbers, so the table is in the order you
do them, not in number order.

| # | Lesson | You build | TypeScript and web concepts |
|---|---|---|---|
| 0 | Toolchain tour | Nothing new: you run and read the starter | npm and `package.json` (vs Composer and NuGet), `tsconfig.json`, why Vite doesn't type-check, Vitest |
| 1 | Model a player | `src/data/types.ts`, `src/data/player-utils.ts` | Type aliases and interfaces, literal union types, optional properties, `null`, `import type`, functions with typed parameters |
| 2 | Don't trust the data | `src/data/parse.ts` | `unknown` vs `any`, narrowing with `typeof`, type guards, discriminated unions, why casting with `as` is a lie |
| 3 | Filters | `src/data/positions.ts`, `src/data/filters.ts` | Array methods (`filter`, `map`, `some`) vs LINQ, pure functions, a `Filters` type, `Set` |
| 4 | Group by hometown | `src/data/group.ts` | `Map<K, V>`, `reduce`, generics, `Record` |
| 10 | Data pipeline | `scripts/build_players.py`, `public/players.json` | Python + pandas, fixing and logging data changes, validating rows, checking coordinates against the Census Gazetteer, source links |
| 5 | Load the data | `src/data/load.ts` | `fetch`, `async`/`await`, `Promise<T>`, error handling, JSON at the edge of the app |
| 6 | Controls | `src/ui/controls.ts`, `src/ui/options.ts` | The DOM in TypeScript: `querySelector<T>`, events, multi-choice dropdowns, app state and a `render()` function, phone layout |
| 7 | First D3 chart | `src/map/dots.ts` | D3 selections, data joins (`join`), scales (`scaleSqrt`), typing D3, tap targets and keyboard taps |
| 8 | The map | `src/map/basemap.ts` | TopoJSON, `geoAlbersUsa`, `geoPath`, `fitExtent` to zoom to the picked states, players outside the US, taps on a phone |
| 9 | The tap panel | `src/map/panel.ts` | Showing a town's players on a tap, focus and Escape, overlapping dots, contrast and accessibility, a bottom sheet on phones |
| 11 | Ship it | `.github/workflows/` | `npm run build`, GitHub Actions, hosting, a short write-up for the application |

Lessons 0 to 2 are written. Claude writes each later lesson when you reach it, so it can adjust to how the earlier
ones went.

## Notes for writing Lessons 3 to 11

Written for Claude, from building `CatGrizMapV1` (`C:\Users\willh\repos\CatGrizMapV1`). Its code and tests are a
reference for designing each lesson and its tests, not code to show Will: the tutor rules in `CLAUDE.md` still
apply, and toy examples still use other data. Its `PLAN.md` has the reasons behind each design decision.

- **Lesson 3, Filters.**
  - One season row must match every filter at once, and a player shows if any of their seasons in the chosen
    years does (V1 `PLAN.md`, decision 6). An empty set means all.
  - The state set holds `string | null`, so players with no state can be picked ("Outside the US").
  - Filter by position *group* (`src/data/positions.ts`, a `Record` from code to group), keeping the raw code on
    the player.
  - A `towns` set in `Filters`, keyed by `townKey` (hometown + state, so Helena MT and Helena AL stay apart).
    Test that it combines with the other filters (V1 `src/data/filters.test.ts`).
- **Lesson 4, Group by hometown.**
  - A player is `school + name` (the `id` has the year in it); a town is `hometown + state`.
  - Count unique players, not rows: Kade Cutler counts once for MSU and once for UM. Good test cases are in V1
    `src/data/group.test.ts`.
  - The town filter reuses `townKey` from `group.ts`, so the filter and the dots can never disagree about what a
    town is.
- **Lesson 10, Data pipeline (now before Lesson 5).**
  - V1 `scripts/build_players.py` is the reference: fixes are logged row by row to a changes CSV, validation
    collects every problem before failing, and the Gazetteer check only reports.
  - Big cities and city-counties like Butte-Silver Bow sit 12-33 km from their Census point, so a 10 km rule
    flags them; Honolulu, Kamuela, Kona and Valencia need aliases.
  - A second, independent recount (V1 `scripts/audit_players.py`: plain `csv`, the fixes typed again from the
    plan) caught nothing in V1 but is cheap. Compare every field, then work out the page's result line for a few
    filter settings and check the page shows the same.
  - On this machine run Python with `py -3.13` or a venv: plain `python` is the Microsoft Store stub.
- **Lesson 5, Load the data.** V1 implements Lesson 2's `parsePlayers` with `forEach` and an index; Will's version
  may differ, and that's fine. V1 fails the whole load on any bad row.
- **Lesson 6, Controls.**
  - Phone layout starts here: filters collapse above a full-width map.
  - Multi-choice dropdowns (V1 uses native checkboxes in `<details>`), working by touch and keyboard.
  - An "All" row at the top of each dropdown, ticked whenever nothing else is. Ticking it clears that dropdown,
    and unticking it with nothing else picked is refused (nothing picked already means all).
  - The town dropdown lists only the picked states' towns, under a heading per state (sticky while the list
    scrolls). A state change drops picked towns from states no longer picked (`keepOffered` in V1
    `src/ui/options.ts`), so no hidden filter stays on. Put the state and town changes in one update, so the page
    renders once.
- **Lesson 7, First D3 chart (dots).**
  - Fix the top of the size scale from *all* the data, not the filtered rows, so a size never changes meaning.
  - A smallest radius plus a square-root curve (`dotRadius(count, maxCount, { min, max })` in V1
    `src/map/place.ts`: 5 to 16 px on desktop, 4 to 11 px on phones) instead of area proportional to the count:
    240 of 295 dots are 1-player towns, and big dots buried crowded Montana. The legend uses the same function.
  - Draw with one SVG unit = one pixel (set the `viewBox` from the measured width) so tap areas are real pixel
    sizes. Each dot's tap area is bigger than the dot (at least 44 px across on touch). Tap, never hover.
  - A dot is a `<g role="button" tabindex="0">` with an Enter/Space handler.
- **Lesson 8, The map.**
  - The `geoAlbersUsa` box also covers southern Canada, so Canadian towns would draw as dots; V1 decides "on the
    map" by state and lists Dakar, Melbourne, Montreal and North Vancouver below the map.
  - `us-atlas/states-10m.json` includes territories; filter to the 50 states and DC.
- **Lesson 9, The tap panel** (replaces "Make it readable" and its tooltips).
  - Keep the wording in pure functions (`townTitle`, `sectionHeading`, `highSchoolHeading` in V1
    `src/map/panel.ts`) so tests need no DOM.
  - Either school's dot opens the whole town: a Griz section and a Cats section, high schools A to Z, names by
    first name.
  - Give the panel a fixed column on wide screens (a hint when empty) so the map never changes size when it opens;
    on narrow screens use a fixed bottom sheet.
  - Move focus into the panel on open and back to the dot on close, and have Escape ignore keys meant for an open
    dropdown.
- **Lesson 11, Ship it.**
  - Set `base: "./"` in `vite.config.ts` so the built site works under a Pages sub-address; keep
    `import.meta.env.BASE_URL` in the `fetch` path for `players.json` and don't start paths with `/`.
  - The Actions workflow has a build job (check, tests, build, upload) and a deploy job that skips pull requests.
  - A test can check the Sources list against the data (V1 `src/ui/sources.test.ts`).
