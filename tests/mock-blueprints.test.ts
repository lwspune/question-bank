import { describe, it, expect } from "vitest";
import {
  MOCK_BLUEPRINTS,
  NDA_MATHS_PAPER,
  NDA_GAT_PAPER,
  NEET_PAPER,
  CDS_ENGLISH_PAPER,
  MHT_CET_MATHS_PAPER,
  MHT_CET_PHY_CHEM_PAPER,
  MHT_CET_BIOLOGY_PAPER,
  CDS_GK_PAPER,
  CDS_MATHS_PAPER,
  JEE_MAINS_PAPER,
  CBSE_10_CHAPTER_MCQ_PAPER,
  UP_10_CHAPTER_MCQ_PAPER,
  UP_12_CHAPTER_MCQ_PAPER,
  CBSE_12_CHAPTER_MCQ_PAPER,
  MH_HSC_12_CHAPTER_MCQ_PAPER,
  MH_SSC_10_CHAPTER_MCQ_PAPER,
  MH_SSC_10_HUMANITIES_MCQ_PAPER,
  CBSE_10_SOCIAL_MCQ_PAPER,
  SSC_CGL_T1_PAPER,
  SSC_CGL_T2_PAPER,
  SSC_CGL_T2_COMPUTER_PAPER,
  SSC_CGL_T2_QUANT_PAPER,
  getBlueprint,
  totalQuestions,
  totalMarks,
} from "@/lib/mocks/blueprints";

describe("mock blueprints", () => {
  it("registers the NDA Maths Paper I blueprint", () => {
    expect(MOCK_BLUEPRINTS).toContain(NDA_MATHS_PAPER);
  });

  it("NDA Maths is 120 questions across one section", () => {
    expect(totalQuestions(NDA_MATHS_PAPER)).toBe(120);
    expect(NDA_MATHS_PAPER.sections).toHaveLength(1);
    expect(NDA_MATHS_PAPER.sections[0].subjects).toEqual(["Mathematics"]);
    expect(NDA_MATHS_PAPER.sections[0].count).toBe(120);
  });

  it("NDA Maths totals 300 marks at +2.5 / -0.83", () => {
    expect(NDA_MATHS_PAPER.marking).toEqual({ correct: 2.5, wrong: -0.83 });
    expect(totalMarks(NDA_MATHS_PAPER)).toBe(300);
  });

  it("NDA Maths runs for 150 minutes", () => {
    expect(NDA_MATHS_PAPER.durationSecs).toBe(150 * 60);
  });

  it("NDA GAT is 150 questions across English (50) + General Knowledge (100)", () => {
    expect(totalQuestions(NDA_GAT_PAPER)).toBe(150);
    expect(NDA_GAT_PAPER.sections.map((s) => s.count)).toEqual([50, 100]);
    expect(NDA_GAT_PAPER.sections[0].subjects).toEqual(["English"]);
    expect(NDA_GAT_PAPER.sections[1].subjects).toContain("Physics");
  });

  it("NDA GAT totals 600 marks at +4 / -1.33", () => {
    expect(NDA_GAT_PAPER.marking).toEqual({ correct: 4, wrong: -1.33 });
    expect(totalMarks(NDA_GAT_PAPER)).toBe(600);
  });

  it("looks up a blueprint by exam slug + paper code", () => {
    expect(getBlueprint("nda", "maths")).toBe(NDA_MATHS_PAPER);
    expect(getBlueprint("nda", "gat")).toBe(NDA_GAT_PAPER);
  });

  it("returns null for an unknown exam/paper", () => {
    expect(getBlueprint("nda", "physics")).toBeNull();
    expect(getBlueprint("neet", "maths")).toBeNull();
  });
});

