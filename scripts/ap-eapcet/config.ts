/**
 * AP EAPCET lane constants. README.md has the method; lib.ts the pure core.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CATALOG as KCET } from "../kcet/config";

/**
 * The lane serves two boards' EAPCET: AP (APSCHE) and TS (TGCHE, Telangana), the same TCS master
 * paper. A TS paper id starts "ts-". Sources, extracted pictures (work/<paper>/) and cut figures
 * (figures/<paper>/) live outside the repo, under each board's folder.
 */
export type Board = "ap" | "ts";
export const boardOf = (paper: string): Board => (paper.startsWith("ts-") ? "ts" : "ap");
export const ROOTS: Record<Board, string> = { ap: "C:/Vilas/PYQVault/PYQs/AP_EAPCET", ts: "C:/Vilas/PYQVault/PYQs/TS_EAPCET" };
export const ROOT = ROOTS.ap;
export const DATA = join(__dirname, "data");
export const workDir = (paper: string) => join(ROOTS[boardOf(paper)], "work", paper);

/** A question's figure: figures/<paper>/Q<nnn>.png. */
export const figurePath = (paper: string, n: number) => join(ROOTS[boardOf(paper)], "figures", paper, `Q${String(n).padStart(3, "0")}.png`);
export const hasFigureFile = (paper: string, n: number) => existsSync(figurePath(paper, n));

export type Stream = "engineering" | "agriculture";

/** The exams.name of each stream's row (two exams, one picker family; owner 2026-12-09). */
export const EXAM_NAMES: Record<Stream, string> = {
  engineering: "AP EAPCET Engineering",
  agriculture: "AP EAPCET Agriculture and Pharmacy",
};

/** TS EAPCET's exam rows (two exams, one picker family, as AP). */
export const TS_EXAM_NAMES: Record<Stream, string> = {
  engineering: "TS EAPCET Engineering",
  agriculture: "TS EAPCET Agriculture and Pharmacy",
};

/** Who set each board's key (the green ticks): the key's authority in notices. */
export const AUTHORITY: Record<Board, string> = { ap: "APSCHE", ts: "TGCHE" };

/**
 * Every TS EAPCET master paper we hold: TGCHE posts them behind the candidate login for two days,
 * so these are AglaSem's re-hosted page images (TS_EAPCET/SOURCES.tsv). 2025: Agriculture and
 * Pharmacy 29-30 April, Engineering 2-4 May; 2026: Agriculture and Pharmacy 4-5 May, Engineering
 * 9-11 May. Not every shift was re-hosted, and 2025 Engineering 4 May Shift 2 is only 12 pages.
 * Paper id = "ts-<year>-<MMDD>-s<shift>".
 */
export const TS_PAPERS: Record<string, { stream: Stream; year: number; day: number; month: "April" | "May"; shift: 1 | 2 }> = Object.fromEntries(
  (
    [
      [2025, "April", 29, 1, "agriculture"], [2025, "April", 29, 2, "agriculture"], [2025, "April", 30, 1, "agriculture"],
      [2025, "May", 2, 1, "engineering"], [2025, "May", 2, 2, "engineering"], [2025, "May", 3, 1, "engineering"],
      [2025, "May", 3, 2, "engineering"], [2025, "May", 4, 1, "engineering"], [2025, "May", 4, 2, "engineering"],
      [2026, "May", 4, 1, "agriculture"], [2026, "May", 4, 2, "agriculture"], [2026, "May", 5, 1, "agriculture"],
      [2026, "May", 9, 1, "engineering"], [2026, "May", 9, 2, "engineering"], [2026, "May", 10, 1, "engineering"],
      [2026, "May", 10, 2, "engineering"], [2026, "May", 11, 1, "engineering"], [2026, "May", 11, 2, "engineering"],
    ] as const
  ).map(([year, month, day, shift, stream]) => [
    `ts-${year}-${month === "April" ? "04" : "05"}${String(day).padStart(2, "0")}-s${shift}`,
    { stream, year, day, month, shift },
  ]),
);

