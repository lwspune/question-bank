// Shared config for the UPSC CSE (Preliminary) PYQ ingestion pipeline.
//
// SOURCE: scanned UPSC Civil Services (Preliminary) test booklets. TWO papers,
// both objective, both sat on the same day:
//
//   Paper I  "General Studies"  — 100 items / 200 marks / 2 hours / one-third
//                                 negative  (+2.0 correct, -0.667 wrong)
//   Paper II "CSAT"             —  80 items / 200 marks / 2 hours / one-third
//                                 negative  (+2.5 correct, -0.833 wrong)
//
// Paper II is QUALIFYING at 33% (66 of 200); its marks do not count toward the
// Prelims merit list. That is a scoring-surface fact, recorded here so that
// whoever builds a /mock for it reports "qualified / not qualified" rather than
// a rank-relevant score. Paper II's scheme is byte-identical to NDA Mathematics
// (+2.5 / -0.83), which src/lib/mocks/blueprints.ts already models.
//
// 22 booklets on disk: BOTH papers for EVERY year 2016-2026, no gaps.
//
// THE BOOKLETS CARRY NO KEY — their tail pages are questions or rough work, and
// neither source folder had one. That is why the 2025 pilot DERIVED every answer
// via two independent blind passes.
//
// BUT OFFICIAL KEYS EXIST, and that was established after the pilot shipped.
// UPSC publishes them separately on upsc.gov.in, after a cycle closes (2023's
// landed 2024-05-09, about a year after the exam), and FROM THE 2026 CYCLE
// ONWARD as a provisional key shortly after the exam. Eight are on disk; see
// fetch-keys.ts, which also records the trap that makes downloading them look
// like it worked when it did not.
//
// So there are TWO answer regimes, and which one a paper is in decides its cost
// and its quality:
//
//   KEY AVAILABLE  — ONE blind derivation pass for the WORKING (the key supplies
//                    no reasoning, and a correct answer with no working is a
//                    defect this bank has shipped before), then keycheck.ts takes
//                    the LETTER from the key. Half the derivation cost, and it
//                    yields a REAL accuracy against ground truth rather than an
//                    agreement rate. It also catches the mis-slotted-option class
//                    that a blind pass structurally cannot.
//   NO KEY YET     — the pilot's regime: two blind passes + crosstab.ts. Treat
//                    its agreement rate as a floor on quality, never an accuracy.
//
// TWO SOURCE GENERATIONS, and the difference is load-bearing:
//
//   - `CSE_P1_2016` … `CSE_P1_2025` are prep-house extracts of the genuine UPSC
//     booklet with the HINDI PAGES REMOVED — English only, 18-22 pages. Printed
//     page numbers survive and jump by two (3, 5, 7 …), which is the evidence
//     they are faithful scans of the English versos rather than retyped
//     compilations.
//   - EVERY Paper II file, and `QP_CSP_2026_..._PAPER-I_...`, are RAW UPSC
//     booklets: 40-56 pages, HINDI AND ENGLISH ALTERNATING, plus rough-work
//     pages and a back cover.
//
// THE INTERLEAVE RULE, verified on the 2025 Paper II and the 2026 Paper I:
// Hindi comes FIRST and carries the same item numbers as the English page that
// follows it. So in a raw booklet ENGLISH IS AT EVEN 0-BASED INDICES FROM 2, and
// the printed page label is index+1. Rendering one blind would feed a
// transcription agent ~half Devanagari.
//
// TWO PAPER SHAPES, and they are not the same pipeline problem:
//
//   Paper I is the scripts/cds-gs shape — 100 standalone MCQs with the nine
//   subjects INTERLEAVED page to page (a single page runs Polity, then Economy,
//   then History), so `subject`/`chapter` is a PER-QUESTION decision, hard-
//   validated against CATALOG. There is no block structure to exploit.
//
//   Paper II is the scripts/cds shape — its whole structure is `Directions for
//   the following N items:` blocks over SHARED PASSAGES, and they NEST: one
//   directions block over 4 items can contain TWO passages, each governing 2 of
//   them. So `context` must carry the passage that actually governs THAT item,
//   never the whole block. That mapping is a PRE-PASS, done before transcription.
//
// ONE pipeline serves both, parameterised by `paper`. They share the booklet
// format, the interleave rule, the absent key, the dual-blind derivation and the
// commit path; only context handling differs, and that is a per-question field.
// Forking would mean applying every future fix twice — this repo already has a
// live instance of that drift (see CLAUDE.md, the NCERT Class-11 entry).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// LWS Pune org + admin (same as the sibling CDS / JEE / practice pipelines).
export const ORG_ID = "5d528776-1263-4d77-bc12-f2836fd6073f";
export const CREATED_BY = "28528215-c968-40bf-abac-acdc19cc306f";
/** `UPSC CSE (Prelims)`, created by seed-exam.ts on 2026-08-27. */
export const EXAM_ID = "62749b2e-ad55-42c2-9ab5-cfcd55d908bb";

