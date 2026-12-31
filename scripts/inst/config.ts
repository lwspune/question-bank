/**
 * Institute-tests lane constants: ISI B.Stat/B.Math, CMI BSc, CUSAT CAT. README.md has the
 * method; lib.ts the pure core.
 *
 * A paper id is "<exam>/<paper>": isi/2017-uga, cmi/2025, cusat/2024-s1. Its transcription is
 * data/<exam>/<paper>.blocks.txt, beside it an optional key (.key.json, the institute's own),
 * second pass (.pass2.json), adjudications (.adjudication.json) and figure boxes (.figures.json).
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

import { CATALOG } from "../jee-adv/config";

export { ORG_ID, CREATED_BY } from "../practice/config";

/**
 * Chapter names allowed per subject: the JEE catalog, plus olympiad-style
 * chapters ISI and CMI need. planPaper refuses any other name.
 */
export const CHAPTERS: Readonly<Record<string, readonly string[]>> = {
  Mathematics: [...CATALOG.Maths, "Number Theory", "Inequalities", "Polynomials", "Plane Geometry", "Sets", "Linear Inequalities", "Linear Programming", "Mathematical Induction"],
  Physics: CATALOG.Physics,
  Chemistry: [...new Set([...CATALOG.Chemistry, "States of Matter", "Redox Reactions"])],
  // BITSAT's Part II
  "English Proficiency": ["Vocabulary", "Grammar and Usage", "Sentence and Paragraph Order", "Reading Comprehension"],
  "Logical Reasoning": [
    "Analogy and Classification",
    "Series",
    "Coding and Decoding",
    "Blood Relations and Directions",
    "Ordering and Arrangement",
    "Syllogisms and Conclusions",
    "Arithmetic and Symbol Reasoning",
    "Figure Reasoning",
  ],
};

export type InstExam = "isi" | "cmi" | "cusat" | "bitsat";

/** Sources, page renders and cut figures live outside the repo. */
export const SOURCE_ROOT: Record<InstExam, string> = {
  isi: "C:/Vilas/PYQVault/PYQs/ISI",
  cmi: "C:/Vilas/PYQVault/PYQs/CMI",
  cusat: "C:/Vilas/PYQVault/PYQs/CUSAT_CAT",
  bitsat: "C:/Vilas/PYQVault/PYQs/BITSAT",
};
export const DATA = join(__dirname, "data");

export type ExamCfg = {
  /** exams.name in the database; must match EXAM_REGISTRY's examName. */
  examName: string;
  /** Whose key it is, in notices. */
  authority: string;
};
export const EXAMS: Record<InstExam, ExamCfg> = {
  isi: { examName: "ISI B.Stat and B.Math", authority: "ISI's answer key" },
  cmi: { examName: "CMI Entrance", authority: "CMI's solutions" },
  cusat: { examName: "CUSAT CAT", authority: "CUSAT's answer key" },
  // BITS publishes neither papers nor keys: the key read here is the source site's own, a check only
  bitsat: { examName: "BITSAT", authority: "the printed answer key" },
};

export type PaperCfg = {
  exam: InstExam;
  paper: string;
  /** The source PDF (or .docx), under the exam's SOURCE_ROOT. */
  file: string;
  /** Year the paper was sat. */
  year: number;
  /** questions.source_file: one per paper. */
  sourceFile: string;
  /** The bracket a student sees beside the year; null when the year alone names the sitting. */
  pyqNote: string | null;
  /** [subject, first, last] question-number runs; one run for a single-subject paper. */
  subjects: [string, number, number][];
  /** No key exists: every answer is our two passes, stamped derived_model. */
  derived: boolean;
};

/** questions.derived_model for a paper with no key: shown wherever the answer is. */
export const DERIVED_MODEL = "claude-opus-5-5 · solved and checked by hand (no official key is published)";

const isi = (year: number, kind: "UGA" | "UGB"): PaperCfg => ({
  exam: "isi",
  paper: `${year}-${kind.toLowerCase()}`,
  file: `BStat-BMath-${kind}-${year}.pdf`,
  year,
  sourceFile: `ISI B.Stat-B.Math ${year} ${kind}`,
  pyqNote: kind,
  subjects: [["Mathematics", 1, kind === "UGA" ? 30 : 10]],
  derived: true,
});

/** 2015 and 2016 are ISI's sample questions and a model paper, 2026 a sample paper: not sittings. */
export const ISI_YEARS = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024] as const;

/**
 * CMI BSc Mathematics entrance: Part A short answers (NUM or SUBJ), Part B proofs (SUBJ,
 * numbered after Part A, their printed label in no=). 2022 was held twice. Papers 2012 to 2025;
 * CMI publishes solutions for every one of them. 2010 and 2011 (no solutions) are left out.
 */
