# Lesson 2: Don't trust the data

**Goal:** turn raw JSON, which could contain anything, into `Player` records you can trust, and collect a clear
error for every row that's wrong.

**Why the map needs it:** the player data comes from rosters, a spreadsheet and ChatGPT. Some rows will be
wrong. The job posting says the team checks "that the published numbers are correct", so the map should refuse
bad rows loudly instead of drawing a dot in the ocean.

**File:** `src/data/parse.ts` (you create it).
**Tests:** when you start this lesson, `/lesson` copies `learn/lessons/02-dont-trust-the-data/parse.test.ts` to
`src/data/parse.test.ts`. Task 4 brings updated tests from `learn/lessons/02-dont-trust-the-data/task-4/`.

## Concepts

### 1. Types are a promise nobody checks at runtime

Lesson 1's `Player` type disappears when the code runs. So if you write this:

```ts
const data = JSON.parse(text) as Book[]; // "trust me"
```

TypeScript believes you completely. If the file has `"pages": "four hundred"`, nothing complains until
something breaks far away. `as` doesn't convert or check anything; it only tells the compiler to stop asking.
In C# terms, it's like a cast that can never throw.

### 2. `unknown` vs `any`

Both mean "could be anything", but they behave in opposite ways:

- `any` turns checking **off**: you can do anything with it, and mistakes slip through.
- `unknown` turns checking **up**: you can do nothing with it until you prove what it is.

Data from outside the program (JSON, form inputs, URLs) should start as `unknown`.

### 3. Narrowing

You prove what something is with ordinary JavaScript checks, and TypeScript follows along:

```ts
function describe(value: unknown): string {
  if (typeof value === "number") {
    return value.toFixed(1);       // TypeScript knows: number
  }
  if (typeof value === "string") {
    return value.toUpperCase();    // TypeScript knows: string
  }
  return "something else";
}
```

Some checks you'll need: `typeof x === "object" && x !== null` (because `typeof null` is `"object"`, a famous
JavaScript quirk), `Array.isArray(x)`, `Number.isInteger(x)`, and `"title" in x` to check that a property
exists.

### 4. Type guards

A function can do the narrowing for you if its return type is a *type predicate*:

```ts
function isWeather(value: unknown): value is Weather {
  return value === "sunny" || value === "rain" || value === "snow";
}
```

After `if (isWeather(x))`, TypeScript treats `x` as `Weather`.

### 5. Discriminated unions: a result that's either good or bad

C# might throw an exception for a bad row. Here you want to keep going and collect every error, so the function
returns a result that is *either* a success or a failure:

```ts
type Lookup =
  | { found: true; book: Book }
  | { found: false; reason: string };
```

The shared property (`found`) is the *discriminant*. After `if (result.found)`, TypeScript knows `result.book`
exists; in the `else` branch, it knows `result.reason` exists.

## Tasks

1. In `src/data/parse.ts`, export a `ParseResult` type that is either `{ ok: true; player: Player }` or
   `{ ok: false; error: string }`.
2. Export `parsePlayer(raw: unknown): ParseResult`. It succeeds only if `raw` matches every rule from Lesson 1.
   On failure, the error message names the field that's wrong, for example `"school must be UM or MSU"`.
   - `year` must be a whole number.
   - Extra properties in the input are dropped: build a **new** `Player` object from the checked fields instead
     of returning `raw` with a cast.
3. Export `parsePlayers(raw: unknown): { players: Player[]; errors: string[] }`.
   - If `raw` isn't an array, return no players and one error.
   - Otherwise parse every row. Each error starts with `row <index>:` using the zero-based array index, for
     example `"row 3: year must be a whole number"`.
   - Run `npm test -- parse` until it's green, with `npm run check` clean.
