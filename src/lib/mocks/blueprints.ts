/**
 * Exam-pattern blueprints for PYQ mock tests.
 *
 * A "mock" is a real past paper served whole (see reconstruct.ts) — so a
 * blueprint carries only the DELIVERY shape the bank can't infer: how long the
 * paper runs, how it's marked, and which bank subject(s) compose each section.
 * The question COUNT per section is the faithfulness contract validated against
 * the reconstructed rows in reconstruct.ts.
 *
 * Marking is uniform-per-paper for NDA (every question the same +/-), so
 * totalMarks = totalQuestions * marking.correct. Exams with variable per-question
 * marks would move `marking` down to the section level; NDA doesn't need that yet.
 *
 * Pure data — unit-tested in tests/mock-blueprints.test.ts.
 */

import type { MockAnswerKey, MsqScheme } from "./answers";
import type { Marking } from "./marking";

/** A question's type as a section reads it (UCEED sections by type). */
type PaperFormat = MockAnswerKey["kind"];

export type MockSectionBlueprint = {
  /** Stable key stamped on every question in this section (grouping + palette). */
  key: string;
  label: string;
  /** Bank subject name(s) that compose this section. Maths is one subject;
   *  the GAT General-Knowledge section spans several; NEET's Biology spans
   *  Botany + Zoology (content-mixed). */
  subjects: string[];
  /**
   * How many questions the real paper puts in this section — a HARD faithfulness
   * contract when present. Omitted for exams whose section size varies by sitting
   * (NEET: 180- vs 200-question layouts, and a content-split Biology block) — for
   * those, buildMockPaper derives totals from the actual rows (soft-count).
   */
  count?: number;
  /**
   * Marking for THIS section, when it differs from the paper's.
   *
   * IPMAT Indore is +4 throughout but its Short Answer section carries NO
   * negative marking, while both MCQ sections are -1. A single paper-level
   * scheme would penalise every SA mistake and report a wrong score for every
   * student. Omitted everywhere else, where the paper's scheme governs.
   */
  marking?: { correct: number; wrong: number };
  /**
   * Suffix of `questions.source_file` that identifies this section.
   *
   * Needed only where SUBJECT cannot separate two sections. IPMAT Indore's two
   * quant sections both draw from Mathematics + Logical Reasoning, so subject is
   * ambiguous — and FORMAT is too, because its 2025 Short Answer section holds
   * one MCQ among fourteen numeric rows. `source_file` is authoritative: it
   * records which section of the paper the exam itself printed the question in.
   */
  sourceFileSuffix?: string;
  /**
   * The question types this section takes, when the paper is sectioned by TYPE rather
   * than subject (UCEED: NAT, then MSQ, then MCQ, each marked differently). A row joins
   * only if its format is listed. Omitted everywhere else.
   */
  formats?: PaperFormat[];
  /**
   * The printed question numbers this section covers, when a subject appears in more
   * than one section (SPI 2026: Reasoning in Part 1 and Part 2). A row joins only if
   * its question_number is in range. Omitted everywhere else.
   */
  questionNumbers?: { from: number; to: number };
  /** How this section's multiple-select questions are marked (see MsqScheme). */
  msqScheme?: MsqScheme;
};

/**
 * The marking that applies to a section — its own, else the paper's.
 *
 * A function rather than a field so every reader resolves the fallback the same
 * way. Grading reads the per-QUESTION marks that `buildMockPaper` stamps from
 * this, so a section's scheme reaches the score without the grader knowing
 * sections exist.
 */
export function sectionMarking(
  bp: MockPaperBlueprint,
  section: MockSectionBlueprint
): { correct: number; wrong: number } {
  return section.marking ?? bp.marking;
}

export type MockPaperBlueprint = {
  /** Stable code within an exam, used in the slug + lookup: "maths" | "gat". */
  code: string;
  /** Canonical name in the `exams` DB table — used to resolve rows. */
  examName: string;
  /** URL-safe exam slug (from the exam registry) — used in the slug + routing. */
  examSlug: string;
  /** Human paper label, e.g. "Paper I — Mathematics". */
  paperLabel: string;
  durationSecs: number;
  /** The paper's marking. `blank` (marks for a blank) is paper-wide only: ISI UGA, +1. */
  marking: Marking;
  sections: MockSectionBlueprint[];
  /** Options printed per MCQ, when not four: IMAT prints five (A-E). */
  optionCount?: number;
  /** The exam prints no marking; `marking` is the scheme reported for it (ISI UGA). */
  markingReported?: boolean;
  /**
   * A timer per section, from the exam year it began (SSC 2026: its notices,
   * section 13.8). `secs` follows `sections` and adds up to `durationSecs`.
   * How it runs is lib/mocks/sectionClock.ts, which papers get it sectionTiming.ts.
   */
  sectionTiming?: { secs: readonly number[]; fromYear: number };
};

const MIN = 60;
/** SSC Tier I from 2026: 15 minutes for each of the four subjects. */
const SSC_TIER_1_TIMING = { secs: [15 * MIN, 15 * MIN, 15 * MIN, 15 * MIN], fromYear: 2026 };

/** Options each MCQ on this paper must carry: its own count, else four. */
export function optionCountOf(bp: MockPaperBlueprint): number {
  return bp.optionCount ?? 4;
}

/**
 * NDA Paper I — Mathematics. 120 questions, 300 marks, 2.5 hours.
 * Official UPSC marking: +2.5 correct, −0.83 (= 2.5/3) wrong.
 */
export const NDA_MATHS_PAPER: MockPaperBlueprint = {
  code: "maths",
  examName: "NDA",
  examSlug: "nda",
  paperLabel: "Paper I — Mathematics",
  durationSecs: 150 * 60,
  marking: { correct: 2.5, wrong: -0.83 },
  sections: [
    {
      key: "mathematics",
      label: "Mathematics",
      subjects: ["Mathematics"],
      count: 120,
    },
  ],
};

/**
 * NDA Paper II — General Ability Test (GAT). 150 questions, 600 marks, 2.5 hours.
 * Two sections: English (Part A, 50 q) + General Knowledge (Part B, 100 q across
 * Physics/Chemistry/Biology/History/Geography/Polity/Economics/Current Affairs).
 * Official marking: +4 correct, −1.33 (= 4/3) wrong. The bank stores GAT question
 * order globally (question_number 1–150), so English precedes GK and the
 * section-then-source_row reconstruction yields the true paper order.
 */
export const NDA_GAT_PAPER: MockPaperBlueprint = {
  code: "gat",
  examName: "NDA",
  examSlug: "nda",
  paperLabel: "Paper II — General Ability Test",
  durationSecs: 150 * 60,
  marking: { correct: 4, wrong: -1.33 },
  sections: [
    { key: "english", label: "English", subjects: ["English"], count: 50 },
    {
      key: "gk",
      label: "General Knowledge",
      subjects: [
        "Physics",
        "Chemistry",
        "Biology",
        "History",
        "Geography",
        "Polity",
        "Economics",
        "Current Affairs",
        "Static GK",
      ],
      count: 100,
    },
  ],
};

/**
 * IPMAT Indore — one paper, three sections, 90 questions, 360 marks.
 *
 * Officially 120 minutes with a **40-minute limit per section and no switching
 * back**. The runner has a single deadline per attempt, so these ship on one
 * combined 120-minute timer and the sectional lock is deferred — recorded in
 * ROADMAP step 1c. Scores are unaffected; only time management is easier than
 * the real thing.
 *
 * **Marking differs by section**: +4 everywhere, -1 on both MCQ sections, and
 * **0 on Short Answer**, which has no negative marking. That is the one fact
 * here that changes a student's score rather than their experience.
 *
 * **Sections are identified by `source_file` suffix, not by subject.** Both
 * quant sections draw from Mathematics + Logical Reasoning, and format cannot
 * separate them either — 2025's Short Answer section holds one MCQ among
 * fourteen numeric rows.
 *
 * SCOPE: 2022-2026 only. Indore ran 100 questions in 2019 and 60 in the
 * shortened 2020 and 2021 sittings; the 90-question pattern began in 2022, so
 * those three earlier sittings need their own blueprints and are not built.
 *
 * SECTION ORDER is MCQ -> SA -> VA, which is how most published pattern
 * descriptions list it. It is NOT firmly established — sources disagree, and
 * our source numbers each section from 1 independently, so no global ordering
 * survives in the corpus to check against. With one combined timer the order is
 * presentational.
 */
export const IPMAT_INDORE_PAPER: MockPaperBlueprint = {
  // "paper", not "indore": the exam has ONE paper and `examSlug` already says
  // indore, so `getBlueprint("ipmat-indore", "paper")` reads cleanly.
  code: "paper",
  examName: "IPMAT Indore",
  examSlug: "ipmat-indore",
  paperLabel: "IPMAT Indore",
  durationSecs: 120 * 60,
  marking: { correct: 4, wrong: -1 },
  sections: [
    {
      key: "qa-mcq",
      label: "Quantitative Ability (MCQ)",
      subjects: ["Mathematics", "Logical Reasoning"],
      sourceFileSuffix: "MCQ",
      count: 30,
    },
    {
      key: "qa-sa",
      label: "Quantitative Ability (Short Answer)",
      subjects: ["Mathematics", "Logical Reasoning"],
      sourceFileSuffix: "SA",
      count: 15,
      // No negative marking. The whole reason `marking` exists on a section.
      marking: { correct: 4, wrong: 0 },
    },
    {
      key: "va",
      label: "Verbal Ability",
      subjects: ["English"],
      sourceFileSuffix: "VA",
      count: 45,
    },
  ],
};

/**
 * JIPMAT (IIM Jammu + IIM Bodh Gaya) — one paper per year: 100 questions,
 * 400 marks, 150 minutes on ONE clock (no sectional limit), +4 / -1 throughout
 * (researched 2026-09-22, ROADMAP step 1c; the same afterboards corpus as
 * IPMAT Indore).
 *
 * Sections by `source_file` suffix, the Indore rule: the academic subject axis
 * files two QA rows under Logical Reasoning, so subject cannot place them.
 * Both quant-leaning sections therefore list both subjects.
 *
 * ORDER is QA -> DILR -> VARC, how the pattern is listed in our research. It is
 * presentational: one timer, and the source numbers each section from 1.
 */
export const JIPMAT_PAPER: MockPaperBlueprint = {
  code: "paper",
  examName: "JIPMAT",
  examSlug: "jipmat",
  paperLabel: "JIPMAT",
  durationSecs: 150 * 60,
  marking: { correct: 4, wrong: -1 },
  sections: [
    {
      key: "qa",
      label: "Quantitative Aptitude",
      subjects: ["Mathematics", "Logical Reasoning"],
      sourceFileSuffix: "QA",
      count: 33,
    },
    {
      key: "dilr",
      label: "Data Interpretation & Logical Reasoning",
      subjects: ["Logical Reasoning", "Mathematics"],
      sourceFileSuffix: "LR",
      count: 33,
    },
    {
      key: "varc",
      label: "Verbal Ability & Reading Comprehension",
      subjects: ["English"],
      sourceFileSuffix: "VA",
      count: 34,
    },
  ],
};

/**
 * NEET (UG) — one combined paper: Physics · Chemistry · Biology, +4 / −1.
 *
 * Unlike NDA, NEET has TWO layouts (2025+ = 180 q, pre-2025 = 200 q) AND a
 * content-split Biology block (Botany + Zoology are mixed, not 45/45), so no
 * section carries a hard `count` — the reconstruction validates by subject
 * membership + derives the true total from the sitting's actual PUBLIC rows.
 * Biology is ONE section spanning both bio subjects (like GAT's GK section spans
 * eight): ordering by source_row recovers the true Botany/Zoology interleave.
 *
 * durationSecs here is the 180-q default (180 min); the 200-q sittings run 200
 * min and override it per sitting (see scripts/mocks build path). Sittings vary
 * per year, so NEET is NOT discovered by the NDA year+month loop — it's driven by
 * a source_file-keyed registry — hence it is deliberately absent from
 * MOCK_BLUEPRINTS.
 */
