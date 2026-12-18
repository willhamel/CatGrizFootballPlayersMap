# Lesson 0: Toolchain tour

**Goal:** know what every file in the starter does, and see the difference between the two kinds of checking
you'll rely on: the TypeScript compiler and the tests.

**Why the map needs it:** you'll spend the whole project in this loop of edit, check and test. In an interview,
"what does Vite do?" and "why TypeScript?" are fair questions.

## Concepts

### npm is NuGet for JavaScript (Composer is the PHP version of the same idea)

| .NET | PHP | Here |
|---|---|---|
| `.csproj` `<PackageReference>` entries | `composer.json` | `package.json` |
| `packages.lock.json` | `composer.lock` | `package-lock.json` |
| the restored packages (`~/.nuget/packages`, plus `obj/`) | `vendor/` | `node_modules/` |
| `dotnet restore` | `composer install` | `npm install` |
| `dotnet build` / `dotnet run` | (no real equivalent) | `npm run build` / `npm run dev` |

Where the .NET analogy bends: NuGet keeps packages in one shared machine-wide cache, while npm copies every
package into a `node_modules/` folder inside each project. That's why `node_modules/` is huge and never committed.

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

## LESSONS LEARNED

### Planned material

**Task 1: `npm install`**

1. **npm is NuGet for JavaScript.** `package.json` ≈ `.csproj` package references, `package-lock.json` ≈ `packages.lock.json`, `node_modules/` ≈ the restored packages, `npm install` ≈ `dotnet restore`. Composer is the PHP equivalent.
2. **NuGet shares one cache per machine, and npm copies packages into each project.** NuGet's cache keeps each version in its own folder, so different projects can use different versions. npm puts a full copy in each project's `node_modules/`, which is why that folder is huge.
3. **Commit `package-lock.json`; ignore `node_modules/`.** The server rebuilds `node_modules/` from `package.json` and the lock file.

**Task 2: the dev server**

1. **`npm run dev` starts Vite's dev server, and saving a file updates the page without a reload.** This is hot module replacement (HMR), similar to hot reload in .NET.
2. **HMR is one of several jobs Vite has.** It also strips the types, resolves imports, and bundles the production build with `npm run build`. It doesn't check types.

**Task 3: read `src/main.ts`**

1. **`querySelector` returns `null` when nothing matches.** `document.querySelector<HTMLDivElement>("#app")` searches the page for the element with `id="app"`. `<HTMLDivElement>` tells TypeScript what type to expect. The type it gives back is `HTMLDivElement | null`.
2. **`tsc` can't see `index.html`, so it can't know the div exists.** It only reads `.ts` files. Today the div (line 10) comes before the script tag (line 11), so `app` is never null. But someone could rename the id or delete the div later, and nothing would catch it. The `if (app)` forces you to handle that case now.
3. **A leading `./` means a file relative to this one.** `import "./style.css"` loads a file. A bare name like `"style.css"` means a package in `node_modules/`, so it would fail to resolve.
4. **`innerHTML` is the content inside an element, and `outerHTML` includes the element's own tags.** Setting `innerHTML` replaces the contents and keeps the element. Setting `outerHTML` replaces the element itself. Property names are case-sensitive: `innerHTML`, not `innerHtml`. Toy page:

   ```html
   <section id="box" class="red">
     <p>Hello</p>
   </section>
   ```

   With `const box = document.querySelector("#box")`:

   - `box.innerHTML` reads only what's inside the tags: `<p>Hello</p>`
   - `box.outerHTML` reads the element itself, tags and attributes included: the whole `<section ...>...</section>`
   - `box.innerHTML = "<p>Bye</p>"` replaces the contents. The `<section>` stays:

   ```html
   <section id="box" class="red">
     <p>Bye</p>
   </section>
   ```

   - `box.outerHTML = "<p>Bye</p>"` replaces the element itself. The `<section>` is gone, and the `box` variable still points at the old element, which is no longer on the page:

   ```html
   <p>Bye</p>
   ```

**Task 4: break the types on purpose**

1. **Two tools check two different things.** VS Code and `tsc` check types and report the error. Vite doesn't check types, so `npm run dev` served the page anyway.
2. **`npm run check` runs `tsc`, which checks types, not just syntax.** `const year: number = "2024"` has valid syntax but the wrong type, and it was caught.
3. **C# contrast.** A C# type error stops the build and nothing runs. In TypeScript dev mode the page runs anyway, so running `npm run check` is a habit you have to build.

**Task 5: run the tests**

1. **`npm test` passes or fails on runtime behavior only.** Vitest strips the types before running, the same way Vite does. A test fails when the code throws or an `expect` is wrong, and a test with nothing to throw passes.
2. **Type-level tests like `expectTypeOf` are read by `tsc` (checked with `npm run check`), not run by Vitest (which runs `npm test`).** `tsc` compiles every `.ts` file under `src/`, test files included, and flags a line like `expectTypeOf<School>().toEqualTypeOf<"UM" | "MSU">()` if the type doesn't match. `npm test` ignores those lines, so it shows them as passing, and you need both commands. **Teaching purposes only:** these lines are in the Lesson 1 test file as an answer key for your `types.ts`. Most real apps wouldn't write them. They're mainly used in libraries that ship their types to other developers.

**Task 6: read `tsconfig.json`**

1. **`tsconfig.json` tells `tsc` what to check and how.** `"include": ["src"]` means every `.ts` file under `src/`, test files included.
2. **`noEmit: true` means `tsc` checks types and writes no JavaScript.** Vite creates the JavaScript the browser runs.
3. **`strict: true` turns on a bundle of extra checks.** One of them is the null checking behind the `if (app)` warning. The warning doesn't prevent the page from rendering.
4. **`verbatimModuleSyntax` means type-only imports must use `import type`.** You'll meet it in Lesson 1.

**Explain-it-back question 1**

1. **`dependencies` vs `devDependencies` is about what the package does, not where it runs.** `dependencies` are needed by the page itself at runtime (D3 will be one). `devDependencies` are build, check and test tools (`typescript`, `vite`, `vitest`) whose code isn't shipped to visitors. Tools that check or convert your TypeScript run before the page ships, so by definition visitors don't receive them. They get the JavaScript those tools produced. (In this project Vite produces the JavaScript, and `tsc` only checks.)

**Stretch goal: show today's date**

1. **To display a variable's value inside a string, use `${...}` in a backtick string.**
   1. Good: ``app.innerHTML = `<p>text = ${someText}</p>` ``
   2. Bad: `app.innerHTML = "<p>text = ${someText}</p>"`
2. **TypeScript infers types, so `: string` isn't required.** Without the annotation on `const todaysDate = new Date().toLocaleDateString();`, VS Code still showed `string`. It's helpful to state types to catch type errors early.

### Along the way

**The three tools that touch your code.**

- **Vite** serves the page and strips the types without checking them.
- **`tsc`** (the **T**ype**S**cript **C**ompiler, like `csc` in C#) checks the types and writes no files. `npm run check` runs it, and VS Code's red squiggles come from the same checker.
- **Vitest** runs your tests.
