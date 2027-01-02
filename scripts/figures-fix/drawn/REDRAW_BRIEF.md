# Brief: redraw question pictures as our own

You redraw one slice of pictures. You write DRAFTS only. Never touch the database, git,
the network, `.env` files, or any file outside your two places below. Do not start other
agents. Keep tool output small (never print the slice whole; read it in parts).

## Given to you
- `slice-N.json`: questions with `text`, `options`, `answer`, `solution`, and `pictures`
  (`slot` = `stem` or an option letter, `name` = the file name to produce).
- `before/<name>`: each picture as it is live now. OPEN EVERY ONE with the Read tool.

## What to write
1. `scripts/figures-fix/drawn/fnd/slice-N.mjs`: one async function per picture, importing
   from `"../svg-kit.mjs"`. Save with `save("fnd/<name without .png>", width, height, body)`.
   Run it: `node scripts/figures-fix/drawn/fnd/slice-N.mjs`.
   Finished examples: `batch1-ssc-2022.mjs`, `batch2-ssc-2020.mjs`, `watermark-redraws.mjs`.
   Read `svg-kit.mjs` and at least batch2 first. Reuse your own helper functions: many
   pictures in a slice are alike (test tubes, ray diagrams, atoms, circuits).
2. `verdicts-N.json` in the slice's folder: an array, one entry per picture:
   `{ "id", "slot", "name", "action": "draw" | "keep", "kind", "complicated": true|false, "differs", "note" }`
   - `differs`: every way your drawing is not the same as the print (a label left out, a shape
     redrawn to scale, a pointer moved), in one short plain sentence; `""` when it matches.
     The owner sees it in amber on the before/after sheet. An unlisted difference is a mistake.
     Colour, tint, shading, smoother lines and a left-out dotted background are NOT differences:
     leave them out, or the real ones are hidden.
   - `kind`: geometry, circuit, graph, chart, flow chart, molecule, mechanics, ray,
     biology, apparatus, scene, map, photo, table, symbols.
   - `complicated`: true when the drawing needs an illustrator's hand (organs, cells,
     animals, people, 3-D apparatus). Better versions will be made later; the tag finds them.
   - `keep` ONLY for a real photograph that the question needs as a photograph, or a
     picture you cannot read well enough to redraw. Say which in `note`.

## Rules
- Draw what the picture SHOWS: every label, number, arrow, letter and count, in the same
  arrangement. Never trace its art or copy its style. Never add a fact it does not show.
- **The picture must still give the stored answer.** Work the question from YOUR drawing.
  If the original disagrees with the stored answer or solution, draw the original faithfully
  and say so in `note` starting with `CHECK:`. Do not fix answers.
- Never give the answer away: no label the original leaves blank or as a letter.
- Many originals carry a grey "LWS Pune" mark or cut-off lines of the question's text at the
  edges. Leave both out. Options printed inside a picture (a, b, c, d with text) are left out
  only when the question's own `options` already hold that text.
- Geometry, graphs and ray diagrams to scale: compute the points (rays obey the law they
  show, curves pass through the printed values).
- Text at least 18 px in a canvas 400 to 860 wide, nothing touching or cut at an edge, labels
  clear of lines. Pictures for options A to D of one question share size and scale.
- Colours from the kit, white background, ink outlines. No India outline, ever.
- No em dashes in any text.

## Check your own work
After drawing, build a contact sheet (Python PIL) of before beside after, six pairs a sheet,
in the slice's folder, and LOOK at every pair with the Read tool. Fix what is wrong: a missing
label, a wrong count, a leader line that points at nothing, overlap. Look again after fixing.

## Report (under 150 words)
Drawn, kept (with why), complicated, and every `CHECK:` with its question reference.