export const NEET_PAPER: MockPaperBlueprint = {
  code: "full",
  examName: "NEET",
  examSlug: "neet",
  paperLabel: "NEET (UG)",
  durationSecs: 180 * 60,
  marking: { correct: 4, wrong: -1 },
  sections: [
    { key: "physics", label: "Physics", subjects: ["Physics"] },
    { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"] },
    { key: "biology", label: "Biology", subjects: ["Botany", "Zoology"] },
  ],
};

/**
 * CDS English — one paper: 120 questions, 100 marks, 2 hours.
 *
 * ONE section, because CDS English is ONE bank subject. The real paper does run
 * ~13 "Directions:"-headed sections (synonyms, cloze, spotting errors, …) — but
 * their SELECTION and ORDER vary by year (2026 opens with word-pairs, 2017 with
 * ordering-of-words), so they are not a stable delivery shape. Each question
 * carries its own Directions block in its `context`, which is where that
 * structure lives; putting it in the blueprint would need a per-sitting section
 * list and would still tell the runner nothing it can't render from the context.
 *
 * Marking is the real UPSC scheme recorded in scripts/cds/config.ts: "120 Q /
 * 100 marks / 2 hrs / 1-3 negative" — so +0.8333 per correct (100/120) and
 * −0.2778 wrong (a third of the question's own marks, as for NDA). These are
 * FRACTIONAL, unlike every other blueprint here: 120 × 0.8333 = 99.996 in
 * floating point, which is why totalMarks() below rounds.
 *
 * `pyq_month` is NULL on every CDS row and the two sittings of a year (I and II)
 * share it — so CDS canNOT be discovered by the NDA year+month loop, and is
 * deliberately absent from MOCK_BLUEPRINTS (the NEET situation). Its sittings
 * come from the scripts/cds/config.ts paper registry, and its slug must be
 * edition-aware (see cdsMockSlug in reconstruct.ts).
 */
export const CDS_ENGLISH_PAPER: MockPaperBlueprint = {
  code: "english",
  examName: "CDS",
  examSlug: "cds",
  paperLabel: "English",
  durationSecs: 120 * 60,
  marking: { correct: 0.8333, wrong: -0.2778 },
  sections: [
    { key: "english", label: "English", subjects: ["English"], count: 120 },
  ],
};

/**
 * CDS General Knowledge — one paper: 120 questions, 100 marks, 2 hours.
 * Same marking as CDS English (scripts/cds-gs/config.ts: "120 items / 100 marks
 * / 2 hours / one-third negative"), so the same fractional +0.8333 / −0.2778.
 *
 * ONE SECTION SPANNING EIGHT BANK SUBJECTS, and that asymmetry is the point.
 * Unlike English — one paper, one bank subject — GK's 120 items are filed across
 * Physics, Chemistry, Biology, History, Geography, Polity, Economics and Current
 * Affairs, because subject is a PER-QUESTION decision in that pipeline. But the
 * printed booklet runs 120 standalone MCQs with those subjects INTERLEAVED and
 * prints no subject heading anywhere, so the paper HAS no subject sections to
 * reproduce. Declaring eight would invent a delivery shape the source does not
 * have, and would reorder the paper: reconstructPaper emits section by section,
 * so a student would meet all the History together, in an order no candidate
 * ever sat. One section preserves the printed order via `source_row`.
 *
 * The eight names must match the `subjects` rows EXACTLY — assignSection maps a
 * bank subject name to a section and reconstructPaper THROWS on a question whose
 * subject maps to none, so a typo here fails loudly rather than silently
 * dropping that subject's ~10-20 questions from every sitting.
 *
 * `count: 120` is a HARD contract, and it is safe because it is measured: all 19
 * sittings hold exactly 120 rows with `source_row` 1..120, no gaps and no
 * duplicates. A short GK paper would therefore be a real defect, not a layout
 * variant, and should refuse to build rather than ship as "the real paper".
 */
export const CDS_GK_PAPER: MockPaperBlueprint = {
  code: "gk",
  examName: "CDS",
  examSlug: "cds",
  paperLabel: "General Knowledge",
  durationSecs: 120 * 60,
  marking: { correct: 0.8333, wrong: -0.2778 },
  sections: [
    {
      key: "general-knowledge",
      label: "General Knowledge",
      subjects: [
        "Physics",
        "Chemistry",
        "Biology",
        "History",
        "Geography",
        "Polity",
        "Economics",
        "Current Affairs",
        "Static GK",
      ],
      count: 120,
    },
  ],
};

/**
 * CDS Elementary Mathematics — one paper: 100 questions, 100 marks, 2 hours.
 *
 * Marking is NOT the English/GK scheme. Those papers carry 120 items for 100
 * marks, hence the fractional 0.8333; this one is 100 items for 100 marks, so it
 * is a clean +1 with a one-third penalty of −0.3333. Both figures are read off
 * the 2026-I cover, the only cover in the corpus (scripts/cds-maths/config.ts),
 * and were independently corroborated by the transcription band that verified
 * Q100 completes: "contains 100 items", Series A, Two Hours, one-third penalty.
 *
 * ONE section — a single bank subject, and the printed paper has no internal
 * divisions at all (no Directions blocks, unlike English).
 *
 * `count: 100` is HARD on purpose. Three of the 20 sittings hold 98/99/99 rows
 * because a question with NO correct printed option was deliberately dropped at
 * assembly rather than shipped with an invented answer. Those three are HELD in
 * scripts/mocks/cdsMathsSittings.ts, not shipped short: a mock is the real paper
 * or it is nothing, and a soft count would silently relabel a 98-question
 * fragment as CDS (II) 2018.
 */
export const CDS_MATHS_PAPER: MockPaperBlueprint = {
  code: "maths",
  examName: "CDS",
  examSlug: "cds",
  paperLabel: "Elementary Mathematics",
  durationSecs: 120 * 60,
  marking: { correct: 1, wrong: -0.3333 },
  sections: [
    {
      key: "mathematics",
      label: "Elementary Mathematics",
      subjects: ["Mathematics"],
      count: 100,
    },
  ],
};

/**
 * MHT-CET (PCM group) — TWO papers per sitting, the NDA shape.
 *
 *   Paper I  — Mathematics:          50 q  x 2 marks = 100 marks, 90 min
 *   Paper II — Physics + Chemistry: 100 q  x 1 mark  = 100 marks, 90 min
 *
 * ZERO NEGATIVE MARKING, and it is the first such exam in this file. That is a
 * real property of MHT-CET, not a placeholder: src/app/guide/mht-cet-maths
 * /_data/strategy.ts sets penaltyPerWrong: 0 and, for exactly that reason, makes
 * targetAttempts equal the full paper — a blank scores the same as a wrong
 * answer, so leaving one is strictly worse than guessing. It is also why
 * src/lib/mocks/marking.ts exists: the instructions screen used to hard-code
 * "(negative marking)" and "skip if unsure", both wrong here.
 *
 * Both papers declare HARD section counts. Short sittings are NOT a layout
 * variant the way NEET's 180-vs-200 is — they are questions missing from the
 * bank — so a soft count would ship a fragment as "the real paper". The 30 of 90
 * papers that cannot reconstruct whole are held in scripts/mocks/mhtcetSittings.ts
 * with a stated reason rather than shipped short.
 *
 * The bank's subject row is "Maths", NOT "Mathematics" — resolvePaper looks
 * subjects up by name, so the wrong spelling resolves zero chapters and every
 * sitting reconstructs empty.
 *
 * Sittings are source_file-keyed (17 of the 45 share (2023, "May"), so the NDA
 * year+month loop would collapse them onto one slug) — hence both papers are
 * deliberately absent from MOCK_BLUEPRINTS.
 */
export const MHT_CET_MATHS_PAPER: MockPaperBlueprint = {
  code: "maths",
  examName: "MHT-CET",
  examSlug: "mht-cet",
  paperLabel: "Paper I — Mathematics",
  durationSecs: 90 * 60,
  marking: { correct: 2, wrong: 0 },
  sections: [
    { key: "mathematics", label: "Mathematics", subjects: ["Maths"], count: 50 },
  ],
};

/**
 * Section ORDER is the paper order. Every source file numbers Physics 1-50 and
 * Chemistry 51-100, and buildMockPaper walks sections in blueprint order, so
 * swapping these two would renumber the whole paper.
 */
export const MHT_CET_PHY_CHEM_PAPER: MockPaperBlueprint = {
  code: "phy-chem",
  examName: "MHT-CET",
  examSlug: "mht-cet",
  paperLabel: "Paper II — Physics & Chemistry",
  durationSecs: 90 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [
    { key: "physics", label: "Physics", subjects: ["Physics"], count: 50 },
    { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 50 },
  ],
};

/**
 * MHT-CET PCB group: the Biology paper, 100 questions at +1 in 90 minutes, no
 * penalty (Botany and Zoology are one subject in the bank, numbered 1-100).
 * Sittings come from scripts/mhtcet-bio/config.ts, keyed by source_file.
 */
export const MHT_CET_BIOLOGY_PAPER: MockPaperBlueprint = {
  code: "biology",
  examName: "MHT-CET",
  examSlug: "mht-cet",
  paperLabel: "Biology",
  durationSecs: 90 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [{ key: "biology", label: "Biology", subjects: ["Biology"], count: 100 }],
};

/**
 * JEE Mains — Paper 1 (B.E./B.Tech), the 2025-onward pattern.
 *
 *   75 questions x 4 marks = 300 marks, 180 minutes, +4 / -1 UNIFORM.
 *   Three subjects x (Section A: 20 MCQ + Section B: 5 numeric) = 25 each.
 *
 * THE FIRST BLUEPRINT WITH NON-MCQ ANSWERS. Section B is a numeric-answer (NAT)
 * question: no options at all, the key living in `questions.numeric_answer`.
 * That is why the whole answer axis is a union (src/lib/mocks/answers.ts) rather
 * than a letter.
 *
 * ONLY 2025+ IS EXPRESSIBLE HERE, and the reason is the pattern change. A
 * 2021-2024 shift printed 90 questions of which a candidate attempted 75 — all
 * 60 MCQ plus ANY 5 OF 10 numeric per subject. gradeMock has no "attempt at most
 * N" concept, so those sittings would score out of 360 instead of 300 and let a
 * student answer all ten. From 2025 Section B is 5 questions, all compulsory, so
 * the paper is simply its 75 questions and the optionality problem disappears.
 * The pre-2025 corpus is ingested and deliberately NOT built (see
 * scripts/mocks/jeeSittings.ts).
 *
 * SECTION ORDER IS PAPER ORDER: every source file runs Physics 1-25,
 * Chemistry 26-50, Maths 51-75, and buildMockPaper walks sections in blueprint
 * order — so reordering these three renumbers the whole paper.
 *
 * Section A/B is deliberately NOT a section here. Splitting each subject in two
 * would give the same question ORDER (source_row already puts the 20 MCQs before
 * the 5 NAT within a subject) and buy only a finer palette grouping, at the cost
 * of six hard counts and a six-row results table. Per-format performance can be
 * derived later from `question_format` without touching the snapshot.
 *
 * The bank's subject row is "Maths", NOT "Mathematics" — resolvePaper looks
 * subjects up by name, so the wrong spelling resolves zero chapters and every
 * sitting reconstructs empty (the MHT-CET trap, same shape).
 *
 * Sittings are NOT discoverable from the bank: `pyq_month` is NULL on every JEE
 * row, and a single `source_file` holds BOTH shifts of a date for 2025 (150 rows
 * = 2 x 75). So JEE needs a third discovery rule — a split WITHIN a source file
 * — and is deliberately absent from MOCK_BLUEPRINTS. See scripts/mocks/jeeSittings.ts.
 */
export const JEE_MAINS_PAPER: MockPaperBlueprint = {
  code: "paper-1",
  examName: "JEE Mains",
  examSlug: "jee-mains",
  paperLabel: "Paper 1 (B.E./B.Tech)",
  durationSecs: 180 * 60,
  marking: { correct: 4, wrong: -1 },
  sections: [
    { key: "physics", label: "Physics", subjects: ["Physics"], count: 25 },
    { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 25 },
    { key: "maths", label: "Mathematics", subjects: ["Maths"], count: 25 },
  ],
};

/**
 * MPSC Group B & C Prelims — the General Ability Test, one paper per sitting:
 * 100 questions, 100 marks, 1 hour, -1/4 per wrong answer (scripts/mpsc/README.md,
 * read off each booklet's cover). Group B and Group C sit the same test, and
 * 2023 was one joint paper, so one blueprint serves every sitting.
 *
 * ONE section spanning all seven bank subjects, the CDS GK shape: the booklet
 * prints no subject headings, so subject blocks would reorder a paper no
 * candidate ever sat. `count: 100` is hard — a cancelled question is still
 * printed, and ships as grace rather than being dropped.
 *
 * Bilingual (Marathi + English); the runner offers the language choice from
 * EXAM_REGISTRY.bilingual, not from here. Sittings are source_file-keyed via
 * scripts/mocks/mpscSittings.ts, so this is absent from MOCK_BLUEPRINTS.
 */
export const MPSC_GBC_PAPER: MockPaperBlueprint = {
  code: "gat",
  examName: "MPSC Group B & C Prelims",
  examSlug: "mpsc-group-b-c",
  paperLabel: "General Ability Test",
  durationSecs: 60 * 60,
  marking: { correct: 1, wrong: -0.25 },
  sections: [
    {
      key: "general-ability",
      label: "General Ability Test",
      subjects: [
        "History",
        "Geography",
        "Polity",
        "Economics",
        "General Science",
        "Current Affairs",
        "Reasoning and Aptitude",
      ],
      count: 100,
    },
  ],
};

/**
 * The 2017 Group C booklets (Clerk-Typist, Tax Assistant): the same test, with a
 * Marathi section and an English section beside GS and aptitude
 * (scripts/mpsc/config.ts GBC_C_2017_CHAPTERS). Its own blueprint so the language
 * rows are part of those two papers while MPSC_GBC_PAPER, which practice tests and
 * sectional mocks read, keeps the seven GS subjects.
 */
export const MPSC_GBC_LANG_PAPER: MockPaperBlueprint = {
  ...MPSC_GBC_PAPER,
  code: "gat-lang",
  sections: [
    { ...MPSC_GBC_PAPER.sections[0], subjects: [...MPSC_GBC_PAPER.sections[0].subjects, "Marathi", "English"] },
  ],
};

/**
 * The single-stage Group C papers of 2015-2016 (Clerk-Typist 2015, Tax Assistant
 * 2015 and 2016): the whole selection exam in one sitting, 200 questions, 400
 * marks, 2 hours, -1/4 of a question's marks per wrong answer (cover clause 7).
 * GS and aptitude, a Marathi and an English section, and for the Tax Assistant
 * papers Book-keeping and Accountancy (scripts/mpsc/config.ts GBC_C_200_CHAPTERS).
 * One section, as printed: the booklet runs the sections in one numbering.
 */
export const MPSC_GBC_200_PAPER: MockPaperBlueprint = {
  ...MPSC_GBC_PAPER,
  code: "gat-200",
  paperLabel: "Exam",
  durationSecs: 120 * 60,
  marking: { correct: 2, wrong: -0.5 },
  sections: [
    {
      ...MPSC_GBC_PAPER.sections[0],
      key: "exam",
      label: "Exam",
      subjects: [...MPSC_GBC_PAPER.sections[0].subjects, "Marathi", "English", "Book-keeping and Accountancy"],
      count: 200,
    },
  ],
};

/**
 * MPSC State Services (Rajyaseva) Prelims — GS Paper I: 100 questions, 200 marks,
 * 2 hours, -1/4 of a question's marks per wrong answer (booklet instruction 7;
 * scripts/mpsc/README.md). CSAT (Paper II) is not ingested, so this is the one
 * paper per sitting.
 *
 * ONE section across the seven subjects the fixed chapter list allows
 * (scripts/mpsc/config.ts SSP_CHAPTERS): the booklet prints no subject headings.
 * `count: 100` is hard — a cancelled question is printed and ships as grace.
 * Sittings are source_file-keyed via scripts/mocks/mpscSittings.ts.
 */
export const MPSC_SSP_GS1_PAPER: MockPaperBlueprint = {
  code: "ssp-gs1",
  examName: "MPSC State Services Prelims",
  examSlug: "mpsc-state-services-prelims",
  paperLabel: "GS Paper I",
  durationSecs: 120 * 60,
  marking: { correct: 2, wrong: -0.5 },
  sections: [
    {
      key: "general-studies",
      label: "General Studies",
      subjects: ["History", "Geography", "Polity", "Economics", "General Science", "Environment", "Current Affairs"],
      count: 100,
    },
  ],
};

/**
 * MPSC State Services Prelims, CSAT Paper II: 80 questions, 200 marks, 2 hours,
 * every question 2.5 marks. Clause 7(b) of each cover: a wrong answer costs
 * ONE-THIRD of its marks (2013-2020), ONE-FOURTH from the 2021 paper on; the
 * Decision Making questions cost nothing and score per option from the final
 * key's grid (best 2.5, then 2 / 1.5 / 1 / 0.5 / 0). Those two exceptions ride
 * per question (PaperQuestionRow.optionMarks / noPenalty), not here.
 *
 * ONE section across the three CSAT subjects (config.ts SSP_CSAT_CHAPTERS): the
 * booklet prints no subject headings. Hard count: a cancelled question is
 * printed and ships as grace. Sittings: scripts/mocks/mpscSittings.ts.
 */
export const MPSC_SSP_CSAT_PAPER: MockPaperBlueprint = {
  code: "ssp-csat",
  examName: "MPSC State Services Prelims",
  examSlug: "mpsc-state-services-prelims",
  paperLabel: "CSAT Paper II",
  durationSecs: 120 * 60,
  marking: { correct: 2.5, wrong: -0.8333 },
  sections: [
    {
      key: "csat",
      label: "CSAT",
      subjects: ["Comprehension", "Reasoning and Aptitude", "Decision Making"],
      count: 80,
    },
  ],
};

/**
 * 2021 on (2021, 2023, 2025 covers: "25% or 1/4"): a quarter, not a third.
 * The 2024 scan has no cover; it rides with its neighbours.
 */
export const MPSC_SSP_CSAT_2021_PAPER: MockPaperBlueprint = {
  ...MPSC_SSP_CSAT_PAPER,
  code: "ssp-csat-2021",
  marking: { correct: 2.5, wrong: -0.625 },
};

/**
 * MPSC Forest Service Prelims and Agriculture Service Prelims: one paper per
 * sitting, every question worth one mark, and "for every four wrong answers one
 * question's marks are deducted" (clause 7 on all nine covers). 100 questions
 * in 1 hour, except Agriculture 2011 and 2012: 200 questions in 2 hours.
 *
 * ONE section across every subject the paper is filed under (config.ts
 * FSP_CHAPTERS / ASP_CHAPTERS): Marathi grammar and the English section are
 * printed in their own language, GS and aptitude in both, under no subject
 * headings. Hard counts: a cancelled question, or one whose key the owner
 * judged doubtful (a notice), is printed and ships as grace.
 * Sittings are source_file-keyed via scripts/mocks/mpscSittings.ts.
 */
const MPSC_SERVICE_SUBJECTS = [
  "Marathi",
  "English",
  "History",
  "Geography",
  "Polity",
  "Economics",
  "General Science",
  "Environment",
  "Current Affairs",
  "Reasoning and Aptitude",
];

export const MPSC_FSP_PAPER: MockPaperBlueprint = {
  code: "fsp",
  examName: "MPSC Forest Service Prelims",
  examSlug: "mpsc-forest-service-prelims",
  paperLabel: "Prelims",
  durationSecs: 60 * 60,
  marking: { correct: 1, wrong: -0.25 },
  sections: [{ key: "prelims", label: "Prelims", subjects: MPSC_SERVICE_SUBJECTS, count: 100 }],
};

export const MPSC_ASP_PAPER: MockPaperBlueprint = {
  code: "asp",
  examName: "MPSC Agriculture Service Prelims",
  examSlug: "mpsc-agriculture-service-prelims",
  paperLabel: "Prelims",
  durationSecs: 60 * 60,
  marking: { correct: 1, wrong: -0.25 },
  sections: [{ key: "prelims", label: "Prelims", subjects: [...MPSC_SERVICE_SUBJECTS, "Agriculture"], count: 100 }],
};

/** Agriculture 2011 and 2012: 200 questions, 200 marks, 2 hours. */
export const MPSC_ASP_200_PAPER: MockPaperBlueprint = {
  ...MPSC_ASP_PAPER,
  code: "asp-200",
  durationSecs: 120 * 60,
  sections: [{ key: "prelims", label: "Prelims", subjects: [...MPSC_SERVICE_SUBJECTS, "Agriculture"], count: 200 }],
};

/**
 * UPSC Civil Services (Prelims) — TWO papers per sitting, both 2 hours, both
 * 200 marks (scripts/upsc/README.md, read off the booklets):
 *
 *   GS Paper I   100 items  +2    / -0.6667  (one-third of 2)   counts to merit
 *   CSAT II       80 items  +2.5  / -0.8333  (one-third of 2.5) qualifying, 33%
 *
 * ONE section each, spanning every bank subject its paper is filed under: the
 * booklet prints no subject headings, so subject blocks would reorder a paper
 * no candidate sat (the CDS GK rule). Hard counts — a withdrawn item is still
 * printed, and ships as grace; 2021 CSAT, whose Q39 accepted two answers, is
 * held (scripts/mocks/upscSittings.ts).
 */
export const UPSC_GS1_PAPER: MockPaperBlueprint = {
  code: "gs1",
  examName: "UPSC CSE (Prelims)",
  examSlug: "upsc-cse",
  paperLabel: "GS Paper I",
  durationSecs: 120 * 60,
  marking: { correct: 2, wrong: -0.6667 },
  sections: [
    {
      key: "general-studies",
      label: "General Studies",
      subjects: [
        "History",
        "Geography",
        "Polity and Governance",
        "Economy",
        "Environment and Ecology",
        "Physics",
        "Chemistry",
        "Biology",
        "Current Affairs and IR",
      ],
      count: 100,
    },
  ],
};

/** SSC General Awareness: the eight bank subjects it is filed under (the CDS GK split) plus Static GK (2026-11-19). */
const SSC_GA = ["History", "Geography", "Polity", "Economics", "Physics", "Chemistry", "Biology", "Current Affairs", "Static GK"];

/**
 * SSC CGL Tier I. 100 questions, 200 marks, 60 minutes, +2 / -0.5, in the four
 * parts SSC prints (25 each). General Awareness spans the eight subjects the
 * ingestion files it under (the CDS GK split, scripts/ssc-cgl/config.ts
 * SECTION_SUBJECTS), so the section is a union of them.
 */
export const SSC_CGL_T1_PAPER: MockPaperBlueprint = {
  code: "tier-1",
  examName: "SSC CGL",
  examSlug: "ssc-cgl",
  paperLabel: "Tier I",
  durationSecs: 60 * 60,
  sectionTiming: SSC_TIER_1_TIMING,
  marking: { correct: 2, wrong: -0.5 },
  sections: [
    { key: "reasoning", label: "General Intelligence and Reasoning", subjects: ["Reasoning"], count: 25 },
    {
      key: "general-awareness",
      label: "General Awareness",
      subjects: SSC_GA,
      count: 25,
    },
    { key: "quantitative-aptitude", label: "Quantitative Aptitude", subjects: ["Quantitative Aptitude"], count: 25 },
    { key: "english", label: "English Comprehension", subjects: ["English"], count: 25 },
  ],
};

/**
 * SSC CHSL Tier I: the same paper shape as CGL Tier I (100 questions, 200 marks, 60
 * minutes, +2 / -0.5, four parts of 25), in CHSL's own print order: English first,
 * then General Intelligence, Quantitative Aptitude and General Awareness.
 */
export const SSC_CHSL_T1_PAPER: MockPaperBlueprint = {
  code: "tier-1",
  examName: "SSC CHSL",
  examSlug: "ssc-chsl",
  paperLabel: "Tier I",
  durationSecs: 60 * 60,
  sectionTiming: SSC_TIER_1_TIMING,
  marking: { correct: 2, wrong: -0.5 },
  sections: [
    { key: "english", label: "English Language", subjects: ["English"], count: 25 },
    { key: "reasoning", label: "General Intelligence", subjects: ["Reasoning"], count: 25 },
    { key: "quantitative-aptitude", label: "Quantitative Aptitude", subjects: ["Quantitative Aptitude"], count: 25 },
    { key: "general-awareness", label: "General Awareness", subjects: SSC_GA, count: 25 },
  ],
};

/**
 * SSC CPO Paper I (Sub-Inspector in Delhi Police and CAPFs): 200 questions, 200 marks, two
 * hours, +1 / -0.25, four parts of 50 in the order SSC prints them: General Intelligence and
 * Reasoning, General Knowledge and General Awareness, Quantitative Aptitude, English
 * Comprehension.
 */
export const SSC_CPO_P1_PAPER: MockPaperBlueprint = {
  code: "paper-1",
  examName: "SSC CPO",
  examSlug: "ssc-cpo",
  paperLabel: "Paper I",
  durationSecs: 120 * 60,
  marking: { correct: 1, wrong: -0.25 },
  sections: [
    { key: "reasoning", label: "General Intelligence and Reasoning", subjects: ["Reasoning"], count: 50 },
    { key: "general-awareness", label: "General Knowledge and General Awareness", subjects: SSC_GA, count: 50 },
    { key: "quantitative-aptitude", label: "Quantitative Aptitude", subjects: ["Quantitative Aptitude"], count: 50 },
    { key: "english", label: "English Comprehension", subjects: ["English"], count: 50 },
  ],
};

/**
 * SSC CGL Tier II Paper 1, the RANKED part (owner, 2026-10-17): Section I (Mathematical
 * Abilities 30, Reasoning 30) and Section II (English 45, General Awareness 25), an hour
 * each, +3 / -1: the 390 marks SSC ranks on. The runner has one clock, so the two hours
 * are one, and a student may move between sections the exam would lock. Section III,
 * Computer Knowledge, is qualifying only and is its own mock below.
 */
export const SSC_CGL_T2_PAPER: MockPaperBlueprint = {
  code: "tier-2-paper-1",
  examName: "SSC CGL Tier II",
  examSlug: "ssc-cgl-tier-2",
  paperLabel: "Paper 1 (Sections I and II)",
  durationSecs: 120 * 60,
  sectionTiming: { secs: [30 * MIN, 30 * MIN, 40 * MIN, 20 * MIN], fromYear: 2026 },
  marking: { correct: 3, wrong: -1 },
  sections: [
    { key: "mathematical-abilities", label: "Mathematical Abilities", subjects: ["Quantitative Aptitude"], count: 30 },
    { key: "reasoning", label: "Reasoning and General Intelligence", subjects: ["Reasoning"], count: 30 },
    { key: "english", label: "English Language and Comprehension", subjects: ["English"], count: 45 },
    { key: "general-awareness", label: "General Awareness", subjects: SSC_GA, count: 25 },
  ],
};

/**
 * IMAT, the Italian ministry's (MUR) paper as set since 2023: 60 questions with five
 * options each, 100 minutes, +1.5 a right answer, 0.4 off a wrong one, nothing for a
 * blank (DM 599/2025, the same rules each year since). Sections in printed order under
 * the paper's own headings; "Physics and Mathematics" is one block on the paper and two
 * bank subjects (scripts/imat/lib.ts). The Cambridge papers (2011-2022) are never mocks.
 */
export const IMAT_PAPER: MockPaperBlueprint = {
  code: "paper",
  examName: "IMAT",
  examSlug: "imat",
  paperLabel: "Admission Test",
  durationSecs: 100 * 60,
  marking: { correct: 1.5, wrong: -0.4 },
  optionCount: 5,
  sections: [
    { key: "reading", label: "Reading skills and knowledge acquired during studies", subjects: ["Reading Skills and General Knowledge"], count: 4 },
    { key: "logic", label: "Logical reasoning and problem-solving", subjects: ["Logical Reasoning and Problem Solving"], count: 5 },
    { key: "biology", label: "Biology", subjects: ["Biology"], count: 23 },
    { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 15 },
    { key: "physics-mathematics", label: "Physics and Mathematics", subjects: ["Physics", "Mathematics"], count: 13 },
  ],
};

/**
 * ENEM (Brazil) Day 2, as INEP prints it (booklet 7): 90 questions in 5 hours,
 * five options A-E, Ciências da Natureza Q91-135 (bank subjects Física, Química,
 * Biologia, in printed order) then Matemática Q136-180. ENEM's real score is IRT,
 * which a mock cannot reproduce, so it scores raw correct answers: +1, nothing
 * off. A question INEP cancelled rides as grace (scripts/mocks/enemSittings.ts),
 * so the count never shortens. Subject names mirror scripts/enem/lib.ts.
 */
export const ENEM_DAY_2: MockPaperBlueprint = {
  code: "day-2",
  examName: "ENEM",
  examSlug: "enem",
  paperLabel: "2º dia",
  durationSecs: 300 * 60,
  marking: { correct: 1, wrong: 0 },
  optionCount: 5,
  sections: [
    { key: "natureza", label: "Ciências da Natureza e suas Tecnologias", subjects: ["Física", "Química", "Biologia"], count: 45 },
    { key: "matematica", label: "Matemática e suas Tecnologias", subjects: ["Matemática"], count: 45 },
  ],
};

/**
 * SPI (Services Preparatory Institute) entrance examination, as printed in 2022: 150
 * questions in one booklet, 3 hours, +1 a right answer and 0.5 off a wrong one. Part 1
 * Mathematical Ability (its puzzles are filed under Reasoning) and Part 2 General Ability.
 */
export const SPI_PAPER: MockPaperBlueprint = {
  code: "paper",
  examName: "SPI",
  examSlug: "spi",
  paperLabel: "Entrance Examination",
  durationSecs: 180 * 60,
  marking: { correct: 1, wrong: -0.5 },
  sections: [
    { key: "mathematical-ability", label: "Part 1: Mathematical Ability", subjects: ["Mathematics", "Reasoning"], count: 75 },
    {
      key: "general-ability",
      label: "Part 2: General Ability Test",
      subjects: ["English", "Physics", "Chemistry", "Biology", "Geography", "History", "Polity", "Economics", "General Knowledge"],
      count: 75,
    },
  ],
};

/**
 * SPI as printed in 2026 (EX-50/2026): the same two parts of 75 and 3 hours, but +4 a right
 * answer and 1 off a wrong one, out of 600. Its own code, the MPSC_SSP_CSAT_2021_PAPER way, so
 * getBlueprint resolves each scheme. It prints Reasoning in both parts (Q64, Q144-150), so each
 * part is its printed numbers, not its subjects alone.
 */
export const SPI_2026_PAPER: MockPaperBlueprint = {
  ...SPI_PAPER,
  code: "paper-2026",
  marking: { correct: 4, wrong: -1 },
  sections: [
    { ...SPI_PAPER.sections[0], questionNumbers: { from: 1, to: 75 } },
    {
      ...SPI_PAPER.sections[1],
      subjects: [...SPI_PAPER.sections[1].subjects, "Reasoning"],
      questionNumbers: { from: 76, to: 150 },
    },
  ],
};

/**
 * SPI practice mocks (the sample paper, Practice Paper 1, the LWS mocks): the 2026 pattern
 * students will sit (owner, 2026-11-17), with each part's size taken from the paper's rows,
 * because Practice Paper 1 prints one Maths question twice and so has 149 distinct questions.
 * Every question is still a listed ref the builder must resolve, so nothing goes missing silently.
 */
export const SPI_PRACTICE_PAPER: MockPaperBlueprint = {
  ...SPI_2026_PAPER,
  code: "practice",
  sections: SPI_2026_PAPER.sections.map(({ count: _count, ...s }) => s),
};

/** The SPI scheme printed on that year's booklet: +1 / -0.5 up to 2022, +4 / -1 from 2026. */
export function spiPaperFor(year: number): MockPaperBlueprint {
  return year >= 2026 ? SPI_2026_PAPER : SPI_PAPER;
}

const IAT_SUBJECTS = ["Biology", "Chemistry", "Mathematics", "Physics"] as const;

/**
 * IISER Aptitude Test, as IISER sets it (2026 brochure §19): 60 MCQs, 15 each of
 * Biology, Chemistry, Mathematics and Physics in that order, +4 / -1, 180 minutes,
 * out of 240. `counts` shortens a section where IISER dropped a question from its
 * final key (2025 Physics: 14); the code stays the same for every year.
 */
export function iatPaper(counts: Partial<Record<(typeof IAT_SUBJECTS)[number], number>> = {}): MockPaperBlueprint {
  return {
    code: "paper",
    examName: "IISER IAT",
    examSlug: "iiser-iat",
    paperLabel: "IISER Aptitude Test",
    durationSecs: 180 * 60,
    marking: { correct: 4, wrong: -1 },
    sections: IAT_SUBJECTS.map((s) => ({ key: s.toLowerCase(), label: s, subjects: [s], count: counts[s] ?? 15 })),
  };
}

export const IAT_PAPER: MockPaperBlueprint = iatPaper();

/**
 * UGC NET Paper 1 (General Paper on Teaching and Research Aptitude), as NTA sets
 * it: 50 MCQs, 2 marks each, no negative marking. The real sitting gives 3 hours
 * for Paper 1 and Paper 2 together with no separate clock; Paper 1 alone is
 * timed at 60 minutes (owner, 2026-11-10). A question NTA dropped stays in as
 * grace (src/lib/mocks/flawed.json), so the count never shortens.
 */
export const UGC_NET_PAPER_1: MockPaperBlueprint = {
  code: "paper-1",
  examName: "UGC NET",
  examSlug: "ugc-net",
  paperLabel: "Paper 1: General Paper",
  durationSecs: 60 * 60,
  marking: { correct: 2, wrong: 0 },
  sections: [{ key: "general-paper", label: "General Paper", subjects: ["General Paper"], count: 50 }],
};

/**
 * RRB NTPC Graduate CBT 1, as RRB sets it: 100 MCQs in 90 minutes, 1 mark each, one third of a mark
 * off for a wrong answer. The sheet prints ONE section with Mathematics (30), General Intelligence
 * and Reasoning (30) and General Awareness (40) mixed in its own order, so the mock is one section
 * carrying every subject (scripts/rrb-ntpc/config.ts SUBJECTS) and keeps RRB's order. A flawed
 * question stays in as grace (src/lib/mocks/flawed.json), so the count never shortens.
 */
export const RRB_NTPC_CBT_1: MockPaperBlueprint = {
  code: "cbt-1",
  examName: "RRB NTPC",
  examSlug: "rrb-ntpc",
  paperLabel: "Graduate CBT 1",
  durationSecs: 90 * 60,
  marking: { correct: 1, wrong: -0.3333 },
  sections: [
    {
      key: "cbt-1",
      label: "Mathematics, Reasoning and General Awareness",
      subjects: [
        "Mathematics",
        "Reasoning",
        "History",
        "Geography",
        "Polity",
        "Economics",
        "Physics",
        "Chemistry",
        "Biology",
        "Current Affairs",
        "Static GK",
        "Computer Knowledge",
      ],
      count: 100,
    },
  ],
};

/**
 * RRB NTPC Undergraduate CBT 1 (Class 12 level, its own exam since 2026-11-19): the same scheme
 * as Graduate (100 MCQs, 90 minutes, +1 / -1/3), but its sheet prints THREE sections numbered
 * straight through (Mathematics Q1-30, General Awareness Q31-70, General Intelligence and Reasoning
 * Q71-100), so the mock keeps them as sections, in RRB's order. General Awareness carries the same
 * ten subjects as Graduate's (scripts/rrb-ntpc/config.ts GA).
 */
export const RRB_NTPC_UG_CBT_1: MockPaperBlueprint = {
  code: "cbt-1",
  examName: "RRB NTPC Undergraduate",
  examSlug: "rrb-ntpc-undergraduate",
  paperLabel: "Undergraduate CBT 1",
  durationSecs: 90 * 60,
  marking: { correct: 1, wrong: -0.3333 },
  sections: [
    { key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 30 },
    {
      key: "general-awareness",
      label: "General Awareness",
      subjects: ["History", "Geography", "Polity", "Economics", "Physics", "Chemistry", "Biology", "Current Affairs", "Static GK", "Computer Knowledge"],
      count: 40,
    },
    { key: "reasoning", label: "General Intelligence and Reasoning", subjects: ["Reasoning"], count: 30 },
  ],
};

/**
 * RPSC RAS/RTS Prelims, "General Knowledge and General Science", as RPSC sets
 * it: 150 MCQs in 3 hours for 200 marks, so +4/3 a right answer and one third
 * of that (-4/9) off a wrong one. The booklet prints no subject headings
 * (Rajasthan GK, national GK, science, current affairs and reasoning run
 * mixed), so the mock is ONE section carrying every subject in
 * scripts/ras/catalog.json and keeps RPSC's printed order. An item RPSC
 * deleted stays in as grace (scripts/mocks/rasSittings.ts), so the count never
 * shortens.
 *
 * NOT MODELLED: from 2023 the booklet adds a fifth bubble, "Question not
 * attempted", and RPSC deducts marks when more than 10% of items are left with
 * no bubble at all. Online there is no bubble to forget, so a blank scores 0.
 */
export const RAS_PRELIMS: MockPaperBlueprint = {
  code: "prelims",
  examName: "RPSC RAS (Prelims)",
  examSlug: "rpsc-ras",
  paperLabel: "Prelims",
  durationSecs: 180 * 60,
  marking: { correct: 4 / 3, wrong: -4 / 9 },
  sections: [
    {
      key: "gk-gs",
      label: "General Knowledge and General Science",
      subjects: [
        "Rajasthan History, Art and Culture",
        "Rajasthan Geography",
        "Rajasthan Polity and Administration",
        "Rajasthan Economy",
        "Polity and Governance",
        "History",
        "Geography",
        "Economy",
        "Environment and Ecology",
        "Physics",
        "Chemistry",
        "Biology",
        "Current Affairs and IR",
        "Logical Reasoning and Analytical Ability",
        "General Mental Ability",
        "Basic Numeracy",
        "Data Interpretation and Data Sufficiency",
        "Computer Knowledge",
      ],
      count: 150,
    },
  ],
};

/**
 * BPSC AEDO (Advt. 87/2025), the written exam of 14-21 April 2026: three
 * objective papers, each 100 questions, 100 marks, 2 hours, +1 / -1/3 (cover
 * instructions 1, 2 and 9). The booklets print no subject headings, so each
 * mock is ONE section in BPSC's printed order. The catalog's 19 subjects split
 * cleanly between the papers (scripts/bpsc-aedo/catalog.json); Computer
 * Knowledge sits with General Studies, as BPSC's syllabus files it.
 */
const aedoPaper = (code: string, paperLabel: string, label: string, subjects: string[]): MockPaperBlueprint => ({
  code,
  examName: "BPSC AEDO",
  examSlug: "bpsc-aedo",
  paperLabel,
  durationSecs: 120 * 60,
  marking: { correct: 1, wrong: -1 / 3 },
  sections: [{ key: code, label, subjects, count: 100 }],
});

export const AEDO_GENERAL_LANGUAGE = aedoPaper("general-language", "General Language", "General English and General Hindi", [
  "General English",
  "General Hindi",
]);

export const AEDO_GENERAL_STUDIES = aedoPaper("general-studies", "General Studies", "General Studies", [
  "Bihar History, Art and Culture",
  "Bihar Geography",
  "Bihar Polity, Economy and Schemes",
  "Polity and Governance",
  "History",
  "Geography",
  "Economy",
  "Environment and Ecology",
  "Physics",
  "Chemistry",
  "Biology",
  "Current Affairs and IR",
  "Computer Knowledge",
]);

export const AEDO_GENERAL_APTITUDE = aedoPaper("general-aptitude", "General Aptitude", "General Aptitude", [
  "Logical Reasoning and Analytical Ability",
  "General Mental Ability",
  "Basic Numeracy",
  "Data Interpretation and Data Sufficiency",
]);

/**
 * UPSC CAPF (Assistant Commandants) Paper I, "General Ability and Intelligence",
 * as UPSC sets it: 125 MCQs in 2 hours, 2 marks each, one third of a question's
 * marks off for a wrong answer. The booklet prints no subject headings (current
 * affairs, GK, science, computers, reasoning and arithmetic run mixed), so the
 * mock is ONE section carrying every subject in scripts/capf/catalog.json and
 * keeps UPSC's printed order. A dropped or defective question stays in as grace
 * (src/lib/mocks/flawed.json), so the count never shortens.
 */
export const CAPF_PAPER_1: MockPaperBlueprint = {
  code: "paper-1",
  examName: "UPSC CAPF (AC)",
  examSlug: "capf-ac",
  paperLabel: "Paper I",
  durationSecs: 120 * 60,
  marking: { correct: 2, wrong: -0.6667 },
  sections: [
    {
      key: "general-ability",
      label: "General Ability and Intelligence",
      subjects: [
        "Polity and Governance",
        "History",
        "Geography",
        "Economy",
        "Environment and Ecology",
        "Physics",
        "Chemistry",
        "Biology",
        "Current Affairs and IR",
        "Logical Reasoning and Analytical Ability",
        "General Mental Ability",
        "Basic Numeracy",
        "Data Interpretation and Data Sufficiency",
        "Computer Knowledge",
      ],
      count: 125,
    },
  ],
};

const CLAT_SECTIONS = [
  ["english", "English Language", 24],
  ["current-affairs", "Current Affairs including General Knowledge", 28],
  ["legal", "Legal Reasoning", 30],
  ["logical", "Logical Reasoning", 26],
  ["quant", "Quantitative Techniques", 12],
] as const;
export type ClatSection = (typeof CLAT_SECTIONS)[number][1];

/**
 * CTET (CBSE), as CBSE sets it: 150 MCQs in 150 minutes, one mark each, no
 * negative marking. A candidate takes Language I and Language II in two
 * different languages; every booklet prints both in English and in Hindi, so
 * a mock takes Language I in English and Language II in Hindi
 * (scripts/mocks/ctetSittings.ts picks the rows). Paper II's candidate picks
 * Mathematics and Science OR Social Studies, so it has a blueprint for each.
 * A flawed question rides as grace (src/lib/mocks/flawed.json).
 */
const CTET_LANGUAGES: MockSectionBlueprint[] = [
  { key: "language-1", label: "Language I: English", subjects: ["English Language"], count: 30 },
  { key: "language-2", label: "Language II: Hindi", subjects: ["Hindi Language"], count: 30 },
];
const CTET_CDP: MockSectionBlueprint = {
  key: "cdp",
  label: "Child Development and Pedagogy",
  subjects: ["Child Development and Pedagogy"],
  count: 30,
};

export const CTET_PAPER_1: MockPaperBlueprint = {
  code: "paper-1",
  examName: "CTET Paper I",
  examSlug: "ctet-paper-1",
  paperLabel: "Paper I (Classes I-V)",
  durationSecs: 150 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [
    CTET_CDP,
    { key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 30 },
    { key: "evs", label: "Environmental Studies", subjects: ["Environmental Studies"], count: 30 },
    ...CTET_LANGUAGES,
  ],
};

export const CTET_PAPER_2_MATHS_SCIENCE: MockPaperBlueprint = {
  code: "maths-science",
  examName: "CTET Paper II",
  examSlug: "ctet-paper-2",
  paperLabel: "Paper II (Classes VI-VIII): Mathematics and Science",
  durationSecs: 150 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [
    CTET_CDP,
    { key: "maths-science", label: "Mathematics and Science", subjects: ["Mathematics", "Science"], count: 60 },
    ...CTET_LANGUAGES,
  ],
};

export const CTET_PAPER_2_SOCIAL_STUDIES: MockPaperBlueprint = {
  code: "social-studies",
  examName: "CTET Paper II",
  examSlug: "ctet-paper-2",
  paperLabel: "Paper II (Classes VI-VIII): Social Studies",
  durationSecs: 150 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [
    CTET_CDP,
    { key: "social-studies", label: "Social Studies", subjects: ["Social Studies"], count: 60 },
    ...CTET_LANGUAGES,
  ],
};

/**
 * CLAT UG, as the Consortium of NLUs sets it: five sections in the booklet's
 * order (Set A), one mark each, minus 0.25 for a wrong answer, two hours. 120
 * questions since CLAT 2024, 150 in 2022 and 2023; `counts` takes a year's own
 * section sizes from its contents page (scripts/clat/years.json). A question the
 * Consortium withdrew stays in as grace (src/lib/mocks/flawed.json), so a
 * section never shortens. The default is CLAT 2026's split.
 */
export function clatPaper(counts: Partial<Record<ClatSection, number>> = {}): MockPaperBlueprint {
  return {
    code: "paper",
    examName: "CLAT",
    examSlug: "clat",
    paperLabel: "CLAT UG",
    durationSecs: 120 * 60,
    marking: { correct: 1, wrong: -0.25 },
    sections: CLAT_SECTIONS.map(([key, label, n]) => ({ key, label, subjects: [label], count: counts[label] ?? n })),
  };
}

export const CLAT_PAPER: MockPaperBlueprint = clatPaper();

const AILET_SECTIONS = [
  ["english", "English", 35],
  ["current-affairs", "Current Affairs and General Knowledge", 35],
  ["legal", "Legal Aptitude", 35],
  ["logical", "Logical Reasoning", 35],
  ["maths", "Mathematics", 10],
] as const;
export type AiletSection = (typeof AILET_SECTIONS)[number][1];

/**
 * AILET (NLU Delhi's BA LLB entrance), as NLU Delhi sets it: 150 questions,
 * one mark each, minus 0.25 for a wrong answer. Two patterns, so two codes:
 * five sections to 2021 (35 each, Mathematics 10, 90 minutes) and three since
 * 2022 (English 50, Current Affairs 30, Logical Reasoning 70; 90 minutes in
 * 2022-2023, 120 since, which a sitting sets). `counts` takes a year's own
 * section sizes (scripts/ailet/years.json); a section with none is left out,
 * and a year with Legal Aptitude or Mathematics is the five-section pattern.
 * A question NLU Delhi dropped stays in as grace (src/lib/mocks/flawed.json).
 */
export function ailetPaper(counts?: Partial<Record<AiletSection, number>>): MockPaperBlueprint {
  const c: Partial<Record<AiletSection, number>> = counts ?? { English: 50, "Current Affairs and General Knowledge": 30, "Logical Reasoning": 70 };
  const five = (c["Legal Aptitude"] ?? 0) > 0 || (c.Mathematics ?? 0) > 0;
  return {
    code: five ? "paper-2018" : "paper",
    examName: "AILET",
    examSlug: "ailet",
    paperLabel: five ? "AILET (five sections, 2018-2021)" : "AILET",
    durationSecs: (five ? 90 : 120) * 60,
    marking: { correct: 1, wrong: -0.25 },
    sections: AILET_SECTIONS.filter(([, label]) => (c[label] ?? 0) > 0).map(([key, label]) => ({ key, label, subjects: [label], count: c[label]! })),
  };
}

export const AILET_PAPER: MockPaperBlueprint = ailetPaper();
export const AILET_PAPER_2018: MockPaperBlueprint = ailetPaper(Object.fromEntries(AILET_SECTIONS.map(([, label, n]) => [label, n])));

/** Tier II Paper 1, Section III Module I: Computer Knowledge, 15 minutes, qualifying only. */
export const SSC_CGL_T2_COMPUTER_PAPER: MockPaperBlueprint = {
  code: "tier-2-computer",
  examName: "SSC CGL Tier II",
  examSlug: "ssc-cgl-tier-2",
  paperLabel: "Paper 1, Computer Knowledge (qualifying)",
  durationSecs: 15 * 60,
  marking: { correct: 3, wrong: -1 },
  sections: [{ key: "computer-knowledge", label: "Computer Knowledge", subjects: ["Computer Knowledge"], count: 20 }],
};

/**
 * Tier II Paper I before CGL 2022 (CGL 2019, 2020, 2021): Quantitative Abilities alone, 100
 * questions, 200 marks, 2 hours, 0.5 off a wrong answer. English was a separate Paper II.
 */
export const SSC_CGL_T2_QUANT_PAPER: MockPaperBlueprint = {
  code: "tier-2-quant",
  examName: "SSC CGL Tier II",
  examSlug: "ssc-cgl-tier-2",
  paperLabel: "Paper I (Quantitative Abilities)",
  durationSecs: 120 * 60,
  marking: { correct: 2, wrong: -0.5 },
  sections: [{ key: "quantitative-abilities", label: "Quantitative Abilities", subjects: ["Quantitative Aptitude"], count: 100 }],
};

export const UPSC_CSAT_PAPER: MockPaperBlueprint = {
  code: "csat",
  examName: "UPSC CSE (Prelims)",
  examSlug: "upsc-cse",
  paperLabel: "CSAT (Paper II)",
  durationSecs: 120 * 60,
  marking: { correct: 2.5, wrong: -0.8333 },
  sections: [
    {
      key: "csat",
      label: "CSAT",
      subjects: [
        "Comprehension",
        "Basic Numeracy",
        "Logical Reasoning and Analytical Ability",
        "General Mental Ability",
        "Data Interpretation and Data Sufficiency",
      ],
      count: 80,
    },
  ],
};

/**
 * Board chapter-test papers (2026-10-05). No board prints an MCQ-only paper:
 * the MCQs sit inside a long written paper with no clock of their own. So these
 * are never served whole. They exist to give a chapter test its marking (+1,
 * nothing off, as every board marks) and its pace, which is set here rather than
 * measured: 90 seconds for maths and science, where an MCQ can need a
 * calculation, and 60 for history, civics and geography, which are recall.
 * A chapter test takes its rate from durationSecs / totalQuestions, so the
 * counts below are only the denominator.
 */
const BOARD_MARKING = { correct: 1, wrong: 0 };
const STEM_SECS = 90;
const HUMANITIES_SECS = 60;

function boardPaper(
  examName: string,
  examSlug: string,
  code: string,
  paperLabel: string,
  secsPerQuestion: number,
  subjects: [key: string, subject: string][]
): MockPaperBlueprint {
  const count = 20;
  return {
    code,
    examName,
    examSlug,
    paperLabel,
    durationSecs: subjects.length * count * secsPerQuestion,
    marking: BOARD_MARKING,
    sections: subjects.map(([key, subject]) => ({ key, label: subject, subjects: [subject], count })),
  };
}

// Class 10 board PYQs (Maths Standard + Science) went PUBLIC 2026-10-15.
export const CBSE_10_CHAPTER_MCQ_PAPER = boardPaper(
  "CBSE Class 10", "cbse-10", "chapter-mcq", "Chapter MCQs", STEM_SECS,
  [["mathematics", "Mathematics"], ["science", "Science"]]
);

// Social Science's papers followed on 2026-12-28; a recall subject, so 60 s.
export const CBSE_10_SOCIAL_MCQ_PAPER = boardPaper(
  "CBSE Class 10", "cbse-10", "chapter-mcq-social", "Chapter MCQs: Social Science", HUMANITIES_SECS,
  [["social-science", "Social Science"]]
);

export const CBSE_12_CHAPTER_MCQ_PAPER = boardPaper(
  "CBSE Class 12", "cbse-12", "chapter-mcq", "Chapter MCQs", STEM_SECS,
  [["physics", "Physics"], ["chemistry", "Chemistry"], ["mathematics", "Mathematics"], ["biology", "Biology"]]
);

export const MH_HSC_12_CHAPTER_MCQ_PAPER = boardPaper(
  "Maharashtra HSC Class 12", "mh-hsc-12", "chapter-mcq", "Chapter MCQs", STEM_SECS,
  [["physics", "Physics"], ["chemistry", "Chemistry"], ["mathematics", "Mathematics"], ["biology", "Biology"]]
);

export const MH_SSC_10_CHAPTER_MCQ_PAPER = boardPaper(
  "Maharashtra State Board Class 10", "mh-ssc-10", "chapter-mcq", "Chapter MCQs: Maths and Science", STEM_SECS,
  [
    ["algebra", "Algebra"],
    ["geometry", "Geometry"],
    ["science-1", "Science and Technology I"],
    ["science-2", "Science and Technology II"],
  ]
);

// UP Board (2026-11-17): the board's own MCQs from the 2025 + 2026 papers, by
// chapter. Biology skipped (owner). Hindi and English, as printed.
export const UP_10_CHAPTER_MCQ_PAPER = boardPaper(
  "UP Board Class 10", "up-board-10", "chapter-mcq", "Chapter MCQs", STEM_SECS,
  [["mathematics", "Mathematics"], ["science", "Science"]]
);

export const UP_12_CHAPTER_MCQ_PAPER = boardPaper(
  "UP Board Class 12", "up-board-12", "chapter-mcq", "Chapter MCQs", STEM_SECS,
  [["physics", "Physics"], ["chemistry", "Chemistry"], ["mathematics", "Mathematics"], ["biology", "Biology"]]
);

export const MH_SSC_10_HUMANITIES_MCQ_PAPER = boardPaper(
  "Maharashtra State Board Class 10", "mh-ssc-10", "chapter-mcq-humanities", "Chapter MCQs: Social Science", HUMANITIES_SECS,
  [["history", "History"], ["political-science", "Political Science"], ["geography", "Geography"]]
);

/** UCEED Part A's seven syllabus areas (UCEED 2027 brochure, section 16), in its order. */
export const UCEED_SUBJECTS = [
  "Visualization and Spatial Reasoning",
  "Practical and Scientific Knowledge",
  "Observation and Design Sensitivity",
  "Environment and Society",
  "Analytical and Logical Reasoning",
  "Language",
  "Creativity",
] as const;

/**
 * UCEED Part A for one year, as its paper's own instructions print it. The paper is
 * sectioned by question TYPE (NAT, MSQ, MCQ), each with its own marking, so sections are
 * picked by format; every area can appear in every section.
 *
 *   2019       85 q, 3 h:   NAT 20 x 3 | MSQ 20 x 3, -0.19, all-or-nothing | MCQ 45 x 4, -1.32
 *   2020-2021  68 q, 2.5 h: NAT 18 x 4 | MSQ 18 x 4, -0.19, all-or-nothing | MCQ 32 x 3, -0.71
 *   2022-2023  68 q, 2.5 h: NAT 18 x 4 | MSQ 18 x 4, partial credit, else -1 | MCQ 32 x 3, -0.71
 *   2024-2026  57 q, 2 h:   NAT 14 x 4 | MSQ 15 x 4, partial credit, else -1 | MCQ 28 x 3, -0.71
 *
 * 2022's paper prints no scheme and no Part A time: it takes 2023's (owner, 2026-11-04), the
 * same 68-question layout. 2025's text layer is clipped; its layout matches 2024 and 2026.
 * NAT is never penalised.
 */
type UceedMarking = { correct: number; wrong: number };
type UceedYear = {
  minutes: number;
  nat: [count: number, marking: UceedMarking];
  msq: [count: number, marking: UceedMarking, scheme: MsqScheme];
  mcq: [count: number, marking: UceedMarking];
};

/** Each year's Part A as its paper's instructions print it (2015-2018 read 2026-11-06). */
function uceedYear(year: number): UceedYear {
  const m = (correct: number, wrong: number): UceedMarking => ({ correct, wrong });
  if (year === 2015) return { minutes: 180, nat: [20, m(3, -1)], msq: [30, m(3, 0), "exact"], mcq: [50, m(3, -1)] };
  if (year === 2016) return { minutes: 180, nat: [20, m(4, -1)], msq: [20, m(5, -0.5), "exact"], mcq: [40, m(3, -1)] };
  if (year === 2017 || year === 2018) return { minutes: 180, nat: [20, m(4, 0)], msq: [25, m(4, 0), "exact"], mcq: [40, m(3, -1)] };
  if (year === 2019) return { minutes: 180, nat: [20, m(3, 0)], msq: [20, m(3, -0.19), "exact"], mcq: [45, m(4, -1.32)] };
  if (year === 2020 || year === 2021) return { minutes: 150, nat: [18, m(4, 0)], msq: [18, m(4, -0.19), "exact"], mcq: [32, m(3, -0.71)] };
  if (year === 2022 || year === 2023) return { minutes: 150, nat: [18, m(4, 0)], msq: [18, m(4, -1), "partial"], mcq: [32, m(3, -0.71)] };
  if (year >= 2024 && year <= 2026) return { minutes: 120, nat: [14, m(4, 0)], msq: [15, m(4, -1), "partial"], mcq: [28, m(3, -0.71)] };
  throw new Error(`No UCEED Part A blueprint for ${year}`);
}

export function uceedPaper(year: number): MockPaperBlueprint {
  const y = uceedYear(year);
  const subjects = [...UCEED_SUBJECTS];
  return {
    code: "part-a",
    examName: "UCEED",
    examSlug: "uceed",
    paperLabel: "Part A",
    durationSecs: y.minutes * 60,
    marking: y.mcq[1],
    sections: [
      { key: "nat", label: "Numerical answer", subjects, formats: ["numeric"], count: y.nat[0], marking: y.nat[1] },
      { key: "msq", label: "Multiple select", subjects, formats: ["msq"], count: y.msq[0], marking: y.msq[1], msqScheme: y.msq[2] },
      { key: "mcq", label: "Multiple choice", subjects, formats: ["mcq"], count: y.mcq[0], marking: y.mcq[1] },
    ],
  };
}

/**
 * GATE Computer Science (CS): the General Aptitude paper every GATE candidate sits, then the
 * ten sections of the official CS syllabus (GATE 2026, IIT Guwahati), in its order.
 */
export const GATE_CS_SUBJECTS = [
  "General Aptitude",
  "Engineering Mathematics",
  "Digital Logic",
  "Computer Organization and Architecture",
  "Programming and Data Structures",
  "Algorithms",
  "Theory of Computation",
  "Compiler Design",
  "Operating System",
  "Databases",
  "Computer Networks",
] as const;

/**
 * The marks a GATE question carries, from its printed number. Every GATE paper since 2010
 * has 65 questions in the same layout: General Aptitude Q1-5 one mark and Q6-10 two marks,
 * then the subject's Q11-35 one mark and Q36-65 two marks.
 */
export function gateQuestionMarks(n: number): 1 | 2 {
  if (!Number.isInteger(n) || n < 1 || n > 65) throw new Error(`GATE has no Q${n}`);
  return n <= 5 || (n >= 11 && n <= 35) ? 1 : 2;
}

/**
 * GATE CS (2024 onwards), as the paper's instructions print it: 65 questions, 100 marks,
 * 3 hours. A wrong MCQ costs a third of its marks; a multiple-select question scores only
 * on the exact set and, like a numerical answer, costs nothing when wrong. The marks follow
 * the printed number (gateQuestionMarks), so the sections are the four number ranges; the
 * no-penalty rows are marked per question by the sitting builder (scripts/mocks/gateSittings).
 */
export function gatePaper(): MockPaperBlueprint {
  const ga = ["General Aptitude"];
  const cs = GATE_CS_SUBJECTS.filter((s) => s !== "General Aptitude");
  const one = { correct: 1, wrong: -1 / 3 };
  const two = { correct: 2, wrong: -2 / 3 };
  return {
    code: "cs",
    examName: "GATE CS",
    examSlug: "gate-cs",
    paperLabel: "Computer Science",
    durationSecs: 180 * 60,
    marking: one,
    sections: [
      { key: "ga-1", label: "General Aptitude, 1 mark", subjects: ga, count: 5, questionNumbers: { from: 1, to: 5 }, marking: one, msqScheme: "exact" },
      { key: "ga-2", label: "General Aptitude, 2 marks", subjects: ga, count: 5, questionNumbers: { from: 6, to: 10 }, marking: two, msqScheme: "exact" },
      { key: "cs-1", label: "Computer Science, 1 mark", subjects: cs, count: 25, questionNumbers: { from: 11, to: 35 }, marking: one, msqScheme: "exact" },
      { key: "cs-2", label: "Computer Science, 2 marks", subjects: cs, count: 30, questionNumbers: { from: 36, to: 65 }, marking: two, msqScheme: "exact" },
    ],
  };
}

/**
 * JEE Advanced, one layout per paper as its instructions print them (scripts/jee-adv/).
 * Each subject numbers its questions from Q1 and runs the same sections in the same order;
 * the subjects follow the paper's own order. A section is one question type at one marking:
 * single-correct MCQ, multiple-correct MSQ (partial credit: +1 a correct tick, the penalty
 * for any wrong tick), numerical answer (no penalty), and List-I/List-II matching (an MCQ).
 * Every paper is 180 marks in 3 hours.
 */
type JadvKind = "mcq" | "msq" | "numeric" | "match";
type JadvSection = { kind: JadvKind; count: number; correct: number; wrong: number };
const jadv = (kind: JadvKind, count: number, correct: number, wrong = 0): JadvSection => ({ kind, count, correct, wrong });

export const JEE_ADV_LAYOUTS: Record<string, { subjects: string[]; sections: JadvSection[] }> = {
  "2026-p1": {
    subjects: ["Maths", "Physics", "Chemistry"],
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 4, 4, -1), jadv("numeric", 4, 4), jadv("match", 4, 4, -1)],
  },
  "2026-p2": {
    subjects: ["Maths", "Physics", "Chemistry"],
    // Section 4: two question stems, two numerical questions on each, +2.
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 5, 4, -1), jadv("numeric", 5, 4), jadv("numeric", 4, 2)],
  },
  "2025-p1": {
    subjects: ["Maths", "Physics", "Chemistry"],
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 3, 4, -2), jadv("numeric", 6, 4), jadv("match", 3, 4, -1)],
  },
  "2025-p2": {
    subjects: ["Maths", "Physics", "Chemistry"],
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 4, 4, -2), jadv("numeric", 8, 4)],
  },
  "2022-p1": {
    subjects: ["Maths", "Physics", "Chemistry"],
    sections: [jadv("numeric", 8, 3), jadv("msq", 6, 4, -2), jadv("match", 4, 3, -1)],
  },
  "2023-p1": {
    subjects: ["Maths", "Physics", "Chemistry"],
    sections: [jadv("msq", 3, 4, -2), jadv("mcq", 4, 3, -1), jadv("numeric", 6, 4), jadv("match", 4, 3, -1)],
  },
  "2023-p2": {
    subjects: ["Maths", "Physics", "Chemistry"],
    // Section 4: two paragraphs of two numerical answers each, +3 and no penalty.
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 3, 4, -2), jadv("numeric", 6, 4), jadv("numeric", 4, 3)],
  },
  "2024-p1": {
    subjects: ["Maths", "Physics", "Chemistry"],
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 3, 4, -2), jadv("numeric", 6, 4), jadv("match", 4, 3, -1)],
  },
  "2024-p2": {
    subjects: ["Maths", "Physics", "Chemistry"],
    // Section 4: two paragraphs of two numerical answers each, +3 and no penalty.
    sections: [jadv("mcq", 4, 3, -1), jadv("msq", 3, 4, -2), jadv("numeric", 6, 4), jadv("numeric", 4, 3)],
  },
  "2022-p2": {
    subjects: ["Maths", "Physics", "Chemistry"],
    // Section 1: single-digit integers, -1 for a wrong entry.
    sections: [jadv("numeric", 8, 3, -1), jadv("msq", 6, 4, -2), jadv("mcq", 4, 3, -1)],
  },
};

