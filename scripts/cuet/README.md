# CUET UG lane

NTA's CUET (UG) papers, 2023-2026, nine subjects (wave 1): English, General Test,
Physics, Chemistry, Mathematics, Biology, Accountancy, Economics, Business Studies.
1,825 rows PUBLIC and 36 mocks since 2026-12-09. Outcome and traps: `CORPUS.md`,
section "CUET UG". Mocks: `MOCKS.md`.

## Sources

- Papers: `C:\Vilas\PYQVault\PYQs\CUET_UG\<year>\<Subject>\NN.jpg` (one JPG a page).
- Keys: `C:\Vilas\PYQVault\PYQs\CUET_UG\keys\`, origins in `SOURCES.tsv`. `config.ts`
  `KEYS` names each year's file and layout (option ids for 2023 and 2026, option
  numbers for 2024 online and 2025).
- 2024 domain subjects are OMR booklets in a regional medium: their key is
  `CUET_UG_2024_final_key_offline.tsv` (built by `omr_key.py`), chosen by
  `OMR` in `config.ts` (code, medium, set, and `page:` when a booklet sits on two
  key pages). A booklet has no NTA ids: its question number stands in.
- 2024 General Test is the 19 July re-test master paper, keyed by question id
  from the online key. That key prints no option ids and no shift: the paper
  carries no option ids (`keyByNumber`) and its sitting is the date alone.

## Steps (one paper)

1. Read every page, solve blind, write `data/<paper>.questions.json` (no answers)
   and `data/<paper>.derived.json` (our answers and working).
2. `npx tsx scripts/cuet/validate.ts <paper>`: shape, taxonomy, ids, sitting.
3. `npx tsx scripts/cuet/report.ts <paper>`: our answers against NTA's key.
4. Every disagreement, NTA drop and two-answer key gets an entry in
   `data/<paper>.adjudication.json` (`why`, `solution`, `notice`, `grace`).
5. `python -P scripts/cuet/crop.py <paper>`: figures into
   `C:\Vilas\PYQVault\PYQs\CUET_UG\figures\<paper>\`. Look at each crop.
6. From the MAIN checkout: `commit.ts <paper>` (dry run), then
   `seed.ts --subject=<slug> --apply`, `commit.ts <paper> --apply`,
   `seed.ts --subject=<slug> --order --apply`. Rows land PRIVATE; grace goes to
   `src/lib/mocks/flawed.json`.
7. Flip the paper's rows PUBLIC, add it to `CUET_MOCK_PAPERS`
   (`scripts/mocks/cuetSittings.ts`) and run
   `npx tsx scripts/mocks/build.ts --paper=cuet-ug --apply --publish`.

`commit.ts` refuses an em dash, bare unicode maths, or an option named by number
in a solution.
