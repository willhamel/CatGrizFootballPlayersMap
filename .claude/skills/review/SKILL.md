---
name: review
description: Review the code Will wrote for the current lesson like a mentor, mostly by asking questions. Use when they type /review or ask "is this right?" or "can you check my code?".
---

# /review: mentor-style code review

1. Look at what changed: `git status` and `git diff` (plus untracked files in `src/`). Read the lesson file
   named in `learn/PROGRESS.md` to know what the code is meant to do.
2. Run `npm run check` and `npx vitest run`. Report the results plainly.
3. Write the review, without editing their files:
   - **What's good:** one or two specific things and why they're good practice.
   - **Questions:** for each problem, a question that leads them to it ("What does this return when `lat` is
     `null`?"), with the file and line. Order by importance: correctness, then types, then readability.
   - **TypeScript idioms:** at most one or two places where a more idiomatic approach exists. Name the idea and
     let them try it.
4. Ask them to explain one part of their code back to you in their own words. This is interview practice.
5. When they fix something, re-run the checks and confirm.
6. Add a short entry to `learn/AI-LOG.md` (what was reviewed, what they changed as a result).