const JADV_LABEL: Record<JadvKind, string> = {
  mcq: "single correct",
  msq: "one or more correct",
  numeric: "numerical answer",
  match: "matching lists",
};

/** The subject, printed number and section of a paper-wide number (1 = first subject's Q1). */
export function jeeAdvSlot(
  paper: string,
  n: number,
): { subject: string; printed: number; kind: JadvKind; correct: number; wrong: number } | null {
  const layout = JEE_ADV_LAYOUTS[paper];
  if (!layout) throw new Error(`no JEE Advanced layout for "${paper}"`);
  const per = layout.sections.reduce((sum, s) => sum + s.count, 0);
  if (!Number.isInteger(n) || n < 1 || n > per * layout.subjects.length) return null;
  const subject = layout.subjects[Math.floor((n - 1) / per)];
  const printed = ((n - 1) % per) + 1;
  let from = 1;
  for (const s of layout.sections) {
    if (printed < from + s.count) return { subject, printed, kind: s.kind, correct: s.correct, wrong: s.wrong };
    from += s.count;
  }
  return null;
}

export function jeeAdvPaper(paper: string): MockPaperBlueprint {
  const layout = JEE_ADV_LAYOUTS[paper];
  if (!layout) throw new Error(`no JEE Advanced layout for "${paper}"`);
  const paperNo = paper.endsWith("p1") ? 1 : 2;
  const sections: MockSectionBlueprint[] = [];
  for (const subject of layout.subjects) {
    let from = 1;
    layout.sections.forEach((s, i) => {
      const format: PaperFormat = s.kind === "match" ? "mcq" : s.kind;
      sections.push({
        key: `${subject.toLowerCase()}-${i + 1}`,
        label: `${subject}, Section ${i + 1} (${JADV_LABEL[s.kind]})`,
        subjects: [subject],
        formats: [format],
        count: s.count,
        questionNumbers: { from, to: from + s.count - 1 },
        marking: { correct: s.correct, wrong: s.wrong },
        ...(s.kind === "msq" ? { msqScheme: "partial" as const } : {}),
      });
      from += s.count;
    });
  }
  return {
    code: `paper-${paperNo}`,
    examName: "JEE Advanced",
    examSlug: "jee-advanced",
    paperLabel: `Paper ${paperNo}`,
    durationSecs: 180 * 60,
    marking: { correct: 3, wrong: -1 },
    sections,
  };
}

