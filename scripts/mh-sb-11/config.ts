// Config for the MAHARASHTRA STATE BOARD Class-11 textbook-ingestion pipeline.
//
// Source: the Balbharati (Maharashtra State Board) Class 11 Mathematics textbooks —
// Part 1 (chapters 1-9) + Part 2 (chapters 1-9) — under SOURCE_ROOT. Born-digital
// PDFs with a decent-LOOKING text layer (~1.5-2.5k chars/page) that is nonetheless
// UNUSABLE for math. Mirrors scripts/mh-sb-9 (which in turn re-exports the
// stateboard pure core verbatim — see ./lib.ts).
//
// TRANSCRIPTION IS VISION-ONLY. Do NOT reach for dump-text.ts to read a stem or an
// option, however clean the prose looks. MEASURED on Ch.2 Trigonometry I (21pp):
// U+221A occurs exactly ONCE in the whole chapter and "/" exactly ONCE, while the
// pages carry dozens of surd values and stacked fractions. Radicals are vector-drawn
// and fraction bars are layout rather than characters, so the text layer renders
// "root 3 over 2" as the bare digits "3 2", and "tan 120 = minus root 3" as "= - 3".
// A text-first pass therefore yields questions that are arithmetically DIFFERENT
// from the printed ones, with nothing to flag it. Greek letters, degree signs and
// the relational operators DO survive, which is exactly what makes the text layer
// look trustworthy. Same failure mode as the Class-9 Real Numbers chapter; assume
// it across this whole book until measured otherwise. dump-text.ts stays useful for
// locating block boundaries and for prose-only checks.
//
// UNLIKE the Class-9 pipeline, the publisher ships PRE-SPLIT per-chapter PDFs
// (`Part N_Chapterwise/Ch_NN_*.pdf`), so `pdf` points at a whole chapter file and
// `pages` is omitted — render everything. The chapterwise files carry NO answers,
// so `answersPdf` points at the WHOLE-BOOK PDF and `answerPages` at that chapter's
// block inside it (mapped from the book's own answer-section chapter headers).
//
// Each textbook chapter yields the same three buckets (see ../stateboard/lib.ts):
//   - solved              : worked examples WITH the book's solution → ship PUBLIC
//   - exercise-mcq        : the "MISCELLANEOUS EXERCISE - N (I)" MCQ block
//   - exercise-subjective : Exercise N.M + Miscellaneous (II) free-response
//
// Committed question_kind='practice', visibility='PRIVATE' (post-commit UPDATE).
// Class 11 is NOT a board year, so there are no PYQ papers to follow — this
// textbook corpus is the whole bank for this exam, exactly like mh-sb-9.
import { join } from "node:path";

// LWS Pune org + admin (same identities as the practice / stateboard / mh-sb-9 pipelines).
export { ORG_ID, CREATED_BY } from "../practice/config";
// Maharashtra State Board Class 11 exam (seeded 2026-08-09); Mathematics subject
// seeded alongside it. NOTE `subjects.exam_id` is NOT NULL — this exam has its OWN
// "Mathematics" row, distinct from the Class-9 / Class-12 / MHT-CET ones.
export const EXAM_ID = "795fe36e-a0b5-4936-b671-a73affd3b55c";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\MH_State_Board\\11th\\Maths";
export const OUT = join(__dirname, "out"); // gitignored: rendered PNGs
export const DATA = join(__dirname, "data"); // committed: transcription (source of truth)

// ── PHYSICS (added 2026-09-03) ───────────────────────────────────────────────
// A SECOND subject on this exam, from a DIFFERENT publisher folder — hence its
// own root. Pre-split per-chapter PDFs, so `pdf` points at a whole chapter and
// `pages` is omitted. Mirrors what `scripts/stateboard` did for Std XII.
//
// ⚠ NEITHER PHYSICS VOLUME HAS AN ANSWERS SECTION — do NOT go looking for a
// missing `answersPdf`, and do not set `answerPages` on a Physics chapter. The
// Maths chapters here DO have one, which is why those two fields stay optional.
// What Physics has instead is a PARTIAL per-question key: the numericals print
// their own answer inline as `[Ans: …]` — measured, 143 across the 14 Std XI
// chapters. Those are transcribed into a `bookAnswer` field that deliberately
// never reaches the DB, and diffed by dump-book-answers.ts. That makes the gate
// REAL on the numerical half and ABSENT on the rest, so report the KEYED count,
// never the chapter total.
//
// ⚠ VISION-ONLY, AND THE REASON DIFFERS FROM Std XII. Measured over 773k chars
// of the 14 chapters: `√` occurs ZERO times and superscript `²` ZERO times, in a
// physics book full of radicals and units; and 572 private-use glyphs (U+F072
// ×449, U+F024 ×102) carry the vector arrow / unit-vector hat, so `B⃗` extracts
// as `B ur`. UNLIKE Std XII, real Greek SURVIVES here (π 29, θ 175, ω 46, λ 13)
// and `×` is a real ×, so this volume does NOT silently substitute Latin letters
// for Greek. The failure is lost radicals, exponents and vector notation rather
// than a plausible-looking wrong equation — a narrower hazard, but still fatal
// to a text-first pass.
//
// ⚠ GATE COVERAGE IS UNEVEN, and one chapter has none at all:
// Semiconductors prints ZERO inline answers (re-measured 2026-09-03 with a
// deliberately wide census — `[Ans`, `Ans :`, `Ans.`, `Answer :`, bare `Ans`,
// and every bracketed span containing a digit — all zero, so that one is real).
//
// ⚠ CORRECTION, 2026-09-03 — and the MECHANISM is not what it first looked like.
// This note once said Mathematical Methods prints "exactly ONE" inline answer,
// counted with `\[Ans` alone. The true figure is EIGHT, every one of them read
// and confirmed. The reason the narrow scan sees 1 of 8 is NOT that the book
// omits the brackets: all eight ARE bracketed on the page, but only one uses
// plain-text brackets — **the other seven use large stretchy delimiters that the
// PDF draws as VECTOR ART**, invisible to any text scan. Exactly the same class
// as the vanished `√` this file warns about above.
//
// So the reliable token is the bare word `Ans`, not `[Ans` and not `Ans :`.
// Sound is a third variant again: it prints 10, of which nine carry `Ans :` and
// one prints `[Ans a) …` with the colon simply missing. Three chapters, three
// different reasons a narrow pattern under-counts.
//
// COUNT WIDE — `[Ans`, `Ans :`, `Ans.`, `Answer :`, bare `Ans`, and every
// bracketed span containing a digit — then READ every hit. Gate coverage is the
// one number a chapter's trustworthiness rests on, so an under-count silently
// shrinks the only external check the chapter has.
// Those chapters run the mh-sb-9 humanities regime — blind MCQ re-derivation
// plus answers authored strictly from the chapter's own prose — with nothing to
// diff against. Schedule them knowingly; do not treat a clean run there as gate
// evidence.
//
// ⚠ COUNTING THE SOLVED EXAMPLES: `Example\s*\d+\.\d+` UNDER-COUNTS, and the
// miss is silent — a stranded worked example simply never gets ingested, and no
// downstream gate can see an absence. Optics is the worked case: the regex finds
// 8, the `Solution :` markers imply 12, and the truth is 14. Three causes, all
// of them the book's own typesetting:
//   (a) it DROPS ITS OWN CHAPTER PREFIX on some examples — `Example 6:` where it
//       prints `Example 9.6:` elsewhere in the same chapter (5 of Optics' 14);
//   (b) it puts a SPACE INSIDE the number — `Example 9. 4:`;
//   (c) some examples print NO `Solution` label at all, the working starting
//       straight in (2 in Optics).
// So: scan loosely for `[Ee]xample` (expect a few prose false positives such as
// "For example"), reconcile against the `Solution :` count, and check the
// numbering runs 1..N with no gaps — that contiguity is the evidence the set is
// complete. Refs are then NORMALISED to `Solved Ex.<chapter>.<n>` so a prefix in
// sections.ts can reach all of them; keeping the printed `Solved Ex.6` would
// strand those rows outside the block.
const PHYSICS_ROOT =
  "C:\\Vilas\\LWS_Pune\\NDA_Subjects_Content\\Subjects\\Physics\\State_Board\\Topics";
const phy11 = (p: string) => join(PHYSICS_ROOT, "11th_Topics", p);

// ── CHEMISTRY (added 2026-09-03) ─────────────────────────────────────────────
// A THIRD subject on this exam. 16 pre-split per-chapter PDFs (whole book 284pp);
// chapter names match the `syllabus_concepts` MH-State-Board XI Chemistry spine
// EXACTLY, all 16 — that spine was extracted from these very PDFs.
// The volume-level facts (no ANSWERS section, the five printed answer forms, the
// vision-only verdict) are IDENTICAL to Std XII and are documented in full in
// scripts/stateboard/config.ts — read that comment before working a chapter here.
//
// The one thing that DIFFERS between the volumes, and it decides your refs:
// ⚠ Std XI numbers its exercise items with UPPERCASE LETTERS (`A.` `B.` `C.`),
//   unanimously across all 16 chapters, where Std XII uses roman numerals.
//   Options within an MCQ are lowercase (`a.` `b.` `c.` `d.`).
//   Worked examples are `Problem N.M` + `Solution :` (not Physics' `Example N.M`).
const CHEMISTRY_ROOT =
  "C:\\Vilas\\LWS_Pune\\NDA_Subjects_Content\\Subjects\\Chem\\State_Board\\Book";
const chem11 = (p: string) => join(CHEMISTRY_ROOT, "11th", p);

/**
 * Model credited on an answer we derived, written to `questions.derived_model`
 * (with `derived_at`) for every AUTHORED row of a `derivedAnswers` chapter.
 *
 * ⚠ THE DISCLOSURE IS DELIBERATELY *NOT* PUT IN `pyq_note` — see the identical
 * note in scripts/stateboard/config.ts for the full reasoning. In short:
 * `pyq_note` has one consumer, the /browse source line, and a disclosure there
 * is the wrong moment (the reader has not seen an answer yet) and the wrong
 * premise (that is for EXAM PAPERS, where an official key is a real artifact;
 * this is a TEXTBOOK). The fact lives in `derived_model`/`derived_at`, which is
 * queryable and is what the flip-public gate keys on.
 */
export const DERIVED_MODEL = "claude-opus-5";

// Pre-split per-chapter PDFs (the transcription source).
const p1 = (f: string) => join(SOURCE_ROOT, "Part 1", "Part 1_Chapterwise", f);
const p2 = (f: string) => join(SOURCE_ROOT, "Part 2", "Part 2_Chapterwise", f);
// Whole-book PDFs — the ONLY place the ANSWERS section lives (step-6 cross-check).
const BOOK1 = join(SOURCE_ROOT, "Part 1", "State_Board_Maths_11th_Part_1.pdf");
const BOOK2 = join(SOURCE_ROOT, "Part 2", "State_Board_Maths_11th_Part_2.pdf");

export type Chapter = {
  id: string; // slug → data/<id>.* + source_file
  chapterName: string; // DB chapter (auto-created on commit)
  subjectName: string; // DB subject (must exist — "Mathematics")
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup/rollback key)
  pdf: string; // absolute path to the pre-split CHAPTER PDF
  pages?: number[]; // 0-based page indices to render; omit → the whole chapter file
  answersPdf?: string; // WHOLE-BOOK PDF holding the ANSWERS section
  answerPages?: number[]; // 0-based indices of this chapter's answer block (step-6)
  note: string; // questions.pyq_note
  /**
   * Set when the SOURCE BOOK PRINTS NO ANSWER KEY, so every MCQ key and every
   * exercise answer is DERIVED or AUTHORED by us rather than checked against a
   * printed one. The Physics volumes are the case; every Maths chapter here has
   * an end-of-book ANSWERS section and leaves this unset.
   *
   * OFF is the default precisely so the 18 shipped Maths chapters keep their
   * exact current behaviour. It turns on two things:
   *   - `stamp-provenance.ts` writes `derived_model`/`derived_at`;
   *   - `flip-public.ts` REFUSES to publish an authored row without that stamp.
   * A published derived answer that does not announce itself reads as an
   * official key — caught at the publish gate on CDS General Knowledge, one step
   * too late, so here the stamp is a PRECONDITION of publishing.
   *
   * Solved examples are deliberately EXCLUDED: they carry the BOOK's own printed
   * worked solution, so claiming them as ours would be the opposite error.
   */
  derivedAnswers?: boolean;
  // Canonical subtopics — transcription maps each question to exactly one.
  // Per the shipped mh-ssc-10-text decision, these are the TEXTBOOK's OWN section
  // headings (here: the `syllabus_concepts` MH-State-Board XI spine, which was
  // extracted from these very books), lightly merged where the book splits a single
  // teaching unit across thin sub-sections. They are NOT invented.
  subtopics: string[];
};

const range = (startIncl: number, endIncl: number) =>
  Array.from({ length: endIncl - startIncl + 1 }, (_, i) => startIncl + i);

// ── Book numbering vs spine numbering — READ BEFORE AUTHORING REFS ───────────
// The `syllabus_concepts` XI spine renumbers Part 2 CONTINUOUSLY (Part-2 Ch.1
// Complex Numbers is spine chapter 10, i.e. book number + 9) so that a section ref
// is unique across the year. The BOOK itself restarts at Ch.1 in Part 2, and its
// exercises are printed "Exercise : 1.1" / "MISCELLANEOUS EXERCISE - 1" in BOTH
// parts. Question refs MUST follow the BOOK, not the spine — that is what a student
// sees on the page and what sections.ts matches on. There is no collision risk in
// the bank because each chapter is its own `source_file`, but do NOT "fix" a
// Part-2 ref to its spine number.
//
// ── Answer-section map (0-based indices into the WHOLE-BOOK PDFs) ────────────
// Part 1 answers run idx 225-241, Part 2 idx 205-221. A chapter's block starts
// MID-PAGE right after the previous chapter's tail, so each range below runs from
// the page carrying this chapter's header through the page carrying the NEXT
// chapter's header (inclusive) — an extra half page of a neighbour is harmless,
// a missing page silently loses answers.
//
// Book defect, recorded not corrected: the answer section misspells three of its
// own headers — "DETERMINANTS AND MARTICES" (P1), "PERMUTIONS AND COMBINATIONS"
// and "MISECLLANEOUS EXERCISE" (P2). Harmless for navigation; do not transcribe
// those spellings into chapter names.

// ── BIOLOGY (added 2026-10-13) ───────────────────────────────────────────────
// The whole book SB_11th_Bio.pdf, one page range per chapter (there are no
// chapter-wise files). Book page N is PDF page N + 10, so a chapter's 0-based
// render indices are (first + 9) to (last + 9). The ranges, chapter names and
// subtopics live in data/biology-taxonomy.json; seed-biology.ts seeded the subject
// and the chapter order.
//
// TEXT-FIRST and NO ANSWER KEY anywhere (no ANSWERS section, no inline answers),
// so `derivedAnswers: true` on every chapter. SCOPE is the chapter-end `Exercise`
// only (owner, 2026-10-13). Contract: scripts/stateboard/BIOLOGY_BRIEF.md and
// BIOLOGY_SOLUTION_BRIEF.md, which cover both books.
const BIO11 =
  "C:\\Vilas\\LWS_Pune\\NDA_Subjects_Content\\Subjects\\State-Board\\03. 11th\\Bio\\SB_11th_Bio.pdf";
const bioPages = (firstBookPage: number, lastBookPage: number) => range(firstBookPage + 9, lastBookPage + 9);

