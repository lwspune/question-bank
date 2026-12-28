// Shared config for the BPSC AEDO ingestion lane.
//
// SOURCE: BPSC's own scanned question booklets for the written exam of the
// Assistant Education Development Officer recruitment (Advt. No. 87/2025),
// downloaded on 2026-12-28 from bpsc.bihar.gov.in ("Question Booklets", post
// "Assistant Education Development Officer", Advt. 87/2025) into SOURCE_ROOT.
// BPSC's file names are kept, so each file can be found again on that page.
//
// THE EXAM. Three objective papers, sat in three phases (14-15, 17-18 and
// 20-21 April 2026), a different booklet each phase:
//
//   General Language   100 q  (Part I General English Q1-30, Part II General Hindi Q31-100)
//   General Studies    100 q
//   General Aptitude   100 q
//
// Each booklet: 100 questions, equal marks, 2 hours, 100 marks, and one third
// of a question's marks deducted for a wrong answer (cover instructions 1, 2, 9).
//
// THE BOOKLET. An image scan with no text layer. In General Studies and General
// Aptitude every question page is printed twice: an ENGLISH page (odd index)
// followed by a HINDI page (even index) carrying the same items. English is the
// canonical `questions` row and Hindi a translation (migrations 0118 + 0171), the
// RAS pattern. General Language is not bilingual: Part I is English only and
// Part II Hindi only, so a Part II row is a Hindi row with no translation.
//
// KEYS. BPSC published NO answer key for this sitting: secondary sources report
// the April 2026 exam cancelled. So every answer is ours: two independent blind
// passes, every disagreement and every answer below HIGH settled by hand
// (crosstab.ts + data/<id>.adjudicated.json), the CAPF keyless method.
import { readFileSync } from "node:fs";
import { join } from "node:path";

// LWS Pune org + admin (same as every sibling pipeline).
export const ORG_ID = "5d528776-1263-4d77-bc12-f2836fd6073f";
export const CREATED_BY = "28528215-c968-40bf-abac-acdc19cc306f";
/** `BPSC AEDO`, created by seed-exam.ts. Empty until then: commit.ts refuses. */
export const EXAM_ID = "33095e20-2cc1-43d8-9b59-2ec94a9d4761";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\BPSC-AEDO\\2026-04";

export const OUT = join(__dirname, "out"); // gitignored: rendered PNGs, blind packets
export const DATA = join(__dirname, "data"); // committed: transcriptions, rulings
export const DERIVED = join(__dirname, "derived"); // committed: the blind passes

/** 1 General Language, 2 General Studies, 3 General Aptitude. */
export type PaperNumber = 1 | 2 | 3;

const SCHEME = { questions: 100, marks: 100, minutes: 120, marksPerCorrect: 1, penaltyPerWrong: 1 / 3, qualifying: false };

export const PATTERN: Record<PaperNumber, {
  questions: number;
  marks: number;
  minutes: number;
  marksPerCorrect: number;
  penaltyPerWrong: number;
  qualifying: boolean;
}> = { 1: SCHEME, 2: SCHEME, 3: SCHEME };

export const PAPER_NAME: Record<PaperNumber, string> = {
  1: "General Language",
  2: "General Studies",
  3: "General Aptitude",
};

/** Which language an item is printed in. `both` = an English row with a Hindi translation. */
export type ItemLanguage = "both" | "en" | "hi";

export type Paper = {
  id: string; // also the data/<id>.* prefix
  paper: PaperNumber;
  /** 1, 2 or 3: the phase of the April 2026 sitting. */
  phase: 1 | 2 | 3;
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup / rollback key)
  pdf: string;
  pyqYear: number;
  /** The date printed as the exam date of this booklet. */
  held: string;
  pyqNote: string;
  /** 0-based page indices carrying questions. */
  pages: number[];
  /** Hindi-only item numbers (General Language Part II). Everything else in General Language is English only. */
  languageOf: (n: number) => ItemLanguage;
};

const range = (from: number, to: number): number[] => {
  const out: number[] = [];
  for (let i = from; i <= to; i++) out.push(i);
  return out;
};

/** General Language: Part I (English) is Q1-30, Part II (Hindi) Q31-100, cover instruction 3. */
export const languageLanguagePaper = (n: number): ItemLanguage => (n <= 30 ? "en" : "hi");
const bilingual = (): ItemLanguage => "both";

