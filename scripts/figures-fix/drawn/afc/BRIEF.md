# Brief: redraw the AFCAT reasoning pictures as our own

Drafts only. Never touch the database, git, the network, `.env` files, or any file outside
your own two outputs. Do not start other agents. Keep tool output small.

Let S = `C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/afc`
and D = `C:/Users/vilas/Downloads/qb-watermark/scripts/figures-fix/drawn/afc`.

## Given
- `S/slice-N.json`: `{id, name, size:[w,h], text, options, answer, solution}` (read in parts).
- `S/big/<name>`: the picture 3x, with a ruler: numbers are the old picture's pixels, a light
  line every 10. **Open every one** and read the coordinates off it.
- `D/afc-kit.mjs`: line, poly, path, rect, circ, oval, dot, arc, text, hatch, head, g, save.
  Read it first.

## Write
1. `D/slice-N.mjs` (split into `slice-Na.mjs`, `slice-Nb.mjs`... about 12 pictures each):
   `await save("<name without .png>", w, h, body)` with the picture's own `size`, every
   coordinate in the old picture's pixels. Run with `node`.
2. `S/verdicts-N.json`: `[{id, name, action:"draw"|"keep", kind:"symbols", complicated, differs, note}]`
   - `differs`: a real difference from the print in one plain sentence, else `""`. Not
     differences: our plain lettering, colour, thickness, a cut-off scrap left out.
   - `complicated`: true only when it needs an illustrator's hand.
   - `keep` only when you cannot read the picture well enough; say why in `note`.

## Rules
- These are puzzles: ONE wrong, missing or extra line changes the answer. Every line, dot,
  count, side, direction of turn, black/white fill and gap must be as in the old picture.
- Draw the print as it is, even where the problem figure and the option do not fit each other
  exactly. Never move a line to make the answer come out.
- A line that stops at another shape stops there in ours too: one square drawn whole instead of
  in pieces crossed the petals the question asked for, and it was the answer.
- Each panel keeps its place. Text in Arial through `text()`, labels (a)-(d) and headings
  ("Problem Figure", "Answer Figures") in the same place. Labels at least 11, and not touching.
- Make intended geometry exact (a square is square, equal panels are equal, lines meet), but
  stay within 2 px of the old picture.
- Leave out scraps of other text or lines cut off at the picture's edge. Write a label that
  is cut off at the bottom edge in full: give `save` a slightly larger `h` if it needs room.
- Work the question from YOUR drawing. If the stored answer does not come out, draw the old
  picture faithfully and write `CHECK:` and the reason in `note`. Do not fix answers.
- No em dashes. Comments in the code: none needed.

## Check every picture (both steps)
1. `python D/overlay.py S/before S/ov-N <name prefix>` prints `OK` or the boxes of lines that
   are only in the old picture or only in ours. Fix every box that is a real line; a box that
   is a cut-off scrap or lettering is fine. However small, LOOK at each box before calling it that.
2. LOOK: make contact sheets (PIL) of old above new, six pairs a sheet, saved in `S/cs-N/`,
   and Read every one. Small dots, arrow directions and fills are what the overlay misses.

Work through the whole slice without stopping to ask. Save verdicts as you go.

## Report (under 150 words)
Drawn, kept, complicated, and every `CHECK:` with the picture name and reason.
