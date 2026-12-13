/**
 * AILET (All India Law Entrance Test, NLU Delhi), BA LLB: which papers we hold
 * and where each came from. Page ranges and section runs live in years.json,
 * shared with the Python extractor.
 *
 * SOURCE (all NLU Delhi's own, under SOURCE_ROOT; SOURCES.tsv there lists links):
 *   2018-2025  BALLB_2008-2025_master_papers.pdf, NLU Delhi's scan of each
 *              booklet with its key page after it. No text layer: read from the
 *              Windows OCR word boxes, proofread against the page images.
 *   2026       the master booklet in NLU's provisional-key notice (text layer);
 *              answers from NLU's FINAL key (a 3-page scan, read by hand).
 *   2027       the Set A booklet (text layer) and NLU's PROVISIONAL Set A key.
 *              Re-key in place when NLU posts the final key.
 *
 * Pattern: 150 MCQs, +1 / -0.25. 2018-2021 had five sections (Legal Aptitude
 * and Mathematics included); since 2022 three (English, Current Affairs and GK,
 * Logical Reasoning). 90 minutes to 2023, 120 since 2024.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const EXAM_NAME = "AILET";
export const EXAM_SLUG = "ailet";

/** PDFs, keys, OCR and renders. Nothing here is committed. */
export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\AILET";

export type YearCfg = {
  /** Year and month the paper was sat ("AILET 2023" was sat in December 2022). */
  sat: string;
  pdf: string;
  pages: [number, number];
  ocr?: boolean;
  keyPage?: number;
  keyPdf?: string;
  minutes: number;
  /** [section, first, last] runs in printed order; 2023 interleaves two sections. */
  sections: [string, number, number][];
  /** Question numbers the file lacks (2020 only). */
  absent?: number[];
  missing?: string;
  /** The booklet set read, when the year printed sets. */
  set?: string;
};

type YearsFile = { years: Record<string, YearCfg> };

export function years(): Record<string, YearCfg> {
  return (JSON.parse(readFileSync(join(__dirname, "years.json"), "utf8")) as YearsFile).years;
}

export const YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027] as const;
export type AiletYear = (typeof YEARS)[number];

/** Every year but 2020 is a whole paper, so gets a timed mock. */
export const MOCK_YEARS = YEARS.filter((y) => !yearCfg(y).absent?.length);

export function yearCfg(year: number): YearCfg {
  const y = years()[String(year)];
  if (!y) throw new Error(`no AILET ${year} in years.json`);
  return y;
}

/** Questions per section, summed over the section's runs. */
export function sectionCounts(year: number): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [name, a, b] of yearCfg(year).sections) out[name] = (out[name] ?? 0) + b - a + 1;
  return out;
}

export const marking = (_year: number) => ({ correct: 1, wrong: -0.25 });

/**
 * What NLU's key PAGE says beyond single letters, in booklet numbering, read by
 * hand. keyNoticeIssues() checks the typed key table agrees with it.
 */
export const KEY_NOTICES: Record<AiletYear, { withdrawn: string[]; either?: Record<string, string[]>; changed?: Record<string, string>; source: string }> = {
  2018: { withdrawn: [], source: "Provisional key page after the booklet in NLU Delhi's master file (p334)" },
  2019: { withdrawn: [], source: "Provisional key page after the booklet in NLU Delhi's master file (p374)" },
  2020: { withdrawn: [], source: "Key page after the booklet in NLU Delhi's master file (p406)" },
  2021: { withdrawn: ["136"], source: "Key page after the booklet in NLU Delhi's master file (p446); Q136 omitted, paper out of 149" },
  2022: { withdrawn: [], source: "Key page after the booklet in NLU Delhi's master file (p486)" },
  2023: { withdrawn: [], source: "PROVISIONAL master key page after the booklet in NLU Delhi's master file (p522); no final key in the file" },
  2024: { withdrawn: [], source: "Key page after the booklet in NLU Delhi's master file (p566)" },
  2025: { withdrawn: [], source: "Moderated key page after the booklet in NLU Delhi's master file (p609)" },
  2026: { withdrawn: [], source: "AILET2026_final_answer_key.pdf (NLU Delhi's final key)" },
  2027: { withdrawn: [], source: "AILET2027_provisional_key_SetA.pdf (PROVISIONAL; objections closed 15 Dec 2026). Re-key on the final" },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** One source file per year: "AILET 2023 (sat Dec 2022)". */
export function sourceFile(year: number): string {
  const cfg = yearCfg(year);
  const [y, m] = cfg.sat.split("-").map(Number);
  return `AILET ${year} (sat ${MONTHS[m - 1]} ${y}${cfg.set ? `, Set ${cfg.set}` : ""})`;
}

/** The bracket a student sees: the exam's own name for the sitting. */
export const pyqNote = (year: number) => `AILET ${year}`;
/** pyq_year/pyq_month are when the paper was SAT. */
export const pyqYear = (year: number) => Number(yearCfg(year).sat.slice(0, 4));
export const pyqMonth = (year: number) => MONTH_NAMES[Number(yearCfg(year).sat.slice(5, 7)) - 1];

export const keyPath = (year: number) => join(SOURCE_ROOT, "keys", `${year}.json`);
export const dataDir = () => join(__dirname, "data");

export { ORG_ID, CREATED_BY } from "../practice/config";
