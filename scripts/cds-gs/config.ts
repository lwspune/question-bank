// Shared config for the CDS General Knowledge (GS) PYQ ingestion pipeline.
//
// SOURCE: scanned CDS "General Knowledge" test booklets, 120 items / 100 marks /
// 2 hours / one-third negative. 19 sittings on disk, 2016-II … 2026-I (2016-I and
// 2017-I are absent from the source folder, not skipped).
//
// TWO SOURCE GENERATIONS, and the difference is load-bearing:
//   - 18 papers (2016-II … 2025-II) are prep-house reprints of the genuine UPSC
//     booklet with the HINDI PAGES REMOVED — English only, ~18-23 pages. The
//     booklet codes and printed page numbers are intact, so these are faithful
//     scans, not retyped compilations.
//   - `2026-1` is the RAW UPSC booklet: 48 pages, HINDI AND ENGLISH ALTERNATING,
//     plus rough-work pages. It needs a page-selection pre-pass; `englishPages`
//     records the answer once someone has done it. Rendering it blind would feed
//     ~half Devanagari pages to a transcription agent.
//
// NO ANSWER KEY EXISTS — FOR NINETEEN OF THE TWENTY PAPERS. Not in those
// booklets (their tail pages are questions or rough work), not in the source
// folder, and — unlike the CDS English paper — not recoverable from our own NDA
// bank either: UPSC reuses English items across NDA and CDS but does not appear
// to reuse GK items (probed 2026-08-27, five distinctive stems, zero matches).
// So every answer in those nineteen is DERIVED, by two independent blind passes,
// and carries that provenance in `solution`.
//
// `2026-2` IS THE EXCEPTION, and it changes what this pipeline can prove. UPSC
// published a provisional key for the 2026-II sitting two days after the exam,
// so for the first time a GK derivation here can be checked against something
// outside itself. That key is NOT an input to commit.ts and must never become
// one: it is read only by parse/score tooling, and only AFTER the blind
// derivation is written and committed, because the measurement is the point.
// See `answerKey` below and README.md.
//
// NO SECTIONS. Unlike the sibling CDS English pipeline — whose whole shape is
// driven by `Directions:` blocks, shared passages and underlines — a GK paper is
// 120 standalone MCQs with subjects INTERLEAVED throughout (a single page can run
// chemistry, then history, then current affairs). There is no block structure to
// exploit, so `subject`/`chapter` is a PER-QUESTION decision, hard-validated
// against CATALOG below. That is the `mh-ssc-10` shape, not the `cds` one.
import { readFileSync } from "node:fs";
import { join } from "node:path";

// LWS Pune org + admin (same as the sibling CDS English / practice / JEE pipelines).
export const ORG_ID = "5d528776-1263-4d77-bc12-f2836fd6073f";
export const CREATED_BY = "28528215-c968-40bf-abac-acdc19cc306f";
export const EXAM_ID = "07700c16-a2e3-4101-9f25-4c7956dd4882"; // CDS

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\AFCAT_CDS\\PYQPs\\03. GS";
export const OUT = join(__dirname, "out"); // gitignored: rendered PNGs
export const DATA = join(__dirname, "data"); // committed: per-band transcription + derivations

/** Every question in the paper. Asserted at commit — a short paper is a finding. */
export const QUESTIONS_PER_PAPER = 120;

export type Paper = {
  id: string; // slug; also the data/<id>.* prefix
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup / rollback key)
  pdf: string; // absolute path to the booklet PDF
  pyqYear: number;
  pyqNote: string;
  /**
   * 0-based PDF page indices carrying ENGLISH questions. Omitted where the whole
   * booklet is English and only the cover is skipped (the 18 reprints). REQUIRED
   * for 2026-1, whose pages alternate Hindi/English — see the header note.
   */
  englishPages?: number[];
  /**
   * Absolute path to UPSC's published provisional answer key, where one exists.
   * Only `2026-2` has one. Read by score.ts ALONE — never by commit.ts, and
   * never before the blind derivation is committed. The ordering is the control.
   */
  answerKey?: string;
  /**
   * The booklet's printed test-series letter, read off its OWN cover. REQUIRED
   * wherever `answerKey` is set: the key carries one page per series and UPSC
   * shuffles question order between them, so the wrong page yields a key that is
   * well-formed, ~75% wrong, and reads as a collapsed derivation rather than as
   * the wrong page.
   */
  series?: "A" | "B" | "C" | "D";
};

