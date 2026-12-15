# Lesson 2: Don't trust the data

**Goal:** turn raw JSON, which could contain anything, into `Player` records you can trust, and collect a clear
error for every row that's wrong.

**Why the map needs it:** the player data comes from rosters, a spreadsheet and ChatGPT. Some rows will be
wrong. The job posting says the team checks "that the published numbers are correct", so the map should refuse
bad rows loudly instead of drawing a dot in the ocean.

**File:** `src/data/parse.ts` (you create it).
**Tests:** when you start this lesson, `/lesson` copies `learn/lessons/02-dont-trust-the-data/parse.test.ts` to
`src/data/parse.test.ts`.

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
4. Run `npm test -- parse` until it's green, with `npm run check` clean.

Don't use `any` or `as` anywhere in `parse.ts`. That rule is the whole point of the lesson.

## Done when

- [ ] `npm run check` shows no errors.
- [ ] `npm test -- parse` passes.
- [ ] `parse.ts` contains no `any` and no `as`.
- [ ] You can answer the explain-back questions.

## Explain it back

1. Why does `parsePlayer` take `unknown` and not `Player` or `any`?
2. Why is `JSON.parse(text) as Player[]` dangerous, even though it compiles?
3. Why build a new object instead of returning the input once it passes the checks?
4. Why does `ParseResult` have an `ok` property? What would be harder without it?
5. How does this lesson connect to "check that the published numbers are correct" in the job posting?

## Stretch

Write `isSchool(value: unknown): value is School` and `isAllConferenceTeam(...)` as type guards, and use them in
`parsePlayer`. Then add a check that `lat` is between -90 and 90 and `lon` between -180 and 180, with a test of
your own for it in `parse.test.ts`.