/**
 * AISSEE (Sainik Schools, NTA), as printed on the booklet covers: no negative
 * marking, and Mathematics worth more than every other section.
 *   Class 6: Language 25 x 2, Mathematics 50 x 3, Intelligence 25 x 2,
 *            General Knowledge 25 x 2 = 125 questions, 300 marks, 150 min.
 *   Class 9: Mathematics 50 x 4, Intelligence, English, General Science,
 *            Social Science 25 x 2 = 150 questions, 400 marks, 180 min.
 * NTA moved the sections around between years (Class 6 2020 opens with
 * Mathematics, 2022 on with the Language), so a mock takes its own paper's
 * order (scripts/mocks/milschoolSittings.ts SECTION_ORDER) and the code stays
 * one per class, the uceedPaper way. The Language section is the candidate's
 * chosen language; ours is English.
 */
const AISSEE_SECTIONS: Record<6 | 9, Record<string, { label: string; count: number; correct: number }>> = {
  6: {
    English: { label: "Language (English)", count: 25, correct: 2 },
    Mathematics: { label: "Mathematics", count: 50, correct: 3 },
    Intelligence: { label: "Intelligence", count: 25, correct: 2 },
    "General Knowledge": { label: "General Knowledge", count: 25, correct: 2 },
  },
  9: {
    Mathematics: { label: "Mathematics", count: 50, correct: 4 },
    Intelligence: { label: "Intelligence", count: 25, correct: 2 },
    English: { label: "English", count: 25, correct: 2 },
    "General Science": { label: "General Science", count: 25, correct: 2 },
    "Social Science": { label: "Social Science", count: 25, correct: 2 },
  },
};

