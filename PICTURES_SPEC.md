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
structure, map, field and more) and can check its own numbers. Kind `reaction` (`chem.py`) draws
bond-line structures and mechanisms and refuses one that does not match its SMILES;
`halides.py` is the first chapter (MHT-CET Halogen Derivatives, 62 drawings on 108 solutions,
live 2027-01-02). Beside it: lane scripts
(Homi Bhabha, MHT-CET 2026, milschool, kseab, SSC charts) and
`scripts/figures-fix/drawn/watermark-redraws.mjs` (icons, apparatus, biology in SVG).
Next: one entry point over these, then new kinds: reasoning figures, mechanics,
apparatus, biology parts.

## Batches, by risk
1. Publishers and coaching: the rest of the Target Publications 2022 SSC papers,
   AFCAT book sets, Foundation worksheets.
   DONE 2027-01-02: SSC 2022 and 2020, and all of Foundation (371 pictures; 29 wrong answers
   found while redrawing, `scripts/figures-fix/FOUNDATION_ANSWERS_IN_DOUBT.md`), and all of AFCAT (276 questions,
   255 drawings, every answer stands; kit, line-by-line overlay and agent brief in
   `scripts/figures-fix/drawn/afc/`). Batch 1 is finished.
   Where a stored answer came from a description of the picture, solve the question again from
   the original: a manifest row's `answer` moves the key.
2. NCERT and Balbharati crops (the textbook rows, not the board papers).
   DONE 2027-01-02: 843 pictures redrawn on 978 questions, each looked at over its original.
   Kept: 101 too complicated (tagged), 23 photos and artwork, 6 India maps (never drawn by us).
   210 were ours already. Batches `manifest/books-1..7.json`, built by
   `build_books_manifest.py` from `drawn/books/data/`; drawings `drawn/books/s<slice>-*.mjs`
   (`KIT_MARGIN=1` for the final run, without it a drawing lies exactly on the print for
   `pair.py`). Five solutions corrected on the way (`data/overrides.json`, and the lanes' own files).
   RE-ATTACHING A TEXTBOOK CHAPTER'S FIGURES (ncert, stateboard, mh-sb-9, mh-sb-11,
   mh-ssc-10-text) BRINGS THE COPIED PICTURES BACK: run the books batches again after it.
3. STARTED 2027-01-02. Sorted first: 14,681 pictures (14,089 different). In this order:
   a. Textbook art shown with our solutions (CBSE 10 and 12, HSC, SSC: 294) and coaching pictures
      (NEET practice, LWS mocks): 657 pictures in 21 slices, `drawn/papers/` (BRIEF.md, kit over
      `../books/kit.mjs`, numbers from 2000). 25 uses repeat a picture already redrawn: reuse it.
   LIVE 2027-01-02 (batch 3, `manifest/papers-1..4.json`, built by `build_papers_manifest.py`): 513 new
   drawings on 737 questions. A run that stops part-way can be run again: `resume.ts` reuses what it uploaded.
   Our pale fills trip the watermark gate: look at the flagged ones, then `--watermark-checked`.
   144 NEET pictures (GPCC NKL books) in part a were ours already: `drawn/papers/data/already-ours.json`.
4. THEN EVERY PICTURE THAT IS NOT OURS, EXAM BY EXAM, over time (owner, 2027-01-02, replaces the old
   order b-d): "redraw all which we haven't drawn, once for all", "exam wise and over the gradual period".
   - One exam is one batch: count, settle what is already ours, draw, sheet, owner's yes, live, merge.
   - First inside an exam: pictures with a stamp, serial number or grey scan. Exams with those go first
     (UP, MP, Rajasthan and Bihar boards, BPSC AEDO), then NEET, CBSE 10 and 12, HSC and SSC, MHT-CET,
     JEE, the other entrance exams, and the SSC reasoning puzzles last (one wrong line changes an answer).
   - Settle as `ours` before drawing: MHT-CET 2026 (PCM). Never send our own drawing to be redrawn.
   - Cannot reach zero by drawing: photographs, India's outline and pictures tagged complicated. They are
     kept and listed per exam.
   - Open the printed page whenever a crop lost a part: in part a it had lost whole graphs.
   Not ours after batch 3: 14,102. Before it: 14,819 (JEE Mains 3,014; SSC CGL 2,942 with Tier II;
   CBSE 10 1,014; CBSE 12 816; MHT-CET 737; UCEED 694; SSC CPO 614; NEET 564; NEST 452; SSC CHSL 404;
   SSC 10 308; the other 60 or so exams under 250 each).

Every batch is checked pair by pair on a before/after sheet (`scripts/pictures/sheet.py`):
green = matches the print, amber = differs, with the difference written beside it. The note
comes from the figure's `differs` in the manifest (owner, 2027-01-02).

One batch: settle `origin`, draw, compare each with its original at full size, send the
owner a before/after sheet, apply through `scripts/figures-fix/attach.ts`
(`clearFigure` + `figure`), then set kind, complicated, drawn_with, recipe and checked_by.

## Picking up the complicated pictures (for another person or AI)
The list is in the database, not in this file. Each row gives the question, the picture
live now and the original it came from:

```sql
with recursive v as (
  select p.path live, p.path, p.replaces from question_pictures p where p.complicated
  union all select v.live, o.path, o.replaces from v join question_pictures o on o.path = v.replaces
)
select q.id, e.name exam, q.source_file, q.question_number, p.kind, p.note, p.recipe,
       p.path live_now, v.path original, q.text, q.context, q.solution
from question_pictures p
join v on v.live = p.path and v.replaces is null
join questions q on private.picture_path(q.image_url) = p.path
join exams e on e.id = q.exam_id
where p.complicated order by e.name, q.source_file, q.question_number;
```

A path opens at `<project url>/storage/v1/object/public/question-images/<path>`. The table
needs the service role. Then, for each picture:

1. Draw from the ORIGINAL, and read the question and answer: the new picture must still give
   that answer, with every label, arrow and count right. Blank boxes stay blank.
2. Put the PNG (under 1 MB) in `scripts/figures-fix/drawn/` and name it in a new manifest in
   `scripts/figures-fix/manifest/`, with `kind`, `complicated`, `drawnWith` (the model) and
   `differs`. Copy `pictures-batch-2.json`.
3. Make the before/after sheet, get the owner's yes, then `attach.ts <batch> --apply` and
   `npm run pictures:record -- --apply`. Never write `image_url` by hand, never delete a file.
   The database links the new version to the one before by itself.
