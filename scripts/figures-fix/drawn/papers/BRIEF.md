# Brief: redraw solution pictures and coaching pictures as our own (batch 3)

Drafts only. Never touch the database, git, the network, `.env` files, or any file outside your own
outputs. Do not start other agents. Keep tool output small. Work through the whole slice without
stopping to ask. Your slice number is N.

S = `C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/b3`
D = `C:/Users/vilas/Downloads/qb-watermark/scripts/figures-fix/drawn/papers`

## Given
- `S/slice-N.json`: `[{i, name, size:[w,h], slot, subject, chapter, text, context, options, solution}]`.
  `slot`: q = printed with the question, s = shown with the solution, oA = option A.
- `S/big/<i>.png`: the old picture with a ruler (numbers = the old picture's pixels).
  **Open every one** and read the coordinates off it. Read two or three per message.
- `D/kit.mjs` re-exports the drawing kit `D/../books/kit.mjs`. **Read that file first**, import from `./kit.mjs`, use its parts (circuits, rings, angles,
  axes, springs, labels). Do not write your own versions of them and do not change the file.

## Write
1. `D/sN-a.mjs`, `D/sN-b.mjs`...: about 10 pictures each, run with `node`. For each picture:
   `start("b<i>", w, h)` with its own `size`; body; `await save(body)`. It makes `D/b<i>.png`.
   Coordinates are the old picture's pixels, so new and old can be laid on each other.
2. `S/verdicts-N.json`: `[{i, action:"draw"|"keep", kind, complicated, differs, note}]`
   - `kind`: geometry, graph, circuit, mechanics, ray, apparatus, molecule, biology, chart,
     flowchart, map, symbols or other.
   - `differs`: a real difference from the book in one plain sentence, else `""`. Colour, letter
     style, line thickness, a left-out caption and left-out scraps are not differences.
   - `complicated`: true when it really needs an illustrator's hand.
   - `keep` only when you cannot draw it so that a student would learn the same thing. Say why.

## Rules
- **Every fact stays the same**: each point, letter, number, unit, arrow direction, right-angle
  mark, equal-side mark, dashed or solid line, polarity, count, curve shape and order of lines.
  One wrong or missing mark changes the answer. Read small print in the ruler picture carefully.
- **Ours, not a tracing**: plain white background, our Arial letters, the kit's line and soft
  fills. Never copy the book's tint, shading, gradients, ornaments or typeface. Where the picture
  is an illustration (a person, a vessel, an organ), draw a simple clean version of our own that
  shows the same parts with the same labels. Use a colour only where it means or separates something.
- **Captions**: leave out caption sentences and the book's figure number, EXCEPT when the
  question's own text, context or solution names that number (or says "Fig. 1.5"): then write
  exactly that label, small, under the drawing. Keep (a), (b), (i), (ii) part labels.
- Leave out scraps of other text, page borders, QR codes and lines cut off at the edge. If a letter
  or line of the FIGURE is cut off, draw it whole (the question's text says what it is) and give
  `start` a little more height or width at the right or bottom if it needs room.
- Draw what the book prints, even where it does not fit the question exactly. Never move a line to
  make the answer come out. Make plain geometry exact: a tangent touches, a right angle is right,
  marked equal sides are equal, a circle passes through its points (use `meet`, `foot`, `cut`,
  `tangents`, `on`), staying within a few pixels of the book.
- Graphs: plot the real curve (`plot`), put ticks and numbers where the book has them.
- Letters must not touch lines or each other, and must stay inside the picture. Default letter size
  is right for most; when a picture is a wide or tall set of parts, pass `fs` so that it is about
  the size of the book's letters, or a little bigger.
- Measure from the ruler's 0, not from the edge of the big image: the ruler has a margin. If your
  sheet shows the whole drawing shifted, this is why. Nothing may be cut off at the frame.
- Illustrations (cells, organs, plants): every label line must END ON its part, small marks must lie
  inside the part they belong to, and parts on both sides of an axis must be drawn on both sides.
- Two pictures of the same thing: write one function and use it twice.
- No em dashes in the labels. No comments needed in the code.

## Check every picture (both steps)
1. `python D/pair.py S/slice-N.json S/old S/ps-N <first i> <last i>` makes sheets (old, ours, both
   laid together), 4 to a sheet. **Read every sheet** and fix what is wrong: a red line that has no
   blue one beside it is missing; a label on the wrong side; letters that touch. **Then look at every
   arrowhead alone**: two forces in slice 3 came out reversed, and a laid-together sheet hides it.
   Check capital against small letters (C and c, S and s, P and p) the same way.
2. Work the question from YOUR drawing and its text. If the stored answer or solution does not come
   out, keep the book's drawing and write `CHECK:` with the reason in `note`. Never change answers.

Save the verdicts as you go, so that nothing is lost if you stop.

## Report (under 150 words)
How many drawn, kept and complicated, and every `CHECK:` with its number and reason.

Added after slice 8: correct a plain misspelling in the book's labels (vaccum, Annealling, continous) and say so in `differs`; never correct a letter, number, symbol or direction. Spaces beside *italics* and sub/superscripts now work in `text`.

## Batch 3, extra
- Many slot `s` pictures are a textbook's colour art shown beside OUR solution. Draw what the solution
  needs to show, with the same labels. The solution's words must still match the drawing.
- One slot `s` picture may be two stacked parts: keep both, in the same order.
- NEET practice pictures come from coaching sheets. Leave out any logo, page number, serial number,
  stamp, watermark, or words of the question caught in the crop, and note nothing about it.
- A set of four option drawings ((1) to (4), or A to D) keeps its numbers and its order.
- Molecules: count atoms, bonds, charges, lone pairs and wedge/hash directions against the old picture,
  one structure at a time. A double bond in the wrong place is a wrong answer.
- Option letters: if slot is `oA`, `oB`..., draw the option alone, with no letter unless printed.
- **Slot `s` pictures teach the answer, so they must be RIGHT.** If the book's picture has a slip (i and r
  swapped, a compass needle against its own label, two rays in the wrong order, a wrong sign), draw it
  correctly and say so in `differs`. This goes for slot `s` only: a picture printed WITH the question
  (`q`, `oA`...) is drawn exactly as printed, slips and all, with the slip in `note`.
  If the picture and the stored solution disagree on a fact, still write `CHECK:`.
- A slot `s` picture must show what ITS solution says. If the solution names a part the picture does not label, add the label. If the picture is a different figure from the one the solution describes (four bases for a three-base chain, a four-stage series for "one pollen grain"), draw what the solution describes. Say so in `differs`.
- Dots and textures stay inside their outline: put them in a `<clipPath>` of that outline. Use `curve`, not `poly`, for smooth graphs.
- A picture printed WITH a question (slot q or an option) must not hint at the answer: no colour the original lacks where colour means something (blue and red blood vessels, charge signs, hot and cold). Leave it plain. Keep every faint mark that carries meaning (fumes, bubbles, drops).