const paper = (paperNo: PaperNumber, phase: 1 | 2 | 3, file: string, held: string, pages: number[]): Paper => {
  const kind = ({ 1: "gl", 2: "gs", 3: "ga" } as const)[paperNo];
  return {
    id: `2026-${kind}-${phase}`,
    paper: paperNo,
    phase,
    sourceFile: `BPSC_AEDO_${file}`,
    pdf: join(SOURCE_ROOT, file),
    pyqYear: 2026,
    held,
    // SHORT ON PURPOSE: a public page shows `pyq_note` only under 48 characters
    // (publicPyqNote). A comma, not brackets: a trailing bracket is stripped.
    pyqNote: `AEDO ${PAPER_NAME[paperNo]}, ${held}`,
    pages,
    languageOf: paperNo === 1 ? languageLanguagePaper : bilingual,
  };
};

// Page maps from a contact sheet of every booklet (2026-12-28). Page 0 is the
// English cover; the last page is the Hindi cover; rough-work pages sit before it.
export const PAPERS: Record<string, Paper> = {
  "2026-gl-1": paper(1, 1, "General-Language-AEDO-14-04-2026_0001.pdf", "14 Apr 2026", range(1, 12)), // 16pp
  "2026-gs-1": paper(2, 1, "General-Studies-AEDO-14.04.2026_0001.pdf", "14 Apr 2026", range(1, 36)), // 40pp
  "2026-ga-1": paper(3, 1, "General-Aptitide-AEDO-15-04-2026.pdf", "15 Apr 2026", range(1, 28)), // 32pp
  "2026-gl-2": paper(1, 2, "General-Language-AEDO-17-04-2026.pdf", "17 Apr 2026", range(1, 12)), // 14pp
  "2026-gs-2": paper(2, 2, "General-Studies-AEDO-17-04-2026.pdf", "17 Apr 2026", range(1, 28)), // 30pp
  "2026-ga-2": paper(3, 2, "General-Aptitide-AEDO-18-04-2026.pdf", "18 Apr 2026", range(1, 28)), // 32pp
  "2026-gl-3": paper(1, 3, "General-Language-AEDO-20-04-2026.pdf", "20 Apr 2026", range(1, 12)), // 14pp
  // No 2026-gs-3: General-Studies-AEDO-20-04-2026.pdf is a second copy of the
  // 17 Apr booklet (same code 18/SSVP/M-2026-02, series Q, SS-602; only the
  // serial number and a handwritten date differ). All 70 stems transcribed
  // matched gs-2, so the 20 Apr General Studies paper is not in the source.
  "2026-ga-3": paper(3, 3, "General-Aptitide-AEDO-21-04-2026.pdf", "21 Apr 2026", range(1, 28)), // 30pp
};

/** Where each file came from: https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/<file>. */
export const SOURCE_BASE_URL = "https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/";

export function paperById(id: string | undefined): Paper {
  if (!id || !PAPERS[id]) {
    throw new Error(`unknown paper "${id}". Known: ${Object.keys(PAPERS).join(", ")}`);
  }
  return PAPERS[id];
}

export const requirePaper = paperById;

export const pattern = (p: Paper) => PATTERN[p.paper];

/** subject -> chapter -> subtopic[]. Edited BY HAND; the merge gate validates against it. */
export type Catalog = Record<string, Record<string, string[]>>;

let _catalog: Catalog | null = null;
export function catalog(): Catalog {
  if (!_catalog) _catalog = JSON.parse(readFileSync(join(__dirname, "catalog.json"), "utf8"));
  return _catalog!;
}

export const SUBJECTS = () => Object.keys(catalog());

/** The subjects each paper may file a question under. */
export const PAPER_SUBJECTS: Record<PaperNumber, string[]> = {
  1: ["General English", "General Hindi"],
  2: [
    "Bihar History, Art and Culture",
    "Bihar Geography",
    "Bihar Polity, Economy and Schemes",
    "History",
    "Geography",
    "Polity and Governance",
    "Economy",
    "Environment and Ecology",
    "Physics",
    "Chemistry",
    "Biology",
    "Current Affairs and IR",
    "Computer Knowledge",
  ],
  3: [
    "Logical Reasoning and Analytical Ability",
    "General Mental Ability",
    "Basic Numeracy",
    "Data Interpretation and Data Sufficiency",
  ],
};

export const subjectsFor = (paperNo: PaperNumber): string[] => PAPER_SUBJECTS[paperNo];

export const dataPath = (id: string, kind: string) => join(DATA, `${id}.${kind}.json`);

/** Every row's `pyq_note`. */
export const pyqNoteFor = (p: Paper): string => p.pyqNote;
