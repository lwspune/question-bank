/**
 * CTET booklets in scope, with the key that grades each one.
 *
 * Sources (all CBSE's own, ctet.nic.in, downloaded 2026-11-28):
 *  - papers: /archive/ -> /question-paper-<month>-<year>/ (zips on Google Drive
 *    for 2023-2026, linked from CBSE's page). One set per shift: the sets of a
 *    shift are the same questions reordered (checked on Feb 2026 P-II W vs Z).
 *  - keys: /previous-year-final-answer-key/ (FINAL keys, text PDFs).
 * Saved under SOURCE_ROOT, outside the repo.
 *
 * Phase 1 (owner, 2026-11-28): the OMR sittings Aug 2023 - Feb 2026.
 */
import { join } from "node:path";

export const SOURCE_ROOT = "C:/Vilas/PYQVault/PYQs/CTET";
export const LANE = join(__dirname);
export const OUT = join(LANE, "out");
export const DATA = join(LANE, "data");

export type Booklet = {
  /** e.g. "2026-02-p2-07feb": sitting, paper, shift. */
  id: string;
  /** The sitting as CBSE names it. */
  sitting: string;
  /** The day this booklet was sat (ISO). */
  heldOn: string;
  paper: 1 | 2;
  /** The set printed on this booklet; its key table is read by this letter. */
  set: string;
  /** English+Hindi main booklet, relative to SOURCE_ROOT/papers. */
  pdf: string;
  /** 2023 prints English and Hindi side by side; later years one after the other. */
  twoColumn: boolean;
  /** Key PDF, relative to SOURCE_ROOT/keys. */
  key: string;
};

export const BOOKLETS: Booklet[] = [
  { id: "2023-08-p1", sitting: "August 2023", heldOn: "2023-08-20", paper: 1, set: "A", pdf: "2023-08/p1_SetA/EH-I 2023 set A.pdf", twoColumn: true, key: "2023-08_P1.pdf" },
  { id: "2023-08-p2", sitting: "August 2023", heldOn: "2023-08-20", paper: 2, set: "E", pdf: "2023-08/p2_SetE/EH-II 2023 set E.pdf", twoColumn: true, key: "2023-08_P2.pdf" },
  { id: "2024-01-p1", sitting: "January 2024", heldOn: "2024-01-21", paper: 1, set: "I", pdf: "2024-01/p1_setI/paper1_setI/SAS-24-I Paper I Eng+Hin IIII.pdf", twoColumn: false, key: "2024-01_P1.pdf" },
  { id: "2024-01-p2", sitting: "January 2024", heldOn: "2024-01-21", paper: 2, set: "M", pdf: "2024-01/p2_setM/paper2_setM/SAS-24-II Paper II Eng+Hin MMMM.pdf", twoColumn: false, key: "2024-01_P2.pdf" },
  { id: "2024-07-p1", sitting: "July 2024", heldOn: "2024-07-07", paper: 1, set: "A", pdf: "2024-07/p1_setA/JSS-24-I Paper I Eng+Hin AAAA.pdf", twoColumn: false, key: "2024-07_P1.pdf" },
  { id: "2024-07-p2", sitting: "July 2024", heldOn: "2024-07-07", paper: 2, set: "I", pdf: "2024-07/p2_setI/JSS-24-II Paper II Eng+Hin IIII.pdf", twoColumn: false, key: "2024-07_P2.pdf" },
  { id: "2024-12-p1", sitting: "December 2024", heldOn: "2024-12-15", paper: 1, set: "H", pdf: "2024-12/p1_set_H/SED-24-I Eng+Hin HHHH.pdf", twoColumn: false, key: "2024-12_P1.pdf" },
  { id: "2024-12-p2-14dec", sitting: "December 2024", heldOn: "2024-12-14", paper: 2, set: "D", pdf: "2024-12/p2_14Dec_set_D/SED-24-II Eng+Hin DDDD.pdf", twoColumn: false, key: "2024-12_P2.pdf" },
  { id: "2024-12-p2-15dec", sitting: "December 2024", heldOn: "2024-12-15", paper: 2, set: "L", pdf: "2024-12/p2_15Dec_set_L/main_L.pdf", twoColumn: false, key: "2024-12_P2.pdf" },
  { id: "2026-02-p1-07feb", sitting: "February 2026", heldOn: "2026-02-07", paper: 1, set: "S", pdf: "2026-02/p1_07Feb_Set-S/Set-S/Main-S.pdf", twoColumn: false, key: "2026-02_P1_07Feb.pdf" },
  { id: "2026-02-p1-08feb", sitting: "February 2026", heldOn: "2026-02-08", paper: 1, set: "B", pdf: "2026-02/p1_08Feb_Set-B/Set-B/FSC Paper I Eng+Hin BBBB.pdf", twoColumn: false, key: "2026-02_P1_08Feb.pdf" },
  { id: "2026-02-p1-01mar", sitting: "February 2026", heldOn: "2026-03-01", paper: 1, set: "K", pdf: "2026-02/p1_01March/SET-1_PAPER-I_ACF-26-I-K.pdf", twoColumn: false, key: "2026-02_P1_01Mar.pdf" },
  { id: "2026-02-p2-07feb", sitting: "February 2026", heldOn: "2026-02-07", paper: 2, set: "W", pdf: "2026-02/p2_07Feb_Set-W/Set-W/Main-W.pdf", twoColumn: false, key: "2026-02_P2_07Feb.pdf" },
  { id: "2026-02-p2-08feb", sitting: "February 2026", heldOn: "2026-02-08", paper: 2, set: "G", pdf: "2026-02/p2_08Feb_Set-G/Set-G/FSC Paper II Eng+Hin GGGG.pdf", twoColumn: false, key: "2026-02_P2_08Feb.pdf" },
  { id: "2026-02-p2-01mar", sitting: "February 2026", heldOn: "2026-03-01", paper: 2, set: "O", pdf: "2026-02/p2_01March/SET-1_PAPER-II_ACF-26-II-O.pdf", twoColumn: false, key: "2026-02_P2_01Mar.pdf" },
];