describe("NEET blueprint", () => {
  it("is one combined paper across Physics / Chemistry / Biology", () => {
    expect(NEET_PAPER.code).toBe("full");
    expect(NEET_PAPER.examSlug).toBe("neet");
    expect(NEET_PAPER.examName).toBe("NEET");
    expect(NEET_PAPER.sections.map((s) => s.key)).toEqual([
      "physics",
      "chemistry",
      "biology",
    ]);
  });

  it("puts Botany + Zoology in one content-mixed Biology section", () => {
    const bio = NEET_PAPER.sections.find((s) => s.key === "biology")!;
    expect(bio.subjects).toEqual(["Botany", "Zoology"]);
  });

  it("marks +4 / -1", () => {
    expect(NEET_PAPER.marking).toEqual({ correct: 4, wrong: -1 });
  });

  it("declares no per-section count (the count varies per sitting: 180 vs 200)", () => {
    for (const s of NEET_PAPER.sections) expect(s.count).toBeUndefined();
    // With no declared counts, the blueprint sum is 0 — buildMockPaper derives
    // the true total from the actual rows placed (soft-count contract).
    expect(totalQuestions(NEET_PAPER)).toBe(0);
  });

  it("is resolvable by getBlueprint but is NOT in the NDA discovery list", () => {
    expect(getBlueprint("neet", "full")).toBe(NEET_PAPER);
    expect(MOCK_BLUEPRINTS).not.toContain(NEET_PAPER); // NDA year+month loop only
    expect(MOCK_BLUEPRINTS).toHaveLength(2);
  });
});

describe("CDS blueprint", () => {
  it("is one English paper of 120 questions in a single section", () => {
    expect(CDS_ENGLISH_PAPER.code).toBe("english");
    expect(CDS_ENGLISH_PAPER.examSlug).toBe("cds");
    expect(CDS_ENGLISH_PAPER.examName).toBe("CDS");
    expect(totalQuestions(CDS_ENGLISH_PAPER)).toBe(120);
    expect(CDS_ENGLISH_PAPER.sections).toHaveLength(1);
    expect(CDS_ENGLISH_PAPER.sections[0].subjects).toEqual(["English"]);
    // Hard count contract: every CDS sitting is exactly 120 questions.
    expect(CDS_ENGLISH_PAPER.sections[0].count).toBe(120);
  });

  it("runs for 2 hours", () => {
    expect(CDS_ENGLISH_PAPER.durationSecs).toBe(120 * 60);
  });

  /**
   * The load-bearing arithmetic case: CDS marks are FRACTIONAL (100 marks over
   * 120 questions = 0.8333 each, penalty = 1/3 of that). 120 * 0.8333 is
   * 99.99600000000001 in floating point — the paper must still report exactly
   * 100 marks, not "99.996".
   */
  it("totals exactly 100 marks at +0.8333 / -0.2778", () => {
    expect(CDS_ENGLISH_PAPER.marking).toEqual({
      correct: 0.8333,
      wrong: -0.2778,
    });
    expect(totalMarks(CDS_ENGLISH_PAPER)).toBe(100);
  });

  it("is resolvable by getBlueprint but is NOT in the NDA discovery list", () => {
    expect(getBlueprint("cds", "english")).toBe(CDS_ENGLISH_PAPER);
    // MOCK_BLUEPRINTS drives the NDA year+month discovery loop; CDS sittings
    // carry a NULL pyq_month, so it must never enter that loop.
    expect(MOCK_BLUEPRINTS).not.toContain(CDS_ENGLISH_PAPER);
    expect(MOCK_BLUEPRINTS).toHaveLength(2);
  });
});

/**
 * MHT-CET (PCM group) — TWO papers per sitting, like NDA.
 *
 * The load-bearing property here is ZERO negative marking: every other
 * blueprint in this file carries a penalty, so MHT-CET is the first exam where
 * `marking.wrong` is 0. That is a real property of the exam (confirmed by
 * src/app/guide/mht-cet-maths/_data/strategy.ts, which sets penaltyPerWrong: 0
 * and targetAttempts === paperQ for exactly this reason), not a placeholder.
 */
