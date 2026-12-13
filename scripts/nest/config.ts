/**
 * NEST lane constants. README.md has the method; lib.ts the pure core.
 *
 * NEST (National Entrance Screening Test) is the entrance to the five-year integrated MSc at
 * NISER Bhubaneswar and UM-DAE CEBS Mumbai, sat after Class 12. Every paper here is NEST's own,
 * from nestexam.in/qnsans/ (SOURCES.tsv in ROOT), each with its answers marked on the page:
 *
 *   2018-2023  the online exam's master sheets (2019-2021 the response sheets): a tick marks
 *              each correct option (key "tick")
 *   2024       typeset papers, the correct option printed in bold (key "bold")
 *   2025, 2026 NEST's final keys, "correct answers are option A in all the questions" (2026:
 *              except Mathematics Q12, "answer stands corrected as B"). Stored in a fixed seeded
 *              order (lib.ts storedOrder), or every answer would be A.
 *
 * 2024-2026 print every question again in Hindi: stored as a translation (lang "hi").
 * Scope (owner, 2026-12-13): 2018-2026. 2007-2017 are an older pattern, left out for now.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";

/** The exams.name of the row every NEST question hangs off. */
export const EXAM_NAME = "NEST";
/** Whose key it is: named in an override's or a dropped question's notice. */
export const AUTHORITY = "NEST";
/** Stamped on a question NEST printed no key for (lib.ts derivedQuestions). */
export const DERIVED_MODEL = "claude-opus-5-5 · solved and checked by hand (NEST's 2024 paper prints no key for this subject)";

/** Papers, page renders (work/) and figure crops (figures/) live outside the repo. */
export const ROOT = "C:/Vilas/PYQVault/PYQs/NEST";
export const DATA = join(__dirname, "data");

export const SUBJECT_ORDER = ["General", "Biology", "Chemistry", "Mathematics", "Physics"] as const;
export type NestSubject = (typeof SUBJECT_ORDER)[number];

export type KeyMode = "tick" | "bold" | "first";
export type Marking = { correct: number; wrong: number };
/** One section of a paper: its subject, how many questions, their type and marks. */
export type NestSection = { subject: NestSubject; count: number; type: "MCQ" | "MSQ"; marking: Marking };

export type NestPaperConfig = {
  file: string;
  year: number;
  /** 1 or 2 where NEST ran two sessions with different papers (2019-2024). */
  session: number | null;
  keyMode: KeyMode;
  /** The paper prints a Hindi copy of every question. */
  hindi: boolean;
  durationMins: number;
  /**
   * Subjects stored in a seeded order although the key is real: 2018's master sheet lists the right
   * option first in nearly every General and Biology question, which a mock would give away.
   */
  shuffleSubjects?: readonly NestSubject[];
  /** In paper order (lib.ts numbers the paper 1..N through them). Filled once the paper is read. */
  sections: readonly NestSection[];
};

const PLUS3: Marking = { correct: 3, wrong: -1 };
/** 2024-2026: four sections of 20 single-correct MCQs, +3 / -1 / 0 (NEST 2026 brochure, section 14). */
const FOUR_BY_20: readonly NestSection[] = (["Biology", "Chemistry", "Mathematics", "Physics"] as const).map((subject) => ({
  subject,
  count: 20,
  type: "MCQ" as const,
  marking: PLUS3,
}));

/**
 * 2019-2023 (the master sheets): per subject, single-correct MCQs then multiple-correct MSQs, the
 * marks printed on every question ("Correct Marks : 2.5 Wrong Marks : 1"). An MSQ scores only when
 * the chosen set is exactly the key, and never loses marks.
 */
const tickSections = (mcq: number, msq: number, mcqMark: Marking, msqMark: Marking): readonly NestSection[] =>
  (["Biology", "Chemistry", "Mathematics", "Physics"] as const).flatMap((subject) => [
    { subject, count: mcq, type: "MCQ" as const, marking: mcqMark },
    { subject, count: msq, type: "MSQ" as const, marking: msqMark },
  ]);