/**
 * Every master paper APSCHE posted for 2026 (EAPCET_ExamPapers.aspx, "Master ... Question Paper With
 * Preliminary Keys"): 12-18 May Engineering, 19-20 May Agriculture and Pharmacy, two shifts a day.
 * Paper id = "<year>-<MMDD>-s<shift>".
 */
export const PAPERS: Record<string, { file: string; stream: Stream; day: number; month: "May"; shift: 1 | 2 }> = Object.fromEntries(
  [12, 13, 14, 15, 18, 19, 20].flatMap((day) =>
    ([1, 2] as const).map((shift) => [
      `2026-05${day}-s${shift}`,
      {
        file: join(ROOT, "2026", `QPK_${day}TH_MAY2026_SHIFT_${shift}.pdf`),
        stream: (day >= 19 ? "agriculture" : "engineering") as Stream,
        day,
        month: "May" as const,
        shift,
      },
    ]),
  ),
);

/** The printed sections in paper order, questions numbered 1-160 straight through. */
export const SECTIONS: Record<Stream, { subject: string; count: number }[]> = {
  engineering: [
    { subject: "Mathematics", count: 80 },
    { subject: "Physics", count: 40 },
    { subject: "Chemistry", count: 40 },
  ],
  agriculture: [
    { subject: "Botany", count: 40 },
    { subject: "Zoology", count: 40 },
    { subject: "Physics", count: 40 },
    { subject: "Chemistry", count: 40 },
  ],
};

/**
 * Chapters: KCET's (JEE Mains' names plus the NCERT chapters KCET asks), so the engineering
 * exams' maps line up, plus the AP Intermediate chapters no JEE name holds; NEET's for Botany
 * and Zoology. A transcription naming any other chapter is refused.
 */
export const CATALOG = {
  Mathematics: [...KCET.Mathematics, "Hyperbolic Functions", "Partial Fractions", "Theory of Equations", "Pair of Straight Lines", "Locus and Transformation of Axes"],
  Physics: [...KCET.Physics],
  Chemistry: [...KCET.Chemistry],
  Botany: [
    "The Living World",
    "Biological Classification",
    "Plant Kingdom",
    "Morphology of Flowering Plants",
    "Anatomy of Flowering Plants",
    "Cell: The Unit of Life",
    "Cell Cycle and Cell Division",
    "Transport in Plants",
    "Mineral Nutrition",
    "Photosynthesis in Higher Plants",
    "Respiration in Plants",
    "Plant Growth and Development",
    "Sexual Reproduction in Flowering Plants",
    "Principles of Inheritance and Variation",
    "Molecular Basis of Inheritance",
    "Microbes in Human Welfare",
    "Organisms and Populations",
    "Ecosystem",
    "Biodiversity and Conservation",
    "Biomolecules",
    "Biotechnology: Principles and Processes",
    "Biotechnology and its Applications",
    "Strategies for Enhancement in Food Production",
  ],
  Zoology: [
    "Animal Kingdom",
    "Structural Organisation in Animals",
    "Digestion and Absorption",
    "Breathing and Exchange of Gases",
    "Body Fluids and Circulation",
    "Excretory Products and their Elimination",
    "Locomotion and Movement",
    "Neural Control and Coordination",
    "Chemical Coordination and Integration",
    "Human Reproduction",
    "Reproductive Health",
    "Evolution",
    "Human Health and Disease",
    "Biotechnology: Principles and Processes",
    "Biotechnology and its Applications",
    "Biomolecules",
    "Environmental Issues",
    "Cell: The Unit of Life",
    "Principles of Inheritance and Variation",
    "Molecular Basis of Inheritance",
    "Organisms and Populations",
    "Strategies for Enhancement in Food Production",
  ],
} as const satisfies Record<string, readonly string[]>;
