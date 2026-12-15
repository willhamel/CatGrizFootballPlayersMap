# How this course works

You learn TypeScript by building the Cat-Griz hometown map yourself. Every lesson adds a real piece of the app,
so when the course is done, the project is done, and you wrote it.

## The loop

1. **Start a lesson:** in Claude Code (in this folder), type `/lesson`.
2. **Read** the lesson file in `learn/lessons/`. Each one explains a few concepts with C#, PHP and JavaScript
   comparisons, then gives you tasks.
3. **Write the code yourself** in `src/`. Type it; don't paste it.
4. **Check your work** with the two feedback tools:
   - `npm test` runs the lesson's tests. Red means not done yet, green means the behavior is right.
   - `npm run check` runs the TypeScript compiler. It catches type mistakes that tests can't.
5. **Stuck?** Type `/hint`. Each `/hint` gives a bit more help, starting with a question and ending, only if you
   ask, with the answer.
6. **Done?** Type `/review`. Claude reviews your code mostly by asking questions, and asks you to explain part of
   it back.
7. **Commit** your work yourself (`git add`, `git commit`). Small commits with clear messages are part of what
   you'll show employers.
8. Every so often, type `/quiz` for interview-style practice.

## Ground rules for Claude (from `CLAUDE.md`)

- Claude doesn't write code in `src/` for you. It explains, asks questions, writes tests and fixes tooling.
- If you really want the answer, say "just show me". Claude will show it, then ask you to retype it and explain
  it back. That gets noted in `AI-LOG.md`.

## Files in this folder

| File | What it is |
|---|---|
| `ROADMAP.md` | All the lessons, in order |
| `PROGRESS.md` | Where you are. Claude updates it, and you can too |
| `AI-LOG.md` | How AI was used on this project. The job application asks for this |
| `lessons/` | One file per lesson. Future lessons get written when you reach them |
