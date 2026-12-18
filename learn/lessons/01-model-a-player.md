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
  "highSchool": "Skyview",
  "state": "MT",
  "lat": 45.78,
  "lon": -108.5,
  "allConference": "1st team",
  "sourceUrl": "https://example.com/roster"
}
```

The rules:

- `school` is only ever `"UM"` (Montana) or `"MSU"` (Montana State).
- `highSchool` is a string, or `null` when no high school is known. (Every row has one today, but a future
  roster might not.)
- `state` is a two-letter code (`"MT"`, or a Canadian province such as `"BC"`), or `null` when the hometown has
  none (Dakar, Senegal and Melbourne, Australia).
- `lat` and `lon` are numbers, or `null` when the hometown is outside the US or hasn't been located yet.
- `allConference` is `"1st team"`, `"2nd team"` or `"honorable mention"`. Most players have no honor, and for
  them the field is **missing entirely**, not `null`.
- Everything else is always present.

> **Added 2026-12-17, after you finished this lesson:** `highSchool` and the nullable `state`. The real data has
> them (the map's tap panel groups players by high school), so you add them to `types.ts` and `playerLabel` in
> Lesson 2, Task 4. `playerLabel` leaves the state out when it's `null`: `"Sam Example (LB) from Dakar"`.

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

## LESSONS LEARNED

### Task 1a: plain `Player` fields

1. `type` describes a shape. No class, no `new`, no constructor: any plain object with the right fields fits.
   The type is erased at runtime, unlike a C# class.
2. A type is exported with `export type` and imported with `import type`, because `verbatimModuleSyntax` is on.
   Types vanish at runtime, so a type-only import must not leave a real import behind.

### Task 1b: `School` and `AllConferenceTeam`

1. A union of literals restricts a field to a fixed set of strings. `School = "MSU" | "UM"` is like a C# `enum`,
   but the values are the strings themselves, and the type is erased at runtime. A misspelling like `"Montanna"`
   becomes a compile error.
2. A single literal is a type with exactly one value. `"MSU"` accepts only `"MSU"`, while `School` accepts two.
   The more specific the type, the fewer values it allows. Using `school: "MSU"` on `Player` would reject every
   UM record.
3. `let today: "rain" = "sunny"` fails because `let today: "rain"` says that `today` can only ever be `"rain"`.

### Task 1c: `lat`, `lon` and `allConference`

1. Optional vs nullable. `nickname?: string` means the property may be missing, and its type is
   `string | undefined`. `mileage: number | null` means the property is always there and may hold `null`. In C#,
   `number | null` is like `int?`; the `?` on a property name has no direct match. Use `null` when we expect a
   value but it is unknown or not applicable (`lat`/`lon`), and `?` when the field doesn't apply to every record
   (`allConference`). Code that reads the field must handle `null` or `undefined` respectively.

### Task 2: typed functions in `player-utils.ts`

1. Typed functions. The parameter type comes after the name, and the return type comes after the parentheses.
   At runtime both are erased. A toy example:

   ```ts
   function addTax(price: number, rate: number): number
   {
       return price * (1 + rate);
   }

   addTax(10, 0.1);   // fine
   addTax("10", 0.1); // compile error: a string is not a number
   ```

   In C# this is `double AddTax(double price, double rate)`, with the types on the other side of the name.
2. Throw impossible cases. Returning an `Error` forces every caller to narrow the result. For a case the types
   say can't happen, `throw new Error(...)` keeps the return type simple. TypeScript has no checked exceptions and
   no built-in `NotImplementedException`.
3. `===` vs `==`. `==` coerces types (`0 == "0"`, `null == undefined`) and `===` doesn't. Use `===` and `!==` in
   TypeScript. PHP has the same pair. C# `==` never coerces between `int` and `string`.
4. Reading a missing property gives `undefined`. An optional field `x?: T` has type `T | undefined`, so test it
   with `=== undefined`. `null` is a separate value.
5. Narrowing. Each `if` check removes a case from the union, so TypeScript knows what is left in the next branch.
   A toy example:

   ```ts
   type Pet = "cat" | "dog" | "fish";

   function sound(pet: Pet): string
   {
       if (pet === "cat")
       {
           return "meow";    // here pet is "cat"
       }
       else if (pet === "dog")
       {
           return "woof";    // here pet is "dog"
       }
       else
       {
           return "blub";    // here pet is "fish": the other two were removed
       }
   }
   ```

   If you also handled `"fish"` with its own `else if`, the final `else` would have nothing left, and `pet`
   there would be `never`, meaning "no possible value". C# does similar flow analysis, such as definite
   assignment and `switch` exhaustiveness.

### Stretch: three versions of `schoolName`

1. `Record<K, V>` is an object type whose keys must be exactly the union `K`. It's like `Dictionary<K, V>` in C#,
   except the compiler requires every key. The check is erased at runtime.
2. Compile-time safety for a new union member. A lookup `Record` is checked at compile time, a `switch` with
   `default: throw` fails at runtime, and a ternary's catch-all returns a wrong answer silently. Prefer the
   lookup when you can.