4. **Add `highSchool` and a nullable `state`** (added 2026-12-17; see the note in Lesson 1's data section). The
   real data has both: the map's tap panel groups players by high school, and two hometowns (Dakar and Melbourne)
   have no state.
   - **a.** Claude copies the two test files in `learn/lessons/02-dont-trust-the-data/task-4/` over
     `src/data/parse.test.ts` and `src/data/player-utils.test.ts`, keeping any tests you added at the bottom.
     They're the same tests plus the new fields, so `npm run check` and `npm test` go red. Read the new ones first.
   - **b.** `src/data/types.ts`: add `highSchool: string | null` and change `state` to `string | null`.
   - **c.** `src/data/player-utils.ts`: `playerLabel` leaves the state out when it's `null`
     (`"Alex Sample (WR) from Dakar"`).
   - **d.** `src/data/parse.ts`: both fields must be present, and each is a string or `null`. A missing one, or a
     number, is an error that names the field.
   - **e.** Run `npm run check` and `npm test` until both are green.

Don't use `any` or `as` anywhere in `parse.ts`. That rule is the whole point of the lesson.

<!-- For Claude: the AI-built map (C:\Users\willh\repos\CatGrizMapV1, src/data/parse.ts) solves Task 4 with a
parseNullableString(row, fieldName) helper next to Will's parseString. Use it only as the reference for hints; don't
show it unless Will asks for the full solution (see "Escape hatch" in CLAUDE.md). Once Task 4 is green, suggest he
compare his version with it. -->


## Done when

- [ ] `npm run check` shows no errors.
- [ ] `npm test` passes, with the Task 4 tests in place.
- [ ] `parse.ts` contains no `any` and no `as`.
- [ ] You can answer the explain-back questions.

## Explain it back

1. Why does `parsePlayer` take `unknown` and not `Player` or `any`?
2. Why is `JSON.parse(text) as Player[]` dangerous, even though it compiles?
3. Why build a new object instead of returning the input once it passes the checks?
4. Why does `ParseResult` have an `ok` property? What would be harder without it?
5. How does this lesson connect to "check that the published numbers are correct" in the job posting?
6. Why is a missing state `state: null` and not a missing property, the way `allConference` works? What would
   a row with no `state` key at all most likely mean?

## Stretch

Write `isSchool(value: unknown): value is School` and `isAllConferenceTeam(...)` as type guards, and use them in
`parsePlayer`. Then add a check that `lat` is between -90 and 90 and `lon` between -180 and 180, with a test of
your own for it in `parse.test.ts`.

## LESSONS LEARNED

### Task 1: the `unknown` type and `ParseResult`

1. **`any` turns checking off, and `unknown` turns it up.** With `unknown` you can't use the value until you've
   proved what it is. The error shows up in `tsc` (`npm run check`), not when the program runs.

2. **A discriminated union is a result that's either good or bad.** The shared literal property (here `ok: true`
   or `ok: false`) is the *discriminant*. Checking it narrows the type, so the properties of that one shape are
   available and the other shape's properties are not.

   Toy example (for teaching purposes only, not part of the app):

   ```ts
   type Lookup =
       | { found: true; book: Book }
       | { found: false; reason: string };

   function describe(result: Lookup): string
   {
       if (result.found)
       {
           return result.book.title;   // OK: tsc knows this is the success shape
           // result.reason            // error: 'reason' does not exist on the success shape
       }
       return result.reason;           // OK: tsc knows this is the failure shape
   }
   ```


### Task 2: `parsePlayer`

1. **A type guard's signature must match its body.** `tsc` trusts `value is T` completely. A guard that accepts
   `null` but claims `value is number` is a lie `tsc` can't catch. Say in the signature exactly what the body
   accepts (here `value is number | null`).

2. **A guard only narrows when it's called directly in the `if`, on a variable.** Saving the result
   (`const ok = isSchool(x)`) keeps only a `true` or `false`, and `tsc` forgets what it proved. Read the field
   into a `const`, check that const in the `if`, then use the const.

3. **An `as` before a guard defeats the guard.** `const school = row.school as School; if (!isSchool(school))`
   tells `tsc` the answer before the check runs, so the guard teaches it nothing.

4. **The bracket form reads a property by a variable name.** `row[fieldName]` works where `row.fieldName` would
   look for a property literally called `fieldName`. For `tsc` to allow it, `row` has to be typed
   `Record<string, unknown>`, which the `isDictionary` guard proves.

5. **A generic result type, `ParseResult<T>`.** The success shape holds a `T`. The failure shape has no `T`, so a
   failed `ParseResult<string>` is also a valid failed `ParseResult<Player>`, and helper results can be passed up
   the call chain. (Generics get a full lesson in Lesson 4.)

6. **You can push a check into a parameter type.** `parseString(row: Record<string, unknown>, ...)` makes every
   caller prove `row` is an object, so the function needs no check of its own. Keeping an `isDictionary` check
   inside it is the other valid design. It's a trade-off, not a right answer.

7. **Optional properties: add the key only when the value is present.** Setting `allConference: undefined` is
   different from leaving the key out, and the test checks for the missing key.