const p = (
  id: string,
  file: string,
  pyqYear: number,
  sitting: "I" | "II",
  englishPages?: number[]
): Paper => ({
  id,
  sourceFile: file,
  pdf: join(SOURCE_ROOT, file),
  pyqYear,
  pyqNote: `CDS (${sitting}) ${pyqYear} — General Knowledge`,
  ...(englishPages ? { englishPages } : {}),
});

// NOTE the source filenames are inconsistent ("2023 I" vs "2023II" vs "2024I") —
// they are reproduced VERBATIM because `sourceFile` is the dedup + rollback key.
// `CDS GK 2016.pdf` carries no sitting in its name; its cover is stamped
// "CDS Exam(II):2016", so it is the SECOND sitting. Do not "tidy" these.
export const PAPERS: Record<string, Paper> = {
  // PRE-PASS DONE 2026-09-20. English question pages are the EVEN indices 2..50.
  //
  // The second raw UPSC booklet in the corpus, and it follows 2026-1's structure
  // exactly: 56 pages, no text layer at all (0 extractable characters), so the
  // split was read off rendered images rather than detected by counting
  // Devanagari. HINDI page then ENGLISH page of the SAME questions — p01 carries
  // Q1/Q3 in Hindi and p02 carries Q1/Q3 in English — so reading consecutive
  // pages looks like the numbering jumps backwards. That is the trap, and it is
  // neither a misprint nor a duplicate.
  //
  // The range stops at 50 deliberately. Q117/Q119 head p50 and Q120 completes
  // there; p52 and p54 are SPACE FOR ROUGH WORK and p55 is the back cover, all
  // even indices, so a naive "every even page" rule would feed three
  // content-free pages to a transcriber.
  //
  // 25 English pages for 120 questions is 4.8 q/page — below the 5.5 floor of
  // the brief's density table, which only ever described the 18 reprints.
  //
  // Cover reads "C.D.S. Examination (II), 2026", T.B.C. BFVS-S-LKG, Series A.
  // Unlike the reprints, this booklet states its own sitting, so 2026-II is read
  // rather than inferred from a filename.
  "2026-2": {
    ...p("2026-2", "CDS_2026_2.pdf", 2026, "II",
      [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50]),
    // THE FIRST PUBLISHED KEY IN THIS CORPUS — UPSC's provisional key of
    // 2026-09-16. FOUR PAGES, ONE PER SERIES (A, B, C, D); confirm which is
    // which by reading each page's own header box, never by page order.
    //
    // It is a SCAN (0 extractable characters), so reading it is a vision
    // transcription of 120 table cells and carries its own error rate. A misread
    // cell is uniquely nasty here: it manufactures a FALSE disagreement and a
    // human then adjudicates a dispute that never existed. Hence two reads,
    // reconciled by unanimity in scripts/cds/keyLib.ts, never a majority vote.
    answerKey: join(SOURCE_ROOT, "ProvAnsKey-GK-CDSE-II-26-160926.pdf"),
    series: "A",
  },
  // PRE-PASS DONE 2026-08-28. English question pages are the EVEN indices 2..42.
  //
  // The booklet has NO text layer at all — 48 pages, 0 extractable characters —
  // so the split could not be detected by counting Devanagari and had to be read
  // off rendered images. Its structure, established from samples across the whole
  // booklet (p02 Q1-8, p04 Q9-14, p22 Q62-68, p40 Q108-112, p42 Q113-120 all
  // English; p03 Hindi):
  //
  //   printed page = index + 1, and English printed pages are ODD (3, 5, 7 ... 43),
  //   which is the same convention the 18 reprints follow — they simply dropped the
  //   even Hindi pages, which is why they have no englishPages entry.
  //
  // The order is HINDI BLOCK then ENGLISH BLOCK of the SAME questions: p03 carries
  // Q9-14 in Hindi and p04 carries Q9-14 in English. Reading consecutive pages
  // therefore looks like the numbering jumps backwards, which is the trap here —
  // it is not a misprint and not a duplicate.
  //
  // Q120 completes on p42 (printed 43-A). p44 (45-A) and p46 (47-A) are SPACE FOR
  // ROUGH WORK — even indices, so a naive "all even pages" rule would feed two
  // blank pages to a transcriber. The range stops at 42 deliberately.
  //
  // 21 English pages for 120 questions is 5.7 q/page, matching the 2018-2019 tier
  // in the brief's density table.
  "2026-1": p("2026-1", "CDS_2026_1.pdf", 2026, "I",
    [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42]),
  "2025-2": p("2025-2", "CDS GK 2025II.pdf", 2025, "II"),
  "2025-1": p("2025-1", "CDS GK 2025I.pdf", 2025, "I"),
  "2024-2": p("2024-2", "CDS GK 2024II.pdf", 2024, "II"),
  "2024-1": p("2024-1", "CDS GK 2024I.pdf", 2024, "I"),
  "2023-2": p("2023-2", "CDS GK 2023II.pdf", 2023, "II"),
  "2023-1": p("2023-1", "CDS GK 2023 I.pdf", 2023, "I"),
  "2022-2": p("2022-2", "CDS GK 2022 II.pdf", 2022, "II"),
  "2022-1": p("2022-1", "CDS GK 2022 I.pdf", 2022, "I"),
  "2021-2": p("2021-2", "CDS GK 2021 II.pdf", 2021, "II"),
  "2021-1": p("2021-1", "CDS GK 2021 I.pdf", 2021, "I"),
  "2020-2": p("2020-2", "CDS GK 2020 II.pdf", 2020, "II"),
  "2020-1": p("2020-1", "CDS GK 2020 I.pdf", 2020, "I"),
  "2019-2": p("2019-2", "CDS GK 2019 II.pdf", 2019, "II"),
  "2019-1": p("2019-1", "CDS GK 2019 I.pdf", 2019, "I"),
  "2018-2": p("2018-2", "CDS GK 2018 II.pdf", 2018, "II"),
  "2018-1": p("2018-1", "CDS GK 2018 I.pdf", 2018, "I"),
  "2017-2": p("2017-2", "CDS GK 2017 II.pdf", 2017, "II"),
  "2016-2": p("2016-2", "CDS GK 2016.pdf", 2016, "II"),
};

export function requirePaper(id: string | undefined): Paper {
  if (!id || !PAPERS[id]) {
    throw new Error(`unknown paper "${id}". Known: ${Object.keys(PAPERS).join(", ")}`);
  }
  return PAPERS[id];
}

/**
 * subject -> chapter -> subtopic[]. Generated ONCE from the NDA GAT-GK taxonomy
 * by seed-catalog.ts and COMMITTED; from then on this file is the source of
 * truth and is edited BY HAND. `subject` and `chapter` are hard-validated at
 * commit because the DB will not do it for us: `commitStaged` refuses an unknown
 * SUBJECT but AUTO-CREATES an unknown chapter or subtopic, which is exactly how
 * a taxonomy fragments — one agent's "Modern Indian History" silently becomes a
 * second chapter beside "Modern India" and splits the corpus.
 */
export type Catalog = Record<string, Record<string, string[]>>;

let _catalog: Catalog | null = null;
export function catalog(): Catalog {
  if (!_catalog) _catalog = JSON.parse(readFileSync(join(__dirname, "catalog.json"), "utf8"));
  return _catalog!;
}

export const SUBJECTS = () => Object.keys(catalog());

export const dataPath = (id: string, kind: string) => join(DATA, `${id}.${kind}.json`);
