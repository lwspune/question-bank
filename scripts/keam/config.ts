/**
 * KEAM lane constants. README.md has the method; lib.ts the pure core; keam.py the page tools.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CATALOG as EAPCET } from "../ap-eapcet/config";

/** Whose key it is: named in an override's or a cancellation's notice. */
export const AUTHORITY = "CEE Kerala";

/** The final-key PDFs, the masked page renders (work/) and cut figures (figures/<paper>/) live outside the repo. */
export const ROOT = "C:/Vilas/PYQVault/PYQs/KEAM";
export const DATA = join(__dirname, "data");

/** A question's figure: figures/<paper>/Qnnn.png (keam.py figures). */
export const figurePath = (paper: string, n: number) => {
  const stem = join(ROOT, "figures", paper, `Q${String(n).padStart(3, "0")}`);
  return existsSync(`${stem}.jpg`) ? `${stem}.jpg` : `${stem}.png`;
};

export type KeamStream = "engineering" | "pharmacy";
export const EXAM_NAMES: Record<KeamStream, string> = { engineering: "KEAM Engineering", pharmacy: "KEAM Pharmacy" };
export const STREAM_LABEL: Record<KeamStream, string> = { engineering: "Engineering", pharmacy: "Pharmacy" };

/**
 * Every paper we hold: CEE Kerala's computer-based test, one paper per shift, published only as
 * its FINAL ANSWER KEY with the questions printed (keam.py PAPERS has the files). `e` =
 * engineering (150 questions, 180 minutes), `p` = B.Pharm (75 questions, 90 minutes). Date of
 * the test as the key's header prints it.
 */
export const PAPERS: Record<string, { date: string }> = {
  "2024-e1": { date: "2024-06-05" },
  "2024-e2": { date: "2024-06-06" },
  "2024-e3": { date: "2024-06-07" },
  "2024-e4": { date: "2024-06-08" },
  "2024-e5": { date: "2024-06-09" },
  "2024-p1": { date: "2024-06-10" },
  "2025-e1": { date: "2025-04-23" },
  "2025-e2": { date: "2025-04-25" },
  "2025-e3": { date: "2025-04-26" },
  "2025-e4": { date: "2025-04-27" },
  "2025-e5": { date: "2025-04-28" },
  "2025-e6": { date: "2025-04-29" },
  "2025-p1": { date: "2025-04-24" },
  "2025-p2": { date: "2025-04-24" },
  "2025-p3": { date: "2025-04-29" },
  "2026-e1": { date: "2026-04-17" },
  "2026-e2": { date: "2026-04-18" },
  "2026-e3": { date: "2026-04-19" },
  "2026-e4": { date: "2026-04-20" },
  "2026-e5": { date: "2026-04-21" },
  "2026-e6": { date: "2026-04-22" },
  "2026-p1": { date: "2026-04-18" },
  "2026-p2": { date: "2026-04-19" },
  "2026-p3": { date: "2026-04-20" },
};

export type Section = { subject: "Mathematics" | "Physics" | "Chemistry"; to: number };

/**
 * The printed section order, which CEE changed between years: 2024 engineering opens with
 * Physics, 2025 and 2026 with Mathematics. Each section's last question number.
 */
export const SECTIONS: Record<string, readonly Section[]> = {
  "engineering-2024": [
    { subject: "Physics", to: 45 },
    { subject: "Chemistry", to: 75 },
    { subject: "Mathematics", to: 150 },
  ],
  engineering: [
    { subject: "Mathematics", to: 75 },
    { subject: "Physics", to: 120 },
    { subject: "Chemistry", to: 150 },
  ],
  "pharmacy-2024": [
    { subject: "Physics", to: 45 },
    { subject: "Chemistry", to: 75 },
  ],
  pharmacy: [
    { subject: "Chemistry", to: 45 },
    { subject: "Physics", to: 75 },
  ],
};

/**
 * Chapters: the EAPCET catalog (JEE Mains' names plus the NCERT and state-board chapters KCET and
 * EAPCET needed). KEAM follows Kerala's Higher Secondary syllabus, NCERT's in substance.
 */
export const CATALOG = {
  Mathematics: [...EAPCET.Mathematics],
  Physics: [...EAPCET.Physics],
  Chemistry: [...EAPCET.Chemistry],
} as const satisfies Record<string, readonly string[]>;