describe("MHT-CET blueprints", () => {
  it("Paper I is 50 Maths questions at +2 for 100 marks in 90 minutes", () => {
    expect(totalQuestions(MHT_CET_MATHS_PAPER)).toBe(50);
    expect(MHT_CET_MATHS_PAPER.sections).toHaveLength(1);
    expect(MHT_CET_MATHS_PAPER.sections[0].count).toBe(50);
    expect(totalMarks(MHT_CET_MATHS_PAPER)).toBe(100);
    expect(MHT_CET_MATHS_PAPER.durationSecs).toBe(90 * 60);
  });

  /**
   * The bank's MHT-CET subject row is "Maths", NOT "Mathematics" (which is what
   * NDA uses). resolvePaper looks subjects up BY NAME, so getting this wrong
   * resolves zero chapters and every sitting silently reconstructs as empty.
   */
  it("Paper I resolves the bank subject 'Maths', not 'Mathematics'", () => {
    expect(MHT_CET_MATHS_PAPER.sections[0].subjects).toEqual(["Maths"]);
  });

  it("Paper II is Physics (50) + Chemistry (50) at +1 for 100 marks", () => {
    expect(totalQuestions(MHT_CET_PHY_CHEM_PAPER)).toBe(100);
    expect(MHT_CET_PHY_CHEM_PAPER.sections.map((s) => s.count)).toEqual([50, 50]);
    expect(totalMarks(MHT_CET_PHY_CHEM_PAPER)).toBe(100);
    expect(MHT_CET_PHY_CHEM_PAPER.durationSecs).toBe(90 * 60);
  });

  /**
   * Section ORDER is the paper order: Physics occupies question numbers 1-50 and
   * Chemistry 51-100 in every source file, and buildMockPaper walks sections in
   * blueprint order. Reversing these two would renumber the whole paper.
   */
  it("Paper II puts Physics before Chemistry", () => {
    expect(MHT_CET_PHY_CHEM_PAPER.sections.map((s) => s.key)).toEqual([
      "physics",
      "chemistry",
    ]);
  });

  it("both papers have ZERO negative marking", () => {
    expect(MHT_CET_MATHS_PAPER.marking).toEqual({ correct: 2, wrong: 0 });
    expect(MHT_CET_PHY_CHEM_PAPER.marking).toEqual({ correct: 1, wrong: 0 });
  });

  it("are resolvable by getBlueprint but NOT in the NDA discovery list", () => {
    expect(getBlueprint("mht-cet", "maths")).toBe(MHT_CET_MATHS_PAPER);
    expect(getBlueprint("mht-cet", "phy-chem")).toBe(MHT_CET_PHY_CHEM_PAPER);
    // 17 of the 45 sittings share (2023, "May"), so the NDA year+month loop
    // would collapse them onto one slug and silently overwrite 16 of them.
    expect(MOCK_BLUEPRINTS).not.toContain(MHT_CET_MATHS_PAPER);
    expect(MOCK_BLUEPRINTS).not.toContain(MHT_CET_PHY_CHEM_PAPER);
  });

  /**
   * getBlueprint keys on (examSlug, code) and NDA also uses the code "maths" —
   * so a lookup must not cross exams.
   */
  /**
   * The PCB group's Biology paper: 100 questions at +1, 90 minutes, no penalty.
   * The bank's subject row is "Biology" (resolvePaper looks subjects up by name).
   */
  it("Biology is 100 questions at +1 for 100 marks in 90 minutes, no penalty", () => {
    expect(totalQuestions(MHT_CET_BIOLOGY_PAPER)).toBe(100);
    expect(totalMarks(MHT_CET_BIOLOGY_PAPER)).toBe(100);
    expect(MHT_CET_BIOLOGY_PAPER.durationSecs).toBe(90 * 60);
    expect(MHT_CET_BIOLOGY_PAPER.marking).toEqual({ correct: 1, wrong: 0 });
    expect(MHT_CET_BIOLOGY_PAPER.sections.map((s) => s.subjects)).toEqual([["Biology"]]);
    expect(getBlueprint("mht-cet", "biology")).toBe(MHT_CET_BIOLOGY_PAPER);
    expect(MOCK_BLUEPRINTS).not.toContain(MHT_CET_BIOLOGY_PAPER);
  });

  it("does not collide with NDA's 'maths' paper code", () => {
    expect(getBlueprint("nda", "maths")).toBe(NDA_MATHS_PAPER);
    expect(getBlueprint("mht-cet", "maths")).not.toBe(NDA_MATHS_PAPER);
  });
});