export const P1_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\UPSC\\Paper_1\\PYQPs";
export const P2_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\UPSC\\Paper-2";

/**
 * Official UPSC answer keys, alongside the booklets rather than in the repo —
 * they are 0.1-15 MB scans and `fetch-keys.ts` re-downloads them.
 *
 * THE KEYS EXIST, which was not known when this pipeline was designed. Every
 * answer in the 2025 pilot was DERIVED because the booklets carry none and the
 * source folder had none. UPSC publishes them separately, after the full cycle
 * closes (2023's landed 2024-05-09) — and from the 2026 cycle onward, a
 * PROVISIONAL key shortly after the exam.
 *
 * Each key PDF is FOUR pages, one per booklet series A/B/C/D, each a plain
 * `Q.No -> Key` grid. Every booklet we hold is SERIES A, so page 0 is the one
 * that matters. They also record dropped questions: the 2023 Paper-I key reads
 * "No. of Questions Dropped: 1 / taken for Scoring: 99" and keys Q34 as `X`,
 * which is exactly the `grace` flag src/lib/mocks/ already models.
 */
export const KEY_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\UPSC\\AnswerKeys";

/**
 * Papers whose key on disk is PROVISIONAL, not final.
 *
 * UPSC published the 2026 keys on 2026-05-27, three days after the exam, with an
 * objection window that closed 2026-05-31 — the first time it has released a key
 * before the cycle closed. Every OTHER key in this corpus is final and
 * post-cycle, so an answer verified against one of these rests on WEAKER
 * evidence than the rest of the bank, and that difference has to travel with the
 * ROW rather than live only in a comment.
 *
 * Consumers: `commit.ts` stamps a `pyq_note` clause on every row of such a
 * paper, and `keycheck.ts` labels its accuracy PROVISIONAL rather than official.
 *
 * WHEN UPSC PUBLISHES THE FINAL 2026 KEY: swap the URL in `fetch-keys.ts`,
 * re-run keycheck, drop the paper from this set, and treat any answer that moves
 * as a real correction — not a re-derivation.
 *
 * Deliberately HERE and not in `fetch-keys.ts`, which calls main() at module
 * level: importing a constant out of that file runs the downloader as a side
 * effect. That is not hypothetical — it happened on the first attempt.
 */
export const PROVISIONAL_KEYS = new Set<string>(["2026-p1", "2026-p2"]);

/** Page index of Series A inside a key PDF. Our booklets are all Series A. */
export const KEY_SERIES_A_PAGE = 0;

export const OUT = join(__dirname, "out"); // gitignored: rendered PNGs, blind packets
export const DATA = join(__dirname, "data"); // committed: transcriptions
export const DERIVED = join(__dirname, "derived"); // committed: the two blind passes

export type PaperNumber = 1 | 2;

/** Per-paper exam pattern. Asserted at commit — a short paper is a finding. */
export const PATTERN: Record<PaperNumber, {
  questions: number;
  marks: number;
  minutes: number;
  marksPerCorrect: number;
  penaltyPerWrong: number;
  qualifying: boolean;
}> = {
  1: { questions: 100, marks: 200, minutes: 120, marksPerCorrect: 2, penaltyPerWrong: 2 / 3, qualifying: false },
  2: { questions: 80, marks: 200, minutes: 120, marksPerCorrect: 2.5, penaltyPerWrong: 2.5 / 3, qualifying: true },
};

