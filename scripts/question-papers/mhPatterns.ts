/**
 * Marks patterns for Maharashtra board papers on /question-papers (2026-10-10).
 *
 * One pattern per paper FAMILY, read from the printed papers themselves:
 *   - HSC Physics + Chemistry, HSC Mathematics: the printed General
 *     Instructions on page 1 ("Q. No. 3 to Q. No. 14 ... Two marks each.
 *     (Attempt any Eight)"); the lane's own grammars (scripts/mh-hsc-12-pyq/
 *     paper/lib.ts) agree on every section and mark.
 *   - HSC Geography: the bracketed marks on each question ("Q. 2 ... (Any
 *     FOUR) [12]", "(A) ... (5)"), the same on all six papers.
 *   - SSC Class 10: each group's printed marks and "Any N" (text layer for
 *     2016-2022; the 2023-2026 papers are scans, read from the page image).
 *
 * The builder applies a pattern only where it fits: mhManifest refuses a paper
 * whose questions fall outside its blocks, or whose best possible score is not
 * the printed maximum. So a wrong pattern is a REFUSAL, never a wrong page.
 */
import type { MarksPattern } from "../../src/lib/questionPapers/mhPattern";

const HSC_SECTIONS = (d: number) => [
  { key: "A", title: "Section A", from: 1, to: 2 },
  { key: "B", title: "Section B", from: 3, to: 14 },
  { key: "C", title: "Section C", from: 15, to: 26 },
  { key: "D", title: "Section D", from: 27, to: d },
];