describe("JEE Mains Paper 1", () => {
  it("is 75 questions across three 25-question subject sections", () => {
    expect(totalQuestions(JEE_MAINS_PAPER)).toBe(75);
    expect(totalMarks(JEE_MAINS_PAPER)).toBe(300);
    expect(JEE_MAINS_PAPER.sections).toHaveLength(3);
    expect(JEE_MAINS_PAPER.sections.every((s) => s.count === 25)).toBe(true);
  });

  /**
   * SECTION ORDER IS PAPER ORDER — buildMockPaper walks sections in blueprint
   * order and numbers 1..N, and every source file runs Physics 1-25,
   * Chemistry 26-50, Maths 51-75. Reordering these renumbers the whole paper.
   */
  it("orders its sections Physics, Chemistry, Maths", () => {
    expect(JEE_MAINS_PAPER.sections.map((s) => s.key)).toEqual([
      "physics",
      "chemistry",
      "maths",
    ]);
  });

  /**
   * The bank's subject row is "Maths", NOT "Mathematics". resolvePaper looks
   * subjects up by name, so the long spelling resolves zero chapters and every
   * sitting reconstructs EMPTY — a silent failure, not an error.
   */
  it("names the Maths subject exactly as the bank spells it", () => {
    const maths = JEE_MAINS_PAPER.sections.find((s) => s.key === "maths")!;
    expect(maths.subjects).toEqual(["Maths"]);
    expect(maths.subjects).not.toContain("Mathematics");
  });

  it("marks +4 / -1 uniformly across Section A and B", () => {
    // From 2025 Section B is 5 COMPULSORY numeric questions marked like Section
    // A, which is what makes the paper expressible as a flat 75 at all.
    expect(JEE_MAINS_PAPER.marking).toEqual({ correct: 4, wrong: -1 });
  });

  it("runs 180 minutes", () => {
    expect(JEE_MAINS_PAPER.durationSecs).toBe(180 * 60);
  });

  it("is resolvable by getBlueprint but NOT in the NDA discovery list", () => {
    expect(getBlueprint("jee-mains", "paper-1")).toBe(JEE_MAINS_PAPER);
    // pyq_month is NULL on every JEE row AND a 2025 source_file holds two
    // shifts, so neither NDA discovery rule can express a JEE sitting.
    expect(MOCK_BLUEPRINTS).not.toContain(JEE_MAINS_PAPER);
  });
});

/**
 * EVERY shipped paper must be in ALL_BLUEPRINTS. CDS GK and CDS Elementary
 * Mathematics were omitted when they shipped, so getBlueprint returned null for
 * 35 published mocks — latent, because nothing in src/ calls it yet, but exactly
 * the gap that bites the first consumer. This asserts the list stays complete
 * rather than trusting whoever adds the next paper to remember.
 */
describe("SSC CGL Tier I", () => {
  it("is 100 questions, 200 marks, 60 minutes, +2 / -0.5, in the four printed parts of 25", () => {
    expect(totalQuestions(SSC_CGL_T1_PAPER)).toBe(100);
    expect(totalMarks(SSC_CGL_T1_PAPER)).toBe(200);
    expect(SSC_CGL_T1_PAPER.durationSecs).toBe(60 * 60);
    expect(SSC_CGL_T1_PAPER.marking).toEqual({ correct: 2, wrong: -0.5 });
    expect(SSC_CGL_T1_PAPER.sections.map((s) => [s.key, s.count])).toEqual([
      ["reasoning", 25],
      ["general-awareness", 25],
      ["quantitative-aptitude", 25],
      ["english", 25],
    ]);
  });

  it("files every SSC CGL bank subject in exactly one section, General Awareness taking the eight plus Static GK", () => {
    const subjects = SSC_CGL_T1_PAPER.sections.flatMap((s) => s.subjects);
    expect(new Set(subjects).size).toBe(subjects.length);
    expect(SSC_CGL_T1_PAPER.sections[1].subjects).toEqual([
      "History", "Geography", "Polity", "Economics", "Physics", "Chemistry", "Biology", "Current Affairs", "Static GK",
    ]);
  });

  it("is resolvable by getBlueprint but NOT in the NDA discovery list", () => {
    expect(getBlueprint("ssc-cgl", "tier-1")).toBe(SSC_CGL_T1_PAPER);
    expect(MOCK_BLUEPRINTS).not.toContain(SSC_CGL_T1_PAPER);
  });
});

/**
 * SSC CGL Tier II Paper 1 (owner, 2026-10-17): two mocks per sitting. SSC ranks on
 * Sections I and II (Maths, Reasoning, English, General Awareness: 130 questions, an
 * hour each, +3 / -1); Section III, Computer Knowledge, is qualifying only, so it is
 * its own 15-minute mock and never in the ranked score.
 */