export type Paper = {
  id: string; // slug; also the data/<id>.* prefix
  paper: PaperNumber;
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup / rollback key)
  pdf: string; // absolute path to the booklet PDF
  pyqYear: number;
  pyqNote: string;
  /**
   * 0-based PDF page indices carrying ENGLISH questions, in reading order.
   *
   * REQUIRED and EXPLICIT for every paper — never inferred. An EMPTY array means
   * "the page pre-pass has not been done", and `requirePaper` refuses it. That is
   * deliberate: a silently-wrong page list costs a whole transcription pass, and
   * page counts vary (18-56) even within one generation, so there is no rule
   * safe enough to default to.
   *
   * For a raw bilingual booklet this is the even indices from 2 (see the header).
   * For a Hindi-stripped extract it is every page after the cover, minus any
   * trailing rough-work pages.
   */
  englishPages: number[];
  /** Effective scan resolution, measured. Below ~150 DPI transcription degrades. */
  dpi: number;
};

const p1 = (
  year: number,
  file: string,
  englishPages: number[],
  dpi: number
): Paper => ({
  id: `${year}-p1`,
  paper: 1,
  sourceFile: file,
  pdf: join(P1_ROOT, file),
  pyqYear: year,
  pyqNote: `UPSC CSE (Prelims) ${year} - General Studies Paper I`,
  englishPages,
  dpi,
});

const p2 = (
  year: number,
  file: string,
  englishPages: number[],
  dpi: number
): Paper => ({
  id: `${year}-p2`,
  paper: 2,
  sourceFile: file,
  pdf: join(P2_ROOT, file),
  pyqYear: year,
  pyqNote: `UPSC CSE (Prelims) ${year} - CSAT Paper II`,
  englishPages,
  dpi,
});

/** Even 0-based indices `from`..`to` — the English pages of a raw bilingual booklet. */
const evens = (from: number, to: number): number[] => {
  const out: number[] = [];
  for (let i = from; i <= to; i += 2) out.push(i);
  return out;
};

/** Consecutive indices `from`..`to` — the content pages of a Hindi-stripped extract. */
const range = (from: number, to: number): number[] => {
  const out: number[] = [];
  for (let i = from; i <= to; i++) out.push(i);
  return out;
};

