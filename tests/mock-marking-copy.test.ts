/**
 * Marking-scheme COPY for the mock instructions screen.
 *
 * This exists because the instructions page hard-coded a marking scheme that
 * was true for the only three exams it had ever served. For a zero-penalty
 * exam it rendered "0 marks for every wrong answer (negative marking)" and
 * "0 marks for un-attempted questions — skip if unsure": the first asserts a
 * rule the exam does not have, and the second is STRICTLY HARMFUL advice, since
 * with no penalty a guess is never worse than a blank. It would also have
 * contradicted our own MHT-CET guide, which tells students to attempt all 50.
 *
 * Pure so the zero-penalty branch is provable without rendering the page.
 */
import { describe, it, expect } from "vitest";
import { markingCopy } from "@/lib/mocks/marking";
import {
  NDA_MATHS_PAPER,
  CDS_ENGLISH_PAPER,
  MHT_CET_MATHS_PAPER,
  MHT_CET_PHY_CHEM_PAPER,
} from "@/lib/mocks/blueprints";

describe("markingCopy", () => {
  it("reports a penalty exam as having negative marking", () => {
    const c = markingCopy(NDA_MATHS_PAPER.marking);
    expect(c.hasPenalty).toBe(true);
    expect(c.wrongValue).toBe("-0.83");
    expect(c.wrongNote).toMatch(/negative marking/i);
  });

  /**
   * "Skip if unsure" was wrong advice wherever a blind guess gains (JEE, NEET,
   * SSC: +4/-1 or a quarter penalty). What a guess is worth is now computed per
   * paper by lib/mocks/beforeYouStart.ts; this line only states the mark.
   */
  it("gives no guessing advice on a penalty exam's blank line", () => {
    const advice = markingCopy(NDA_MATHS_PAPER.marking).unattemptedAdvice;
    expect(advice).not.toMatch(/skip/i);
    expect(advice).toMatch(/leave blank/i);
  });

  it("keeps fractional penalties readable", () => {
    expect(markingCopy(CDS_ENGLISH_PAPER.marking).wrongValue).toBe("-0.28");
  });

  it("reports a zero-penalty exam as having NO negative marking", () => {
    for (const bp of [MHT_CET_MATHS_PAPER, MHT_CET_PHY_CHEM_PAPER]) {
      const c = markingCopy(bp.marking);
      expect(c.hasPenalty).toBe(false);
      expect(c.wrongNote).toMatch(/no negative marking/i);
      // The old copy asserted negative marking existed. It must not any more.
      expect(c.wrongNote).not.toMatch(/\(negative marking\)/i);
    }
  });

  /**
   * The one that would have cost students marks: with no penalty, leaving a
   * question blank is strictly worse than guessing it.
   */
  it("never tells a zero-penalty candidate to skip", () => {
    const c = markingCopy(MHT_CET_MATHS_PAPER.marking);
    expect(c.unattemptedAdvice).not.toMatch(/skip/i);
    expect(c.unattemptedAdvice).toMatch(/never leave/i);
  });

  it("renders the wrong-answer value as 0 without a sign for a zero penalty", () => {
    expect(markingCopy(MHT_CET_MATHS_PAPER.marking).wrongValue).toBe("0");
  });

  it("drops trailing zeros from whole-number marks", () => {
    expect(markingCopy({ correct: 2, wrong: 0 }).correctValue).toBe("+2");
    expect(markingCopy({ correct: 2.5, wrong: -0.83 }).correctValue).toBe("+2.5");
  });
});

describe("sectionMarkingLines: marking per section, when the sections differ", () => {
  const q = (sectionKey: string, marks: number, negMarks: number, msqScheme?: "exact" | "partial" | "proportional") => ({
    sectionKey,
    marks,
    negMarks,
    ...(msqScheme ? { msqScheme } : {}),
  });

  it("returns null for a paper marked the same throughout (the one-line copy stays)", async () => {
    const { sectionMarkingLines } = await import("@/lib/mocks/marking");
    const sections = [{ key: "a", label: "English", count: 2 }, { key: "b", label: "GK", count: 1 }];
    expect(sectionMarkingLines(sections, [q("a", 4, -1.33), q("a", 4, -1.33), q("b", 4, -1.33)])).toBeNull();
  });

  it("returns null when a section is itself mixed (no one line would be true for it)", async () => {
    const { sectionMarkingLines } = await import("@/lib/mocks/marking");
    const sections = [{ key: "a", label: "Paper", count: 2 }, { key: "b", label: "Other", count: 1 }];
    expect(sectionMarkingLines(sections, [q("a", 2.5, -0.83), q("a", 2.5, 0), q("b", 1, 0)])).toBeNull();
  });

  it("states each UCEED section as its paper prints it", async () => {
    const { sectionMarkingLines } = await import("@/lib/mocks/marking");
    const sections = [
      { key: "nat", label: "Numerical answer", count: 1 },
      { key: "msq", label: "Multiple select", count: 1 },
      { key: "mcq", label: "Multiple choice", count: 1 },
    ];
    expect(sectionMarkingLines(sections, [q("nat", 4, 0), q("msq", 4, -1, "partial"), q("mcq", 3, -0.71)])).toEqual([
      { label: "Numerical answer", count: 1, text: "+4 for a correct answer, no negative marking." },
      {
        label: "Multiple select",
        count: 1,
        text: "+4 when you tick every correct option and no wrong one; +1 for each correct option ticked when some are missing and none is wrong; -1 otherwise.",
      },
      { label: "Multiple choice", count: 1, text: "+3 for a correct answer, -0.71 for a wrong one." },
    ]);
  });

  it("states WBJEE's three categories, Category 3 with its proportional marks and no penalty", async () => {
    const { sectionMarkingLines } = await import("@/lib/mocks/marking");
    const sections = [
      { key: "cat1", label: "Category 1", count: 1 },
      { key: "cat2", label: "Category 2", count: 1 },
      { key: "cat3", label: "Category 3", count: 1 },
    ];
    expect(sectionMarkingLines(sections, [q("cat1", 1, -0.25), q("cat2", 2, -0.5), q("cat3", 2, 0, "proportional")])?.[2].text).toBe(
      "+2 when you tick every correct option and no wrong one; when some are missing and none is wrong, +2 shared out by the correct options you ticked; 0 if you tick a wrong one, no negative marking."
    );
  });

  it("says when multiple-select has no partial marks", async () => {
    const { sectionMarkingLines } = await import("@/lib/mocks/marking");
    const sections = [{ key: "msq", label: "Multiple select", count: 1 }, { key: "mcq", label: "Multiple choice", count: 1 }];
    expect(sectionMarkingLines(sections, [q("msq", 3, -0.19, "exact"), q("mcq", 4, -1.32)])?.[0].text).toBe(
      "+3 when you tick every correct option and no wrong one; -0.19 otherwise. No partial marks."
    );
  });
});
