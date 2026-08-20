# /end-session

Run this at the end of any working session. Purpose: persist everything that
happened so the next session starts with full context.

## Steps

1. Review the session: files created, edited, deleted; decisions made; questions
   the user answered; things deliberately rejected.
2. Append or create `journal/YYYY-MM-DD-session-NN.md` using this shape:

   ```
   # Session NN — YYYY-MM-DD

   ## Decisions
   ## Completed
   ## Responsive / QA results
   ## Open / next
   ```

   Be specific: real file paths, real values, real breakpoints tested.
3. Update `CLAUDE.md` if any durable fact changed — palette, fonts, tokens,
   section order, scope, content facts, or a new permanent rule. Keep it a
   description of the current truth, not a changelog.
4. Record every rejected idea and why, so it is never re-proposed.
5. Leave `## Open / next` non-empty when work remains, empty-stated ("none") when
   the section is genuinely done.
6. Confirm to the user in one line what was written.

## Hard rules

- Never delete existing journal entries; only append new files.
- Do not write speculative future work as if completed.
