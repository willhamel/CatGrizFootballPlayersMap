# Lesson 1: Model a player

**Goal:** describe a player record with TypeScript types, then write your first typed functions that use it.

**Why the map needs it:** every other part of the app (filters, the map dots, tooltips) reads player records.
If the type is right, TypeScript catches mistakes everywhere else, like misspelling `homeTown` or forgetting
that some players have no coordinates.

**Files:** `src/data/types.ts` and `src/data/player-utils.ts` (both start with instructions in comments).
**Tests:** `src/data/player-utils.test.ts`. Read it, but don't change it.

## The data

One record is one player on one season's roster:

```json
{
  "id": "msu-2024-sam-example",
  "name": "Sam Example",
  "school": "MSU",
  "year": 2024,
  "position": "LB",
  "hometown": "Billings",
  "state": "MT",
  "lat": 45.78,
  "lon": -108.5,
  "allConference": "1st team",
  "sourceUrl": "https://example.com/roster"
}
```

The rules:

- `school` is only ever `"UM"` (Montana) or `"MSU"` (Montana State).
- `lat` and `lon` are numbers, or `null` when the hometown is outside the US or hasn't been located yet.
- `allConference` is `"1st team"`, `"2nd team"` or `"honorable mention"`. Most players have no honor, and for
  them the field is **missing entirely**, not `null`.
- Everything else is always present.

## Concepts

### 1. Describing an object's shape

C# describes shapes with classes. TypeScript usually doesn't need a class: you describe the shape and any plain
object with that shape fits. A toy example:

```ts
type Book = {
  title: string;
  pages: number;
};

const b: Book = { title: "Dune", pages: 412 }; // no `new`, no constructor
```

`interface Book { title: string; pages: number; }` does almost the same thing. Either is fine for this lesson.
(Ask Claude about the difference when you're curious.)

Unlike C#, these types vanish at runtime. They're a promise checked by the compiler, not something the running
program knows about. Lesson 2 is about what that means for data from outside.

### 2. Literal and union types

In C# you'd use an `enum` for "only these values". TypeScript can say it directly:

```ts
type Weather = "sunny" | "rain" | "snow";
let today: Weather = "rain"; // fine
today = "hail";              // error: not one of the three
```

`|` means "or". `"rain"` here isn't the type `string`; it's a type with exactly one value.

### 3. Optional vs nullable

These are different, and the data uses both:

```ts
type Car = {
  nickname?: string;      // optional: the property may be missing
  mileage: number | null; // nullable: always present, but may be null
};
```

C# has `int?`, which is closer to `number | null`. TypeScript's `?` on a *property* has no direct C# match.

### 4. Typed functions

```ts
function bookLabel(book: Book): string {
  return `${book.title} (${book.pages} pages)`;
}
```

Parameter types come after the name, the return type after the parentheses. The backticks make a template
literal, like PHP's `"{$book['title']}"`.

### 5. `export` and `import type`

Each file is a module. Use `export` to make something visible to other files, and `import` to use it. Because
`verbatimModuleSyntax` is on in `tsconfig.json`, you must import types with `import type { ... }`. Try a plain
`import` first and read the error. Why would it matter whether an import is only a type? (Hint: types vanish.)

## Tasks

1. **`src/data/types.ts`:** export three types:
   - `School`: the two school codes.
   - `AllConferenceTeam`: the three honor levels.
   - `Player`: the whole record, using the other two.
   Then run `npm run check`. The type tests at the top of the test file will tell you if something's off.
   Their errors look odd: look for the `Expected: ..., Actual: ...` part. For example,
   `Expected: literal string: MSU, Actual: string` means your type allows any string where only `"MSU"` should be.
2. **`src/data/player-utils.ts`:** export three functions:
   - `schoolName(school)` returns `"Montana"` for `"UM"` and `"Montana State"` for `"MSU"`.
   - `playerLabel(player)` returns, for the example above, `"Sam Example (LB) from Billings, MT"`.
   - `isAllConference(player)` returns `true` if the player has any all-conference honor.
3. Run `npm test -- player-utils` and work until everything is green. Keep `npm run check` clean too.

## Done when

- [ ] `npm run check` shows no errors.
- [ ] `npm test -- player-utils` passes.
- [ ] You can answer the explain-back questions.

## Explain it back

1. Why is `school` typed as `"UM" | "MSU"` instead of `string`? What mistake does that catch?
2. What's the difference between `allConference?: AllConferenceTeam` and `lat: number | null`? Why does the
   data use one for honors and the other for coordinates?
3. In `schoolName`, what does TypeScript do if someone adds a third school to `School` but forgets to update
   your function? (Try it. The answer depends on how you wrote it.)
4. Why does `types.ts` produce no JavaScript at all?

## Stretch

Write `schoolName` three ways: with a ternary (`school === "UM" ? ... : ...`), with a `switch`, and with a
lookup object typed as `Record<School, string>`. Then add `"UW"` to `School` temporarily. Which versions does
TypeScript flag, and which one silently gives the wrong answer? Put it back when you're done.
