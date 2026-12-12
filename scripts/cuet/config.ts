/**
 * CUET (UG): which papers we hold and where each one and its key came from.
 *
 * SOURCES (README "The source"):
 *   paper  NTA's own master question paper for one subject and sitting, as printed
 *          from NTA's exam system (question id + four option ids per question;
 *          2025-2026 print each question in English, then in Hindi). Re-hosted by
 *          AglaSem; we hold its public viewer pages as JPGs (SOURCE_ROOT\<year>\
 *          <Subject>\NN.jpg, page 01 is AglaSem's cover). Owner's re-host
 *          exception, 2026-12-08: not an official copy, so SOURCES.tsv says so.
 *   key    NTA's FINAL answer key PDF for the year (cuet.nta.nic.in), as
 *          `pdftotext -layout` text, under SOURCE_ROOT\keys. It also names each
 *          question id's sitting (date, shift, subject): sittingOf.
 *
 * Pattern: 2025-2026 50 compulsory MCQs, +5/-1, 60 min. 2023-2024 "attempt any
 * 40 of 50" (scored here as 50 compulsory: owner, 2026-12-08).
 */
import { join } from "node:path";
import type { KeyLayout, OmrBooklet } from "./lib";

export const EXAM_NAME = "CUET UG";
export const EXAM_SLUG = "cuet-ug";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\CUET_UG";

export type Year = 2023 | 2024 | 2025 | 2026;

export const KEYS: Record<Year, { file: string; layout: KeyLayout; url: string }> = {
  2026: { file: "CUET_UG_2026_final_key.txt", layout: { answers: "option-id" }, url: "keys/SOURCES.tsv" },
  2025: { file: "CUET_UG_2025_final_key.txt", layout: { answers: "option-number", qidDigits: 12 }, url: "keys/SOURCES.tsv" },
  2024: { file: "CUET_UG_2024_final_key_online.txt", layout: { answers: "option-number", qidDigits: 10 }, url: "keys/SOURCES.tsv" },
  2023: { file: "CUET_UG_2023_final_key.txt", layout: { answers: "option-id" }, url: "keys/SOURCES.tsv" },
};

/** The bank subject, and the folder name AglaSem's catalogue used each year. */
export const SUBJECTS = {
  english: { name: "English", folder: { 2023: "English", 2024: "English", 2025: "English", 2026: "English" } },
  "general-test": { name: "General Test", folder: { 2023: "General_Test", 2024: "General_Test", 2025: "General_Test", 2026: "General_Aptitude_Test" } },
  physics: { name: "Physics", folder: { 2023: "Physics", 2024: "Physics", 2025: "Physics", 2026: "Physics" } },
  chemistry: { name: "Chemistry", folder: { 2023: "Chemistry", 2024: "Chemistry", 2025: "Chemistry", 2026: "Chemistry" } },
  mathematics: { name: "Mathematics", folder: { 2023: "Maths", 2024: "Mathematics", 2025: "Mathematics", 2026: "Mathematics" } },
  biology: { name: "Biology", folder: { 2023: "Biology", 2024: "Biology", 2025: "Biology", 2026: "Biology" } },
  accountancy: { name: "Accountancy", folder: { 2023: "Accountancy_Book_Keeping", 2024: "Accountancy", 2025: "Accountancy", 2026: "Accountancy" } },
  economics: { name: "Economics", folder: { 2023: "Economics", 2024: "Economics", 2025: "Economics_and_Business_Economics", 2026: "Economics_and_Business_Economics" } },
  "business-studies": { name: "Business Studies", folder: { 2023: "Business_Studies", 2024: "Business_Studies", 2025: "Business_Studies", 2026: "Business_Studies" } },
} as const satisfies Record<string, { name: string; folder: Record<Year, string> }>;
export type SubjectSlug = keyof typeof SUBJECTS;

export type Paper = { id: string; year: Year; subject: SubjectSlug };