export const CHAPTERS: Record<string, Chapter> = {
  // ══ PART 1 ══════════════════════════════════════════════════════════════
  "angle-measurement-11": {
    id: "angle-measurement-11",
    chapterName: "Angle and its Measurement",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Angle_and_its_Measurement.pdf",
    pdf: p1("Ch_01_Angle and its Measurement.pdf"),
    answersPdf: BOOK1,
    answerPages: range(225, 226),
    note: "Maharashtra State Board (Class 11) — Angle and its Measurement (Balbharati textbook, Part 1)",
    subtopics: [
      "Directed Angles",
      "Sexagesimal System (Degree Measure)",
      "Circular System (Radian Measure)",
      "Arc Length and Area of a Sector",
    ],
  },

  // ── PILOT CHAPTER (2026-08-09). Chosen as the validation chapter because it is
  //    the highest-weightage Class-11 chapter in the MHT-CET bank (99 PYQ under
  //    "Trigonometry - I") while staying mid-sized at 21pp, and because it exercises
  //    the pipeline's hard parts: unit-circle/quadrant-sign tables, a graphs section
  //    (figures), and a full Miscellaneous MCQ block with a printed key.
  "trigonometry-1-11": {
    id: "trigonometry-1-11",
    chapterName: "Trigonometry - I",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Trigonometry_I.pdf",
    pdf: p1("Ch_02_Trigonometry_01.pdf"),
    answersPdf: BOOK1,
    answerPages: range(226, 228),
    note: "Maharashtra State Board (Class 11) — Trigonometry I (Balbharati textbook, Part 1)",
    subtopics: [
      "Trigonometric Functions on the Unit Circle",
      "Signs of Trigonometric Functions in Quadrants",
      "Trigonometric Functions of Specific and Negative Angles",
      "Fundamental Identities",
      "Domain, Range and Periodicity",
      "Polar Co-ordinate System",
      "Graphs of Trigonometric Functions",
    ],
  },

  // ── INGESTED 2026-08-16 (166 q). 24pp, 40 `Solution :` markers — the DENSEST
  //    chapter of this book, and the one whose defects are hardest to see, because a
  //    corrupted trigonometric identity still LOOKS like an identity.
  //
  //    1. STRUCTURE: every solved block spills onto the page carrying the NEXT
  //       exercise banner (p-04, p-07, p-16, p-19), and on p-04 the banner sits in the
  //       RIGHT column BESIDE the last solved example rather than below it. Cut
  //       ownership at the banner, column-wise, at all five boundaries.
  //    2. Two SolvedEx prefixes name a sub-section narrower than the block's content
  //       (`3.3.2` covers double AND triple angles; `3.4.2` covers factorization AND
  //       defactorization). That follows the "name it for the sub-section it FOLLOWS"
  //       rule; both were checked for a second block and there is none.
  //    3. The book misspells its own §3.2 heading "allied ANGELS".
  //
  //    THE METHOD THAT FOUND THE DEFECTS, and it should be standard for any identity
  //    chapter: verify every printed identity NUMERICALLY at several angles before
  //    proving it — and NOT at convenient angles. Three printed identities are FALSE
  //    as printed, and one of them (Ex 3.1 Q2(ii)) agrees with the correct form at
  //    theta = 0, so a spot-check at zero passes it. Ex 3.3 Q3(xviii) fails 0 of 7
  //    sample points while its intended form passes 7 of 7 — that contrast is what
  //    turns "this looks wrong" into evidence.
  //
  //    1 answer-key error: Ex 3.1 Q1(i) keys sin 15 as (sqrt3+1)/(2sqrt2) = 0.9659,
  //    which is cos 15; correct is 0.2588. NOT a transposition with (ii) — cos 75
  //    equals sin 15, so (ii)'s key is correct and must not be "fixed". Plus three
  //    false identities (Ex 3.1 Q2(ii), Ex 3.3 Q3(xviii), 3.4.2 SolvedEx.3(i) whose
  //    stem contradicts its own printed solution), an undomained nested radical
  //    (Ex 3.3 Q3(vii)), and Misc II Q20 whose conclusion is INCOMPLETE — the
  //    hypothesis admits angle C = pi/2 as well as the printed angle B = pi/2
  //    (counterexample 30-60-90). All 18 in data/trigonometry-2-11.errata.json.
  //
  //    The Miscellaneous MCQ block is CLEAN: the book's printed key, the transcriber's
  //    derivation and an independent blind pass all agree 10/10. Note Misc I Q4's four
  //    options are two +/- PAIRS (A = -C, B = -D) — paired but never equal, the shape
  //    most likely to be misread as a twin.
  "trigonometry-2-11": {
    id: "trigonometry-2-11",
    chapterName: "Trigonometry - II",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Trigonometry_II.pdf",
    pdf: p1("Ch_03_Trigonometry_02.pdf"),
    answersPdf: BOOK1,
    answerPages: range(228, 229),
    note: "Maharashtra State Board (Class 11) — Trigonometry II (Balbharati textbook, Part 1)",
    subtopics: [
      "Compound Angles",
      "Allied Angles",
      "Multiple Angles — Double and Triple",
      "Factorization Formulae — Sum or Difference into Product",
      "Defactorization Formulae — Product into Sum or Difference",
      "Trigonometric Functions of Angles of a Triangle",
    ],
  },

  // ── INGESTED 2026-08-16 (264 q). The LARGEST chapter in the book at 44pp, and
  //    structurally the odd one out — read these three facts before touching it.
  //
  //    1. TWO Miscellaneous blocks. The chapter is really two half-chapters:
  //       Determinants (p-00..p-18, closed by `MISCELLANEOUS EXERCISE - 4 (A)` on
  //       p-16) and Matrices (p-19..p-43, closed by `- 4 (B)` on p-40). BOTH split
  //       into a part (I) MCQ block and a part (II) free-response block, so the
  //       pipeline's default `Misc I `/`Misc II ` refs would collide — this chapter
  //       uses `Misc 4A I `/`Misc 4A II `/`Misc 4B I `/`Misc 4B II `. See sections.ts.
  //
  //    2. THE PRINTED KEY IS PARTIAL BY DESIGN. It omits every proof / "show that" /
  //       "verify" question (e.g. Exercise 4.2 keys only Q.1, Q.5, Q.6 of its seven).
  //       A MISSING ENTRY IS NOT A DEFECT — do not read the gaps as findings, and do
  //       not doubt an authored solution because the book gives it no answer.
  //
  //    3. Book defects found, all in data/determinants-matrices-11.errata.json (24):
  //       THREE answer-key errors — Misc 4A I Q5 (key B; the value is option C, and
  //       A/B/D are mutually equal so a key of B makes A and D equally correct),
  //       Misc 4A I Q6 (key C is indistinguishable from B and D; the stem's "at least
  //       one solution" is true for all four options), and Ex 4.7 Q1(ii) (a dropped
  //       minus in the key). Plus Exercise 4.2 printing no Q.4 at all.
  //       Counter-lesson worth keeping: THREE separate "this looks wrong" suspicions
  //       raised at transcription (Misc 4A II Q5(ii)'s un-squared `4x`, Misc 4B II
  //       Q3(i)'s duplicated RHS, Ex 4.5 Q9's non-integral answers) were all resolved
  //       as THE BOOK BEING RIGHT once its own key was consulted. The "out of
  //       character" heuristic went 0 for 3 here — consult the key before concluding.
  "determinants-matrices-11": {
    id: "determinants-matrices-11",
    chapterName: "Determinants and Matrices",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Determinants_and_Matrices.pdf",
    pdf: p1("Ch_04_Determinent_Matrices.pdf"), // publisher's filename typo — kept verbatim
    answersPdf: BOOK1,
    answerPages: range(229, 233),
    note: "Maharashtra State Board (Class 11) — Determinants and Matrices (Balbharati textbook, Part 1)",
    subtopics: [
      "Value of a Determinant",
      "Minors and Cofactors",
      "Properties of Determinants",
      "Cramer's Rule and Consistency of Equations",
      "Area of a Triangle and Collinearity",
      "Types of Matrices",
      "Algebra of Matrices",
      "Properties of Matrix Multiplication",
      "Properties of the Transpose of a Matrix",
    ],
  },

  // ── INGESTED 2026-08-16. Structure mapped before dispatch; two facts matter.
  //
  //    1. NINE separate SOLVED EXAMPLES blocks, each restarting at "Ex. 1)" — the
  //       most of any chapter in this book. The bare `<N.M> SolvedEx.<n>` namespace
  //       therefore collides nine ways, so every block is scoped to the sub-section
  //       it FOLLOWS: 5.1.1 (p-01) · 5.1.2 (p-02) · 5.2.2 (p-03..04) · 5.2.3 (p-04) ·
  //       5.2.4 (p-05) · 5.3 (p-09..10) · 5.4 (p-12..15) · 5.4.3 (p-16..17) ·
  //       5.4.4 (p-18). See sections.ts. Decide this BEFORE transcription — refs
  //       route the /board structure, so a late discovery means re-transcribing.
  //
  //    2. A PRINTED SECTION-NUMBER DEFECT on p-03: the book heads the inclination
  //       section "5.1.2 Inclination of a line", but 5.1.2 is already "Shift of
  //       Origin" on p-01, and this one sits under §5.2 with "5.2.2 Slope of a line"
  //       immediately after. The book means 5.2.1 (which it otherwise never prints).
  //       Refs are unaffected — the p-03 solved block follows §5.2.2 — but do not
  //       "restore" 5.1.2 as a prefix here; it would collide with the p-02 block.
  //
  //    Figures: 18 (Fig. 5.1-5.18), ALL in the theory. Verified that no exercise or
  //    Miscellaneous question references one — Fig. 5.9 sits in the §5.3 theory on
  //    p-06, above which Exercise 5.2 ends. So this chapter needs no figure-attach.
  //
  //    SHIPPED: 183 q (46 solved + 127 subjective + 10 MCQ). 12 errata.
  //    ZERO our-answer-wrong: every one of the ~120 keyed items was independently
  //    derived and matched, and the 10 MCQ keys are TRIPLE-confirmed (transcriber
  //    derivation = blind pass = printed key).
  //    The sharpest defect is `Ex 5.4 Q15`, which is IMPOSSIBLE as printed: it asks
  //    for points at distance 1 from a line PARALLEL to the one they must lie on,
  //    so every candidate is at √2. The key's two points are at distance exactly 1
  //    from 4x+3y-10=0, which identifies the line the stem lost. Two more are
  //    answer-affecting solution errors (5.3 SolvedEx.3(i) y=3 for y=-3; (ii)
  //    asserting tan 30° = √3). The rest are typesetting.
  //
  //    EXERCISE 5.1 AND 5.3 BOTH SPILL PAST THE PAGE THEIR BANNER SITS ON — 5.1 runs
  //    to Q10 on p-03 and 5.3 to Q15 on p-12, against a page-scan estimate of 7 and
  //    9. Both were recovered only by checking the printed key's highest question
  //    number (README rule 2c). Nine solved blocks and a chapter this fragmented is
  //    exactly where that check pays.
  "straight-line-11": {
    id: "straight-line-11",
    chapterName: "Straight Line",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Straight_Line.pdf",
    pdf: p1("Ch_05_Straight_Line.pdf"),
    answersPdf: BOOK1,
    answerPages: range(233, 234),
    note: "Maharashtra State Board (Class 11) — Straight Line (Balbharati textbook, Part 1)",
    subtopics: [
      "Locus and its Equation",
      "Shift of Origin",
      "Slope, Parallel and Perpendicular Lines",
      "Angle Between Intersecting Lines",
      "Equation of a Line in Standard Forms",
      "General Form of the Equation of a Line",
      "Distance of a Point from a Line",
      "Distance Between Two Parallel Lines",
      "Family of Lines",
    ],
  },

  // ── Structure mapped 2026-08-16 before dispatch. A SMALL, REGULAR chapter —
  //    13pp, three exercises, one terminal Miscellaneous — so the default refs
  //    (`Ex 6.M Q<n>`, `Misc I `, `Misc II `) apply with no collision.
  //
  //    1. THREE solved blocks, each following the sub-section it sits under:
  //       p-01 (5 examples, after §6.1) · p-03..04 (3, after §6.2) · p-07..08
  //       (3, after §6.3.4). 11 `Solution :` markers, all inside boxed blocks —
  //       this chapter has NO theory-embedded worked example, so the §2b trap
  //       does not apply here. Verified page by page.
  //    2. "6.10" .. "6.14" ARE FIGURE CAPTIONS, NOT SECTIONS. A heading regex
  //       reads `Fig. 6.11` + `Circles touching each other internally.` on p-12
  //       as a numbered section and invents five that do not exist. The real
  //       sections are 6.1, 6.2, 6.3 and 6.3.1-6.3.4, full stop. (Same trap as
  //       the Class-9 books; p-11..p-12 is a "Let's Remember" summary spread of
  //       two-circle configurations, which is theory and carries no question.)
  //    3. MISC PART (II) USES THE `Q. 1` NUMBERING FORMAT — the Complex-Numbers
  //       variant, dot BEFORE the number — while part (I) and every exercise use
  //       `1)`. That is the form that silently reported ZERO keyed questions once
  //       (README rule 2c); match all three forms.
  //
  //    Figures: 14, all theory. Three exercise pages sit above §6.3 theory that
  //    cites Fig. 6.7-6.9, but no exercise or Miscellaneous QUESTION references a
  //    figure — checked on every exercise page. No figure-attach.
  "circle-11": {
    id: "circle-11",
    chapterName: "Circle",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Circle.pdf",
    pdf: p1("Ch_06_Circles.pdf"),
    answersPdf: BOOK1,
    answerPages: range(234, 235),
    note: "Maharashtra State Board (Class 11) — Circle (Balbharati textbook, Part 1)",
    subtopics: [
      "Different Forms of the Equation of a Circle",
      "General Equation of a Circle",
      "Parametric Form of a Circle",
      "Tangent and the Condition of Tangency",
      "Tangents from a Point and the Director Circle",
    ],
  },

  // ── THE SECOND-LARGEST CHAPTER IN THE BOOK at 39pp (only Determinants and
  //    Matrices is bigger), and structurally it is THREE half-chapters sharing one
  //    number: §7.1 Parabola (p-00..p-09) · §7.2 Ellipse (p-10..p-23) · §7.3
  //    Hyperbola (p-24..p-35), each opening with its own "Let's Study" box and each
  //    closed by its own exercise. One terminal MISCELLANEOUS - 7 covers all three.
  //
  //    1. THE PRINTED KEY MISLABELS THE THIRD EXERCISE, and the CHAPTER is the
  //       coherent one. The chapter prints EXERCISE 7.1, 7.2, 7.3 contiguously and
  //       contains NO 7.4 anywhere. The answers section keys 7.1, 7.2, **7.4** and
  //       never prints a 7.3. Content settles it beyond doubt: the key's "7.4"
  //       block answers "length of transverse axis, length of conjugate axis, the
  //       eccentricity, co-ordinates of foci..." across ten sub-items (i)-(x),
  //       which is chapter Ex 7.3 Q1(i)-(x) exactly — hyperbola work, and the
  //       chapter's only hyperbola exercise.
  //       REFS FOLLOW THE CHAPTER: `Ex 7.3 Q<n>`. THERE IS NO EXERCISE 7.4 TO
  //       FIND, and an agent told to look for one will hunt a block that does not
  //       exist. Record as an erratum against the answers section.
  //       Note this is the SAME polarity as Ch.7 Limits (chapter contiguous, key
  //       defective) and the OPPOSITE of Ch.6 Functions (page self-inconsistent,
  //       key coherent) — so neither source outranks the other by default.
  //       Whichever is internally contiguous is the one to follow, checked per
  //       chapter.
  //
  //    2. SOLVED BLOCKS ARE PART BOXED, PART THEORY-EMBEDDED — the §2b trap is
  //       live here. Banners appear on p-04, p-08, p-15, p-32 plus a SINGULAR
  //       "SOLVED EXAMPLE" on p-21, but `Solution :` markers also sit on p-05,
  //       p-06, p-18, p-21, p-22, p-28, p-29, p-33 and p-34. 24 markers total.
  //       Plan bands from the marker scan and give the theory-embedded ones
  //       sub-section-scoped refs (`7.1.9 SolvedEx.1`, `7.2.6 SolvedEx.1`, ...),
  //       because each boxed block restarts at "Ex. 1)".
  //
  //    3. Figures: 31, the most of any chapter here — and ALL of them are theory
  //       illustrations. NO exercise or Miscellaneous question cites a figure
  //       (checked on every exercise page), so despite being the most visual
  //       chapter in the book it needs NO figure-attach. Conic tracing is done
  //       from the equation, not from a printed diagram.
  //
  //    KEY FLOORS (from the printed answers, idx 235-238):
  //       Ex 7.1 -> Q19 · Ex 7.2 -> Q18 · Ex 7.3 -> Q10 (keyed under the wrong
  //       label "7.4", see 1 above) · Misc II -> >=Q14.
  //    4. **THE BOOK REPEATS TWO OF ITS OWN EXERCISE QUESTIONS VERBATIM IN THE
  //       MISCELLANEOUS BLOCK**, so 181 transcribed rows commit as 179 and the
  //       two `skipped` are CORRECT, not a defect:
  //         `Misc II Q19` is word-for-word `Ex 7.2 Q8`  (8y + x = 17 touches
  //                       x^2 + 4y^2 = 17; find the point of contact)
  //         `Misc II Q20` is word-for-word `Ex 7.2 Q13` (tangents through P to
  //                       4x^2 + 5y^2 = 20 with tan(t1) + tan(t2) = 2)
  //       `content_hash` absorbed both. Same shape as the Class-9 History repeat
  //       that dedup caught. Consequence to expect and NOT "fix": the /board
  //       Miscellaneous block skips from Q18 to Q21, which is the book's own
  //       duplication showing through, not a transcription miss.
  //       (Unrelated and deliberately NOT deduped: `Ex 7.2 Q6` and `Ex 7.2 Q18`
  //       are also the same question, but the book prints "slop" in one and
  //       "slope" in the other — so their hashes differ and both ship. Do not
  //       "correct" that typo: doing so would silently dedup one of them away.)
  //
  //    **MISCELLANEOUS PART (I) IS TWENTY MCQs**, keyed as two ten-cell tables:
  //       1-10  `A C A C A B C C B B`
  //       11-20 `C C B B B C B A C A`
  //    That ties Determinants for the largest MCQ block in the book, and a
  //    transcriber that stops at the first table ships only half of it.
  "conic-sections-11": {
    id: "conic-sections-11",
    chapterName: "Conic Sections",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Conic_Sections.pdf",
    pdf: p1("Ch_07_Conics_Section.pdf"), // publisher's filename — kept verbatim
    answersPdf: BOOK1,
    answerPages: range(235, 238),
    note: "Maharashtra State Board (Class 11) — Conic Sections (Balbharati textbook, Part 1)",
    subtopics: [
      "Conic Sections and their Definition",
      "Parabola — Standard Equation and Tracing",
      "Parabola — Other Standard and Parametric Forms",
      "Tangents to a Parabola",
      "Ellipse — Standard Equation and Properties",
      "Tangents to an Ellipse",
      "Auxiliary and Director Circles of an Ellipse",
      "Hyperbola — Standard Equation and Properties",
      "Tangents to a Hyperbola",
      "Asymptotes and the Director Circle of a Hyperbola",
    ],
  },

  // ── INGESTED 2026-08-16 (69 q). The SMALLEST chapter of the book at 14pp, and the
  //    cleanest source so far — ONE answer-key error against 69 questions.
  //
  //    Facts a later session should not have to re-derive:
  //    1. The chapter has 14 `Solution :` markers but only TWELVE real solved
  //       examples. The other two (p-09, p-10) are FILL-IN-THE-BLANK scaffolds inside
  //       an unnumbered Activity section (`S.D. = √‾‾‾ =` with an empty radicand,
  //       tables with 3 of 7 cells filled). Their answers ARE the blanks, and they
  //       carry no question number — so the shipped "ingest a numbered question
  //       merely tagged (Activity)" precedent does NOT apply. Ingesting one would put
  //       a half-written derivation into the bank as a model solution.
  //    2. The §8.2.3 solved block is SIX examples, not five: Ex.6 sits entirely on
  //       p-05 ABOVE the EXERCISE 8.2 banner. A band cut at the p-04/p-05 page edge
  //       strands it. §8.2.2 has no solved block of its own.
  //    3. CONVENTIONS THAT DECIDE ANSWERS: population divisor (n, not n-1) — verified
  //       against the book's own Ex 8.2 Q2 key, which only works with n. Range for
  //       grouped data is the difference of the EXTREME CLASS BOUNDARIES (Ex 8.1 Q5's
  //       key of 10 confirms it; the midpoint convention would give 8). Inclusive
  //       class intervals (14-18, 19-23) must be converted to continuous boundaries:
  //       midpoints are unchanged but the width becomes a true h=5, not the 4 the
  //       printed limits suggest — using 4 gives 26.4 instead of 41.25.
  //
  //    1 answer-key error: Misc II Q20 keys the yield C.V. as 5.91 where it is 6.011
  //    (no rounding path reaches 5.91; a digit slip from 6.01). Plus Ex 8.2 Q3/Q4,
  //    where the printed variance is off in the second decimal purely from
  //    mid-calculation rounding, and Misc I Q2, which asks for a standard deviation
  //    whose value (√5 ≈ 2.24) matches NO printed alternative — the key of 5 is the
  //    VARIANCE, so the defect is in the stem/options and the key is the setter's
  //    intent. The book's printed key was confirmed to agree with BOTH independent
  //    MCQ derivations on all 10, so the MCQ block itself has no key error.
  "dispersion-11": {
    id: "dispersion-11",
    chapterName: "Measures of Dispersion",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Measures_of_Dispersion.pdf",
    pdf: p1("Ch_08_Measures_of_Dispersion.pdf"),
    answersPdf: BOOK1,
    answerPages: range(238, 239),
    note: "Maharashtra State Board (Class 11) — Measures of Dispersion (Balbharati textbook, Part 1)",
    subtopics: [
      "Range",
      "Variance and Standard Deviation",
      "Change of Origin and Scale",
      "Standard Deviation for Combined Data",
      "Coefficient of Variation",
    ],
  },

  // ── INGESTED 2026-08-16 (191 q). Structurally the EASY shape — ONE terminal
  //    Miscellaneous block, so the default `Misc I `/`Misc II ` refs apply. What
  //    makes it fiddly is density: NINE solved blocks in 23pp, several sharing a
  //    section, so nearly every SolvedEx prefix is sub-section-scoped (see
  //    sections.ts for the block-to-page map).
  //
  //    Facts a later session should not have to re-derive:
  //    1. §9.1.5 EXISTS. A section-heading regex will miss it because the book
  //       misspells its own heading "Elementary Properties of Probabilty". The
  //       second §9.1 solved block sits under it, not under §9.1.4.
  //    2. p-09 carries TWO boxed solved blocks, one per COLUMN, split by the
  //       §9.3.2 heading — a page-level scan sees one.
  //    3. The §9.3.4 block does NOT end on p-11: it runs through p-12's whole left
  //       column and into the top of its right column, ending only at the
  //       EXERCISE 9.3 banner. Ownership must be cut at that banner, never at a
  //       page edge, or two solved examples strand silently.
  //    4. The printed key is PARTIAL BY DESIGN (skips proofs / "write the sample
  //       space"). A missing entry is NOT a defect.
  //
  //    3 answer-key errors, all source-verified (data/probability-11.errata.json):
  //      Ex 9.3 Q1  key gives the JOINT 2/7 where the stem asks a CONDITIONAL (2/3)
  //                 — stem checked word-for-word against the printed page
  //      Ex 9.4 Q4  key 4/5; correct 2/5. The prior 1/2 was dropped from the
  //                 numerator but kept in the denominator. Impossible on sight:
  //                 P(A/E1) < P(A/E2) forces the posterior BELOW the prior of 1/2
  //      Ex 9.5 Q1(i) key repeats (ii)'s 3/5; odds IN FAVOUR 4:3 give 4/7
  //    Against those, FOUR "this looks wrong" suspicions resolved as the BOOK BEING
  //    RIGHT once its key was consulted (Misc II Q4's degenerate P(B)=1, Misc II
  //    Q10's dropped name, Ex 9.1 Q16's 16th-person reading, an unreduced 12/51).
  //
  //    Word-export trap found here and worth knowing bank-wide: the docx OMML
  //    converter CANNOT render a superscript applied to a parenthesised group
  //    containing \cup or \cap — `(A \cup B)'` and `(A \cup B)^{c}` both fail,
  //    while `A'` and `(A + B)'` are fine. Use `\overline{A \cup B}` for the
  //    complement of a group. Measured against the exporter's own findOmmlFailures.
  "probability-11": {
    id: "probability-11",
    chapterName: "Probability",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Probability.pdf",
    pdf: p1("Ch_09_Probability.pdf"),
    answersPdf: BOOK1,
    answerPages: range(239, 241),
    note: "Maharashtra State Board (Class 11) — Probability (Balbharati textbook, Part 1)",
    subtopics: [
      "Basic Terminology and Sample Space",
      "Probability of an Event and its Elementary Properties",
      "Addition Theorem",
      "Conditional Probability and the Multiplication Theorem",
      "Independent Events",
      "Bayes' Theorem",
      "Odds",
    ],
  },

  // ══ PART 2 (the book restarts at Ch.1 — see the numbering note above) ═════
  // ── INGESTED 2026-08-16. The FIRST chapter of Part 2, and the one whose ANSWER
  //    KEY uses a numbering format found nowhere else in the book: it numbers
  //    questions **`Q.1`, `Q.2`, …** with the dot BEFORE the number, where every
  //    other chapter uses `1)`. That broke the step-6 key-floor probe silently —
  //    it reported ZERO keyed questions for all four exercises, which reads exactly
  //    like "this chapter has no key". See README rule 2c for the three formats and
  //    the regex that handles all of them.
  //
  //    MANY SMALL SOLVED BLOCKS, each restarting at `Ex. 1`, so nearly every one
  //    needs a sub-section-scoped prefix: `1.2` (the p-04 banner block), `1.3`,
  //    `1.4`, `1.5.2`, `1.5.5`, `1.6`, `1.8`, plus the in-line `1.2.x` items under
  //    the algebra sub-sections. Do NOT merge them into one continuous run.
  //
  //    Exercise 1.2 SPILLS onto p-09 — the sixth exercise in this book found running
  //    past the page its banner sits on, and the boundary is MID-LEFT-COLUMN: Ex 1.2
  //    Q5(v) ends ~70% down p-09's left column and §1.5 opens immediately beneath it
  //    in that same column. Nothing about the page geometry marks the transition.
  //
  //    Figures: 9, mostly Argand-diagram illustrations in the §1.5 theory. No page
  //    carries both a figure and an exercise banner, so expect no figure-attach.
  "complex-numbers-11": {
    id: "complex-numbers-11",
    chapterName: "Complex Numbers",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Complex_Numbers.pdf",
    pdf: p2("Ch_01_Complex_Numbers.pdf"),
    answersPdf: BOOK2,
    answerPages: range(205, 208),
    note: "Maharashtra State Board (Class 11) — Complex Numbers (Balbharati textbook, Part 2)",
    subtopics: [
      "Complex Numbers and Equality",
      "Conjugate and Algebra of Complex Numbers",
      "Powers of i and Division",
      "Square Root of a Complex Number",
      "Quadratic Equations in the Complex Number System",
      "Argand Diagram, Modulus and Argument",
      "Polar and Exponential Form",
      "De Moivre's Theorem",
      "Cube Roots of Unity",
      "Sets of Points in the Complex Plane",
    ],
  },

  // ── INGESTED 2026-08-16. The DENSEST chapter in the book by solutions per page
  //    (36 `Solution :` markers in 20pp). Three structural facts.
  //
  //    1. EIGHT solved blocks, scoped to the sub-section each FOLLOWS: 2.3.1
  //       (p-01..03) · 2.3.2 (p-05..08) · 2.4 (p-09) · 2.4.1 (p-10) · 2.5 (p-11) ·
  //       2.6.3 (p-12..13) · 2.7.1 (p-15) · 2.8 (p-16). Note 2.4.1 and 2.7.1 are
  //       THEORY-EMBEDDED (no banner) and are invisible to a banner scan — the §2b
  //       trap. Six of the eight carry a banner; two do not.
  //
  //    2. TWO shared-page seams, both needing an explicit split named in both
  //       agents' prompts: p-14 (EXERCISE 2.4 above, §2.7 A.G.P. below) and — the
  //       sharper one — p-17, which carries `EXERCISE 2.6` AND `MISCELLANEOUS
  //       EXERCISE - 2` on the same page. p-05 also reads column-wise: the text
  //       layer returns the SOLVED EXAMPLES banner BEFORE the §2.3.2 heading, which
  //       cannot be the physical order (examples never precede their own theory).
  //
  //    3. §2.2 Arithmetic Progression is RECALL ONLY — it shares p-00 with §2.1 and
  //       §2.3 and has no exercise of its own, Class 10 having covered A.P. So the
  //       "Arithmetic Progression" subtopic draws almost entirely on Miscellaneous
  //       questions. A thin count there is the book's shape, not a transcription miss.
  //
  //    Figures: exactly ONE (Fig. 2.1, in the §2.4 infinite-G.P. theory). No question
  //    references a figure; no figure-attach needed.
  //
  //    SHIPPED: 187 q (44 solved + 133 subjective + 10 MCQ). 12 errata.
  //    ZERO our-answer-wrong; the 10 MCQ keys are TRIPLE-confirmed. This chapter has
  //    the DIRTIEST KEY of the three — FOUR genuine answer-key errors, each verified
  //    by direct computation rather than algebra:
  //      Ex 2.6 Q2  printed closed form is wrong at EVERY n (n=1 gives 5/2, not even
  //                 an integer). 0 of 5 test values pass; the correction passes 5/5.
  //      Ex 2.6 Q8  the book summed r(2r+1)(2r+3) where the question prints 2r-1. It
  //                 AGREES at n=1 (both 15) and diverges from n=2 (120 vs 85) — the
  //                 canonical non-discriminating test point, see
  //                 [[discriminating-test-points]].
  //      Ex 2.3 Q8  bouncing ball keyed 25 m; the true distance is 40 m. The key
  //                 counts each rebound once, i.e. the ball rises but never falls.
  //      Ex 2.1 Q11 bacteria keyed 800 (four doublings) where "end of the 5th hour"
  //                 is 1600. What settles it is the book contradicting ITSELF in the
  //                 same exercise: Q12 and Q14 both put the exponent equal to periods
  //                 ELAPSED. Internal inconsistency beats a lone re-derivation.
  //    Plus Ex 2.3 Q4, whose data force |r| = 11/6 > 1 for a sum to infinity, and a
  //    key that numbers Exercise 2.2's last answer "15)" when the exercise has 13
  //    questions — the mirror image of the spill defects.
  //
  //    THREE exercises spill past their banner page (2.1 -> 15 on p-05, 2.2 -> 13 on
  //    p-09, 2.3 -> 8 on p-11). All three were caught by README rule 2c.
  "sequences-series-11": {
    id: "sequences-series-11",
    chapterName: "Sequences and Series",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Sequences_and_Series.pdf",
    pdf: p2("Ch_02_Sequence_and_Series.pdf"),
    answersPdf: BOOK2,
    answerPages: range(208, 210),
    note: "Maharashtra State Board (Class 11) — Sequences and Series (Balbharati textbook, Part 2)",
    subtopics: [
      "Sequences",
      "Arithmetic Progression",
      "Geometric Progression — General Term and Sum",
      "Sum of Infinite Terms of a G.P.",
      "Recurring Decimals as Rational Numbers",
      "Harmonic Progression",
      "Arithmetic, Geometric and Harmonic Means",
      "Arithmetico-Geometric Progression",
      // The book's own heading for the section between 2.7 A.G.P. and 2.8 Power
      // Series, which it prints WITHOUT a section number — which is why the XI
      // spine (built from numbered headings) has no entry for it and this list
      // originally lacked it. Added 2026-08-16: Exercise 2.6 and the solved block
      // above it are entirely summation-of-special-series work (Sigma r, r^2, r^3),
      // 26 rows, and TWO transcription agents independently reported that "Power
      // Series" was the only slot available and a poor fit. Exercise 2.6 is
      // physically PRINTED under 2.8 Power Series, so the book-structure axis
      // (sections.ts) files it there while this conceptual axis files it here —
      // the two axes diverging is the documented design, not a discrepancy.
      "Properties of Summation",
      // Zero rows, correctly: 2.8 Power Series is pure theory (five printed
      // expansions) with no worked example and no exercise of its own.
      "Power Series",
    ],
  },

  "permutations-combinations-11": {
    id: "permutations-combinations-11",
    chapterName: "Permutations and Combination",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Permutations_and_Combination.pdf",
    pdf: p2("Ch_03_Permutation_and_Combination.pdf"),
    answersPdf: BOOK2,
    answerPages: range(210, 212),
    note: "Maharashtra State Board (Class 11) — Permutations and Combination (Balbharati textbook, Part 2)",
    subtopics: [
      "Fundamental Principles of Counting",
      "Factorial Notation",
      "Permutations of Distinct Objects",
      "Permutations with Repetition",
      "Permutations with Identical Objects",
      "Circular Permutations",
      "Combinations",
      "Properties of Combinations",
    ],
  },

  // ── PARTIAL CHAPTER BY DESIGN — read this before "completing" it.
  //
  //    The BOOK prints one chapter, "Methods of Induction and Binomial Theorem",
  //    whose §4.1 is mathematical induction and whose §4.2-§4.5 are the binomial
  //    theorem. ONLY THE BINOMIAL HALF IS INGESTED (user's scope call, 2026-08-16),
  //    and the DB chapter is therefore named "Binomial Theorem" rather than the
  //    book's own chapter title — the one place in this pipeline where a chapter
  //    name deliberately diverges from the printed one (rule 5 / mh-ssc-10-text).
  //
  //    WHY, so a later session does not "restore" the induction half as a gap:
  //    Binomial Theorem is a live chapter in three exam banks (JEE Mains 165 PYQ,
  //    NDA 54) while MATHEMATICAL INDUCTION HAS NO CHAPTER ANYWHERE IN THE BANK —
  //    zero PYQ across every exam. The name matches both the content and what the
  //    other banks already call it.
  //
  //    CONSEQUENCES, all three load-bearing:
  //    1. `pages` is 5-17, not the whole file. §4.1 runs p-00..p-04 (EXERCISE 4.1
  //       on p-04) and §4.2 Binomial Theorem opens on p-05. p-05 is rendered
  //       because it carries the boundary itself — an agent must SEE where
  //       induction stops. Nothing before p-05 is transcribed.
  //    2. MISCELLANEOUS - 4 IS SHARED BETWEEN THE TWO HALVES and interleaves
  //       them — it is NOT cleanly split into an induction prefix and a binomial
  //       tail. Part (I) is 10 MCQs, all binomial. Part (II) runs Q1..Q26 and its
  //       INDUCTION questions are **Q1, Q2, Q3 AND Q11** — Q11 ("Prove the
  //       following by using by method of induction": the log power rule,
  //       15^(2n-1)+1 divisible by 16, 5^2n - 2^2n divisible by 3) sits in the
  //       middle of otherwise-binomial questions and has zero binomial content.
  //       All four are SKIPPED. The first pass assumed "Q4 onward is binomial";
  //       a transcription agent falsified that from the page and flagged it
  //       rather than importing induction rows — do not "restore" Q11 as a gap.
  //       So the shipped range is `Misc II Q4` … `Misc II Q26`, minus Q11.
  //       **The refs KEEP THE BOOK'S NUMBERING** — the first row is `Misc II Q4`,
  //       not `Q1` — because renumbering would break the step-6 diff against the
  //       printed key. The key does not answer Q1-Q3 or Q11 either (it never
  //       answers a proof), so the skips produce no gate noise.
  //    3. EXERCISE 4.5 IS UNKEYED, AND THAT IS NOT A DEFECT. It is titled
  //       "Show That" and is entirely proofs (`C0 + C1 + ... + C8 = 256`), and
  //       this key never answers a proof. The key prints 4.1, 4.2, 4.3, 4.4 and
  //       Miscellaneous, then stops. Do not read the gap as a finding.
  //
  //    4. BOOK DEFECT — **TWO CONSECUTIVE SECTIONS ARE BOTH NUMBERED 4.3** on
  //       p-08's right column: "4.3 General term in expansion of (a+b)^n" and then
  //       "4.3 Middle term (s) in the expansion of (a+b)^n:". The second is
  //       presumably meant to be 4.4 (the book's real 4.4 is "Negative Index or
  //       Fractional Index"). Confirmed at high zoom by two independent agents;
  //       they are even typeset differently — the first puts its number in the
  //       standard left-hand number column like 4.4 and 4.5 do, the second runs it
  //       inline and ends with a colon.
  //       **IT CAUSES NO REF COLLISION, so do NOT "fix" it with a `4.3b` prefix.**
  //       The first 4.3 is theory only (a few lines on t_1, t_2, ... t_{r+1}) with
  //       no worked example and no exercise, so there is exactly ONE solved block
  //       between either heading and EXERCISE 4.3, and it belongs to the second.
  //       A `4.3b` prefix would assert a block that does not exist and strand it
  //       with no `Exercise 4.3b` to anchor to. Prefixes are `4.3` and `4.4` only.
  //    5. `4.2 SolvedEx.5` IS AN "Ex. 5 (Activity)" whose printed solution is a
  //       fill-in-the-blank scaffold — every substantive value is an empty box,
  //       INCLUDING the final answer. Per the Ch.3 Indefinite Integration
  //       precedent (a NUMBERED example gets its blanks completed so PUBLIC ships
  //       a whole worked solution rather than a hole — as against Ch.8's UNNUMBERED
  //       activity scaffolds, which are skipped), it is completed and ingested.
  //       The question is (99)^4 = (100-1)^4; the expansion gives 96,059,601,
  //       independently confirmed as 99^2 = 9801, 9801^2 = 96,059,601.
  //       Refs across the block keep the book's numbering 1:1, so there is no gap.
  //
  //    Figures: exactly ONE in the whole chapter, and no exercise or Miscellaneous
  //    question cites a figure — verified across every exercise page. No
  //    figure-attach.
  "binomial-theorem-11": {
    id: "binomial-theorem-11",
    chapterName: "Binomial Theorem",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Binomial_Theorem.pdf",
    pdf: p2("Ch_04_Method_of_induction_Binomial_Theorem.pdf"),
    pages: range(5, 17), // §4.2 onward — the induction half (p-00..p-04) is out of scope
    answersPdf: BOOK2,
    answerPages: range(212, 214),
    note: "Maharashtra State Board (Class 11) — Binomial Theorem (Balbharati textbook, Part 2, chapter 4 §4.2-§4.5)",
    subtopics: [
      // "Principle of Mathematical Induction" deliberately ABSENT — see the note above.
      "Binomial Theorem for a Positive Integral Index",
      "General Term in the Expansion",
      "Binomial Theorem for a Negative or Fractional Index",
      "Binomial Coefficients",
    ],
  },

  "sets-relations-11": {
    id: "sets-relations-11",
    chapterName: "Sets and Relations",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Sets_and_Relations.pdf",
    pdf: p2("Ch_05_Set_Relation.pdf"),
    answersPdf: BOOK2,
    answerPages: range(214, 216),
    note: "Maharashtra State Board (Class 11) — Sets and Relations (Balbharati textbook, Part 2)",
    subtopics: [
      "Sets and their Representation",
      "Types of Sets and Number of Elements",
      "Operations on Sets",
      "Intervals",
      "Ordered Pairs and the Cartesian Product",
      "Relations — Domain, Co-domain and Range",
      "Types of Relations",
    ],
  },

  // ── INGESTED 2026-08-16. The FIRST chapter in this book to need FIGURES, and the
  //    first with no solved-example banners at all. Four facts.
  //
  //    1. THERE IS NO `SOLVED EXAMPLES` BANNER ANYWHERE IN THE CHAPTER — a banner
  //       scan over all 27 pages returns ZERO, while the chapter carries 34 numbered
  //       worked examples. They sit in TWO theory-embedded runs, each numbered
  //       continuously: Ex.1-18 under §6.1 (p-03..p-11) and Ex.1-16 under §6.2
  //       (p-14..p-21). Prefixes `6.1 SolvedEx.` and `6.2 SolvedEx.` — one per RUN,
  //       not per sub-section, because each run's numbering is already continuous
  //       across its sub-sections. This is the §2b trap in its purest form: plan
  //       bands from a `Solution :` scan here, never from banners.
  //
  //    2. FIGURES ARE LOAD-BEARING IN THE EXERCISES, unlike every earlier chapter —
  //       but the scope is SMALL and was over-estimated at first. 46 figures exist
  //       (Fig. 6.1-6.46) and all but three are THEORY illustrations needing no row.
  //       The three that matter are `Ex 6.1 Q1(a)(b)(c)`, arrow-diagram "is this
  //       relation a function?" questions carrying Fig. 6.32 and 6.33 on p-11 and
  //       Fig. 6.34 on p-12 — so ONE question's figure set SPANS A PAGE BREAK (the
  //       mh-sb-9 Precipitation case).
  //
  //       CORRECTED 2026-08-16: `Misc II Q39` was predicted to read intervals off a
  //       graph, on the strength of key answers like (-3,0), (2,5) and {-2,2,4}.
  //       That was WRONG and the transcription agent refuted it from the page. Q39
  //       is "Solve the following for x" over modulus / greatest-integer /
  //       fractional-part functions, and those key entries are the SOLUTION SETS of
  //       its equations (|x^2-x-6| = x+2 gives {-2,2,4}, and so on). It has no
  //       figure and no figure number to join on. There are NO printed figures at
  //       all on p-24..p-26. An interval-shaped answer is not evidence of a graph.
  //
  //       Only `Misc II Q16` (f(x)=x+5) and `Q17` (f(x)=x^3+1) are "draw its graph"
  //       questions whose ANSWER is a graph; those two get a rendered
  //       `solution_image`. Total figure work for this chapter: 3 crops + 2 renders.
  //
  //    3. EXERCISE 6.1 IS MISNUMBERED ON THE PAGE, and the printed key is the one
  //       that is right. The exercise runs 1..12, skips 13, and then prints TWO
  //       consecutive questions numbered 14 — "14) Check the injectivity and
  //       surjectivity" at the foot of p-12 and "14) Show that if f : A -> B and
  //       g : B -> C are..." at the top of p-13. The key numbers the injectivity
  //       question **13**, leaves the two "Show that" proofs unkeyed (14, 15), and
  //       every later number then aligns exactly (16 -> 3/16 for f(x)=3(4x+1) at
  //       x=-3; 24, 25 likewise). So the page is self-inconsistent and the key is
  //       coherent. REFS FOLLOW THE KEY: the injectivity question is `Ex 6.1 Q13`.
  //       Numbering it Q14 as printed would collide with the next question's ref
  //       and would disagree with the answer key the step-6 gate diffs against.
  //       Recorded as an erratum; do NOT "restore" the printed duplicate.
  //       Exercise 6.2's printed key omits Q4 (a "show that" question) — normal.
  //       Note the key stops at Q25 while the exercise runs to Q28; Q26-Q28 are
  //       logarithm-identity proofs, so an unkeyed tail there is expected.
  //
  //    4. The largest Miscellaneous block in the book: part (I) is 10 MCQs (printed
  //       key B B B C C A A B C B) and part (II) runs to ~44 questions over p-24..26.
  //
  //    SHIPPED: 252 q (41 solved + 201 subjective + 10 MCQ) — the LARGEST chapter of
  //    the three. 20 errata, the most of any chapter here. ZERO our-answer-wrong; the
  //    10 MCQ keys are TRIPLE-confirmed (transcriber = blind pass = printed key).
  //    FOUR answer-affecting errors in the book's own printed SOLUTIONS, which is
  //    more than the other two chapters combined:
  //      6.1 SolvedEx.2   states g(3) = -5 while the book's OWN Fig. 6.14 puts the
  //                       minimum at y ≈ -4. Settled without scale calibration: the
  //                       minimum marker sits at the same page height as the labelled
  //                       point (-6,-4), and two points at the same height share a
  //                       y-value.
  //      6.1 SolvedEx.13  an inner sign flips + to - mid-derivation and is carried to
  //                       the final line.
  //      6.2 SolvedEx.11  reaches |x| > 4 correctly and then prints the COMPLEMENT.
  //                       On the printed answer the function is undefined everywhere.
  //      6.2 SolvedEx.15  never substitutes back into its own equation; it unions the
  //                       intervals and prints [1,3) where the answer is two points.
  //    Plus Ex 6.1 Q6(b), where the key prints both roots of the SQUARED equation and
  //    one is extraneous, and Misc I Q4, a multiple-correct item reused as a
  //    single-answer MCQ (all four statements are true at once).
  //
  //    THE KEY RUNS OUT BEFORE THE QUESTIONS DO. It stops PART-WAY THROUGH Misc II
  //    Q39 — its (g) and (h) are unanswered — while the exercise continues to Q44, so
  //    21 answerable parts have no printed answer at all. That is NOT the usual
  //    "the key omits proofs" pattern (Q40 is find-the-domain in 7 parts, Q41
  //    find-the-range in 5). Those answers were derived unaided and checked by
  //    substitution, which is weaker evidence than the rest of the chapter carries.
  //
  //    Note `render_solution_diagrams.py` here is the 663-line pre-BarCanvas copy and
  //    had NEVER been run on this book before this chapter — `curves` already plots
  //    y=f(x) from an expression, but `point` drew only FILLED dots, so an `open`
  //    marker was added for the step/piecewise graphs where the open-vs-closed
  //    endpoint IS the mathematical content.
  "functions-11": {
    id: "functions-11",
    chapterName: "Functions",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Functions.pdf",
    pdf: p2("Ch_06_Functions.pdf"),
    answersPdf: BOOK2,
    answerPages: range(216, 218),
    note: "Maharashtra State Board (Class 11) — Functions (Balbharati textbook, Part 2)",
    subtopics: [
      "Functions and Types of Functions",
      "Representation and Graph of a Function",
      "Some Basic Functions",
      "Algebra of Functions",
      "Composition of Functions",
      "Inverse Functions",
      "Piecewise Defined Functions",
    ],
  },

  // ── NUMBERING DEFECT, and this note previously had it BACKWARDS. Corrected
  //    2026-08-16 against both the chapter and the answers section.
  //
  //    The CHAPTER is coherent: it prints EXERCISE 7.1 … 7.6 and then 7.7
  //    (p-24, split into parts I and II), contiguous, with no 7.8 anywhere.
  //    The ANSWERS SECTION is the defective one: it keys 7.1 … 7.6 and then
  //    labels that final block "EXERCISE 7.8", skipping 7.7 entirely. The two
  //    are the same block — the chapter's 7.7 part I has three questions and the
  //    key's "7.8" part I has exactly three entries (a/e, 1, 7/8).
  //
  //    REFS FOLLOW THE CHAPTER: `Ex 7.7 Q<n>`. There is no Exercise 7.8 to look
  //    for, and an agent told otherwise would hunt a block that does not exist.
  //    Note this is the OPPOSITE polarity to Ch.6 Functions' Exercise 6.1, where
  //    the page was self-inconsistent and the KEY was coherent — so neither
  //    source outranks the other by default. Whichever one is internally
  //    contiguous is the one to follow, and that has to be checked per chapter.
  "limits-11": {
    id: "limits-11",
    chapterName: "Limits",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Limits.pdf",
    pdf: p2("Ch_07_Limits.pdf"),
    answersPdf: BOOK2,
    answerPages: range(218, 219),
    note: "Maharashtra State Board (Class 11) — Limits (Balbharati textbook, Part 2)",
    subtopics: [
      "Definition of a Limit and One-Sided Limits",
      "Algebra of Limits",
      "Method of Factorization",
      "Method of Rationalization",
      "Limits of Trigonometric Functions",
      "Substitution Method",
      "Limits of Exponential and Logarithmic Functions",
      "Limits at Infinity and Infinite Limits",
    ],
  },

  // ── INGESTED 2026-08-16. STRUCTURALLY THE SIMPLEST CHAPTER IN THE BOOK: exactly
  //    ONE solved block and ONE exercise block, against Straight Line's nine and
  //    seven. The solved run is numbered continuously Ex.1..Ex.12 across p-04..p-11
  //    and never restarts, so it takes a single `8.1 SolvedEx.` prefix.
  //
  //    NO theory-embedded solved example exists, so the `a`-suffix device used in
  //    Sequences (2.3.1a, 2.4a) and Probability (9.1.1a) is NOT in play here. The
  //    solution marker on p-02 was checked and is the continuation of a numbered
  //    *Illustration* in the theory, not an `Ex. n`. This chapter's Illustrations
  //    1-6 are deliberately not ingested — they are worked theory passages that
  //    pose no question.
  //
  //    ALMOST EVERY PAGE BREAKS MID-COLUMN — repeatedly a stem sits at the foot of
  //    the left column with its entire solution in the right. On p-05 the text
  //    layer even returns "Ex. 3" before "Ex. 2", because the two headings sit at
  //    nearly the same HEIGHT in opposite columns and a y-sorted extraction
  //    interleaves them. Physical order is plain column order; verify from the image.
  //
  //    Figures: 11, all in the §8.1.x theory (discontinuity types). Only ONE page
  //    carries both a figure and an exercise banner; check it, expect no crop.
  //
  //    ITS MISCELLANEOUS EXERCISE HAS **EIGHT** PRINTED PARTS, (I) … (VIII) — by far
  //    the most in this book, where every other chapter splits Miscellaneous into
  //    just (I) MCQ and (II) free-response. (I) is 10 MCQs; (II) discuss-continuity
  //    7; (III) classify the discontinuity 3; (IV) classify + redefine 2; (V) find k
  //    2; (VI) find a and b 2; (VII) find f(a) 2; (VIII) apply the IVT 2. The book's
  //    own key keys ALL EIGHT and its per-part counts match exactly, which is what
  //    confirms the structure rather than a reading of the page alone.
  //    Refs therefore run `Misc I ` … `Misc VIII `, and sections.ts needs eight
  //    miscellaneous blocks for this chapter, not two.
  //
  //    Exercise 8.1 runs to Q18 while its key stops at 14 — NOT a defect: Q15/Q16
  //    are IVT existence proofs and Q17/Q18 are Activities, none of which this key
  //    ever answers. Q17 IS defective on its own terms though: it gives no interval
  //    for either branch, so as printed both apply on all of R, and even reading the
  //    intended `x < 1` off Fig. 8.11 leaves one equation in two unknowns.
  "continuity-11": {
    id: "continuity-11",
    chapterName: "Continuity",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Continuity.pdf",
    pdf: p2("Ch_08_Continuity.pdf"),
    answersPdf: BOOK2,
    answerPages: range(219, 220),
    note: "Maharashtra State Board (Class 11) — Continuity (Balbharati textbook, Part 2)",
    subtopics: [
      "Continuity of a Function at a Point",
      "Continuity from the Left and from the Right",
      "Examples and Properties of Continuous Functions",
      "Types of Discontinuity",
      "Continuity Over an Interval",
      "The Intermediate Value Theorem",
    ],
  },

  // ── THE LAST CHAPTER OF THE BOOK, and the leanest on exercises: 17pp carrying
  //    only TWO numbered exercises (9.1, 9.2) plus Miscellaneous. Almost half the
  //    chapter is worked theory.
  //
  //    1. THE §2b TRAP IS AT ITS SHARPEST HERE — `Solution :` markers sit on
  //       p-01, p-02, p-03 and p-05, all BEFORE and BETWEEN the boxed SOLVED
  //       EXAMPLES banners on p-04 and p-07. Those are §9.1.4's first-principle
  //       derivations of the standard functions, embedded in the theory narrative.
  //       15 markers against 3 banners: a banner scan sees a fifth of the chapter.
  //       Theory-embedded blocks take sub-section-scoped refs (`9.1.4 SolvedEx.n`).
  //    2. MISCELLANEOUS-9 SPLITS AS `I)` / `II)` — WITHOUT PARENTHESES, unlike
  //       every other chapter's `(I)` / `(II)`. A `\(([IVX]+)\)` scan finds
  //       nothing and reads the block as unsplit. Part I is 8 MCQs
  //       ("Select the appropriate option"), part II is free-response
  //       (differentiability at a point, find p and q, ...). The banner itself is
  //       printed `MISCELLANEOUS  EXERCISE-9` with a DOUBLE space and no spaces
  //       around the hyphen — match loosely.
  //    3. THE §9.2 SEQUENCE IS CONTIGUOUS: §9.2 -> 9.2.1 -> 9.2.2 -> Corollary ->
  //       9.2.3 -> Corollary -> 9.2.4 -> [SOLVED EXAMPLES] -> 9.2.5 -> 9.2.6 ->
  //       9.2.7. *(An earlier note here claimed "§9.2.1 is never printed"; that
  //       was a PROBE ARTIFACT, corrected 2026-08-16 after a transcription agent
  //       read the page. The book prints `9.2.1. Theorem 1. Derivative of Sum of
  //       functions` on p-09 with a DOT after the number, and the section-scan
  //       regex required whitespace immediately after the digits, so it dropped
  //       the heading silently. Match `N.M.K\.?\s+` when scanning this book.)*
  //    3b. THE `Ex.: Let f(x) = |x| be defined on R` PASSAGE SPANNING p-06 -> p-07
  //       IS DELIBERATELY NOT INGESTED, and the gap is correct. Both bands
  //       reported it as belonging to the other (it starts bottom-right of p-06
  //       and finishes top-left of p-07), which is the only reason it surfaced —
  //       the "report on territory you do not own" rule doing its job. Adjudicated
  //       by reading the page: it is introduced by "Note that a continuous
  //       function need not be differentiable. This can be proved by an example."
  //       so it is the COUNTER-EXAMPLE the §9.1.5 theorem narrative requires, not
  //       a question posed to a student. Same call as the shipped Continuity
  //       chapter, whose Illustrations 1-6 were likewise left out as worked theory
  //       passages that pose no question. Do not "restore" it as a missing row.
  //       Likewise skipped: the p-04 "Try the following" box (five determinate
  //       prove-questions with NO printed solutions, no question numbers, and no
  //       coverage in the end-of-book key).
  //    4. **EXERCISE 9.2 IS PRINTED IN FIVE ROMAN PARTS (I)-(V), EACH RESTARTING
  //       ITS NUMBERING AT (1)** — the README rule-2c FIFTH failure mode, live.
  //       A page scan reports "max Q = 6", which is part (I)'s last item and is
  //       neither the total NOR a floor on it. The printed key settles the shape:
  //       (I) 1-6 · (II) 1-6 · (III) 1-6 · (IV) 1-6 · (V) 1-2 = **26 questions**,
  //       against the 6 a flat read suggests. Refs mirror the book's part labels:
  //       `Ex 9.2 I Q<n>` … `Ex 9.2 V Q<n>`, and `sections.ts` needs ONE BLOCK PER
  //       PART, not one for the exercise.
  //
  //    KEY FLOORS (from the printed answers, idx 220-221):
  //       Ex 9.1 -> Q9 (flat, not parted) · Ex 9.2 -> parted, 26 as above ·
  //       Misc I -> **8** MCQs, key `C D C B B D A C` (eight, not the usual ten) ·
  //       Misc II -> Q10.
  //
  //    5. TWO BLOCKS ON p-13/p-14 ARE DELIBERATELY NOT INGESTED — both gaps are
  //       correct, and both were surfaced by a transcription agent flagging rather
  //       than guessing.
  //       (a) **Exercise 9.2 has a SIXTH part, `(VI) Fill in the blanks. (Activity
  //           Problems)`**, running from the foot of p-13 to the top of p-14. The
  //           whole part is skipped under the Activity rule, and the printed key
  //           corroborates it by stopping at part (V) — which is what makes the
  //           26-question shape right. Its item 4) is arguably a genuine question
  //           ("Differentiate tan x and sec x w.r.t. x using the formulae for u/v
  //           and 1/v"), but ingesting it ALONE would emit `Ex 9.2 VI Q4` with no
  //           Q1-Q3 above it, which reads in /board as a transcription gap rather
  //           than a deliberate scope call. The part stays whole and stays out.
  //       (b) The **`Brief idea of L' Hospital Rule`** subsection on p-14 carries
  //           two fully worked examples (`Ex. 1`, `Ex. 2`). Out for the same reason
  //           as the |x| passage in 3b: it is an unnumbered theory heading, so no
  //           safe `<N.M> SolvedEx.<n>` prefix exists, and neither example carries
  //           a `Solution :` marker — a marker-scan band plan never counts them.
  //       Net: this chapter emits NO SolvedEx rows from p-13 onward.
  //
  //    Figures: ZERO in the entire chapter — the only chapter in the book with
  //    none. No figure-attach, and nothing to crop.
  "differentiation-11": {
    id: "differentiation-11",
    chapterName: "Differentiation",
    subjectName: "Mathematics",
    sourceFile: "StateBoard_11_Maths__Differentiation.pdf",
    pdf: p2("Ch_09_Diffrentiation.pdf"), // publisher's filename typo — kept verbatim
    answersPdf: BOOK2,
    answerPages: range(220, 221),
    note: "Maharashtra State Board (Class 11) — Differentiation (Balbharati textbook, Part 2)",
    subtopics: [
      "Definition of the Derivative and Differentiability",
      "Derivative by the Method of First Principle",
      "Derivatives of Standard Functions",
      "Relationship Between Differentiability and Continuity",
      "Rules of Differentiation",
      "Derivatives of Algebraic Functions",
      "Derivatives of Trigonometric Functions",
      "Derivatives of Logarithmic and Exponential Functions",
    ],
  },

  // ══ PHYSICS (Std XI) ═══════════════════════════════════════════════════════
  // Pilot chapter for the Std XI Physics lane. Chosen on measurement, not book
  // order: 14pp (2nd smallest of the 14), FIFTEEN inline `[Ans:]` (joint-best
  // gate density in the volume), and it backs 353 PYQ across JEE/CET/NEET —
  // 3rd-highest demand. A strong gate is the point: the pilot has to exercise
  // the newly-ported dump-book-answers / stamp-provenance / flip-public chain
  // rather than skate past it.
  //
  // ── Ch.11 Electric Current Through Conductors. 14pp.
  //    8 `Example` markers and 8 `Solution :` markers — they agree, so no
  //    reconciliation is owed here (unlike Optics 8-vs-12, Laws of Motion 14-vs-13
  //    and Sound 7-vs-6, which do).
  //    15 exercise questions print an inline [Ans: ...].
  //    Subtopics are the spine's own §11.x headings, lightly merged where the
  //    book splits one teaching unit (11.8/11.8.1/11.8.2 -> Resistors;
  //    11.12/11.13 -> Cells). §11.1 Introduction is question-less prose and is
  //    deliberately NOT a subtopic — an empty subtopic ships a /browse filter
  //    that returns nothing. Diff the committed `by subtopic` tally against this
  //    list BEFORE --apply and drop any that came out empty.
  "electric-current-11-phy": {
    id: "electric-current-11-phy",
    chapterName: "Electric Current Through Conductors",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Electric_Current.pdf",
    pdf: phy11("11. Electric Current Through Conductors.pdf"),
    derivedAnswers: true, // no ANSWERS section in either Physics volume
    note: "Maharashtra State Board (Class 11) — Electric Current Through Conductors (Balbharati Physics textbook)",
    subtopics: [
      "Electric Current and Drift Speed",
      "Ohm's Law and its Limitations",
      "Electrical Energy and Power",
      "Resistors and Combination of Resistors",
      "Resistivity and Variation with Temperature",
      "Electromotive Force",
      "Cells in Series and Parallel",
      "Types of Cells",
    ],
  },

  // ── Ch.10 Electrostatics. 19pp. 9 `Example` and 9 `Solution :` markers — they
  //    agree, so no reconciliation is owed. 9 exercise questions print an inline
  //    [Ans: ...]. Highest-demand Std XI chapter: 431 PYQ across JEE/CET/NEET.
  //    Subtopics merge the spine's thin §10.3.x / §10.4.x / §10.6.x sub-sections;
  //    §10.1 Introduction is question-less prose and is not one.
  "electrostatics-11-phy": {
    id: "electrostatics-11-phy",
    chapterName: "Electrostatics",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Electrostatics.pdf",
    pdf: phy11("10. Electrostatics.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Electrostatics (Balbharati Physics textbook)",
    subtopics: [
      "Electric Charges and Their Basic Properties",
      "Coulomb's Law",
      "Principle of Superposition",
      "Electric Field and Lines of Force",
      "Electric Flux and Gauss' Law",
      "Electric Dipole",
      "Continuous Charge Distribution",
    ],
  },

  // ── Ch.09 Optics. 29pp — the largest Std XI Physics chapter.
  //    ⚠ 8 `Example` markers against 12 `Solution :` markers — the BIGGEST such
  //    gap in either Physics volume. Reconcile it and say what caused it: the
  //    measured causes are a `Solutions:` plural, a worked example printed with no
  //    solution label at all, and an `Example` hit that is only a prose
  //    cross-reference. Treat the Example count as PRIMARY.
  //    13 exercise questions print an inline [Ans: ...]. 364 PYQ of demand.
  "optics-11-phy": {
    id: "optics-11-phy",
    chapterName: "Optics",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Optics.pdf",
    pdf: phy11("09. Optics.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Optics (Balbharati Physics textbook)",
    subtopics: [
      "Nature of Light",
      "Cartesian Sign Convention",
      "Reflection from Plane and Curved Mirrors",
      "Refraction",
      "Total Internal Reflection",
      "Refraction at a Spherical Surface and Lenses",
      "Dispersion of Light and Prisms",
      "Natural Phenomena due to Sunlight",
      "Defects of Lenses",
      "Optical Instruments",
    ],
  },

  // ── Ch.14 Semiconductors. 15pp. 3 `Example` and 3 `Solution :` markers.
  //    ⚠⚠ THIS CHAPTER PRINTS **ZERO** INLINE ANSWERS — measured across the whole
  //    file. The step-6 gate therefore CANNOT run on it at all; there is nothing
  //    to diff against, so `dump-book-answers.ts` will dump 0 keyed rows and that
  //    is CORRECT, not a bug. It runs the mh-sb-9 humanities regime instead:
  //    blind MCQ re-derivation, answers authored strictly from the chapter's own
  //    prose, derived-provenance stamped at COMMIT. Do NOT read a clean run here
  //    as gate evidence — there is no gate. 299 PYQ of demand.
  "semiconductors-11-phy": {
    id: "semiconductors-11-phy",
    chapterName: "Semiconductors",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Semiconductors.pdf",
    pdf: phy11("14. Semiconductors.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Semiconductors (Balbharati Physics textbook)",
    subtopics: [
      "Electrical Conduction in Solids",
      "Band Theory of Solids",
      "Intrinsic Semiconductors",
      "Extrinsic Semiconductors",
      "p-n Junction and the Junction Diode",
      "Semiconductor Devices and Their Applications",
      "Thermistor",
    ],
  },

  // ── WAVE 2 ────────────────────────────────────────────────────────────────
  // Measured before dispatch (whole-file scans, 2026-09-03). The strict
  // `Example\s*\d+\.\d+` and the loose `\bExample\s*\d` counts AGREE for all
  // four, so none of these carries the dropped-prefix defect that made Optics
  // read as 8 examples when it has 14 — but the reconciliation is still owed
  // per chapter, because a stranded example is invisible downstream.
  //
  //   Gravitation             22pp   11 Ex / 11 Sol   12 [Ans:]   245 PYQ
  //   Units and Measurements  15pp    7 Ex /  7 Sol   15 [Ans:]   241 PYQ
  //   Motion in a Plane       17pp    9 Ex /  9 Sol   11 [Ans:]   240 PYQ
  //   Laws of Motion          31pp   14 Ex / 13 Sol   17 [Ans:]   202 PYQ
  //
  // ⚠ Laws of Motion is the outlier twice over: it is the LARGEST chapter in
  // the volume (31pp, 100.8k chars) and its 14-vs-13 gap means one worked
  // example prints NO `Solution :` label, the working starting straight in.
  // Units and Measurements has the best gate coverage of any Physics chapter
  // so far at 15 printed answers in 15 pages.
  "gravitation-11-phy": {
    id: "gravitation-11-phy",
    chapterName: "Gravitation",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Gravitation.pdf",
    pdf: phy11("05. Gravitation.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Gravitation (Balbharati Physics textbook)",
    subtopics: [
      "Kepler's Laws",
      "Universal Law of Gravitation",
      "Measurement of the Gravitational Constant (G)",
      "Acceleration due to Gravity",
      "Variation in the Acceleration due to Gravity",
      "Gravitational Potential and Potential Energy",
      "Earth Satellites",
    ],
  },
  "units-measurements-11-phy": {
    id: "units-measurements-11-phy",
    chapterName: "Units and Measurements",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Units_and_Measurements.pdf",
    pdf: phy11("01. Units and Measurements.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Units and Measurements (Balbharati Physics textbook)",
    subtopics: [
      "System of Units",
      "Measurement of Length",
      "Measurement of Mass",
      "Measurement of Time",
      "Dimensions and Dimensional Analysis",
      "Accuracy, Precision and Uncertainty in Measurement",
      "Errors in Measurements",
      "Significant Figures",
    ],
  },
  "motion-in-a-plane-11-phy": {
    id: "motion-in-a-plane-11-phy",
    chapterName: "Motion in a Plane",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Motion_in_a_Plane.pdf",
    pdf: phy11("03. Motion in a Plane.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Motion in a Plane (Balbharati Physics textbook)",
    // Taken at SUB-section grain (3.3.x, 3.4.x): the three top-level headings
    // alone would put a 17pp chapter into 3 buckets, with everything from
    // projectiles to relative velocity in one of them.
    subtopics: [
      "Rectilinear Motion",
      "Average and Instantaneous Velocities",
      "Average and Instantaneous Acceleration",
      "Equations of Motion in a Plane",
      "Relative Velocity",
      "Projectile Motion",
      "Uniform Circular Motion",
    ],
  },
  // ── WAVE 3 ────────────────────────────────────────────────────────────────
  // Measured before dispatch (whole-file scans, 2026-09-03), strict and loose
  // Example counts AGREEING for all four, so none carries Optics' dropped-prefix
  // defect. Answer counts are from the WIDE census (see the correction above).
  //
  //   Thermal Properties of Matter  28pp  20 Ex / 20 Sol  15 [Ans:]  199 PYQ
  //   EM Waves and Communication    13pp   9 Ex /  9 Sol   9 [Ans:]  186 PYQ
  //   Magnetism                      8pp   3 Ex /  3 Sol   3 [Ans:]   89 PYQ
  //   Mechanical Properties of Solids 14pp 5 Ex /  5 Sol  13 [Ans:]   89 PYQ
  //
  // Thermal is the second-largest chapter in the volume (91.5k chars); Magnetism
  // is the smallest (8pp). Mechanical Properties has the best gate density of the
  // four — 13 printed answers in 14 pages against only 5 worked examples.
  "thermal-properties-11-phy": {
    id: "thermal-properties-11-phy",
    chapterName: "Thermal Properties of Matter",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Thermal_Properties.pdf",
    pdf: phy11("07. Thermal Properties of Matter.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Thermal Properties of Matter (Balbharati Physics textbook)",
    subtopics: [
      "Temperature and Heat",
      "Measurement of Temperature",
      "Absolute Temperature and Ideal Gas Equation",
      "Thermal Expansion",
      "Specific Heat Capacity",
      "Calorimetry",
      "Change of State",
      "Heat Transfer",
      "Newton's Law of Cooling",
    ],
  },
  "em-waves-comm-11-phy": {
    id: "em-waves-comm-11-phy",
    chapterName: "Electromagnetic Waves and Communication System",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__EM_Waves_and_Communication.pdf",
    pdf: phy11("13. Electromagnetic Waves and Communication System.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Electromagnetic Waves and Communication System (Balbharati Physics textbook)",
    subtopics: [
      "EM Waves",
      "Electromagnetic Spectrum",
      "Propagation of EM Waves",
      "Introduction to Communication System",
      "Modulation",
    ],
  },
  "magnetism-11-phy": {
    id: "magnetism-11-phy",
    chapterName: "Magnetism",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Magnetism.pdf",
    pdf: phy11("12. Magnetism.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Magnetism (Balbharati Physics textbook)",
    subtopics: [
      "Magnetic Lines of Force and Magnetic Field",
      "The Bar Magnet",
      "Gauss' Law of Magnetism",
      "Earth's Magnetism",
    ],
  },
  "mech-props-solids-11-phy": {
    id: "mech-props-solids-11-phy",
    chapterName: "Mechanical Properties of Solids",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Mechanical_Properties_of_Solids.pdf",
    pdf: phy11("06. Mechanical Properties of Solids.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Mechanical Properties of Solids (Balbharati Physics textbook)",
    subtopics: [
      "Elastic Behaviour of Solids",
      "Stress and Strain",
      "Hooke's Law",
      "Elastic Modulus",
      "Stress-Strain Curve",
      "Strain Energy",
      "Hardness",
      "Friction in Solids",
    ],
  },

  // ── WAVE 4 (the last two) ─────────────────────────────────────────────────
  //   Sound                 17pp   7 Ex /  6 Sol   ~10 [Ans:]   85 PYQ
  //   Mathematical Methods  14pp  11 Ex / 11 Sol    ~4 [Ans:]   (foundation)
  //
  // ⚠ Sound's 7-vs-6 gap means ONE worked example prints no `Solution` label —
  // the Laws-of-Motion case, where the missing label was the whole explanation.
  // ⚠ Mathematical Methods has the THINNEST gate in the volume, and the count
  // above is the WIDE census: a `\[Ans` scan alone finds 1, which is what the
  // stale "exactly ONE" note recorded. It also has no exam PYQ of its own — it
  // is the foundation chapter the rest of the volume rests on (vectors,
  // calculus), so its questions serve every later chapter rather than a
  // weightage line.
  "sound-11-phy": {
    id: "sound-11-phy",
    chapterName: "Sound",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Sound.pdf",
    pdf: phy11("08. Sound.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Sound (Balbharati Physics textbook)",
    subtopics: [
      "Common Properties of all Waves",
      "Transverse and Longitudinal Waves",
      // NOTE: the book's §8.4 "Mathematical Expression of a Wave" was registered
      // here and REMOVED after transcription — it is question-less theory (it
      // derives y = a sin(kx - wt + phi) and defines the symbols, and no exercise
      // item or worked example draws on it). An empty subtopic ships a /browse
      // filter that returns nothing; the Class-12 Linear Programming precedent.
      "The Speed of Travelling Waves",
      "Newton's Formula and Laplace's Correction",
      "Principle of Superposition of Waves",
      "Echo, Reverberation and Acoustics",
      "Qualities of Sound",
      "Doppler Effect",
    ],
  },
  "mathematical-methods-11-phy": {
    id: "mathematical-methods-11-phy",
    chapterName: "Mathematical Methods",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Mathematical_Methods.pdf",
    pdf: phy11("02. Mathematical Methods.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Mathematical Methods (Balbharati Physics textbook)",
    subtopics: [
      "Scalars and Vectors",
      "Multiplication of a Vector by a Scalar",
      "Addition and Subtraction of Vectors",
      "Triangle Law and Parallelogram Law",
      "Resolution of Vectors",
      "Scalar Product (Dot Product)",
      "Vector Product (Cross Product)",
      "Differential Calculus",
      "Integral Calculus",
    ],
  },

  "laws-of-motion-11-phy": {
    id: "laws-of-motion-11-phy",
    chapterName: "Laws of Motion",
    subjectName: "Physics",
    sourceFile: "StateBoard_11_Physics__Laws_of_Motion.pdf",
    pdf: phy11("04. Laws of Motion.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Laws of Motion (Balbharati Physics textbook)",
    subtopics: [
      "Aristotle's Fallacy",
      "Newton's Laws of Motion",
      "Inertial and Non-Inertial Frames of Reference",
      "Types of Forces",
      "Work Energy Theorem",
      "Principle of Conservation of Linear Momentum",
      "Collisions",
      "Impulse of a Force",
      "Moment of a Force and Torque",
      "Couple and its Torque",
      "Mechanical Equilibrium",
      "Centre of Mass",
      "Centre of Gravity",
    ],
  },

  // ══ CHEMISTRY ═══════════════════════════════════════════════════════════
  // ── Ch.1 Some Basic Concepts of Chemistry. 12pp — the smallest chapter in the
  //    volume. PILOT CHAPTER, chosen as the EASY half of the lane: it carries the
  //    densest inline key in Std XI and so exercises the step-6 gate for real,
  //    where its sibling pilot (Std XII Amines) has no gate at all.
  //
  //    MEASURED STRUCTURAL MAP (0-based page indices):
  //      Worked examples: Problem 1.1 (p06), 1.2/1.3/1.4 (p07), 1.5 (p08),
  //      1.6/1.7 (p09) — SEVEN, numbered 1.1–1.7 with no gaps.
  //    ⚠ SEVEN `Problem` LABELS AGAINST SIX LINE-START `Solution :` LABELS, and
  //      the gap is on p07, which carries three problems and two solution labels.
  //      Establish what caused it from the page and say so. The Physics lane's
  //      measured causes were a plural `Solutions:`, a worked example with no
  //      label at all, and an `Example` hit that was only a prose cross-reference.
  //      Treat the `Problem N.M` count as PRIMARY.
  //      Note p08's `Ans : Number of moles = 0.0933 mol` sits INSIDE the
  //      solved-example region — it belongs to Problem 1.5, and is NOT an
  //      exercise answer. Do not let it inflate the keyed count.
  //
  //      Exercise opens p10 and runs to p11. Blocks:
  //        `1. Choose the most correct option` (A–I, 9 MCQs)
  //        `2. Answer the following questions` (A–I)
  //        `3. Give one example of each`       (A–D)
  //        `4. Solve problems :`               (A onward, spilling to p11)
  //        `5. Explain`                        (p11)
  //    ⚠ BLOCK 4 SPANS THE PAGE BREAK and is the chapter's whole numerical half.
  //      Cut your bands at BLOCK boundaries, never at the page break.
  //      ~17 exercise items carry an inline answer, in at least four of the five
  //      printed forms — `(Ans. : 1:1)`, `(Ans : 6.022 x 1020)`, `(Ans. :10.81)`,
  //      `(Ans. i. 2 mol ii. 0.25 mol)`. That is the real gate; report the KEYED
  //      count, never the chapter total.
  //
  //    Subtopics are the book's own §1.x headings. §1.1 Introduction is
  //    question-less prose and is deliberately NOT one — an empty subtopic ships
  //    a /browse filter that returns nothing. 1.5 and 1.6 are merged because each
  //    is a single thin section. Diff the committed `by subtopic` tally against
  //    this list BEFORE --apply and report any that came out empty.
  // ══ CHEMISTRY — waves 4-6 ═══════════════════════════════════════════════
  // Registered 2026-09-03. EVERY chapter below measures keyed(est) ~= 0, i.e.
  // the step-6 gate CANNOT run on any of them. That is the expected outcome, not
  // a defect: this is the descriptive/organic half of the book. The compensating
  // regime is the one the brief describes — answers grounded strictly in the
  // chapter's own text, MCQ keys re-derived, derived-provenance stamped, and an
  // explicit statement in the report that the gate could not run.
  //
  // ⚠ FIVE Std XI CHAPTERS PRINT **ZERO** `Problem N.M` LABELS — Ch.3, Ch.11 and
  //   Ch.15 here, plus Ch.13 above (and Std XII Ch.8/Ch.16). The anchor the rest
  //   of the lane relies on does not exist in them. Ch.15 Hydrocarbons has NO
  //   worked examples at all (0 Problem labels AND 0 Solution labels across 28pp).
  //   Establish the labelling from the page before planning bands.

  // ── Ch.4 Structure of Atom. 20pp. 216 PYQ. Worked examples 4.1-4.12,
  //    contiguous, 12 Problem labels against 12 Solution labels — they agree, so
  //    no reconciliation is owed. Exercise opens p18.
  //    Blocks: `1. Choose correct option.` · `2. Make the pairs:` ·
  //    `3. Complete the following information` · `4. Match the following :` ·
  //    `5. Answer in one sentence :` · `6. Answer the following questions.`
  //    ⚠ 5,652 raster images — the second-heaviest image load in the book after
  //      Std XII Solid State. Orbital shapes and spectra are the subject matter.
  //      Match-the-pairs and complete-the-table blocks are GFM pipe tables, not
  //      figures; only reach for a crop where the content needs 2-D layout.
  "structure-of-atom-11-chem": {
    id: "structure-of-atom-11-chem",
    chapterName: "Structure of Atom",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Structure_of_Atom.pdf",
    pdf: chem11("04. Structure of Atom.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Structure of Atom (Balbharati Chemistry textbook)",
    subtopics: [
      "Subatomic Particles",
      "Atomic Number and Atomic Mass Number",
      "Isotopes, Isobars and Isotones",
      "Drawbacks of Rutherford's Atomic Model",
      "Developments Leading to the Bohr Model",
      "Bohr's Model for the Hydrogen Atom",
      "Quantum Mechanical Model of the Atom",
    ],
  },

  // ── Ch.5 Chemical Bonding. 26pp. 261 PYQ. Worked examples 5.1-5.4 but only
  //    TWO line-start `Solution :` labels — reconcile from the page.
  //    Exercise opens p24. Blocks: `1. Select and write the most appropriate…` ·
  //    `2. Draw` · `3. Answer the following questions` · `4. Using data from the
  //    Table…` · `5. Complete the flow chart` · `6. Complete the following Table`
  //    · `7. Answer in one sentence:`  — note 6 and 7 print OUT OF ORDER.
  //    ⚠ `2. Draw` and `5. Complete the flow chart` are answer-is-a-drawing
  //      blocks. Lewis structures and shapes are usually writable linearly; a
  //      flow chart is not. Judge per question, per the brief's figure rule.
  "chemical-bonding-11-chem": {
    id: "chemical-bonding-11-chem",
    chapterName: "Chemical Bonding",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Chemical_Bonding.pdf",
    pdf: chem11("05. Chemical Bonding.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Chemical Bonding (Balbharati Chemistry textbook)",
    subtopics: [
      "Kossel and Lewis Approach to Chemical Bonding",
      "Valence Shell Electron Pair Repulsion Theory",
      "Valence Bond Theory",
      "Molecular Orbital Theory",
      "Parameters of Covalent Bond",
      "Dipole Moment",
      "Resonance",
    ],
  },

  // ── Ch.7 Modern Periodic Table. 17pp. 117 PYQ. Worked examples 7.1-7.9
  //    contiguous, 9 labels against 7 Solution labels — reconcile from the page.
  //    Exercise opens p15. ⚠ The MCQ block is NUMBERED 4, not 1: the printed
  //    order is `1. Explain the following` · `2. Write the outer electronic
  //    configuration…` · `3. Answer the following` · `4. Choose the correct
  //    option` · `5. Answer the following questions`. Do not assume block 1.
  "periodic-table-11-chem": {
    id: "periodic-table-11-chem",
    chapterName: "Modern Periodic Table",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Modern_Periodic_Table.pdf",
    pdf: chem11("07. Modern Periodic Table.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Modern Periodic Table (Balbharati Chemistry textbook)",
    subtopics: [
      "Structure of the Modern Periodic Table",
      "Periodic Table and Electronic Configuration",
      "Blockwise Characteristics of Elements",
      "Periodic Trends in Elemental Properties",
    ],
  },

  // ── Ch.14 Basic Principles of Organic Chemistry. 29pp — the largest Std XI
  //    Chemistry chapter. 243 PYQ. Worked examples 14.1-14.11 contiguous
  //    (11 labels / 9 Solution labels — reconcile). Exercise opens p26.
  //    Blocks: `1. Answer the following :` · `2. Match the pairs` · `3. What is
  //    meant by homologous series` · `4. Write IUPAC names of the following` ·
  //    `6. Draw resonance structures…` (the book prints "srtuctures") ·
  //    `7. Distinguish :` · `8. Write true or false…` · `9. Phytane…` ·
  //    `10. Observe the following structures…`  — block 5 is not detected by a
  //    text scan; find it on the page.
  //    ⚠ IUPAC-naming answers are TEXT, not drawings — write them linearly.
  //      Reserve figures for the resonance/structure-observation blocks.
  "organic-basics-11-chem": {
    id: "organic-basics-11-chem",
    chapterName: "Basic Principles of Organic Chemistry",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Basic_Principles_of_Organic_Chemistry.pdf",
    pdf: chem11("14. Basic Principles of Organic Chemistry.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Basic Principles of Organic Chemistry (Balbharati Chemistry textbook)",
    subtopics: [
      "Structural Representation of Organic Molecules",
      "Classification of Organic Compounds",
      "Nomenclature of Organic Compounds",
      "Isomerism",
      "Theoretical Basis of Organic Reactions",
    ],
  },

  // ── Ch.15 Hydrocarbons. 28pp. 185 PYQ.
  //    ⚠⚠ THIS CHAPTER HAS **NO WORKED EXAMPLES AT ALL** — zero `Problem`
  //      labels AND zero `Solution` labels across all 28 pages. So it commits
  //      with NO `solved` bucket, and its sections outline has no solved block.
  //      That is correct, not an omission; say so rather than hunting for them.
  //    Exercise opens p26. Blocks: `1. Choose correct options` · `2. Name the
  //    following :` · `3. Identify the main product…` · `4. Read the following
  //    reaction and…` · `5. Identify A, B, C in the following` · `6. Identify
  //    giving reason…` · `7. Name two reagents…` · `8. Read the following…`
  //    The spine's top-level sections for this chapter are unusually thin
  //    (4 entries that read like sub-sections), so the subtopics below follow
  //    the four hydrocarbon families the chapter actually teaches.
  "hydrocarbons-11-chem": {
    id: "hydrocarbons-11-chem",
    chapterName: "Hydrocarbons",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Hydrocarbons.pdf",
    pdf: chem11("15. Hydrocarbons.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Hydrocarbons (Balbharati Chemistry textbook)",
    subtopics: ["Alkanes", "Alkenes", "Alkynes", "Aromatic Hydrocarbons"],
  },

  // ── Ch.3 Some Analytical Techniques. 8pp — the smallest chapter in the book.
  //    ⚠ ZERO `Problem` labels (3 loose `Solution` hits, all prose — this
  //      chapter teaches SOLVENT EXTRACTION, so "solution" is a chemical term).
  //      Establish from the page whether it has worked examples at all.
  //    Exercise opens p07. Blocks: `1. Choose the correct option` ·
  //    `2. Answer the following` · `3. Label the diagram and explain the process`
  //    ⚠ Block 3 is a LABEL-THE-DIAGRAM block — the question needs the apparatus
  //      figure attached, and the answer is the labelling. A genuine figure case.
  "analytical-techniques-11-chem": {
    id: "analytical-techniques-11-chem",
    chapterName: "Some Analytical Techniques",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Some_Analytical_Techniques.pdf",
    pdf: chem11("03. Some Analytical Techniques.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Some Analytical Techniques (Balbharati Chemistry textbook)",
    subtopics: [
      "Purification of Solids",
      "Distillation",
      "Solvent Extraction",
      "Chromatographic Techniques",
    ],
  },

  // ── Ch.8 Elements of Group 1 and 2. 13pp. Worked examples 8.1-8.7 contiguous.
  //    Exercise opens p12. ⚠ The MCQ block is NUMBERED 5, not 1 — printed order
  //    is `1. Explain the following` · `2. Write balanced chemical equations…` ·
  //    `3. Answer the following questions` · `4. Name the following` ·
  //    `5. Choose the correct option.` Two trailing `Activity`-style blocks
  //    ("Collect the information…", "Find out the s block elements…") are
  //    open-ended and NOT ingested.
  "s-block-11-chem": {
    id: "s-block-11-chem",
    chapterName: "Elements of Group 1 and 2",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Elements_of_Group_1_and_2.pdf",
    pdf: chem11("08. Elements of Group 1 and 2.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Elements of Group 1 and 2 (Balbharati Chemistry textbook)",
    subtopics: [
      "Hydrogen",
      "Alkali Metals and Alkaline Earth Metals",
      "Some Important Compounds of s-Block Elements",
    ],
  },

  // ── Ch.9 Elements of Group 13, 14 and 15. 12pp. Exercise opens p11.
  //    ⚠ WORKED EXAMPLES ARE 9.1, 9.3, 9.4, 9.5, 9.6 — **9.2 IS MISSING** from
  //      the text layer, and there are 7 Solution labels against 5 Problem
  //      labels. Establish from the page whether the book skips 9.2 or the
  //      extractor drops its label; do not assume either.
  //    Blocks run 1-9 including `7. Draw the structure of the following` — a
  //    genuine structure block; judge linear-vs-figure per question.
  "p-block-11-chem": {
    id: "p-block-11-chem",
    chapterName: "Elements of Group 13, 14 and 15",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Elements_of_Group_13_14_and_15.pdf",
    pdf: chem11("09. Elements of Group 13, 14 and 15.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Elements of Group 13, 14 and 15 (Balbharati Chemistry textbook)",
    subtopics: [
      "Electronic Configuration of Groups 13, 14 and 15",
      "Trends in Atomic and Physical Properties",
      "Chemical Properties of the Elements",
      "Catenation",
      "Allotropy",
      "Molecular Structures of Important Compounds",
      "Chemistry of Notable Compounds",
    ],
  },

  // ── Ch.11 Adsorption and Colloids. 14pp. Exercise opens p13.
  //    ⚠ ZERO `Problem` labels against 3 line-start / 9 loose `Solution` hits —
  //      and this chapter is about COLLOIDAL SOLUTIONS, so most loose hits are
  //      the chemical term. Establish the worked-example labelling from the page.
  //    Blocks run 1-9, mostly `Explain` / `Distinguish between`.
  "adsorption-colloids-11-chem": {
    id: "adsorption-colloids-11-chem",
    chapterName: "Adsorption and Colloids",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Adsorption_and_Colloids.pdf",
    pdf: chem11("11. Adsorption and Colloids.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Adsorption and Colloids (Balbharati Chemistry textbook)",
    subtopics: [
      "Adsorption",
      "Types of Adsorption",
      "Factors Affecting Adsorption of Gases on Solids",
      "Adsorption Isotherm",
      "Applications of Adsorption",
      "Catalysis",
      "Adsorption Theory of Heterogeneous Catalysis",
      "Colloids",
    ],
  },

  // ── Ch.12 Chemical Equilibrium. 16pp. Worked examples 12.1-12.6 contiguous.
  //    Exercise opens p15 — only three blocks: `1. Choose the correct option` ·
  //    `2. Answer the following` · `3. Explain :`
  //    ⚠ The book misspells its own stems repeatedly here ("equlilibrium",
  //      "equlibrium", "concerntration"). Transcribe as printed and record them
  //      as publisher-report items; they change no answer.
  "chemical-equilibrium-11-chem": {
    id: "chemical-equilibrium-11-chem",
    chapterName: "Chemical Equilibrium",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Chemical_Equilibrium.pdf",
    pdf: chem11("12. Chemical Equilibrium.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Chemical Equilibrium (Balbharati Chemistry textbook)",
    subtopics: [
      "Equilibrium in Physical Processes",
      "Equilibrium in Chemical Processes",
      "Law of Mass Action and Equilibrium Constant",
      "Homogeneous and Heterogeneous Equilibria",
      "Characteristics of the Equilibrium Constant",
      "Applications of the Equilibrium Constant",
      "Le Chatelier's Principle",
      "Industrial Application: The Haber Process",
    ],
  },

  // ── Ch.16 Chemistry in Everyday Life. 10pp. Exercise opens p08 — one of the
  //    largest exercises relative to chapter size.
  //    One worked example, 16.1, standard label form (1 Problem / 1 Solution).
  //    ⚠ CORRECTED 2026-09-03, both halves of the original note were wrong:
  //      - The exercise has **ELEVEN** blocks, not the ten listed. `11. Answer
  //        the following` (2 questions) is printed on p09 and my text scan missed
  //        it — the seventh chapter in this lane where my block list was short.
  //        Block 10's printed heading is `Answer in one senetence` (book's typo).
  //      - "~1 keyed row" was a FALSE POSITIVE of the bare-parenthesis heuristic,
  //        the exact class the Redox note warns about: the only parentheticals are
  //        `(4.8 % w/v)`, which is STEM DATA in Ex Q.2 (E), and the date `(1908)`
  //        in prose. The real count is **0** and the gate cannot run here at all.
  //    ⚠ Two printed letter gaps, kept as the book prints them: block 10 runs
  //      A-G then I, J (H skipped), and Ex Q.11 (A)'s sub-items are a, c, d, e.
  //    Figure load is EIGHT, not the ~0 originally expected — block 3 prints a
  //    2-D structure per item and Ex Q.10 (J)'s structure IS the question.
  "everyday-chemistry-11-chem": {
    id: "everyday-chemistry-11-chem",
    chapterName: "Chemistry in Everyday Life",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Chemistry_in_Everyday_Life.pdf",
    pdf: chem11("16. Chemistry in Everyday Life.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Chemistry in Everyday Life (Balbharati Chemistry textbook)",
    subtopics: [
      "Basics of Food Chemistry",
      "Compounds with Medicinal Properties",
      "Cleansing Agents",
    ],
  },

  // ── Ch.6 Redox Reactions. 12pp. Worked examples 6.1-6.9, contiguous.
  //    Exercise opens p10, runs to p11. Blocks: `1. Choose the most correct
  //    option`, `2. Write the formula for the following`, `3. Answer the
  //    following questions`.
  //    ⚠ THE MCQ BLOCK'S ITEM LETTERS SKIP H — printed A,B,C,D,E,F,G,I,J,K.
  //      Keep the book's own numbering so the gap stays visible; do not close it
  //      up. (Std XI Physics Sound had the same defect at item vi.)
  //    ⚠ CORRECTED 2026-09-03: an earlier draft claimed "~8 keyed rows, all
  //      standard-electrode-potential values (E0 = 1.36 V)". THAT WAS A FALSE
  //      POSITIVE of my bare-parenthesis heuristic. Those `(E0 = 1.36 V)`
  //      parentheticals are DATA SUPPLIED IN THE STEM of `Ex Q.3 (I)`/`(J)` —
  //      the values the student is asked to compare — not printed answers.
  //      **This chapter prints NO inline answer anywhere** (an `Ans` scan over
  //      all 12 pages returns zero, and there is no bare-paren answer either),
  //      so the gate CANNOT run and all 36 answers are derived.
  //      General lesson for this lane: a parenthesised value inside a stem is
  //      question data, not a key. Only count it if it answers the question.
  //    Also corrected: the exercise has FIVE blocks, not the three named above —
  //    `4. Balance the reactions/equations :` and `5. Complete the following
  //    table :` are printed on p11.
  "redox-11-chem": {
    id: "redox-11-chem",
    chapterName: "Redox Reactions",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Redox_Reactions.pdf",
    pdf: chem11("06. Redox Reactions.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Redox Reactions (Balbharati Chemistry textbook)",
    subtopics: [
      "Oxidation Number",
      "Balancing of Redox Reactions",
      "Redox Reaction and Electrode Potential",
    ],
  },

  // ── Ch.10 States of Matter. 25pp — the largest Std XI Chemistry chapter.
  //    Exercise opens p22, runs to p24. Blocks: `1. Select and write the most
  //    appropriate answer`, `2. Answer in one sentence.`, then further blocks.
  //    ~26 candidate keyed rows — the second-best gate in Std XI after Ch.2.
  //    ⚠ EIGHT worked examples, and BOTH halves of the earlier note were wrong.
  //      "10.1 IS ABSENT" was a COLON artefact — the book prints `Problem: 10.1 :`
  //      and a `Problem\s+\d` scan cannot match it; the pink box is on p09, a
  //      Boyle's-law calculation giving 20 mL. (Three chapters book-wide are hit
  //      by this: here, XI Ch.13 and XII Ch.7.)
  //      The REAL defect is at the other end: **the book prints `Problem 10.5`
  //      TWICE** — the partial-pressure example and the water-Tc example — so the
  //      run is 10.1, 10.2, 10.3, 10.4, 10.5, 10.5, 10.6, 10.7 and ships as
  //      `Solved Ex.10.5` + `Solved Ex.10.5b`. That reconciles the "7 labels /
  //      6 unique" count exactly: 7 matched labels + 10.1 hidden by its colon,
  //      against 8 Solution labels.
  "states-of-matter-11-chem": {
    id: "states-of-matter-11-chem",
    chapterName: "States of Matter",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__States_of_Matter.pdf",
    pdf: chem11("10. States of Matter.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — States of Matter (Balbharati Chemistry textbook)",
    subtopics: [
      "Intermolecular Forces",
      "Characteristic Properties of Gases",
      "Gas Laws",
      "Ideal Gas Equation",
      "Kinetic Molecular Theory of Gases",
      "Liquefaction of Gases and Critical Constants",
      "Liquid State",
    ],
  },

  // ── Ch.13 Nuclear Chemistry and Radioactivity. 14pp. ~22 candidate keyed rows.
  //    Exercise opens p12, runs to p13. Blocks: `1. Choose correct option.`,
  //    `2. Explain`, `3. Answer the following questions`, `4. Solve the problems`.
  //    ⚠ RESOLVED 2026-09-03 — AND THE CAUSE IS A COLON. An earlier draft said
  //      this chapter prints ZERO `Problem` labels and that the `Solution` count
  //      was therefore PRIMARY. Both claims came from a probe artefact: the book
  //      prints **`Problem : 13.1 :`**, with a colon BEFORE the number, which a
  //      `Problem\s+\d` scan cannot match. The real count is EIGHT worked
  //      examples, 13.1-13.8, and the `Problem` and `Solution` counts reconcile
  //      exactly (8 and 8). The `Problem` anchor works fine once the colon is
  //      allowed for. This is the same failure as the shipped Electrostatics
  //      `Example : 8.1` case — when a label scan returns zero, try the colon
  //      form before concluding the labels are absent.
  //      SCOPE OF THAT CLAIM, corrected the same day: I first wrote that the
  //      colon form was "unique to this chapter, checked across the whole book".
  //      It was not — I had probed only six chapters and stated it as if it
  //      covered all 32. A proper sweep finds **THREE** affected:
  //        XI Ch.10 States of Matter (`Problem: 10.1 :` — hides ONE example)
  //        XI Ch.13 (this chapter, `Problem : 13.1 :` — hides ALL eight)
  //        XII Ch.7 Elements of Groups 16/17/18 (hides 7.8)
  //      XI Ch.3/11/15 and XII Ch.8/16 do return zero in BOTH forms, so those
  //      zero counts are real. The lesson twice over: a label scan returning
  //      zero is a hypothesis, and so is the SCOPE of any claim about it.
  //      Its `Problem : 13.1` box ends with a SECOND, unsolved prompt carrying no
  //      label and no printed solution — treated as an in-text practice prompt
  //      (the Activity-box rule) rather than given an invented ref.
  "nuclear-chemistry-11-chem": {
    id: "nuclear-chemistry-11-chem",
    chapterName: "Nuclear Chemistry and Radioactivity",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Nuclear_Chemistry.pdf",
    pdf: chem11("13. Nuclear Chemistry and Radioactivity.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Nuclear Chemistry and Radioactivity (Balbharati Chemistry textbook)",
    subtopics: [
      "Classification of Nuclides",
      "Nuclear Stability",
      "Radioactivity",
      "Radioactive Decay",
      "Modes of Decay",
      "Nuclear Reactions",
      "Applications of Radioisotopes",
    ],
  },

  // ── Ch.2 Introduction to Analytical Chemistry. 14pp.
  //    ⚠ THIS IS THE BEST-KEYED CHAPTER IN THE ENTIRE BOOK — ~46 candidate keyed
  //      rows, against a book-wide average of ~14% coverage. If the step-6 gate is
  //      ever going to earn its keep on Chemistry, it is here. Report the KEYED
  //      count precisely; it is the headline result for this chapter.
  //      Forms seen: `(Ans.: 249.5 g/mol)`, `(Ans. : 10.8 g)`, `(Ans.: Na2CO3)` —
  //      note the last is a FORMULA, not a number, so a numeric-only scan misses it.
  //
  //    MEASURED (0-based): worked examples run 2.1-2.18 CONTIGUOUSLY across
  //    p01-p09 (p01 4, p02, p03 2, p04 2, p05, p06 4, p07, p08 2, p09).
  //    ⚠ p01 carries FOUR `Problem` labels and NO `Solution` label at all — those
  //      four are significant-figures worked items whose working follows inline.
  //      Do not read the missing label as a missing solution.
  //    ⚠ p08 shows 3 line-start `Solution` labels against 8 loose hits: this
  //      chapter teaches CONCENTRATION OF SOLUTIONS, so "solution" is a chemical
  //      term in the prose. Anchor on `Problem N.M` only.
  //    Exercise opens p10 and runs to p13. Blocks: `1. Choose correct option`
  //    (A-L), `2. Answer the following questions` (A-J), `3. Solve the following
  //    questions` (A-D), `4. Solve the following problems` (A-J, spilling to p13).
  //    An atomic-mass preamble ("At. wt. : Ca = 40; C = 12; O = 16") is printed
  //    for the p13 numericals — it MUST go into `context` on every row that needs
  //    it, before commit.
  "analytical-chemistry-11-chem": {
    id: "analytical-chemistry-11-chem",
    chapterName: "Introduction to Analytical Chemistry",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Introduction_to_Analytical_Chemistry.pdf",
    pdf: chem11("02. Introduction to Analytical Chemistry.pdf"),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Introduction to Analytical Chemistry (Balbharati Chemistry textbook)",
    subtopics: [
      "Analysis",
      "Mathematical Operations and Error Analysis",
      "Determination of Molecular Formula",
      "Chemical Reactions and Stoichiometric Calculations",
      "Limiting Reagent",
      "Concentration of Solution",
      "Use of Graph in Analysis",
    ],
  },

  "basic-concepts-11-chem": {
    id: "basic-concepts-11-chem",
    chapterName: "Some Basic Concepts of Chemistry",
    subjectName: "Chemistry",
    sourceFile: "StateBoard_11_Chemistry__Some_Basic_Concepts.pdf",
    pdf: chem11("01. Some Basic Concepts of Chemistry.pdf"),
    derivedAnswers: true, // no ANSWERS section in either Chemistry volume
    note: "Maharashtra State Board (Class 11) — Some Basic Concepts of Chemistry (Balbharati Chemistry textbook)",
    subtopics: [
      "Nature of Matter and Its Classification",
      "Properties of Matter and Measurement",
      "Laws of Chemical Combination",
      "Avogadro Law and Dalton's Atomic Theory",
      "Atomic and Molecular Masses",
      "Mole Concept and Molar Mass",
      "Moles and Gases",
    ],
  },
  // ── BIOLOGY (added 2026-10-13) ── see the BIOLOGY comment above CHAPTERS.
  "living-world-11-bio": {
    id: "living-world-11-bio",
    chapterName: "Living World",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Living_World.pdf",
    pdf: BIO11,
    pages: bioPages(1, 5),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Living World (Balbharati Biology textbook)",
    subtopics: [
      "Basic Principles of Life",
      "Herbarium",
      "Botanical Gardens",
      "Museums",
      "Zoological Parks",
      "Biodiversity Parks",
      "Taxonomic Keys",
      "Conservation of Biodiversity",
    ],
  },
  "systematics-11-bio": {
    id: "systematics-11-bio",
    chapterName: "Systematics of Living Organisms",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Systematics_of_Living_Organisms.pdf",
    pdf: BIO11,
    pages: bioPages(6, 18),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Systematics of Living Organisms (Balbharati Biology textbook)",
    subtopics: [
      "Systematics and Classification",
      "Three Domains of Life",
      "Chemotaxonomy, Numerical Taxonomy and DNA Barcoding",
      "Cladogram and Phylogeny",
      "Taxonomic Categories and Hierarchy",
      "Nomenclature",
      "Five Kingdom Classification",
      "Kingdom Monera",
      "Kingdom Protista",
      "Kingdom Fungi",
      "Acellular Organisms",
    ],
  },
  "kingdom-plantae-11-bio": {
    id: "kingdom-plantae-11-bio",
    chapterName: "Kingdom Plantae",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Kingdom_Plantae.pdf",
    pdf: BIO11,
    pages: bioPages(19, 28),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Kingdom Plantae (Balbharati Biology textbook)",
    subtopics: [
      "Classification of Kingdom Plantae",
      "Algae",
      "Bryophytes",
      "Pteridophytes",
      "Gymnosperms",
      "Angiosperms",
      "Plant Life Cycles and Alternation of Generations",
    ],
  },
  "kingdom-animalia-11-bio": {
    id: "kingdom-animalia-11-bio",
    chapterName: "Kingdom Animalia",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Kingdom_Animalia.pdf",
    pdf: BIO11,
    pages: bioPages(29, 43),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Kingdom Animalia (Balbharati Biology textbook)",
    subtopics: [
      "Criteria for Animal Classification",
      "Animal Body Plan and Symmetry",
      "Porifera, Cnidaria and Ctenophora",
      "Platyhelminthes and Aschelminthes",
      "Annelida and Arthropoda",
      "Mollusca, Echinodermata and Hemichordata",
      "Chordata and Protochordates",
      "Cyclostomes, Pisces and Amphibia",
      "Reptilia, Aves and Mammalia",
    ],
  },
  "cell-structure-11-bio": {
    id: "cell-structure-11-bio",
    chapterName: "Cell Structure and Organization",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Cell_Structure_and_Organization.pdf",
    pdf: BIO11,
    pages: bioPages(44, 58),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Cell Structure and Organization (Balbharati Biology textbook)",
    subtopics: [
      "Cell Theory",
      "Prokaryotic and Eukaryotic Cells",
      "Cell Membrane and Cell Wall",
      "Endomembrane System",
      "Mitochondria and Plastids",
      "Ribosomes, Microbodies and Vacuoles",
      "Cytoskeleton, Cilia, Flagella and Centrioles",
      "Nucleus and Chromatin",
    ],
  },
  "biomolecules-11-bio": {
    id: "biomolecules-11-bio",
    chapterName: "Biomolecules",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Biomolecules.pdf",
    pdf: BIO11,
    pages: bioPages(59, 75),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Biomolecules (Balbharati Biology textbook)",
    subtopics: [
      "Biomolecules in the Cell",
      "Carbohydrates",
      "Lipids",
      "Proteins",
      "Nucleic Acids",
      "Properties and Nature of Enzymes",
      "Classification and Nomenclature of Enzymes",
    ],
  },
  "cell-division-11-bio": {
    id: "cell-division-11-bio",
    chapterName: "Cell Division",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Cell_Division.pdf",
    pdf: BIO11,
    pages: bioPages(76, 84),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Cell Division (Balbharati Biology textbook)",
    subtopics: [
      "Cell Cycle",
      "Amitosis",
      "Mitosis",
      "Significance of Mitosis",
      "Meiosis I",
      "Meiosis II",
      "Significance of Meiosis",
    ],
  },
  "plant-tissues-11-bio": {
    id: "plant-tissues-11-bio",
    chapterName: "Plant Tissues and Anatomy",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Plant_Tissues_and_Anatomy.pdf",
    pdf: BIO11,
    pages: bioPages(85, 96),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Plant Tissues and Anatomy (Balbharati Biology textbook)",
    subtopics: [
      "Meristematic Tissue",
      "Permanent Tissue",
      "Tissue Systems",
      "Anatomy of Root, Stem and Leaf",
      "Secondary Growth",
      "Wood",
      "Cork Cambium",
    ],
  },
  "morphology-11-bio": {
    id: "morphology-11-bio",
    chapterName: "Morphology of Flowering Plants",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Morphology_of_Flowering_Plants.pdf",
    pdf: BIO11,
    pages: bioPages(97, 115),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Morphology of Flowering Plants (Balbharati Biology textbook)",
    subtopics: [
      "Angiosperm Classification",
      "Root and its Modifications",
      "Stem and its Modifications",
      "Leaf and its Modifications",
      "Inflorescence",
      "Flower",
      "Fruit",
      "Seed",
      "Study of Some Important Families",
    ],
  },
  "animal-tissue-11-bio": {
    id: "animal-tissue-11-bio",
    chapterName: "Animal Tissue",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Animal_Tissue.pdf",
    pdf: BIO11,
    pages: bioPages(116, 126),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Animal Tissue (Balbharati Biology textbook)",
    subtopics: [
      "Histology and Types of Tissues",
      "Epithelial Tissue",
      "Connective Tissue",
      "Muscular Tissue",
      "Nervous Tissue",
    ],
  },
  "cockroach-11-bio": {
    id: "cockroach-11-bio",
    chapterName: "Study of Animal Type: Cockroach",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Study_of_Animal_Type_Cockroach.pdf",
    pdf: BIO11,
    pages: bioPages(127, 137),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Study of Animal Type: Cockroach (Balbharati Biology textbook)",
    subtopics: [
      "Habit, Habitat and Systematic Position",
      "External Morphology",
      "Body Cavity",
      "Digestive System",
      "Circulatory System",
      "Respiratory System",
      "Excretory System",
      "Nervous System and Sense Organs",
      "Reproductive System",
      "Interactions with Mankind",
    ],
  },
  "photosynthesis-11-bio": {
    id: "photosynthesis-11-bio",
    chapterName: "Photosynthesis",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Photosynthesis.pdf",
    pdf: BIO11,
    pages: bioPages(138, 150),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Photosynthesis (Balbharati Biology textbook)",
    subtopics: [
      "Chloroplast",
      "Nature of Light",
      "Mechanism of Photosynthesis",
      "Light Reaction",
      "Photophosphorylation",
      "Dark Reaction",
      "Photorespiration",
      "C4 Pathway",
      "Crassulacean Acid Metabolism",
      "Factors Affecting Photosynthesis",
    ],
  },
  "respiration-11-bio": {
    id: "respiration-11-bio",
    chapterName: "Respiration and Energy Transfer",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Respiration_and_Energy_Transfer.pdf",
    pdf: BIO11,
    pages: bioPages(151, 160),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Respiration and Energy Transfer (Balbharati Biology textbook)",
    subtopics: [
      "Formation of ATP",
      "Anaerobic Respiration and Fermentation",
      "Glycolysis",
      "Krebs Cycle",
      "Electron Transport System",
      "Utility of Stepwise Oxidation",
    ],
  },
  "human-nutrition-11-bio": {
    id: "human-nutrition-11-bio",
    chapterName: "Human Nutrition",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Human_Nutrition.pdf",
    pdf: BIO11,
    pages: bioPages(161, 173),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Human Nutrition (Balbharati Biology textbook)",
    subtopics: [
      "Human Digestive System",
      "Histology of Alimentary Canal",
      "Digestive Glands",
      "Physiology of Digestion",
      "Absorption, Assimilation and Egestion",
      "Nutritional and Digestive Disorders",
    ],
  },
  "excretion-11-bio": {
    id: "excretion-11-bio",
    chapterName: "Excretion and Osmoregulation",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Excretion_and_Osmoregulation.pdf",
    pdf: BIO11,
    pages: bioPages(174, 192),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Excretion and Osmoregulation (Balbharati Biology textbook)",
    subtopics: [
      "Excretion and Excretory Products",
      "Osmoregulation",
      "Human Excretory System",
      "Urine Formation",
      "Concentration of Urine",
      "Composition of Urine",
      "Role of Other Organs in Excretion",
      "Disorders and Diseases of the Excretory System",
    ],
  },
  "skeleton-movement-11-bio": {
    id: "skeleton-movement-11-bio",
    chapterName: "Skeleton and Movement",
    subjectName: "Biology",
    sourceFile: "StateBoard_11_Biology__Skeleton_and_Movement.pdf",
    pdf: BIO11,
    pages: bioPages(193, 214),
    derivedAnswers: true,
    note: "Maharashtra State Board (Class 11) — Skeleton and Movement (Balbharati Biology textbook)",
    subtopics: [
      "Movement and Locomotion",
      "Structure of Skeletal Muscle",
      "Muscle Contraction and Relaxation",
      "Properties of Muscles",
      "Skeletal System",
      "Axial and Appendicular Skeleton",
      "Joints",
      "Disorders of Muscles and Bones",
    ],
  }
};

export const questionsJsonPath = (id: string) => join(DATA, `${id}.questions.json`);

export function requireChapter(id: string | undefined): Chapter {
  if (!id || !CHAPTERS[id]) {
    throw new Error(`unknown chapter "${id}". Known: ${Object.keys(CHAPTERS).join(", ")}`);
  }
  return CHAPTERS[id];
}