describe("SSC CGL Tier II Paper 1", () => {
  it("ranked paper: 130 questions, 390 marks, 2 hours, +3 / -1, in the printed module order", () => {
    expect(SSC_CGL_T2_PAPER.examSlug).toBe("ssc-cgl-tier-2");
    expect(totalQuestions(SSC_CGL_T2_PAPER)).toBe(130);
    expect(totalMarks(SSC_CGL_T2_PAPER)).toBe(390);
    expect(SSC_CGL_T2_PAPER.durationSecs).toBe(120 * 60);
    expect(SSC_CGL_T2_PAPER.marking).toEqual({ correct: 3, wrong: -1 });
    expect(SSC_CGL_T2_PAPER.sections.map((s) => [s.key, s.count])).toEqual([
      ["mathematical-abilities", 30],
      ["reasoning", 30],
      ["english", 45],
      ["general-awareness", 25],
    ]);
  });

  it("leaves Computer Knowledge out of the ranked paper and General Awareness takes the eight subjects", () => {
    const subjects = SSC_CGL_T2_PAPER.sections.flatMap((s) => s.subjects);
    expect(new Set(subjects).size).toBe(subjects.length);
    expect(subjects).not.toContain("Computer Knowledge");
    expect(SSC_CGL_T2_PAPER.sections[3].subjects).toEqual(SSC_CGL_T1_PAPER.sections[1].subjects);
  });

  it("Computer Knowledge: 20 questions, 60 marks, 15 minutes, +3 / -1, one section", () => {
    expect(SSC_CGL_T2_COMPUTER_PAPER.examSlug).toBe("ssc-cgl-tier-2");
    expect(totalQuestions(SSC_CGL_T2_COMPUTER_PAPER)).toBe(20);
    expect(totalMarks(SSC_CGL_T2_COMPUTER_PAPER)).toBe(60);
    expect(SSC_CGL_T2_COMPUTER_PAPER.durationSecs).toBe(15 * 60);
    expect(SSC_CGL_T2_COMPUTER_PAPER.marking).toEqual({ correct: 3, wrong: -1 });
    expect(SSC_CGL_T2_COMPUTER_PAPER.sections.map((s) => [s.key, s.count, s.subjects])).toEqual([
      ["computer-knowledge", 20, ["Computer Knowledge"]],
    ]);
  });

  it("CGL 2019-2021 Paper I, Quantitative Abilities alone: 100 questions, 200 marks, 2 hours, +2 / -0.5", () => {
    expect(SSC_CGL_T2_QUANT_PAPER.examSlug).toBe("ssc-cgl-tier-2");
    expect(totalQuestions(SSC_CGL_T2_QUANT_PAPER)).toBe(100);
    expect(totalMarks(SSC_CGL_T2_QUANT_PAPER)).toBe(200);
    expect(SSC_CGL_T2_QUANT_PAPER.durationSecs).toBe(120 * 60);
    expect(SSC_CGL_T2_QUANT_PAPER.marking).toEqual({ correct: 2, wrong: -0.5 });
    expect(SSC_CGL_T2_QUANT_PAPER.sections.map((s) => [s.key, s.count, s.subjects])).toEqual([
      ["quantitative-abilities", 100, ["Quantitative Aptitude"]],
    ]);
    expect(getBlueprint("ssc-cgl-tier-2", SSC_CGL_T2_QUANT_PAPER.code)).toBe(SSC_CGL_T2_QUANT_PAPER);
  });

  it("both resolve by getBlueprint, neither is in the NDA discovery list", () => {
    expect(getBlueprint("ssc-cgl-tier-2", SSC_CGL_T2_PAPER.code)).toBe(SSC_CGL_T2_PAPER);
    expect(getBlueprint("ssc-cgl-tier-2", SSC_CGL_T2_COMPUTER_PAPER.code)).toBe(SSC_CGL_T2_COMPUTER_PAPER);
    expect(MOCK_BLUEPRINTS).not.toContain(SSC_CGL_T2_PAPER);
    expect(MOCK_BLUEPRINTS).not.toContain(SSC_CGL_T2_COMPUTER_PAPER);
  });
});