/**
 * Questions a paper prints, where not 50: a core every candidate answers plus
 * optional sections of which a candidate answers one. Every section goes in the
 * bank. 2026 Accountancy: Q1-45 core, Q46-50 Analysis of Financial Statements,
 * Q51-55 Computerized Accounting Systems (a candidate answers 45 + 5). 2023
 * General Test: 60 questions, of which a candidate answers any 50.
 */
const PAPER_ROWS: Record<string, number> = { "2026-accountancy": 55, "2023-general-test": 60, "2024-general-test": 60 };
export const rowsIn = (p: Paper): number => PAPER_ROWS[p.id] ?? 50;

/**
 * 2024 papers held as OFFLINE (OMR) booklets: no question or option ids, so the key
 * is read by subject code, the medium NTA keyed the booklet under (a bilingual
 * booklet "English and Assamese" is keyed as Assamese) and booklet set, from the
 * table scripts/cuet/omr_key.py writes. A booklet printed on two pages of the key
 * pins its page. Every other paper is CBT, keyed by question id.
 */
const OMR: Record<string, OmrBooklet> = {
  "2024-physics": { code: "322", medium: "Assamese", booklet: "A" },
  "2024-chemistry": { code: "306", medium: "Assamese", booklet: "A", page: 5 },
  "2024-mathematics": { code: "319", medium: "Odia", booklet: "A" },
  "2024-biology": { code: "304", medium: "English", booklet: "A", page: 15 },
  "2024-english": { code: "101", medium: "English", booklet: "A", page: 28 },
  "2024-accountancy": { code: "301", medium: "Assamese", booklet: "A" },
  "2024-economics": { code: "309", medium: "Tamil", booklet: "A" },
  "2024-business-studies": { code: "305", medium: "Bengali", booklet: "A" },
};
export const omrOf = (p: Paper): OmrBooklet | undefined => OMR[p.id];
export const OMR_KEY_2024 = "CUET_UG_2024_final_key_offline.tsv";

/** "<year>-<subject slug>", e.g. "2026-physics". */
export function paperById(id: string): Paper {
  const m = /^(2023|2024|2025|2026)-(.+)$/.exec(id);
  if (!m || !(m[2] in SUBJECTS)) throw new Error(`unknown paper "${id}" (want <year>-<${Object.keys(SUBJECTS).join("|")}>)`);
  return { id, year: Number(m[1]) as Year, subject: m[2] as SubjectSlug };
}

export const pageDir = (p: Paper) => join(SOURCE_ROOT, String(p.year), SUBJECTS[p.subject].folder[p.year]);
export const keyPath = (y: Year) => join(SOURCE_ROOT, "keys", KEYS[y].file);
/** Transcriptions, derivations, adjudications: committed. Beside this file, so a commit run from the main checkout (its .env.local) reads a worktree's data. */
export const dataDir = () => join(__dirname, "data");
/** Figure crops: not committed. */
export const figureDir = (p: Paper) => join(SOURCE_ROOT, "figures", p.id);

export const sourceFile = (p: Paper) => `CUET UG ${p.year} ${SUBJECTS[p.subject].name} (NTA master question paper)`;

const MONTHS = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "24 May 2026 Shift 2", from the sitting the key names. An OMR sitting (shift 0) names no shift: "16 May 2024". */
export function pyqNote(s: { date: string; shift: number }): string {
  const [y, m, d] = s.date.split("-").map(Number);
  return `${d} ${MONTHS[m]} ${y}${s.shift ? ` Shift ${s.shift}` : ""}`;
}
export const pyqMonth = (s: { date: string }) => MONTHS[Number(s.date.split("-")[1])];

export { ORG_ID, CREATED_BY } from "../practice/config";

/** 2025-2026 papers print each question in English, then Hindi; English (the language paper) is printed in English alone. */
export const hasHindi = (p: Paper) => p.year >= 2025 && p.subject !== "english";