export const MH_PATTERNS = {
  /** HSC Physics, Chemistry and Biology: 10 MCQs, 8 one-markers, then any 8 + any 8 + any 3. */
  hscPhysChem: {
    maxMarks: 70,
    minutes: 180,
    sections: HSC_SECTIONS(31),
    blocks: [
      { ref: "Q1", each: 1 },
      { ref: "Q2", each: 1 },
      { from: 3, to: 14, each: 2, attempt: 8 },
      { from: 15, to: 26, each: 3, attempt: 8 },
      { from: 27, to: 31, each: 4, attempt: 3 },
    ],
  },
  /** HSC Mathematics: 8 two-mark MCQs, 4 one-markers, then any 8 + any 8 + any 5. */
  hscMaths: {
    maxMarks: 80,
    minutes: 180,
    sections: HSC_SECTIONS(34),
    blocks: [
      { ref: "Q1", each: 2 },
      { ref: "Q2", each: 1 },
      { from: 3, to: 14, each: 2, attempt: 8 },
      { from: 15, to: 26, each: 3, attempt: 8 },
      { from: 27, to: 34, each: 4, attempt: 5 },
    ],
  },
  /** HSC Geography: Q.1 [20] in four groups of five, then the bracketed groups. */
  hscGeography: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(A)", each: 1 },
      { ref: "Q1(B)", each: 1 },
      { ref: "Q1(C)", each: 1 },
      { ref: "Q1(D)", each: 1 },
      { ref: "Q2", each: 3, attempt: 4 },
      { ref: "Q3", each: 3, attempt: 3 },
      { ref: "Q4(A)", each: 1, attempt: 6 },
      { ref: "Q4(B)", each: 1 },
      { ref: "Q5", each: 4, attempt: 3 },
      { ref: "Q6(A)", each: 1 },
      { ref: "Q6(B)", each: 2, attempt: 2 },
      { ref: "Q7", each: 8, attempt: 1 },
    ],
  },
  /** HSC English (code 01), 2024 on: four sections in five questions, 80 marks,
   *  3 hours, the same skeleton on all six papers. Every passage activity (A1..A6)
   *  is two marks; each grammar item of Q.1 (B) is one; every Writing Skills task
   *  is offered three ways ("Attempt any one"), so its alternatives are an OR. */
  hscEnglish: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(A)", each: 2 },
      { ref: "Q1(B)", each: 1, leaf: true },
      { ref: "Q2(A)", each: 2 },
      { ref: "Q2(B)", each: 3 },
      { ref: "Q2(C)", each: 3 },
      { ref: "Q3(A)", each: 2 },
      { ref: "Q3(B)", each: 4 },
      { ref: "Q4(A)", each: 4, or: true },
      { ref: "Q4(B)", each: 4, or: true },
      { ref: "Q4(C)", each: 4, or: true },
      { ref: "Q4(D)", each: 4, or: true },
      { ref: "Q5(A)", each: 2 },
      { ref: "Q5(B)", each: 2 },
      { ref: "Q5(C)", each: 2 },
      { ref: "Q5(D)", each: 2 },
    ],
  },
  /** HSC Marathi (code 02), 2024 on: five विभाग (20, 16, 10, 14, 20), 80 marks,
   *  3 hours. A स्वमत task that prints a किंवा is an OR of its own,
   *  "Q1(अ)(3)" and "Q1(अ)(3) पर्याय 2"; Q2 (इ) is काव्यसौंदर्य OR रसग्रहण; each
   *  grammar item's (य) and (र) are parts of one 2-mark question; the essay is
   *  one topic of five. */
  hscMarathi: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(अ)", marks: [2, 2] },
      { ref: "Q1(अ)(3)", each: 4, or: true },
      { ref: "Q1(आ)", marks: [2, 2] },
      { ref: "Q1(आ)(3)", each: 4, or: true },
      { ref: "Q1(इ)", each: 2 },
      { ref: "Q2(अ)", marks: [2, 2, 4] },
      { ref: "Q2(आ)", each: 4 },
      { ref: "Q2(इ)", each: 4, or: true },
      { ref: "Q3(अ)", each: 2 },
      { ref: "Q3(आ)", each: 3, attempt: 2 },
      { ref: "Q4(अ)", each: 2, attempt: 2 },
      { ref: "Q4(आ)", each: 5, attempt: 2 },
      { ref: "Q5(अ)", each: 2 },
      { ref: "Q5(आ)", each: 10, attempt: 1 },
    ],
  },
  /** HSC Computer Science (D-9), Paper I and Paper II alike, 50 marks, 3 hours:
   *  four 1-mark MCQs, then (A) any two of three at 3 marks and (B) any one of
   *  two at 4, and Q.5 any two of three programs at 5, printed twice with OR
   *  between ("Q5(OR)(a)" is the second side). */
  hscComputerScience: {
    maxMarks: 50,
    minutes: 180,
    blocks: [
      { ref: "Q1(A)", each: 1 },
      { ref: "Q1(B)", each: 3, attempt: 2 },
      { ref: "Q2(A)", each: 3, attempt: 2 },
      { ref: "Q2(B)", each: 4, attempt: 1 },
      { ref: "Q3(A)", each: 3, attempt: 2 },
      { ref: "Q3(B)", each: 4, attempt: 1 },
      { ref: "Q4(A)", each: 3, attempt: 2 },
      { ref: "Q4(B)", each: 4, attempt: 1 },
      { ref: "Q5", each: 5, attempt: 2 },
      { ref: "Q5(OR)", each: 5, attempt: 2, orOf: "Q5" },
    ],
  },
  /** HSC Hindi (code 04), 2024 on: five कृति, 80 marks, 3 hours. A passage's
   *  activities are a row each; a 1-mark "any two of four" group is ONE row; an
   *  OR side is a row (रसास्वादन, पल्लवन or the passage beside it). Q4 (आ) is
   *  "any one of two" OR a fill-in-the-blanks set: three sides, answer one. */
  hscHindi: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(अ)", each: 2 },
      { ref: "Q1(आ)", each: 2 },
      { ref: "Q1(इ)", each: 3, attempt: 2 },
      { ref: "Q1(ई)", each: 2 },
      { ref: "Q2(अ)", each: 2 },
      { ref: "Q2(आ)", each: 2 },
      { ref: "Q2(इ)", each: 6, or: true },
      { ref: "Q2(ई)", each: 2 },
      { ref: "Q3(अ)", each: 2 },
      { ref: "Q3(आ)", each: 4, attempt: 1 },
      { ref: "Q4(अ)", each: 6, or: true },
      { ref: "Q4(आ)", each: 4, or: true },
      { ref: "Q4(इ)", each: 2 },
      { ref: "Q4(ई)", each: 4 },
      { ref: "Q5(अ)", each: 2 },
      { ref: "Q5(आ)", each: 2 },
      { ref: "Q5(इ)", each: 2 },
      { ref: "Q5(ई)", each: 2 },
      { ref: "Q5(उ)", each: 2 },
    ],
  },
  /** SSC Algebra and Geometry, 2016-2018: five "attempt any" questions. */
  sscMathsOld: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1", each: 1, attempt: 5 },
      { ref: "Q2", each: 2, attempt: 4 },
      { ref: "Q3", each: 3, attempt: 3 },
      { ref: "Q4", each: 4, attempt: 2 },
      { ref: "Q5", each: 5, attempt: 2 },
    ],
  },
  /** SSC Algebra and Geometry, 2019. */
  sscMaths2019: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(A)", each: 1, attempt: 4 },
      { ref: "Q1(B)", each: 2, attempt: 2 },
      { ref: "Q2(A)", each: 1 },
      { ref: "Q2(B)", each: 2, attempt: 2 },
      { ref: "Q3(A)", each: 2, attempt: 2 },
      { ref: "Q3(B)", each: 2, attempt: 2 },
      { ref: "Q4", each: 3, attempt: 3 },
      { ref: "Q5", each: 4, attempt: 1 },
      { ref: "Q6", each: 3, attempt: 1 },
    ],
  },
  /** SSC Algebra and Geometry, 2020 on. */
  sscMathsNew: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(A)", each: 1 },
      { ref: "Q1(B)", each: 1 },
      { ref: "Q2(A)", each: 2, attempt: 2 },
      { ref: "Q2(B)", each: 2, attempt: 4 },
      { ref: "Q3(A)", each: 3, attempt: 1 },
      { ref: "Q3(B)", each: 3, attempt: 2 },
      { ref: "Q4", each: 4, attempt: 2 },
      { ref: "Q5", each: 3, attempt: 1 },
    ],
  },
  /** SSC Science and Technology I and II, 2016-2019. Q.1 (A) is printed in
   *  sub-groups ((1) fill in, (2) true or false, ...) of one-mark items. */
  sscScienceOld: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(A)", each: 1, leaf: true },
      { ref: "Q1(B)", each: 1 },
      { ref: "Q2", each: 2, attempt: 5 },
      { ref: "Q3", each: 3, attempt: 5 },
      { ref: "Q4", each: 5, attempt: 1 },
    ],
  },
  /** SSC Science and Technology I and II, 2020 on. */
  sscScienceNew: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(A)", each: 1 },
      { ref: "Q1(B)", each: 1 },
      { ref: "Q2(A)", each: 2, attempt: 2 },
      { ref: "Q2(B)", each: 2, attempt: 3 },
      { ref: "Q3", each: 3, attempt: 5 },
      { ref: "Q4", each: 5, attempt: 1 },
    ],
  },
  /** SSC Geography, 2020 on (Q.6 is (A) OR (B)). */
  sscGeography: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1", each: 1 },
      { ref: "Q2", each: 1 },
      { ref: "Q3", each: 1, attempt: 4 },
      { ref: "Q4(A)", each: 1, attempt: 4 },
      { ref: "Q4(B)", each: 1, attempt: 4 },
      { ref: "Q5", each: 3, attempt: 2 },
      { ref: "Q6", each: 6, or: true },
      { ref: "Q7", each: 4, attempt: 2 },
    ],
  },
  /** SSC Geography 2024: Q.3 is short notes, any two of three [4]. */
  sscGeography2024: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1", each: 1 },
      { ref: "Q2", each: 1 },
      { ref: "Q3", each: 2, attempt: 2 },
      { ref: "Q4(A)", each: 1, attempt: 4 },
      { ref: "Q4(B)", each: 1, attempt: 4 },
      { ref: "Q5", each: 3, attempt: 2 },
      { ref: "Q6", each: 6, or: true },
      { ref: "Q7", each: 4, attempt: 2 },
    ],
  },
  /** SSC Geography 2022: the printed paper has no Q.2; Q.1 is in two groups. */
  sscGeography2022: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(A)", each: 1 },
      { ref: "Q1(B)", each: 1 },
      { ref: "Q3", each: 1, attempt: 4 },
      { ref: "Q4(A)", each: 1, attempt: 4 },
      { ref: "Q4(B)", each: 1, attempt: 4 },
      { ref: "Q5", each: 3, attempt: 2 },
      { ref: "Q6", each: 6, or: true },
      { ref: "Q7", each: 4, attempt: 2 },
    ],
  },
  /** SSC History and Political Science (one paper; Q.6-9 are Political Science). */
  sscHistory: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(A)", each: 1 },
      { ref: "Q1(B)", each: 1 },
      { ref: "Q2(A)", each: 2, attempt: 2 },
      { ref: "Q2(B)", each: 2, attempt: 2 },
      { ref: "Q3", each: 2, attempt: 2 },
      { ref: "Q4", marks: [1, 1, 2] },
      { ref: "Q5", each: 3, attempt: 2 },
      { ref: "Q6", each: 1 },
      { ref: "Q7", each: 2, attempt: 2 },
      { ref: "Q8(A)", each: 2, attempt: 1 },
      { ref: "Q8(B)", each: 2, attempt: 1 },
      { ref: "Q9", each: 2, attempt: 1 },
    ],
  },
  /** SSC Marathi (first language), 2024 on: five विभाग, 80 marks, 3 hours.
   *  Q.2 (आ) is one poem of two (कोणत्याही एका कवितेसंबंधी); Q.5 (अ) is a letter
   *  (itself one of two) OR a summary; Q.4 (आ) (1) prints four one-mark items
   *  under one heading, so they are parts of a four-mark question. */
  sscMarathiFirst: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(अ)", marks: [2, 2, 3] },
      { ref: "Q1(आ)", marks: [2, 2, 3] },
      { ref: "Q1(इ)", each: 2 },
      { ref: "Q2(अ)", each: 2 },
      { ref: "Q2(आ)", each: 4, or: true },
      { ref: "Q2(इ)", each: 4 },
      { ref: "Q3", each: 3, attempt: 2 },
      { ref: "Q4(अ)", marks: [2, 2, 4] },
      { ref: "Q4(आ)", marks: [4, 2, 1, 1] },
      { ref: "Q5(अ)", each: 6, or: true },
      { ref: "Q5(आ)", each: 5, attempt: 2 },
      { ref: "Q5(इ)", each: 8, attempt: 1 },
    ],
  },
  /** SSC English (first language), 2024 on: six sections in seven questions, 80
   *  marks, 3 hours. Each grammar item, passage activity and writing task is a
   *  row; the A1/A2 or B1/B2 of a writing task are the two sides of an OR. */
  sscEnglishFirst: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(A)(A1)", each: 1, attempt: 4 },
      { ref: "Q1(A)(A2)", each: 2, attempt: 2 },
      { ref: "Q1(B)", each: 2, attempt: 1 },
      { ref: "Q2(A)", marks: [2, 2, 2, 2, 2] },
      { ref: "Q2(B)", marks: [2, 2, 2, 2, 2] },
      { ref: "Q3(A)", marks: [2, 2, 1] },
      { ref: "Q3(B)", each: 5 },
      { ref: "Q4(A)", marks: [2, 2, 2, 2, 2] },
      { ref: "Q4(B)", each: 5 },
      { ref: "Q5(A)", each: 5, or: true },
      { ref: "Q6(A)", each: 5, or: true },
      { ref: "Q6(B)", each: 5, or: true },
      { ref: "Q7(A)", each: 5, or: true },
      { ref: "Q7(B)", each: 5, or: true },
    ],
  },
  /** SSC Sanskrit (full, code 27), every sitting 2020-2026: six विभाग (8, 20,
   *  18, 9, 17, 8), 80 marks, 3 hours. Read from the printed marks on each
   *  task; all six papers print the same scheme. A lettered task's sub-items
   *  (क, ख ...) are parts of its numbered activity, which carries the marks.
   *  Q4(अ) is sentence-making OR translation; Q4(आ) is one essay of three OR a
   *  picture description, so any one of its four. */
  sscSanskrit: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1", marks: [4, 2, 2] },
      { ref: "Q2(अ)", marks: [3, 2, 2] },
      { ref: "Q2(आ)", marks: [3, 2, 2] },
      { ref: "Q2(इ)", each: 4, attempt: 1 },
      { ref: "Q2(ई)", each: 2, attempt: 1 },
      { ref: "Q3(अ)", marks: [2, 2] },
      { ref: "Q3(आ)", each: 2, attempt: 1 },
      { ref: "Q3(इ)", marks: [4, 2] },
      { ref: "Q3(ई)", marks: [2] },
      { ref: "Q3(उ)", each: 2, attempt: 2 },
      { ref: "Q4(अ)", each: 4, or: true },
      { ref: "Q4(आ)", each: 5, attempt: 1 },
      { ref: "Q5(अ)", each: 2 },
      { ref: "Q5(आ)", each: 3, attempt: 3 },
      { ref: "Q6(अ)", each: 1, attempt: 4 },
      { ref: "Q6(आ)", marks: [2, 2] },
    ],
  },
  /** SSC Sanskrit (composite, paper D), every sitting 2020-2026: four विभाग
   *  (6, 14, 10, 10), 40 marks, 2 hours. Q3(अ) is any four of five one-mark
   *  tasks on the verse. */
  sscSanskritComposite: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1", marks: [3, 2, 1] },
      { ref: "Q2(अ)", marks: [2, 2] },
      { ref: "Q2(आ)", marks: [2, 2] },
      { ref: "Q2(इ)", each: 4, attempt: 1 },
      { ref: "Q2(ई)", each: 2, attempt: 1 },
      { ref: "Q3(अ)", each: 1, attempt: 4 },
      { ref: "Q3(आ)", each: 2, attempt: 2 },
      { ref: "Q3(इ)", each: 2, attempt: 1 },
      { ref: "Q4(अ)", marks: [2, 2] },
      { ref: "Q4(आ)", each: 2, attempt: 2 },
      { ref: "Q4(इ)", marks: [2] },
    ],
  },
  /** SSC Hindi (full, code 15, book लोकभारती): five विभाग (गद्य 20, पद्य 12,
   *  पूरक पठन 8, भाषा अध्ययन 14, रचना 26), 80 marks, 3 hours. Read from the
   *  printed marks on each task. A numbered task's sub-items ((i), (ii)) are
   *  parts of it, and an "अथवा" side is the same task's alternative. Q1(इ) is
   *  the unseen passage; Q5(इ) is one essay of three. */
  sscHindi: {
    maxMarks: 80,
    minutes: 180,
    blocks: [
      { ref: "Q1(अ)", marks: [2, 2, 2, 2] },
      { ref: "Q1(आ)", marks: [2, 2, 2, 2] },
      { ref: "Q1(इ)", marks: [2, 2] },
      { ref: "Q2(अ)", marks: [2, 2, 2] },
      { ref: "Q2(आ)", marks: [2, 2, 2] },
      { ref: "Q3(अ)", marks: [2, 2] },
      { ref: "Q3(आ)", marks: [2, 2] },
      { ref: "Q4", marks: [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2] },
      { ref: "Q5(अ)", marks: [5, 4] },
      { ref: "Q5(आ)", marks: [5, 5] },
      { ref: "Q5(इ)", each: 7, attempt: 1 },
    ],
  },
  /** SSC Hindi (composite, paper B, book लोकवाणी): four विभाग (गद्य 12, पद्य 8,
   *  भाषा अध्ययन 8, रचना 12), 40 marks, 2 hours. Q4(अ)(1) is a letter OR a
   *  second letter, Q4(अ)(2) a story OR an advertisement; Q4(आ) is one essay of
   *  two. */
  sscHindiComposite: {
    maxMarks: 40,
    minutes: 120,
    blocks: [
      { ref: "Q1(अ)", marks: [2, 2, 2] },
      { ref: "Q1(आ)", marks: [2, 2, 2] },
      { ref: "Q2(अ)", marks: [2, 2] },
      { ref: "Q2(आ)", marks: [2, 2] },
      { ref: "Q3", marks: [1, 1, 1, 1, 2, 2] },
      { ref: "Q4(अ)", marks: [4, 4] },
      { ref: "Q4(आ)", each: 4, attempt: 1 },
    ],
  },
} satisfies Record<string, MarksPattern>;