// NOTE the source filenames are wildly inconsistent between years — UPSC's own
// downloads, prep-house reprints, and three files that carry no year at all
// ("GENERAL STUDIES PAPER II.pdf" is 2022, "GENERAL_STUDIES_PAPER-II.pdf" is
// 2016, "csp-p2.pdf" is 2019 — each identified from its cover stamp). They are
// reproduced VERBATIM because `sourceFile` is the dedup + rollback key. Do not
// tidy these.
//
// `englishPages: []` = the page pre-pass has not been done for that paper yet.
export const PAPERS: Record<string, Paper> = {
  // --- pilot pair: CSE 2025, both papers, both ~300 DPI -------------------
  // P1 2025: 22 pages, Hindi already stripped. i0 is the cover; i1-i21 are the
  // 21 English content pages (printed 3, 5 … 43) carrying items 1-100.
  "2025-p1": p1(2025, "CSE_P1_2025.pdf", range(1, 21), 300),
  // P2 2025: 48 pages, raw bilingual. English at even indices 2-42 (printed 3-A
  // … 43-A) carrying items 1-80. i44/i46 are rough work, i47 the back cover.
  "2025-p2": p2(2025, "QP-CSP-25-GENERAL-STUDIES-PAPER-II-26052025.pdf", evens(2, 42), 300),

  // --- Paper I, remaining years (pre-pass not done) -----------------------
  "2026-p1": p1(2026, "QP_CSP_2026_GENERAL_STUDIES_PAPER-I_25052026.pdf", evens(2, 50), 301), // raw bilingual, 56pp
  "2024-p1": p1(2024, "CSE_P1_2024.pdf", range(1, 21), 299),
  "2023-p1": p1(2023, "CSE_P1_2023.pdf", range(1, 21), 152), // the ONLY booklet of the 22 with an OCR text layer
  "2022-p1": p1(2022, "CSE_P1_2022.pdf", range(1, 21), 149),
  "2021-p1": p1(2021, "CSE_P1_2021.pdf", range(1, 21), 298),
  "2020-p1": p1(2020, "CSE_P1_2020.pdf", range(1, 21), 200),
  "2019-p1": p1(2019, "CSE_P1_2019.pdf", range(1, 21), 198),
  "2018-p1": p1(2018, "CSE_P1_2018.pdf", range(1, 21), 150), // strip-scanned
  "2017-p1": p1(2017, "CSE_P1_2017.pdf", range(1, 17), 150), // strip-scanned
  // 2016 IS OUT OF SCOPE (decision 2026-08-29) — kept here so its page range and
  // filename are not lost, NOT as a backlog item. Its answer key could not be
  // located and this corpus does not ingest a paper without one; see the header
  // of `fetch-keys.ts` for what was probed and why a derived-only 2016 would be
  // worse than no 2016.
  "2016-p1": p1(2016, "CSE_P1_2016.pdf", range(1, 18), 150), // strip-scanned

  // --- Paper II, remaining years (pre-pass not done) ----------------------
  // All raw bilingual booklets.
  "2026-p2": p2(2026, "QP_CSP_2026_GENERAL_STUDIES_PAPER-II_25052026.pdf", evens(2, 42), 300),
  "2024-p2": p2(2024, "QP-CSP-24-GENERAL-STUDIES-PAPER-II-180624.pdf", evens(2, 42), 299),
  "2023-p2": p2(2023, "QP_CS_Pre_Exam_2023_GENERAL_STUDIES_PAPER_II_280523.pdf", evens(2, 42), 300),
  // classify-pages.py flagged p32 as a COVER (gutter 0.063 vs a 0.060 threshold).
  // Checked on the page: it is a question page (Q59 plus a Directions block) whose
  // tight italic block narrows the gutter. Included deliberately.
  "2022-p2": p2(2022, "GENERAL STUDIES PAPER II.pdf", evens(2, 42), 150),
  // P2 2021 CARRIES THE CORPUS'S ONLY DUAL KEY, and it is stored as a lie we
  // cannot currently avoid. On the official Series-A page, Q39's printed letter
  // is struck out by hand and replaced with "C or D", corroborated by a
  // handwritten footnote at the foot of the page. UPSC accepted BOTH answers --
  // a grace item, NOT a withdrawal: the same header reads "No. of items
  // dropped- NIL" and "No. of items taken for scoring- 80".
  //
  // `parseOfficialKey` accepts only A-D or X, so `2021-p2.key.json` stores "X".
  // That is the only value that does not fabricate an answer, and it correctly
  // makes keycheck EXCLUDE Q39 instead of scoring a derivation against a
  // two-answer key. But X means DROPPED, which Q39 is not, so:
  //   - do NOT "fix" that X into a letter. Picking one of C/D marks every
  //     student who gave the other one wrong.
  //   - do NOT read key.dropped.length as this paper's drop count. It is 0.
  //   - the paper therefore commits 79 rows, not 80, and Q39 is absent from
  //     the bank rather than present with a single asserted answer.
  // If a dual/grace marker is ever added to the key format, this is its first
  // real case; `src/lib/mocks` already models exactly this as `grace`.
  "2021-p2": p2(2021, "QP-CSP-21-GeneralStudiesPaper-II-121021.pdf", evens(2, 42), 301),
  // P2 2020: the page detector reports 23 English pages, two of which (29, 33)
  // are ODD and break the booklet's alternation. Both were opened and are HINDI:
  // their right-hand items are a letter-analogy string and bare numeric options,
  // so the page carries too little Devanagari for the shirorekha signal to fire
  // (p33 scored p95run=8, inside the English range of 6-8). Confirmed by finding
  // items 56-60 printed in Hindi on p33 and in English on p34. The real run is
  // the clean even sequence, same as every other Paper II.
  "2020-p2": p2(2020, "CSP_2020_GS_Paper-2.pdf", evens(2, 42), 200),
  // P2 2019: 21 English pages, evens 2..42 — and BOTH ends of that were got
  // wrong first. The detector calls index 2 a COVER, so this was set to
  // evens(4, 42) and would have LOST ITEMS 1-3 entirely; a transcription agent
  // caught it only because its band was supposed to open at item 1. Page 14 is
  // the same failure inside the run (items 22-25) that
  // the detector dropped: its script signal reads 8, squarely English, but the
  // page prints a vertical rule with the columns tight against it, so the
  // GUTTER test called it single-column. Verified by reading it. That is the
  // failure `parity_gaps` now flags, and it is the dangerous direction — an
  // excluded page loses ~5 items in silence.
  "2019-p2": p2(2019, "csp-p2.pdf", evens(2, 42), 200),
  "2018-p2": p2(2018, "QP-CSP-18-GS-II-C.pdf", evens(2, 42), 150), // strip-scanned
  // P2 2017: runs to 44, not 42 like every other Paper II — 22 English pages.
  // Page 43 is HINDI despite scoring in the English range: items 77-80 are
  // almost pure numerals (two-digit-number puzzles, options 1/2/3/4 and
  // 262/342/360/450) with barely any Devanagari for the shirorekha signal to
  // catch. Same failure as 2020-p2 p29/p33; caught by `parity_outliers`.
  "2017-p2": p2(2017, "CSP-17-GS_PAPER-II-C.pdf", evens(2, 44), 150), // strip-scanned
  // OUT OF SCOPE (decision 2026-08-29), and doubly so: no answer key could be
  // located, AND this scan is ~72 DPI, 40 pages of 594x90 strips — dense
  // two-column text at that resolution may simply not be transcribable. The
  // empty `englishPages` makes `requirePaper` refuse it anyway, so nothing can
  // ingest this by accident. Measure the scan before promising it, and find the
  // key before measuring.
  "2016-p2": p2(2016, "GENERAL_STUDIES_PAPER-II.pdf", [], 72),
};

