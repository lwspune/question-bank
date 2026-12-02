# Wrong-option reasons: the verifier's brief

From batch 5 on (owner, 2026-12-02: "this is heavy, optimise"), one writer
drafts each slice (BRIEF.md) and a VERIFIER reads the draft and flags only the
rows that are not good enough. The main session settles every flag. Blind
double-writing agreed on 75-91% of rows in batches 2-4 and almost every
"disagreement" was the same story under another label, so a second author
was costing a full pass to find a few bad rows.

## Your job

You get a slice (`slice-N.json`: stems, options, key, solution, pick counts)
and the writer's draft for it (`writer-N.json`). Read every row against its
question and decide **ok** or **flag**. You are not rewriting the draft.

Flag a row when ANY of these is true:

1. **false**: the reason states something untrue (a wrong fact, wrong maths,
   a wrong meaning of a word).
2. **does_not_land**: a numerical reason's working does not land EXACTLY on
   that option's value. Recompute it yourself.
3. **no_pull**: the reason only says why the option is wrong; it never says
   what makes it LOOK right (BRIEF.md rule 4).
4. **invented**: a plausible story with nothing behind it (no known slip, no
   real confusion); this should have been no_common_reason.
5. **missed_reason**: the writer gave no_common_reason, but a real, common
   slip clearly lands on the option (most likely where several students
   picked it). Say what the slip is.
6. **key_doubt**: the key itself looks wrong (one line why), whether or not
   the writer flagged it.

Do not flag style you merely prefer. A row that is true, lands, has its pull
and reads plainly is **ok**.

## Output

A JSON array, one object per FLAGGED row only (an empty array if nothing is
wrong), to the file you were told (e.g. `verify-3.json`):

```json
{
  "question_id": "<from the slice>",
  "label": "B",
  "flag": "does_not_land",
  "note": "One line: what is wrong.",
  "suggested": "Optional: a corrected reason in the brief's rules, or \"no_common_reason\"."
}
```

For `key_doubt`, use `"label": "*"`.

## Limits

- Work only from the slice and the writer's draft. Never write to the database,
  never run git, never edit the writer's file.
- Keep tool output small.
- Final message: the file path, rows read, flags by kind, and the key doubts.
