# Naming the thing a quick check asks about

On the JEE card a student opens a solution one step at a time. Before some steps a
quick check asks a short question with three options. The student sees: the
question, the steps opened so far, then the check. NOT the step that comes next.

Some checks speak of something nobody has named yet:

- "Its molar mass is" (of what?), before step 1
- "What is this integral?", when no integral is on the screen
- "It equals", "That is", "They number"

Your job: reword the check's QUESTION so it can be understood on its own.

## Files

Read `generated-papers/steps/<batch>/questions-NNN.json`. Each question has `look`
(the step numbers whose check to fix), `steps[].askedBefore` (the check's question),
`itsAnswer` (the right option) and `otherOptions` (the two wrong ones).
If the folder has `look-NNN.json` files, read those instead: same fields, with the
new steps as `text` in place of `old`. Then NNN is the number of the look file.

Write `generated-papers/steps/<batch>/asks-NNN.json`:

    {"<question id>": {"2": "The molar mass of nitrobenzene is"}, "<question id>": {}}

One entry for every question that has something to look at; `{}` when the check is
already clear on its own (it names what it asks about in the same sentence, or it
is marked `shared`: those cannot be changed).

## Rules

1. Name the thing. "Its molar mass is" -> "The molar mass of nitrobenzene is".
   "What is this integral?" -> "What is \(\int e^{2x}\sin 2x\,dx\)?" (write the integral).
   "They number" -> "How many such arrangements are there?" only if "such" is clear
   from the question; else say which arrangements.
2. The options stay as they are, so the question must still fit all three, in grammar
   and in meaning, and only the right one may be true.
3. Never give the answer, or a step of the working that makes it obvious. If the
   thing's name IS the answer to an earlier check, that is fine: it has been opened.
4. If the thing is not yet known to the student (it comes from the step that is
   still closed), give what they need to work it out: "Nitrobenzene is \(C_6H_5NO_2\).
   Its molar mass is" is good.
5. Short: one sentence, two at most, under 200 characters. Simple English for a
   Class 12 student in India. No dashes used as punctuation. Maths inside \( \).
   In JSON every backslash is doubled.
6. Do not start with This, That, It, Its, They, These or There, and do not end with
   "of this", "of it" and the like: the checker refuses it.
7. You only write questions. Do not change a step.

Check: `npx tsx scripts/steps/retext.ts check --batch=<batch> --quiet 2>&1 | grep REFUSED`
(it checks every file written so far; fix the lines about your questions, leave
other people's). Nothing of yours may be REFUSED before the next slice.

Report: slices done, how many reworded, how many `{}`, and any check whose answer
looks WRONG (id, step, why). Nothing else.
