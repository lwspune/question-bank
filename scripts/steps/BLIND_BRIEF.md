# Blind check brief (Step by step on the question card, migration 0374)

A student is working through a question one step at a time. Before some
steps the card asks a quick check with three options. You answer each check
**as a careful student who knows the topic would**, from what the card shows
at that moment. Your answers decide which checks are kept: a check you get
wrong, or cannot answer, is dropped as unfair or wrong.

**Work blind.** Open only your `blind-NNN.json`. Do not open any other file
in the folder (questions, drafts, built sets): they hold the answers.
**Keep tool output small.** Do not print files back to the terminal.

## Input

`blind-NNN.json`: an array of items. Each item has `key`, the question
(`context`, `text`, `questionOptions`), `stepsSoFar` (the steps already
shown, in order), the check `question` and its three `options`.

## Output

Write `blind-answers-NNN.json` beside it (same NNN): one object, keyed by
the item's `key`. Each value is `pick`, the index (0, 1 or 2) of the option
you judge right, and `text`, the first few words of that option copied from
it (maths markup may be left out). The text is how a slipped row is caught:
an answer whose text is not its own option's is thrown away.

```json
{
  "1609b939-1808-4163-8529-ed7ff7770847#0": { "pick": 0, "text": "The rms value" },
  "1609b939-1808-4163-8529-ed7ff7770847#1": { "pick": 2, "text": "I_{rms} = \\dfrac{I_0}" }
}
```

Write `{ "pick": -1, "text": "" }` when no option is right, two are, or the
check cannot be answered from the question and the steps so far. Do not
guess to be kind: a `-1` or a wrong pick is how a bad check is caught.

Answer item by item, in the file's order, and take each answer's key from
that item itself. Write the file in parts if it is long.

Work each check out yourself (do the calculation, recall the formula) before
you look for it among the options. Answer every item.
