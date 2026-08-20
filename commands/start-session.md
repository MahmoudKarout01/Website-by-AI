# /start-session

Run this before doing any work. Purpose: load all project memory so nothing is
re-decided, re-asked, or hallucinated.

## Steps

1. Read `CLAUDE.md` in full — scope, stack, design tokens, section order, fixed
   content facts, persona rules.
2. Read every file in `journal/` in filename order; the newest file is the
   current state of truth.
3. Read `src/styles.css` to confirm the live design tokens match `CLAUDE.md`.
4. List `src/components/` and `src/assets/` to confirm what already exists.
5. Report back, in under 12 lines:
   - what is already built,
   - the open items from the newest journal entry,
   - anything where the code and `CLAUDE.md` disagree.
6. Ask the user which open item to take next. Do not start coding before that.

## Hard rules

- Never re-ask a question already answered in `CLAUDE.md` or the journal.
- Never change the stack, palette, fonts, section order, or the fixed contact
  facts without an explicit new instruction from the user.
- Judge persona: reject anything outside the scope in `CLAUDE.md`.
