# MHT-CET Biology key fixes waiting for the owner (2026-12-22)

`2026-12-22-key-fixes.patch` changes 15 answers in `data/*.txt`, each with a new
solution taken from the Balbharati Std XII Biology text. The notes wave found them
while checking featured questions against the book. In every case our derived key
and ExamGOAL's cross-check key say the same thing, and the book says something else.

Not applied to the bank yet: changing a key in prod needs the owner's OK.

| Shift | Q | Now | Book says |
|---|---|---|---|
| 2025-apr-09-s1 | 60 | A | C |
| 2025-apr-09-s2 | 35 | B | C |
| 2025-apr-09-s2 | 40 | A | C |
| 2026-apr-22-s2 | 4 | D | C |
| 2026-apr-22-s2 | 11 | C | A |
| 2026-apr-22-s2 | 47 | C | B |
| 2026-apr-23-s1 | 85 | B | C |
| 2026-apr-23-s2 | 46 | C | D |
| 2026-apr-24-s1 | 79 | C | A |
| 2026-apr-24-s2 | 69 | B | C |
| 2026-apr-25-s2 | 71 | C | A |
| 2026-apr-26-s1 | 2 | B | D |
| 2026-apr-26-s1 | 59 | A | C |
| 2026-may-10-s1 | 11 | C | A |
| 2026-may-10-s1 | 56 | C | B |

To apply (main checkout, source first, as `fix-key.ts` says):

```sh
git apply scripts/mhtcet-bio/pending/2026-12-22-key-fixes.patch
# for each row above: dry run, read it, then --apply
npx tsx --env-file=.env.local scripts/mhtcet-bio/fix-key.ts <shift> <Q>
npx tsx --env-file=.env.local scripts/mhtcet-bio/fix-key.ts <shift> <Q> --apply
```

Then delete this folder and run `npm run ingest:touchpoints -- --exam=mht-cet`
(PYQ_TOUCHPOINTS.md lists what a changed key reaches).