export function aisseePaper(cls: 6 | 9, order: readonly string[]): MockPaperBlueprint {
  const table = AISSEE_SECTIONS[cls];
  const wanted = Object.keys(table).sort().join("|");
  if ([...order].sort().join("|") !== wanted) {
    throw new Error(`AISSEE Class ${cls} order must name each of ${wanted} once, got ${order.join(", ")}`);
  }
  return {
    code: "paper",
    examName: `AISSEE Class ${cls}`,
    examSlug: `aissee-${cls}`,
    paperLabel: `Class ${cls} entrance paper`,
    durationSecs: (cls === 6 ? 150 : 180) * 60,
    marking: { correct: 2, wrong: 0 },
    sections: order.map((subject) => {
      const s = table[subject];
      return {
        key: subject.toLowerCase().replace(/\s+/g, "-"),
        label: s.label,
        subjects: [subject],
        count: s.count,
        ...(s.correct !== 2 ? { marking: { correct: s.correct, wrong: 0 } } : {}),
      };
    }),
  };
}

/**
 * RMS CET (Rashtriya Military Schools, AE-2), as the 2023 cover prints it: 200
 * one-mark questions in 2 h 30 min, "There is no negative marking". Class 6 is
 * English, General Knowledge, Intelligence, Mathematics, 50 each; Class 9 is
 * Part I English 50, Hindi 20 (a Hindi language test, its rows in Hindi),
 * Social Science 30, and Part II Mathematics 50, Science 50.
 */