export function requireBooklet(id: string | undefined): Booklet {
  const b = BOOKLETS.find((x) => x.id === id);
  if (!b) throw new Error(`unknown booklet "${id}". Known: ${BOOKLETS.map((x) => x.id).join(", ")}`);
  return b;
}

/** Every question a booklet prints, by section: what coverage is checked against. */
export function expectedSections(paper: 1 | 2): Record<string, [number, number]> {
  const lang = { "english-l1": [91, 120], "hindi-l1": [91, 120], "english-l2": [121, 150], "hindi-l2": [121, 150] } as Record<string, [number, number]>;
  return paper === 1
    ? { cdp: [1, 30], maths: [31, 60], evs: [61, 90], ...lang }
    : { cdp: [1, 30], "math-sci": [31, 90], social: [31, 90], ...lang };
}

// ---------------------------------------------------------------------------
// Database step (owner, 2026-11-29): two exams, one picker family "CTET".

/** LWS Pune, tenant #1, which owns the seeded bank. */
export const ORG_ID = "5d528776-1263-4d77-bc12-f2836fd6073f";
export const CREATED_BY = "28528215-c968-40bf-abac-acdc19cc306f";

/** Must match the `exams` rows exactly (seed-exam.ts creates them). */
export const EXAM_NAMES: Record<1 | 2, string> = { 1: "CTET Paper I", 2: "CTET Paper II" };
/** Filled from seed-exam.ts's output. */
export const EXAM_IDS: Record<1 | 2, string> = {
  1: "a29b0cc8-3983-45ae-a6c9-5fe8b96df342", // CTET Paper I, seed-exam.ts 2026-11-29
  2: "64e55886-1ee2-48ab-890a-85bed6afe31f", // CTET Paper II
};

export const SUBJECTS: Record<1 | 2, string[]> = {
  1: ["Child Development and Pedagogy", "Mathematics", "Environmental Studies", "English Language", "Hindi Language"],
  2: ["Child Development and Pedagogy", "Mathematics", "Science", "Social Studies", "English Language", "Hindi Language"],
};

/** questions.source_file + upload_jobs.filename: the rollback key, one per booklet. */
export const sourceFileFor = (b: Booklet) => `CTET_${b.id}.pdf`;

/** "February 2026" -> 2026: the SITTING's year (the 1 March 2026 shift belongs to February 2026). */
export const pyqYearFor = (b: Booklet) => Number(b.sitting.split(" ")[1]);
export const pyqMonthFor = (b: Booklet) => b.sitting.split(" ")[0];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/**
 * SHORT ON PURPOSE: a public page shows `pyq_note` only under 48 characters
 * (publicPyqNote). "CTET February 2026, held 1 Mar 2026" names the shift.
 */
export function pyqNoteFor(b: Booklet): string {
  const [y, m, d] = b.heldOn.split("-").map(Number);
  return `CTET ${b.sitting}, held ${d} ${MONTHS[m - 1]} ${y}`;
}

export const dataPath = (id: string, kind: string) => join(DATA, `${id}.${kind}.json`);
export const figureDir = (id: string) => join(LANE, "figures", id);
