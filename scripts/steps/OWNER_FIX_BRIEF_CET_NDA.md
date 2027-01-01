# MHT-CET and NDA: what is different from OWNER_FIX_BRIEF.md (2027-01-01)

**Check the original first:** see that section of OWNER_FIX_BRIEF.md. A doubt is most often our own copying mistake.

Read BRIEF.md, then OWNER_FIX_BRIEF.md, then this. Here the files are in
`generated-papers/steps/cn-all/`: you read `own-NN.json`, you write `out-NN.json`.

- `where` says which paper, and `pyq` or `practice`. `flawed` is null, or the
  reason everyone gets the marks in mocks. MHT-CET has no negative marking and
  its syllabus is the Maharashtra Std XI and XII books; NDA Maths is Class 11
  and 12 level; NDA Science is NCERT Class 6 to 12.
- **The printed answer is not always the board's.** For a `practice` question
  and for most papers the key came from a coaching book, so it can be wrong.
  Still be slow to choose `key`: your own working, done twice in two ways, must
  leave exactly one option right.
- **The doubt may be out of date.** The question may have been corrected after
  it was written. Judge what is in front of you now.
- **`stepsNow` is not null:** the question already has steps. If the question,
  the solution and the steps are all sound, answer
  `{"verdict":"ok","worked":"...","sure":"high"}` and nothing else. If something
  must change, use the usual verdicts and write the whole new `steps`.
- **`hindi` is not null:** students can read the question in Hindi. If you
  change the solution, add `hindiSolution`: the Hindi text brought into line with
  the same change (a notice starts `**टिप्पणी:**`; keep everything else as it is).
  If you change the text or an option, add `hindiStem` in the same
  `[{"from","to"}]` form, for the Hindi text.
- A solution too short to split, but true: write a fuller one only if the
  question really needs it (`note`), else `leave` with `"reason": "nothing to split"`.
  Do try: one line of reasoning for each option or statement is usually enough
  for 3 steps.
- An option edit: `"optionFix": {"label":"B","from":"...","to":"..."}` with the
  verdict `stem`, under the same strict rule.

## What the checker refused most last time

- An MCQ check whose answer is the keyed option, or the value the question asks.
- A check whose `right` words or value already appear in the question, its
  options or an earlier step (also as a part of another sentence).
- `concept` missing or from outside the question's own list; `null` is allowed
  only when its list is empty. Copy the key exactly.
- `kind` other than formula, property, definition, fact, calculation.
- A check on the last step of an MCQ; more than 3 checks; no check at all.
- On a numeric question: a check answer that begins with the keyed number, or a
  last step without the keyed number.
- `imageSeen` must be the boolean `true` when there is an image.