/**
 * Look a paper up WITHOUT requiring its page pre-pass.
 *
 * `requirePaper` refuses a paper whose `englishPages` is empty, which is right
 * for anything that reads booklet pages — but the answer-key scripts never do,
 * and blocking them on an unrelated precondition would mean filling in a page
 * map before you are allowed to download a key.
 */
export function paperById(id: string | undefined): Paper {
  if (!id || !PAPERS[id]) {
    throw new Error(`unknown paper "${id}". Known: ${Object.keys(PAPERS).join(", ")}`);
  }
  return PAPERS[id];
}

export function requirePaper(id: string | undefined): Paper {
  const paper = paperById(id);
  if (paper.englishPages.length === 0) {
    throw new Error(
      `paper "${id}" has no englishPages — the page pre-pass has not been done.\n` +
        `Rendering it blind would feed Hindi pages to a transcription agent. Fill in\n` +
        `config.ts first (raw bilingual booklets: even 0-based indices from 2).`
    );
  }
  return paper;
}

export const pattern = (paper: Paper) => PATTERN[paper.paper];

/**
 * subject -> chapter -> subtopic[]. Generated ONCE by seed-catalog.py from the
 * LWS syllabus .docx files (six Paper-1 subjects) merged with catalog-authored.json
 * (three more Paper-1 subjects + all five CSAT subjects), and COMMITTED. From
 * then on THIS FILE is the source of truth and is edited BY HAND.
 *
 * `subject` and `chapter` are hard-validated at merge because the DB will not do
 * it for us: `commitStaged` refuses an unknown SUBJECT but AUTO-CREATES an
 * unknown chapter or subtopic, which is exactly how a taxonomy fragments — one
 * agent's "Modern Indian History" silently becomes a second chapter beside
 * "Modern India and the Freedom Struggle" and splits the corpus in two.
 *
 * Chapters and subtopics are deliberately NOT pre-created in the DB. They come
 * into existence only when a question lands in them, so the taxonomy never fills
 * with empty chapters that a /browse filter would offer and then return nothing for.
 */