const MCQ_25: Marking = { correct: 2.5, wrong: -1 };
const MSQ_4: Marking = { correct: 4, wrong: 0 };
/** 2019-2020: the General section, 10 single-correct MCQs at +3 / -1, before the four subjects. */
const GENERAL_10: NestSection = { subject: "General", count: 10, type: "MCQ", marking: PLUS3 };
/** 2018: the same General section with no negative marking ("Correct Marks : 3 Wrong Marks : 0"). */
const GENERAL_10_NONEG: NestSection = { subject: "General", count: 10, type: "MCQ", marking: { correct: 3, wrong: 0 } };

export const PAPERS: Readonly<Record<string, NestPaperConfig>> = {
  "2023-s1": { file: "NEST-2023-Session-1.pdf", year: 2023, session: 1, keyMode: "tick", hindi: false, durationMins: 210, sections: tickSections(12, 5, MCQ_25, MSQ_4) },
  "2023-s2": { file: "NEST-2023-Session-2.pdf", year: 2023, session: 2, keyMode: "tick", hindi: false, durationMins: 210, sections: tickSections(12, 5, MCQ_25, MSQ_4) },
  "2020-s1": { file: "NEST-2020-Session-1.pdf", year: 2020, session: 1, keyMode: "tick", hindi: false, durationMins: 210, sections: [GENERAL_10, ...tickSections(10, 5, PLUS3, MSQ_4)] },
  "2020-s2": { file: "NEST-2020-Session-2.pdf", year: 2020, session: 2, keyMode: "tick", hindi: false, durationMins: 210, sections: [GENERAL_10, ...tickSections(10, 5, PLUS3, MSQ_4)] },
  "2019-s1": { file: "NEST-2019-Session-1.pdf", year: 2019, session: 1, keyMode: "tick", hindi: false, durationMins: 210, sections: [GENERAL_10, ...tickSections(10, 5, PLUS3, MSQ_4)] },
  "2019-s2": { file: "NEST-2019-Session-2.pdf", year: 2019, session: 2, keyMode: "tick", hindi: false, durationMins: 210, sections: [GENERAL_10, ...tickSections(10, 5, PLUS3, MSQ_4)] },
  "2018": { file: "NEST-18.pdf", year: 2018, session: null, keyMode: "tick", hindi: false, durationMins: 180, shuffleSubjects: ["General", "Biology"], sections: [GENERAL_10_NONEG, ...tickSections(10, 5, PLUS3, MSQ_4)] },
  "2021-s1": { file: "NEST-2021-Session-1.pdf", year: 2021, session: 1, keyMode: "tick", hindi: false, durationMins: 210, sections: tickSections(12, 5, MCQ_25, MSQ_4) },
  "2021-s2": { file: "NEST-2021-Session-2.pdf", year: 2021, session: 2, keyMode: "tick", hindi: false, durationMins: 210, sections: tickSections(12, 5, MCQ_25, MSQ_4) },
  "2022-s1": { file: "NEST-2022-Session-1.pdf", year: 2022, session: 1, keyMode: "tick", hindi: false, durationMins: 210, sections: tickSections(12, 5, MCQ_25, MSQ_4) },
  "2022-s2": { file: "NEST-2022-Session-2.pdf", year: 2022, session: 2, keyMode: "tick", hindi: false, durationMins: 210, sections: tickSections(12, 5, MCQ_25, MSQ_4) },
  "2024-s1": { file: "NEST-2024-Session-1.pdf", year: 2024, session: 1, keyMode: "bold", hindi: true, durationMins: 180, sections: FOUR_BY_20 },
  "2024-s2": { file: "NEST-2024-Session-2.pdf", year: 2024, session: 2, keyMode: "bold", hindi: true, durationMins: 180, sections: FOUR_BY_20 },
  "2025": { file: "NEST-25.pdf", year: 2025, session: null, keyMode: "first", hindi: true, durationMins: 180, sections: FOUR_BY_20 },
  "2026": { file: "NEST-26.pdf", year: 2026, session: null, keyMode: "first", hindi: true, durationMins: 180, sections: FOUR_BY_20 },
};

/** A question's figure: figures/<paper>/Q<nn>.png; an option picture Q<nn>-<printed letter>.png. */
export const figurePath = (paper: string, n: number, option?: string) => {
  const stem = join(ROOT, "figures", paper, `Q${String(n).padStart(2, "0")}${option ? `-${option}` : ""}`);
  return existsSync(`${stem}.jpg`) ? `${stem}.jpg` : `${stem}.png`;
};
