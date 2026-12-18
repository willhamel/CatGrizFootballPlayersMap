---
name: hint
description: Give Will the next hint for the lesson task they're stuck on, without giving away the answer. Use when they type /hint or say they're stuck.
---

# /hint: one rung up the hint ladder

1. Work out what they're stuck on: read their current code in `src/`, the lesson file named in
   `learn/PROGRESS.md`, and the output of `npm run check` and the failing tests. If it's still unclear, ask.
2. Check how many hints you've already given on this problem in this conversation, then climb **one** rung of the
   ladder in `CLAUDE.md`:
   1. Ask what they've tried and what they expected.
   2. Name the concept and point to the docs or the line.
   3. Describe the approach in plain English or pseudocode.
   4. A partial snippet with `___` blanks, using a toy example if possible.
   5. Only if they explicitly ask: the full solution, then ask them to retype it and explain it back.
3. Keep it to a few sentences. End by asking them to try it.
4. If you reach rung 5, add a line to `learn/AI-LOG.md`.
