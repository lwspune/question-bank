# Question pictures: our own drawings, in batches

Owner, 2027-01-02. Goal: pictures students see are our own drawings wherever a
drawing can carry the question, so no other site's or publisher's art is live.

## Rules (owner)
- **No picture is ever deleted.** A redraw is a new version; the old file stays.
- **Hard pictures are tagged `complicated`** and redrawn again as models improve.
- **Illustrations may be drawn** (biology, apparatus, scenes), each one checked by
  eye against the original. This lifts the ban of October 2026.
- **India's outline is never drawn by us.** Use the book's printed map (`bookmap`).
- Real photographs stay (`keep_as_is`).
- Redraw what the picture SHOWS (labels, values, shape), never trace its art.

## The record: `question_pictures` (migration 0411)
One row per stored file: `origin` (unknown, ours, copied, cleaned), `kind`,
`complicated`, `keep_as_is`, `replaces` (the version before), `drawn_with`, `recipe`
(the file that redraws it), `checked_by`. Triggers add every new or changed picture,
so nothing has to remember to. `npm run pictures:record` reports by exam and fills
makers from the batch files (`-- --apply`). Start, 2027-01-02: 18,576 in use; ours
1,921, copied 7,181, cleaned 3, unknown 9,471. Unknown includes lanes that both
draw and crop: settle those by looking, never by guessing.

## Engine
`scripts/solution-figures/draw.py` draws from a spec (plot, geometry, circuit, ray,
structure, map, field and more) and can check its own numbers. Beside it: lane scripts
(Homi Bhabha, MHT-CET 2026, milschool, kseab, SSC charts) and
`scripts/figures-fix/drawn/watermark-redraws.mjs` (icons, apparatus, biology in SVG).
Next: one entry point over these, then new kinds: reasoning figures, mechanics,
apparatus, biology parts.

## Batches, by risk
1. Publishers and coaching: the rest of the Target Publications 2022 SSC papers,
   AFCAT book sets, Foundation worksheets.
2. NCERT and Balbharati crops.
3. Official exam papers. Reasoning puzzles last, and only where the crop is poor: one
   wrong line changes the answer.

Every batch is checked pair by pair on a before/after sheet (`scripts/pictures/sheet.py`):
green = matches the print, amber = differs, with the difference written beside it. The note
comes from the figure's `differs` in the manifest (owner, 2027-01-02).

One batch: settle `origin`, draw, compare each with its original at full size, send the
owner a before/after sheet, apply through `scripts/figures-fix/attach.ts`
(`clearFigure` + `figure`), then set kind, complicated, drawn_with, recipe and checked_by.
