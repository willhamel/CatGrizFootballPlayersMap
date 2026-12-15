# Roadmap

Each lesson builds one piece of the map. The TypeScript concepts come from what that piece needs.

| # | Lesson | You build | TypeScript and web concepts |
|---|---|---|---|
| 0 | Toolchain tour | Nothing new: you run and read the starter | npm and `package.json` (vs Composer and NuGet), `tsconfig.json`, why Vite doesn't type-check, Vitest |
| 1 | Model a player | `src/data/types.ts`, `src/data/player-utils.ts` | Type aliases and interfaces, literal union types, optional properties, `null`, `import type`, functions with typed parameters |
| 2 | Don't trust the data | `src/data/parse.ts` | `unknown` vs `any`, narrowing with `typeof`, type guards, discriminated unions, why casting with `as` is a lie |
| 3 | Filters | `src/data/filters.ts` | Array methods (`filter`, `map`, `some`) vs LINQ, pure functions, a `Filters` type, `Set` |
| 4 | Group by hometown | `src/data/group.ts` | `Map<K, V>`, `reduce`, generics, `Record` |
| 5 | Load the data | `src/data/load.ts`, `public/players.json` | `fetch`, `async`/`await`, `Promise<T>`, error handling, JSON at the edge of the app |
| 6 | Controls | `src/ui/controls.ts` | The DOM in TypeScript: `querySelector<T>`, events, `HTMLSelectElement`, app state and a `render()` function |
| 7 | First D3 chart | `src/map/dots.ts` | D3 selections, data joins (`join`), scales (`scaleSqrt`), typing D3 |
| 8 | The map | `src/map/basemap.ts` | TopoJSON, `geoAlbersUsa`, `geoPath`, `fitSize` to zoom to one state, players outside the US |
| 9 | Make it readable | `src/map/tooltip.ts` | Tooltips, transitions, overlapping dots, accessibility, mobile |
| 10 | Data pipeline | `scripts/build_players.py` | Python + pandas, geocoding with the Census Gazetteer, validating rows, source links |
| 11 | Ship it | `.github/workflows/` | `npm run build`, GitHub Actions, hosting, a short write-up for the application |

Lessons 0 to 2 are written. Claude writes each later lesson when you reach it, so it can adjust to how the earlier
ones went.