const rmsPaper = (cls: 6 | 9, sections: [string, number][]): MockPaperBlueprint => ({
  code: "paper",
  examName: `RMS CET Class ${cls}`,
  examSlug: `rms-cet-${cls}`,
  paperLabel: `Class ${cls} entrance paper`,
  durationSecs: 150 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: sections.map(([subject, count], i) => ({
    key: subject.toLowerCase().replace(/\s+/g, "-"),
    label: cls === 9 ? `Section ${["I", "II", "III", "IV", "V"][i]}: ${subject}` : subject,
    subjects: [subject],
    count,
  })),
});

export const RMS_CET_6_PAPER = rmsPaper(6, [
  ["English", 50],
  ["General Knowledge", 50],
  ["Intelligence", 50],
  ["Mathematics", 50],
]);

/**
 * RMS CET Class 6 in the order one paper printed its sections: the same four
 * 50-question sections, only reordered (2026 put Intelligence and Mathematics
 * before General Knowledge). An order that misses or repeats a subject throws.
 */
export function rmsCet6Paper(order: readonly string[]): MockPaperBlueprint {
  const wanted = RMS_CET_6_PAPER.sections.map((s) => s.subjects[0]);
  if ([...order].sort().join("|") !== [...wanted].sort().join("|")) {
    throw new Error(`RMS CET Class 6 order must name each of ${wanted.join(", ")} once, got ${order.join(", ")}`);
  }
  return rmsPaper(6, order.map((subject) => [subject, 50]));
}

