# Lesson 0: Toolchain tour

**Goal:** know what every file in the starter does, and see the difference between the two kinds of checking
you'll rely on: the TypeScript compiler and the tests.

**Why the map needs it:** you'll spend the whole project in this loop of edit, check and test. In an interview,
"what does Vite do?" and "why TypeScript?" are fair questions.

## Concepts

### npm is Composer (or NuGet) for JavaScript

| PHP | .NET | Here |
|---|---|---|
| `composer.json` | `.csproj` package references | `package.json` |
| `composer.lock` | `packages.lock.json` | `package-lock.json` |
| `vendor/` | the NuGet packages folder | `node_modules/` |
| `composer install` | `dotnet restore` | `npm install` |

`package.json` also has `scripts`: named commands you run with `npm run <name>`. Open it and look at `dev`,
`check`, `test` and `build`.

`devDependencies` are tools used while developing (the compiler, the dev server, the test runner). They aren't
shipped to readers. Later, D3 will go in `dependencies`, because the page needs it in the browser.

### TypeScript is JavaScript plus a type checker

The browser never runs TypeScript. Something strips the types out first and hands the browser plain JavaScript.
Here that's **Vite**. This is the big difference from C#: in C#, types exist while the program runs. In
TypeScript, types exist only while you write and check code, then they vanish.

So two separate tools look at your code:

- **Vite** (`npm run dev`) strips types and serves the page. It is fast because it **doesn't check types at
  all**.
- **tsc**, the TypeScript compiler (`npm run check`), checks types and writes no files (see `"noEmit": true` in
  `tsconfig.json`).

VS Code runs the type checker continuously too, which is where the red squiggles come from.

### Tests check behavior; types check shape

- `npm run check` answers: "does every value have the shape the code says it has?"
- `npm test` answers: "does the code do the right thing?"

You need both. A function can type-check perfectly and still return the wrong answer.

## Tasks

1. In a terminal in the project folder, run `npm install`. Look at what appeared: `node_modules/` and
   `package-lock.json`. Check `.gitignore`: which one is committed, and which isn't? Why?
2. Run `npm run dev` and open the address it prints (usually http://localhost:5173). Change the heading text in
   `src/main.ts` and save. The page updates without a reload. Stop the server with Ctrl+C when you're done.
3. Read `src/main.ts` and predict what each line does before you look anything up. In particular:
   - What is `<HTMLDivElement>` doing after `querySelector`?
   - Why is there an `if (app)`? Delete the `if` (keep the body) and see what VS Code says. Then put it back.
4. Break the types on purpose. Add `const year: number = "2024";` to `src/main.ts`.
   - Is there a red squiggle in VS Code?
   - Does `npm run dev` still serve the page?
   - What does `npm run check` say?
   Remove the line when you're done.
5. Run `npm test`. Lesson 1's tests run and fail, because the code they test doesn't exist yet. That's expected:
   that's your next lesson. Press `q` to quit.
6. Open `tsconfig.json` and find `strict`, `noEmit` and `verbatimModuleSyntax`. Don't look them up yet; you'll
   meet each one when it matters.

## Done when

- [ ] `npm run dev` shows the page and updates when you save.
- [ ] You've seen a type error appear in VS Code and in `npm run check` but not stop `npm run dev`.
- [ ] You can answer the explain-back questions below.

## Explain it back

Answer these out loud, or type them to Claude:

1. What's the difference between `dependencies` and `devDependencies`?
2. Why didn't `npm run dev` complain about `const year: number = "2024"`?
3. Why is `node_modules/` not committed to Git, while `package-lock.json` is?
4. What does `if (app)` protect against, and why does TypeScript make you write it?

## Stretch

Add a `<p>` to the page that shows today's date using `new Date().toLocaleDateString()`. What type does
TypeScript say `toLocaleDateString()` returns? (Hover over it in VS Code.)

**Then:** commit your work (`git add -A`, `git commit -m "..."`) and type `/lesson` to start Lesson 1.
