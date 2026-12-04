# Wrong-option reasons: the agent brief

The contract for the two blind passes (QUESTION_PAGES_SPEC.md section 8). You
are either the **writer** or the **checker** of one slice. Same job, same
output shape; the checker never reads the writer's file.

## What you are making

For every WRONG option of every question in your slice, one of:

- a **reason**: the mistake or confusion that leads a student to that option,
  in one or two sentences, at most 200 characters; or
- **no_common_reason**: no real mistake leads there (a filler option). Nothing
  is shown to the student for it.

A student reads the reason right after picking that option ("You picked B.
Students who pick B usually ..."), so it must name THEIR likely slip.

## The rules (owner, spec 8.4)

1. **Never invent a reason.** If you cannot name a real mistake that lands on
   the option, write `no_common_reason: true`. A plausible story that is wrong
   is worse than nothing.
2. **Numericals (Maths, Physics, Chemistry): the mistake must REPRODUCE the
   option exactly.** Do the wrong working and land on the option's value. If it
   does not land exactly, it is not the reason. Put that working in `working`.
3. **Facts (GK, Biology, Polity, Geography, History, English):** say what the
   wrong option really is or what it is confused with ("Fort William was built
   by the British, not the Mughals"; "'Ephemeral' means short-lived; 'eternal'
   is its opposite"). The fact must be true; put your basis in `working`.
4. **Lead with the pull, then the fact.** The student has just picked this
   option: first say what makes it LOOK right, then what is actually true.
   Not "In metaphase the spindle fibres, already formed in prophase, attach to
   the centromeres" (only why it is wrong), but "Spindle fibres are most
   visible in metaphase, when they line the chromosomes up, but they start
   forming in prophase." A reason that only states the correct fact is not a
   reason.
4a. Simple English. Name the mistake, not the student: never "you" or "your".
   "Forgetting to square the 2 gives 6, which is B." 
5. No em dash (—), en dash (–) or " -- "; use a full stop, comma or colon.
   A minus sign in maths is fine.
6. No words about how you worked it out ("verified", "the solver", "PYQ
   Vault", "we checked"). The `working` field is for that; it is never shown.
7. Maths only inside `\( ... \)`, never `$...$`, never a bare `\frac` in prose.
8. Use the `students_per_wrong_option` counts to spend care where students
   actually go. An option with many picks almost always has a real reason;
   find it. An option with none may still have one.

## If the key looks wrong

Do not change anything. Add `"key_doubt": "<one line: why>"` to the rows of
that question and carry on. The main session re-derives it.

## Output

Write a JSON array to the file you were told (e.g.
`generated-papers/option-reasons/calibration-1/writer-3.json`), one object per
wrong option:

```json
{
  "question_id": "<from the slice>",
  "label": "B",
  "content_hash": "<from the slice, copied exactly>",
  "reason": "Taking the half-life as the time for the whole sample to decay gives 20 minutes, which is B.",
  "no_common_reason": false,
  "mistake_kind": "rule_misapplied",
  "checked_how": "recomputed",
  "working": "t = 10 min is the half-life; doubling it as 'full decay' gives 20 = B."
}
```

- `mistake_kind`: one of `calculation_slip`, `sign_or_units`,
  `misread_question`, `partial_answer` (stopped a step early),
  `mixed_up_fact`, `rule_misapplied`, `other`. `null` with no_common_reason.
- `checked_how`: `recomputed` (numericals) or `fact_checked` (facts).
- `reason`: `null` with no_common_reason.

Then check your file and fix every problem it lists:

```
npx tsx scripts/option-reasons/check-drafts.ts --batch=calibration-1 --slice=<n> --file=<your file>
```

## Limits

- Work only from the slice file. Never write to the database, never run git,
  never read another agent's draft.
- Keep tool output small: no dumping whole files into your context more than
  once.
- Your final message: the file path, rows written, how many no_common_reason,
  how many key doubts (with question ids), and the check's last line.
