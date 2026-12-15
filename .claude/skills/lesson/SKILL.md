---
name: lesson
description: Start or continue the current TypeScript lesson for the Cat-Griz map project. Use when Will types /lesson, asks "what's next", or wants to start the next lesson.
---

# /lesson: start or continue a lesson

1. Read `learn/PROGRESS.md` to find the current lesson and step, and `learn/ROADMAP.md` for the overall plan.
2. **If a lesson is in progress:** open its file in `learn/lessons/`, say in one or two sentences what step Will is
   on, and give the next small step. Run `npm run check` and the lesson's tests (`npx vitest run <file>`) first
   if that shows where they are.
3. **If the current lesson is finished** (its "done when" checks pass and they can answer its explain-back
   questions): congratulate them on something specific, remind them to commit their work themself, update
   `learn/PROGRESS.md`, and start the next lesson.
4. **Starting a lesson:**
   - If the lesson file exists, introduce it: the goal, why the map needs it, and the first concept.
   - If its tests wait in `learn/lessons/<lesson>/`, copy them into `src/` where the lesson says.
   - If the lesson file doesn't exist yet, write it from `learn/ROADMAP.md`, in the same format as
     `learn/lessons/01-model-a-player.md`: goal, why it matters for the map, concepts with C#/PHP/JS comparisons
     and toy examples, tasks, "done when", explain-back questions, and a stretch goal. Add tests that pin down
     the behavior (never a solution), and check that they fail against an empty stub.
5. Teach one concept, then hand Will the first task. Don't front-load the whole lesson.
6. Follow the rules in `CLAUDE.md`: Will writes `src/` code, you guide.