export type Catalog = Record<string, Record<string, string[]>>;

let _catalog: Catalog | null = null;
export function catalog(): Catalog {
  if (!_catalog) _catalog = JSON.parse(readFileSync(join(__dirname, "catalog.json"), "utf8"));
  return _catalog!;
}

export const SUBJECTS = () => Object.keys(catalog());

/**
 * Which subjects a given paper may use. Paper I and Paper II share one exam and
 * one catalog but test disjoint things: a CSAT item is never "Polity", and a GS
 * item is never "Basic Numeracy". Validating per-paper turns a mis-scoped
 * classification into a merge-time error rather than a silently misfiled question.
 */
export const P2_SUBJECTS = [
  "Comprehension",
  "Logical Reasoning and Analytical Ability",
  "General Mental Ability",
  "Basic Numeracy",
  "Data Interpretation and Data Sufficiency",
] as const;

export function subjectsFor(paper: PaperNumber): string[] {
  const all = SUBJECTS();
  const p2 = new Set<string>(P2_SUBJECTS);
  return paper === 2 ? all.filter((s) => p2.has(s)) : all.filter((s) => !p2.has(s));
}

export const dataPath = (id: string, kind: string) => join(DATA, `${id}.${kind}.json`);

/** Where `fetch-keys.ts` puts a paper's official key PDF. */
export const keyPath = (id: string) => {
  const p = PAPERS[id];
  if (!p) throw new Error(`unknown paper "${id}"`);
  return join(KEY_ROOT, `AnsKey-CSP-${p.pyqYear}-Paper-${p.paper}.pdf`);
};

/**
 * The `pyq_note` stamped on every row of a paper.
 *
 * For a paper whose key is PROVISIONAL, the note SAYS SO. Every other answer in
 * this corpus is verified against a final, post-cycle UPSC key; 2026's rests on
 * a key published three days after the exam, before its objection window had
 * even closed. That is weaker evidence, and a row that does not announce it
 * reads exactly like one that does not need to — the same failure the CDS-GK
 * corpus has to guard against with its derived-answer clause.
 *
 * Deliberately part of the ROW, not just a comment in config: `fetch-keys.ts`
 * and this file can both be read by a maintainer, but neither travels with a
 * question into a paper, an export, or a later audit.
 */
export function pyqNoteFor(paper: Paper): string {
  if (!PROVISIONAL_KEYS.has(paper.id)) return paper.pyqNote;
  return (
    `${paper.pyqNote}. Answer verified against UPSC's PROVISIONAL answer key ` +
    `(released 2026-05-27, objection window closed 2026-05-31), NOT the final ` +
    `post-cycle key used for every other year in this corpus. Supersede when ` +
    `the final key is published.`
  );
}

/**
 * A key `X` that is NOT a withdrawal: 2021-p2 Q39's dual key ("C or D", see its
 * PAPERS entry). UPSC scored it, so it is neither loaded nor graced.
 */
export const NOT_WITHDRAWN: Record<string, number[]> = { "2021-p2": [39] };

/** Items UPSC WITHDREW from a paper — its key's `X` entries, minus NOT_WITHDRAWN. */
export function withdrawnFor(id: string): number[] {
  // 2016 is in PAPERS but out of scope: it has no key (README), so nothing to read.
  if (!existsSync(dataPath(id, "key"))) return [];
  const key = JSON.parse(readFileSync(dataPath(id, "key"), "utf8")) as Record<string, string>;
  const skip = new Set(NOT_WITHDRAWN[id] ?? []);
  return Object.entries(key)
    .filter(([n, v]) => /^\d+$/.test(n) && String(v).toUpperCase() === "X" && !skip.has(Number(n)))
    .map(([n]) => Number(n))
    .sort((a, b) => a - b);
}