export const RMS_CET_9_PAPER = rmsPaper(9, [
  ["English", 50],
  ["Hindi", 20],
  ["Social Science", 30],
  ["Mathematics", 50],
  ["Science", 50],
]);

/**
 * Homi Bhabha Balvaidnyanik Competition (MSTA), Phase I written test, Std IX,
 * as every booklet prints it: 100 one-mark MCQs in 90 minutes, no negative
 * marking. The booklet has no sections (physics, chemistry, biology and science
 * GK run in one numbering), so the mock is one section over the four subjects.
 */
export const HOMI_BHABHA_9_PAPER: MockPaperBlueprint = {
  code: "paper",
  examName: "Homi Bhabha Class 9",
  examSlug: "homi-bhabha-9",
  paperLabel: "Phase I written test",
  durationSecs: 90 * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [
    {
      key: "science",
      label: "Science",
      subjects: ["Physics", "Chemistry", "Biology", "General Science"],
      count: 100,
    },
  ],
};

/**
 * Maharashtra Scholarship (MSCE Pune), Class 4 and Class 7 (April 2026 on): two
 * papers per class, each 75 MCQs x 2 marks, 90 minutes, no penalty. Paper I is
 * the first language (English, for the English medium) Q1-25 then Mathematics
 * Q26-75; Paper II the third language (Marathi) then the Intelligence Test.
 * Sections declare no count (soft): a printed defect held out of the bank
 * (Class 7 Paper II Q42) ships the paper one short, owner 2026-11-20; the
 * sitting's expected 75 still warns on every build.
 */
function mhScholarshipPaper(cls: 4 | 7, paper: 1 | 2): MockPaperBlueprint {
  const [first, second] = paper === 1 ? ["English", "Mathematics"] : ["Marathi", "Intelligence Test"];
  return {
    code: `paper-${paper}`,
    examName: `MH Scholarship Class ${cls}`,
    examSlug: `mh-scholarship-${cls}`,
    paperLabel: paper === 1 ? "Paper I: First Language and Mathematics" : "Paper II: Third Language and Intelligence Test",
    durationSecs: 90 * 60,
    marking: { correct: 2, wrong: 0 },
    sections: [
      { key: "section-1", label: first, subjects: [first] },
      { key: "section-2", label: second, subjects: [second] },
    ],
  };
}
export const MH_SCHOLARSHIP_4_PAPER_1 = mhScholarshipPaper(4, 1);
export const MH_SCHOLARSHIP_4_PAPER_2 = mhScholarshipPaper(4, 2);
export const MH_SCHOLARSHIP_7_PAPER_1 = mhScholarshipPaper(7, 1);
export const MH_SCHOLARSHIP_7_PAPER_2 = mhScholarshipPaper(7, 2);

/** The NDA blueprints the build script's year+month discovery loop iterates. */
export const MOCK_BLUEPRINTS: readonly MockPaperBlueprint[] = [
  NDA_MATHS_PAPER,
  NDA_GAT_PAPER,
];

/**
 * CUET UG, one paper per subject as NTA set the 2025-2026 papers: 50 compulsory
 * MCQs, 5 marks each, 1 off for a wrong answer, 60 minutes. 2023-2024 printed
 * "attempt any 40 of 50" and are scored here as 50 compulsory (owner,
 * 2026-12-08). The section's subject is the bank subject (scripts/cuet/config.ts
 * SUBJECTS). A question NTA dropped or keyed two ways stays in as grace.
 */
export const CUET_SUBJECT_NAMES = {
  english: "English",
  "general-test": "General Test",
  physics: "Physics",
  chemistry: "Chemistry",
  mathematics: "Mathematics",
  biology: "Biology",
  accountancy: "Accountancy",
  economics: "Economics",
  "business-studies": "Business Studies",
} as const;
export type CuetSubjectSlug = keyof typeof CUET_SUBJECT_NAMES;

export function cuetPaper(subject: CuetSubjectSlug): MockPaperBlueprint {
  const name = CUET_SUBJECT_NAMES[subject];
  return {
    code: subject,
    examName: "CUET UG",
    examSlug: "cuet-ug",
    paperLabel: name,
    durationSecs: 60 * 60,
    marking: { correct: 5, wrong: -1 },
    sections: [{ key: subject, label: name, subjects: [name], count: 50 }],
  };
}

export const CUET_PAPERS: readonly MockPaperBlueprint[] = (Object.keys(CUET_SUBJECT_NAMES) as CuetSubjectSlug[]).map(cuetPaper);

/**
 * KCET (Karnataka's UGCET): each subject is its own 60-question paper of single-correct MCQs,
 * 80 minutes, +1 and no penalty. One mock per subject paper per year (scripts/mocks/kcetSittings.ts).
 */
export const KCET_SUBJECT_NAMES = { physics: "Physics", chemistry: "Chemistry", mathematics: "Mathematics" } as const;
export type KcetSubjectSlug = keyof typeof KCET_SUBJECT_NAMES;

export function kcetPaper(subject: KcetSubjectSlug): MockPaperBlueprint {
  const name = KCET_SUBJECT_NAMES[subject];
  return {
    code: `kcet-${subject}`,
    examName: "KCET",
    examSlug: "kcet",
    paperLabel: name,
    durationSecs: 80 * 60,
    marking: { correct: 1, wrong: 0 },
    sections: [{ key: subject, label: name, subjects: [name], count: 60 }],
  };
}

export const KCET_PAPERS: readonly MockPaperBlueprint[] = (Object.keys(KCET_SUBJECT_NAMES) as KcetSubjectSlug[]).map(kcetPaper);

/**
 * AP EAPCET (APSCHE): one 160-question paper per shift, 180 minutes, +1 and no penalty.
 * Engineering = Mathematics 80, Physics 40, Chemistry 40; Agriculture and Pharmacy = Botany 40,
 * Zoology 40, Physics 40, Chemistry 40, in that printed order. One mock per shift
 * (scripts/mocks/apEapcetSittings.ts).
 */
export type ApEapcetStream = "engineering" | "agriculture";

export function apEapcetPaper(stream: ApEapcetStream): MockPaperBlueprint {
  return eapcetPaper("ap", stream);
}

/**
 * The same paper for either board: TS EAPCET (TGCHE, Telangana) prints the AP shape exactly
 * (160 questions, 180 minutes, +1, no penalty, the same sections). One mock per shift
 * (scripts/mocks/apEapcetSittings.ts, tsEapcetSittings).
 */
export function eapcetPaper(board: "ap" | "ts", stream: ApEapcetStream): MockPaperBlueprint {
  const engineering = stream === "engineering";
  const name = board === "ap" ? "AP EAPCET" : "TS EAPCET";
  return {
    code: `${board}-eapcet-${stream}`,
    examName: engineering ? `${name} Engineering` : `${name} Agriculture and Pharmacy`,
    examSlug: engineering ? `${board}-eapcet-engineering` : `${board}-eapcet-agriculture`,
    paperLabel: engineering ? `${name} Engineering` : `${name} Agriculture & Pharmacy`,
    durationSecs: 180 * 60,
    marking: { correct: 1, wrong: 0 },
    sections: engineering
      ? [
          { key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 80 },
          { key: "physics", label: "Physics", subjects: ["Physics"], count: 40 },
          { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 40 },
        ]
      : [
          { key: "botany", label: "Botany", subjects: ["Botany"], count: 40 },
          { key: "zoology", label: "Zoology", subjects: ["Zoology"], count: 40 },
          { key: "physics", label: "Physics", subjects: ["Physics"], count: 40 },
          { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 40 },
        ],
  };
}

/**
 * ISI B.Stat and B.Math, UGA: 30 single-answer Mathematics MCQs in 2 hours (ISI's candidate
 * instructions). ISI prints no marking anywhere; +4 right, 0 wrong, +1 for a blank is the
 * scheme the coaching sites report (owner, 2026-12-14). 120 marks. 2017-2024, one mock a
 * year (scripts/mocks/isiSittings.ts). UGB (written proofs) has no mock.
 */
export const ISI_UGA_PAPER: MockPaperBlueprint = {
  code: "uga",
  examName: "ISI B.Stat and B.Math",
  examSlug: "isi-bstat-bmath",
  paperLabel: "UGA (multiple choice)",
  durationSecs: 120 * 60,
  marking: { correct: 4, wrong: 0, blank: 1 },
  markingReported: true,
  sections: [{ key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 30 }],
};

/**
 * BITSAT (BITS Pilani): one computer-based paper of 130 MCQs in 3 hours, +3 right / -1 wrong, 390
 * marks (the BITS brochure since 2022, Logical Reasoning 20 and Mathematics 40). A candidate who
 * answers all 130 may take 12 bonus questions; no paper we hold prints them, so the mock has none.
 * Section order is our source's. One mock per year (scripts/mocks/bitsatSittings.ts).
 */
export const BITSAT_PAPER: MockPaperBlueprint = {
  code: "bitsat",
  examName: "BITSAT",
  examSlug: "bitsat",
  paperLabel: "BITSAT",
  durationSecs: 180 * 60,
  marking: { correct: 3, wrong: -1 },
  sections: [
    { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 30 },
    { key: "english-proficiency", label: "English Proficiency", subjects: ["English Proficiency"], count: 10 },
    { key: "logical-reasoning", label: "Logical Reasoning", subjects: ["Logical Reasoning"], count: 20 },
    { key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 40 },
    { key: "physics", label: "Physics", subjects: ["Physics"], count: 30 },
  ],
};

/**
 * CUSAT CAT (Cochin University), B.Tech paper (Test Code 101): one 225-question MCQ paper per
 * shift, 3 hours, +4 right / -1 wrong, 900 marks (CUSAT's prospectus as our /blog article reads it;
 * some third-party pages still quote +3 from the older 300-question paper). Printed order Physics 1-75, Chemistry 76-135,
 * Mathematics 136-225. One mock per shift (scripts/mocks/cusatSittings.ts).
 */
export const CUSAT_CAT_PAPER: MockPaperBlueprint = {
  code: "btech",
  examName: "CUSAT CAT",
  examSlug: "cusat-cat",
  paperLabel: "CUSAT CAT B.Tech",
  durationSecs: 180 * 60,
  marking: { correct: 4, wrong: -1 },
  sections: [
    { key: "physics", label: "Physics", subjects: ["Physics"], count: 75 },
    { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 60 },
    { key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 90 },
  ],
};

/**
 * KEAM (CEE Kerala): one computer-based paper per shift, five options, +4 / -1. Engineering:
 * 150 questions in 180 minutes (Mathematics 75, Physics 45, Chemistry 30; 2024 printed Physics
 * first, and its mocks keep that order). B.Pharm: 75 questions in 90 minutes, Physics and Chemistry
 * in a split CEE changed after 2024 (Physics 45 + Chemistry 30, then Chemistry 45 + Physics 30),
 * so 2024 has its own blueprint. One mock per shift (scripts/mocks/keamSittings.ts).
 */
export type KeamStream = "engineering" | "pharmacy";