describe("getBlueprint covers every exported blueprint", () => {
  const ALL = [
    NDA_MATHS_PAPER,
    NDA_GAT_PAPER,
    NEET_PAPER,
    CDS_ENGLISH_PAPER,
    CDS_GK_PAPER,
    CDS_MATHS_PAPER,
    MHT_CET_MATHS_PAPER,
    MHT_CET_PHY_CHEM_PAPER,
    JEE_MAINS_PAPER,
    CBSE_10_CHAPTER_MCQ_PAPER,
    CBSE_12_CHAPTER_MCQ_PAPER,
    MH_HSC_12_CHAPTER_MCQ_PAPER,
    MH_SSC_10_CHAPTER_MCQ_PAPER,
    MH_SSC_10_HUMANITIES_MCQ_PAPER,
    CBSE_10_SOCIAL_MCQ_PAPER,
    UP_10_CHAPTER_MCQ_PAPER,
    UP_12_CHAPTER_MCQ_PAPER,
    SSC_CGL_T1_PAPER,
    SSC_CGL_T2_PAPER,
    SSC_CGL_T2_COMPUTER_PAPER,
    SSC_CGL_T2_QUANT_PAPER,
  ];

  it.each(ALL.map((bp) => [`${bp.examSlug}/${bp.code}`, bp] as const))(
    "resolves %s",
    (_name, bp) => {
      expect(getBlueprint(bp.examSlug, bp.code)).toBe(bp);
    }
  );

  it("gives every blueprint a unique (examSlug, code)", () => {
    const keys = ALL.map((bp) => `${bp.examSlug}/${bp.code}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

/**
 * Board chapter-test papers. No board prints an MCQ-only paper (the MCQs sit
 * inside a long written paper with no clock of their own), so these exist only
 * to give chapter tests a marking and a pace. They are never served whole.
 */
describe("board chapter-test papers", () => {
  const BOARD = [
    CBSE_10_CHAPTER_MCQ_PAPER,
    CBSE_12_CHAPTER_MCQ_PAPER,
    MH_HSC_12_CHAPTER_MCQ_PAPER,
    MH_SSC_10_CHAPTER_MCQ_PAPER,
    MH_SSC_10_HUMANITIES_MCQ_PAPER,
    CBSE_10_SOCIAL_MCQ_PAPER,
    UP_10_CHAPTER_MCQ_PAPER,
    UP_12_CHAPTER_MCQ_PAPER,
  ];

  it.each(BOARD.map((bp) => [`${bp.examSlug}/${bp.code}`, bp] as const))(
    "%s marks +1 with no negative marking, as the boards do",
    (_name, bp) => {
      expect(bp.marking).toEqual({ correct: 1, wrong: 0 });
    }
  );

  it("maths and science papers run 90 seconds a question, humanities 60", () => {
    for (const bp of [CBSE_10_CHAPTER_MCQ_PAPER, CBSE_12_CHAPTER_MCQ_PAPER, MH_HSC_12_CHAPTER_MCQ_PAPER, MH_SSC_10_CHAPTER_MCQ_PAPER, UP_10_CHAPTER_MCQ_PAPER, UP_12_CHAPTER_MCQ_PAPER]) {
      expect(bp.durationSecs / totalQuestions(bp)).toBe(90);
    }
    expect(MH_SSC_10_HUMANITIES_MCQ_PAPER.durationSecs / totalQuestions(MH_SSC_10_HUMANITIES_MCQ_PAPER)).toBe(60);
    expect(CBSE_10_SOCIAL_MCQ_PAPER.durationSecs / totalQuestions(CBSE_10_SOCIAL_MCQ_PAPER)).toBe(60);
  });

  it("names every subject exactly as the bank spells it", () => {
    const subjects = (bp: (typeof BOARD)[number]) => bp.sections.flatMap((s) => s.subjects);
    // Biology joined 2026-10-08, when its 72 board papers went PUBLIC.
    expect(subjects(CBSE_12_CHAPTER_MCQ_PAPER)).toEqual(["Physics", "Chemistry", "Mathematics", "Biology"]);
    // UP Board: Biology joined 2026-12-11, when its 2023-2026 papers went PUBLIC.
    expect(subjects(UP_10_CHAPTER_MCQ_PAPER)).toEqual(["Mathematics", "Science"]);
    expect(subjects(UP_12_CHAPTER_MCQ_PAPER)).toEqual(["Physics", "Chemistry", "Mathematics", "Biology"]);
    // Biology joined 2026-10-14, when its Balbharati textbook MCQs went PUBLIC.
    expect(subjects(MH_HSC_12_CHAPTER_MCQ_PAPER)).toEqual(["Physics", "Chemistry", "Mathematics", "Biology"]);
    expect(subjects(MH_SSC_10_CHAPTER_MCQ_PAPER)).toEqual([
      "Algebra",
      "Geometry",
      "Science and Technology I",
      "Science and Technology II",
    ]);
    expect(subjects(MH_SSC_10_HUMANITIES_MCQ_PAPER)).toEqual(["History", "Political Science", "Geography"]);
    expect(subjects(CBSE_10_SOCIAL_MCQ_PAPER)).toEqual(["Social Science"]);
  });

  it("is not in the NDA discovery list", () => {
    for (const bp of BOARD) expect(MOCK_BLUEPRINTS).not.toContain(bp);
  });
});