const cmi = (paper: string, year: number, note: string | null = null): PaperCfg => ({
  exam: "cmi",
  paper,
  file: `ugmath${paper}.pdf`,
  year,
  sourceFile: `CMI BSc Mathematics ${paper}`,
  pyqNote: note,
  subjects: [["Mathematics", 1, 50]],
  derived: false,
});

export const CMI_PAPERS: PaperCfg[] = [
  ...[2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021].map((y) => cmi(String(y), y)),
  cmi("2022-22may", 2022, "22 May"),
  cmi("2022-23may", 2022, "23 May"),
  ...[2023, 2024, 2025].map((y) => cmi(String(y), y)),
];

/**
 * CUSAT CAT B.Tech (paper 101), one paper per shift: Physics 1-75, Chemistry 76-135, Mathematics
 * 136-225, all MCQ. CUSAT prints its key on the last pages (cusat_key.py reads it). 2024 and 2025
 * only for now (owner, 2026-12-14). 2025 shifts 2 and 3 print their key as PROVISIONAL.
 */
const CUSAT_FILES: Record<string, string> = {
  "2024-s1": "2024_BTech_Shift1.pdf",
  "2024-s2": "2024_BTech_Shift2.pdf",
  "2024-s3": "2024_BTech_Shift3.pdf",
  "2024-s4": "2024_BTech_Shift4.pdf",
  "2024-s5": "2024_BTech_Shift5.pdf",
  "2025-s1": "2025_BTech_Shift1.pdf",
  "2025-s2": "2025_BTech_Shift2.pdf",
  "2025-s3": "2025_BTech_Shift3.pdf",
  "2025-s4": "2025_BTech_Shift4.pdf",
};
const cusat = (paper: string): PaperCfg => ({
  exam: "cusat",
  paper,
  file: CUSAT_FILES[paper],
  year: Number(paper.slice(0, 4)),
  sourceFile: `CUSAT CAT ${paper.slice(0, 4)} Shift ${paper.slice(-1)}`,
  pyqNote: `Shift ${paper.slice(-1)}`,
  subjects: [
    ["Physics", 1, 75],
    ["Chemistry", 76, 135],
    ["Mathematics", 136, 225],
  ],
  derived: false,
});
export const CUSAT_PAPERS: PaperCfg[] = Object.keys(CUSAT_FILES).map(cusat);

/**
 * BITSAT, one 130-question paper a year 2022-2026: Chemistry 1-30, English Proficiency 31-40,
 * Logical Reasoning 41-60, Mathematics 61-100, Physics 101-130, all MCQ. BITS publishes no paper
 * and no key; the source and what that means are in BITSAT.md.
 */
export const BITSAT_YEARS = [2022, 2023, 2024, 2025, 2026] as const;
const bitsat = (year: number): PaperCfg => ({
  exam: "bitsat",
  paper: String(year),
  file: `examgoal/BITSAT_${year}.pdf`,
  year,
  sourceFile: `BITSAT ${year}`,
  pyqNote: null,
  subjects: [
    ["Chemistry", 1, 30],
    ["English Proficiency", 31, 40],
    ["Logical Reasoning", 41, 60],
    ["Mathematics", 61, 100],
    ["Physics", 101, 130],
  ],
  derived: true,
});
export const BITSAT_PAPERS: PaperCfg[] = BITSAT_YEARS.map(bitsat);

export const PAPERS: PaperCfg[] = [...ISI_YEARS.flatMap((y) => [isi(y, "UGA"), isi(y, "UGB")]), ...CMI_PAPERS, ...CUSAT_PAPERS, ...BITSAT_PAPERS];

export function paperCfg(id: string): PaperCfg {
  const p = PAPERS.find((x) => `${x.exam}/${x.paper}` === id);
  if (!p) throw new Error(`unknown paper "${id}" (expected e.g. isi/2017-uga)`);
  return p;
}

export const subjectOf = (p: PaperCfg) => (n: number) => p.subjects.find(([, a, b]) => n >= a && n <= b)?.[0] ?? "?";

export const dataFile = (p: PaperCfg, ext: string) => join(DATA, p.exam, `${p.paper}.${ext}`);

/** A picture option (header flag optfig): <SOURCE_ROOT>/figures/<paper>/Q<nnn>-A.png. */
export const optionFigurePath = (p: PaperCfg, n: number, label: string) =>
  join(SOURCE_ROOT[p.exam], "figures", p.paper, `Q${String(n).padStart(3, "0")}-${label}.png`);

/** A question's figure: <SOURCE_ROOT>/figures/<paper>/Q<nn>.png. */
export const figurePath = (p: PaperCfg, n: number) => {
  const stem = join(SOURCE_ROOT[p.exam], "figures", p.paper, `Q${String(n).padStart(3, "0")}`);
  return existsSync(`${stem}.jpg`) ? `${stem}.jpg` : `${stem}.png`;
};