export function keamPaper(stream: KeamStream, year?: number): MockPaperBlueprint {
  const old = year === 2024;
  if (stream === "engineering") {
    const maths = { key: "mathematics", label: "Mathematics", subjects: ["Mathematics"], count: 75 };
    const physics = { key: "physics", label: "Physics", subjects: ["Physics"], count: 45 };
    const chemistry = { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 30 };
    return {
      code: old ? "keam-engineering-2024" : "keam-engineering",
      examName: "KEAM Engineering",
      examSlug: "keam-engineering",
      paperLabel: "KEAM Engineering",
      durationSecs: 180 * 60,
      marking: { correct: 4, wrong: -1 },
      // 2024 printed Physics 1-45, Chemistry 46-75, Mathematics 76-150; from 2025 Mathematics comes first.
      sections: old ? [physics, chemistry, maths] : [maths, physics, chemistry],
    };
  }
  return {
    code: old ? "keam-pharmacy-2024" : "keam-pharmacy",
    examName: "KEAM Pharmacy",
    examSlug: "keam-pharmacy",
    paperLabel: "KEAM Pharmacy",
    durationSecs: 90 * 60,
    marking: { correct: 4, wrong: -1 },
    sections: old
      ? [
          { key: "physics", label: "Physics", subjects: ["Physics"], count: 45 },
          { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 30 },
        ]
      : [
          { key: "chemistry", label: "Chemistry", subjects: ["Chemistry"], count: 45 },
          { key: "physics", label: "Physics", subjects: ["Physics"], count: 30 },
        ],
  };
}

/**
 * WBJEE (WBJEEB): two booklets a sitting, 2 hours and 100 marks each, as their instructions print
 * them. Category 1: +1, -1/4, one option correct. Category 2: +2, -1/2, one option correct.
 * Category 3: +2, one or more options correct; ticking only some of them, and no wrong one, earns
 * 2 x ticked / correct, and any wrong tick scores 0 (no negative marking): msqScheme
 * "proportional". Physics + Chemistry numbers Physics 1-40, then Chemistry 41-80, each 30 / 5 / 5
 * by category. One mock per booklet (scripts/mocks/wbjeeSittings.ts).
 */
export type WbjeePaperKind = "maths" | "pc";

export function wbjeePaper(kind: WbjeePaperKind): MockPaperBlueprint {
  const one = { correct: 1, wrong: -0.25 };
  const two = { correct: 2, wrong: -0.5 };
  const three = { correct: 2, wrong: 0 };
  const categories = (key: string, label: string, subject: string, from: number, counts: [number, number, number]) => {
    const [c1, c2, c3] = counts;
    return [
      { key: `${key}1`, label: `${label}Category 1`, subjects: [subject], count: c1, questionNumbers: { from, to: from + c1 - 1 }, marking: one, formats: ["mcq" as const] },
      { key: `${key}2`, label: `${label}Category 2`, subjects: [subject], count: c2, questionNumbers: { from: from + c1, to: from + c1 + c2 - 1 }, marking: two, formats: ["mcq" as const] },
      {
        key: `${key}3`,
        label: `${label}Category 3`,
        subjects: [subject],
        count: c3,
        questionNumbers: { from: from + c1 + c2, to: from + c1 + c2 + c3 - 1 },
        marking: three,
        formats: ["msq" as const],
        msqScheme: "proportional" as const,
      },
    ];
  };
  if (kind === "maths") {
    return {
      code: "maths",
      examName: "WBJEE",
      examSlug: "wbjee",
      paperLabel: "Mathematics",
      durationSecs: 120 * 60,
      marking: one,
      sections: categories("category-", "", "Mathematics", 1, [50, 15, 10]),
    };
  }
  return {
    code: "physics-chemistry",
    examName: "WBJEE",
    examSlug: "wbjee",
    paperLabel: "Physics and Chemistry",
    durationSecs: 120 * 60,
    marking: one,
    sections: [...categories("physics-", "Physics, ", "Physics", 1, [30, 5, 5]), ...categories("chemistry-", "Chemistry, ", "Chemistry", 41, [30, 5, 5])],
  };
}

export const WBJEE_PAPERS: readonly MockPaperBlueprint[] = [wbjeePaper("maths"), wbjeePaper("pc")];

/** One printed section of a NEST paper: a subject's single-correct (MCQ) or multiple-correct (MSQ) block. */
export type NestPaperSection = {
  subject: string;
  type: "MCQ" | "MSQ";
  count: number;
  marking: { correct: number; wrong: number };
};

/**
 * NEST (NISER and UM-DAE CEBS), one paper per sitting, numbered straight through. The layout
 * changed three times, so each sitting brings its own sections (scripts/mocks/nestSittings.ts,
 * read from scripts/nest/config.ts):
 *
 *   2018        General 10 at +3 / 0, then per subject 10 MCQ +3/-1 and 5 MSQ +4/0, 3 h, 230 marks
 *   2019-2020   the same with General at +3/-1, 3.5 h, 230 marks
 *   2021-2023   per subject 12 MCQ +2.5/-1 and 5 MSQ +4/0, 3.5 h, 200 marks
 *   2024-2026   four subjects of 20 MCQ +3/-1, 3 h, 240 marks
 *
 * An MSQ scores only when the chosen set is exactly NEST's key, and never loses marks ("exact").
 * One code for every sitting, as UCEED: the build picks each sitting's sections.
 */
export function nestPaper(spec: { durationMins: number; sections: readonly NestPaperSection[] }): MockPaperBlueprint {
  const both = (subject: string) => new Set(spec.sections.filter((s) => s.subject === subject).map((s) => s.type)).size > 1;
  let from = 1;
  const sections: MockSectionBlueprint[] = spec.sections.map((s) => {
    const split = both(s.subject);
    const base = s.subject.toLowerCase();
    const section: MockSectionBlueprint = {
      key: split ? `${base}-${s.type.toLowerCase()}` : base,
      label: split ? `${s.subject}, ${s.type === "MSQ" ? "multiple correct" : "single correct"}` : s.subject,
      subjects: [s.subject],
      count: s.count,
      questionNumbers: { from, to: from + s.count - 1 },
      marking: s.marking,
      formats: [s.type === "MSQ" ? "msq" : "mcq"],
      ...(s.type === "MSQ" ? { msqScheme: "exact" as const } : {}),
    };
    from += s.count;
    return section;
  });
  return {
    code: "paper",
    examName: "NEST",
    examSlug: "nest",
    paperLabel: "Paper",
    durationSecs: spec.durationMins * 60,
    marking: spec.sections[0].marking,
    sections,
  };
}

/**
 * Every blueprint (incl. exams with bespoke build paths) — for getBlueprint.
 *
 * EVERY shipped paper must be listed. CDS GK and CDS Elementary Mathematics were
 * omitted when they shipped, so getBlueprint("cds", "gk") returned null for 35
 * published mocks — latent, because nothing in src/ calls it today, but exactly
 * the kind of gap that bites the first consumer. tests/mock-blueprints.test.ts
 * now asserts the list covers every exported blueprint so it cannot recur.
 */
export const ALL_BLUEPRINTS: readonly MockPaperBlueprint[] = [
  ...MOCK_BLUEPRINTS,
  NEET_PAPER,
  CDS_ENGLISH_PAPER,
  CDS_GK_PAPER,
  CDS_MATHS_PAPER,
  MHT_CET_MATHS_PAPER,
  MHT_CET_PHY_CHEM_PAPER,
  MHT_CET_BIOLOGY_PAPER,
  JEE_MAINS_PAPER,
  IPMAT_INDORE_PAPER,
  JIPMAT_PAPER,
  MPSC_GBC_PAPER,
  MPSC_GBC_LANG_PAPER,
  MPSC_GBC_200_PAPER,
  MPSC_SSP_GS1_PAPER,
  MPSC_SSP_CSAT_PAPER,
  MPSC_SSP_CSAT_2021_PAPER,
  MPSC_FSP_PAPER,
  MPSC_ASP_PAPER,
  MPSC_ASP_200_PAPER,
  UPSC_GS1_PAPER,
  UPSC_CSAT_PAPER,
  SSC_CGL_T1_PAPER,
  SSC_CHSL_T1_PAPER,
  SSC_CPO_P1_PAPER,
  SSC_CGL_T2_PAPER,
  SSC_CGL_T2_COMPUTER_PAPER,
  SSC_CGL_T2_QUANT_PAPER,
  SPI_PAPER,
  SPI_2026_PAPER,
  SPI_PRACTICE_PAPER,
  IAT_PAPER,
  UGC_NET_PAPER_1,
  RRB_NTPC_CBT_1,
  RRB_NTPC_UG_CBT_1,
  CAPF_PAPER_1,
  RAS_PRELIMS,
  AEDO_GENERAL_LANGUAGE,
  AEDO_GENERAL_STUDIES,
  AEDO_GENERAL_APTITUDE,
  CTET_PAPER_1,
  CTET_PAPER_2_MATHS_SCIENCE,
  CTET_PAPER_2_SOCIAL_STUDIES,
  CLAT_PAPER,
  AILET_PAPER,
  AILET_PAPER_2018,
  IMAT_PAPER,
  ENEM_DAY_2,
  gatePaper(), // one shape for every GATE CS paper (gateSittings.ts)
  // One code per paper number; the build picks each year's layout (jeeAdvSittings.ts).
  jeeAdvPaper("2025-p1"),
  jeeAdvPaper("2025-p2"),
  jeeAdvPaper("2026-p1"),
  jeeAdvPaper("2026-p2"),
  ...CUET_PAPERS, // one per CUET UG subject (cuetSittings.ts)
  ...KCET_PAPERS, // one per KCET subject (kcetSittings.ts)
  ...WBJEE_PAPERS, // Mathematics + Physics and Chemistry (wbjeeSittings.ts)
  // One code for every NEST sitting; the build gives each its printed sections (nestSittings.ts).
  nestPaper({ durationMins: 180, sections: (["Biology", "Chemistry", "Mathematics", "Physics"] as const).map((subject) => ({ subject, type: "MCQ" as const, count: 20, marking: { correct: 3, wrong: -1 } })) }),
  apEapcetPaper("engineering"), // one per AP EAPCET shift (apEapcetSittings.ts)
  apEapcetPaper("agriculture"),
  eapcetPaper("ts", "engineering"), // one per TS EAPCET shift (apEapcetSittings.ts tsEapcetSittings)
  eapcetPaper("ts", "agriculture"),
  keamPaper("engineering", 2024), // one per KEAM shift (keamSittings.ts)
  keamPaper("engineering"),
  keamPaper("pharmacy", 2024),
  keamPaper("pharmacy"),
  BITSAT_PAPER, // one per year (bitsatSittings.ts)
  CUSAT_CAT_PAPER, // one per CUSAT CAT shift (cusatSittings.ts)
  ISI_UGA_PAPER, // one per ISI UGA year (isiSittings.ts)
  CBSE_10_CHAPTER_MCQ_PAPER,
  CBSE_10_SOCIAL_MCQ_PAPER,
  CBSE_12_CHAPTER_MCQ_PAPER,
  MH_HSC_12_CHAPTER_MCQ_PAPER,
  MH_SSC_10_CHAPTER_MCQ_PAPER,
  MH_SSC_10_HUMANITIES_MCQ_PAPER,
  UP_10_CHAPTER_MCQ_PAPER,
  UP_12_CHAPTER_MCQ_PAPER,
  // One code for every year; the label is the same, the build picks the year's blueprint.
  uceedPaper(2026),
  // The same per class: the build gives each paper its printed section order.
  aisseePaper(6, ["English", "Mathematics", "Intelligence", "General Knowledge"]),
  aisseePaper(9, ["Mathematics", "Intelligence", "English", "General Science", "Social Science"]),
  RMS_CET_6_PAPER,
  RMS_CET_9_PAPER,
  HOMI_BHABHA_9_PAPER,
  MH_SCHOLARSHIP_4_PAPER_1,
  MH_SCHOLARSHIP_4_PAPER_2,
  MH_SCHOLARSHIP_7_PAPER_1,
  MH_SCHOLARSHIP_7_PAPER_2,
];

/** Sum of the DECLARED section counts (0 when a blueprint declares none). */
export function totalQuestions(bp: MockPaperBlueprint): number {
  return bp.sections.reduce((sum, s) => sum + (s.count ?? 0), 0);
}

/**
 * Total marks at full correct, each section at its own marking, rounded to 2dp.
 *
 * The rounding is load-bearing for FRACTIONAL marking: CDS is 120 × 0.8333,
 * which floats to 99.99600000000001 and would render as "/ 99.996". Integer and
 * 2dp schemes (NDA 300 / 600, NEET) are unaffected. Matches the same rounding
 * buildMockPaper already applies to the snapshot's totalMarks.
 */
export function totalMarks(bp: MockPaperBlueprint): number {
  // Summed per section: UCEED marks its three sections differently.
  const sum = bp.sections.reduce((n, s) => n + (s.count ?? 0) * sectionMarking(bp, s).correct, 0);
  return Math.round(sum * 100) / 100;
}

/** Every blueprint registered for an exam, in registry order (the print books read subject order from the first). */
export function blueprintsForExam(examSlug: string): readonly MockPaperBlueprint[] {
  return ALL_BLUEPRINTS.filter((b) => b.examSlug === examSlug);
}

/** Find a blueprint by exam slug + paper code; null when not registered. */
export function getBlueprint(
  examSlug: string,
  code: string
): MockPaperBlueprint | null {
  return (
    ALL_BLUEPRINTS.find((b) => b.examSlug === examSlug && b.code === code) ??
    null
  );
}