export type PatternName = keyof typeof MH_PATTERNS;

// A supplementary-sitting id carries its sitting ("alg-2024-jul"); see
// scripts/mh-ssc-10/config.ts. It prints the same scheme as that year's March paper.
const SSC_ID = /^([a-z0-9]+)-(\d{4})(?:-(jul|jun))?$/;
const SITTING_WORD: Record<string, string> = { jul: "july", jun: "june" };

/** The slug and group of an SSC paper. A supplementary paper shares its subject
 *  and year with the March paper, so it gets its own of both ("2024-july"); the
 *  listing then shows it as a second group in that year, labelled by its sitting. */
export function sscSittingSlugs(subjectSlug: string, id: string, year: number): { slug: string; groupSlug: string } {
  const sitting = SSC_ID.exec(id)?.[3];
  const suffix = sitting ? `-${SITTING_WORD[sitting]}` : "";
  return { slug: `${subjectSlug}-${year}${suffix}`, groupSlug: `${year}${suffix}` };
}

/** The pattern for an SSC paper, by its data id ("alg-2016", "sci2-2024", "alg-2024-jul"). */
export function sscPatternFor(id: string): PatternName | null {
  const m = SSC_ID.exec(id);
  if (!m) return null;
  const [, subj, y] = m;
  const year = Number(y);
  if (subj === "alg" || subj === "geo") return year <= 2018 ? "sscMathsOld" : year === 2019 ? "sscMaths2019" : "sscMathsNew";
  if (subj === "sci1" || subj === "sci2") return year <= 2019 ? "sscScienceOld" : "sscScienceNew";
  if (subj === "geog") return year === 2022 ? "sscGeography2022" : year === 2024 ? "sscGeography2024" : "sscGeography";
  if (subj === "hist") return "sscHistory";
  if (subj === "mar1") return "sscMarathiFirst";
  if (subj === "eng1") return "sscEnglishFirst";
  if (subj === "san") return "sscSanskrit";
  if (subj === "sanc") return "sscSanskritComposite";
  if (subj === "hin") return "sscHindi";
  if (subj === "hinc") return "sscHindiComposite";
  return null;
}
