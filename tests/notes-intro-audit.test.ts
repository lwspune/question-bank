/**
 * Spec for the /notes intro audit core — the rules shared by the prod-contract
 * gate (tests/notes-intro-counts.test.ts) and the triage probe
 * (scripts/notes-intro-audit.ts), so the two cannot answer differently.
 */
import { describe, it, expect } from "vitest";
import {
  extractCountClaims,
  allowedCounts,
  enumeratedItems,
  longestSentenceWords,
  leadsWithBankFact,
  extractHardClaims,
  extractOfThemClaims,
} from "@/lib/notes/introAudit";

describe("extractCountClaims", () => {
  it("reads the plain and hyphenated forms", () => {
    expect(extractCountClaims("159 PYQs across 2021–2025")).toEqual([159]);
    expect(extractCountClaims("a steady 63-PYQ chapter")).toEqual([63]);
    expect(extractCountClaims("165 past-year questions")).toEqual([165]);
    expect(extractCountClaims("46 questions and 12 PYQs")).toEqual([46, 12]);
  });

  it("ignores numbers that are not count claims", () => {
    // Years, percentages and bare numbers are other kinds of statement; only a
    // number ATTACHED to PYQs/questions is a claim about bank size.
    expect(extractCountClaims("2021–2025, about 60% are HARD")).toEqual([]);
    expect(extractCountClaims("the f'(x)/f(x) → log pattern")).toEqual([]);
  });

  it("requires two digits, so 'one to two questions on every shift' is not a claim", () => {
    expect(extractCountClaims("roughly one to two questions on every shift")).toEqual([]);
    expect(extractCountClaims("5 questions")).toEqual([]);
  });

  // Found 2026-11-05 on the SSC CGL chapters (TECH_DEBT_SPEC.md 1.2): all 8 "stale"
  // intros were the probe misreading true text.
  it("reads a count with a thousands comma whole", () => {
    // "1,036 questions" was read as 36.
    expect(extractCountClaims("Vocabulary has 1,036 questions in the bank")).toEqual([1036]);
  });

  it("does not read a year as a count", () => {
    // "The 2025 questions were mostly on radioactive decay" names a year. The
    // largest chapter held 1,036 questions on 2026-11-05, and the gate asserts no
    // chapter reaches YEAR_LIKE_MIN, so this can never hide a real count.
    expect(extractCountClaims("The 2025 questions were mostly on decay")).toEqual([]);
    expect(extractCountClaims("seven from the 2025 shifts, 13 questions in all")).toEqual([13]);
  });

});

describe("allowedCounts", () => {
  const subs = [51, 35, 27, 26, 12, 8];

  it("accepts the chapter total and any single subtopic count", () => {
    const ok = allowedCounts(159, subs);
    expect(ok.has(159)).toBe(true);
    expect(ok.has(51)).toBe(true);
    expect(ok.has(8)).toBe(true);
  });

  it("accepts a two-subtopic sum", () => {
    // Mathematical Logic's "drill Negation and Finding Truth Values first — 30
    // questions" is 14 + 16. Forcing it to a single count would replace a
    // correct number with a wrong one.
    expect(allowedCounts(88, [17, 16, 16, 14, 13, 12]).has(30)).toBe(true);
    // The two trig blocks of Indefinite Integration: 12 + 35.
    expect(allowedCounts(159, subs).has(47)).toBe(true);
  });

  it("rejects a number that matches nothing", () => {
    const ok = allowedCounts(159, subs);
    expect(ok.has(121)).toBe(false); // the stale chapter total
    expect(ok.has(44)).toBe(false); // the stale substitution count
    expect(ok.has(66)).toBe(false); // the stale "~66 trig integrals"
  });

  it("does not invent a sum from a single subtopic doubled", () => {
    // One subtopic cannot pair with itself — 8 + 8 is not a claim anyone makes,
    // and allowing it would widen the gate for nothing.
    expect(allowedCounts(20, [8, 12]).has(16)).toBe(false);
    expect(allowedCounts(20, [8, 12]).has(20)).toBe(true); // total, and 8 + 12
  });

  it("accepts a per-year count of the chapter or of one subtopic, never summed", () => {
    // "Thirty-two of their 53 questions" (the chapter's 2025 shifts) and "26
    // questions on the three criminal laws" (one subtopic's 2025 count) are true
    // statements about the bank; per-year counts are not paired, since no intro
    // adds two of them.
    const ok = allowedCounts(148, [36, 32], [41, 48, 59, 26, 10]);
    expect(ok.has(59)).toBe(true);
    expect(ok.has(26)).toBe(true);
    expect(ok.has(41 + 48)).toBe(false);
  });

});

describe("enumeratedItems", () => {
  it("counts a (1)…(n) run in prose", () => {
    const intro =
      "The chapter teaches in three movements: (1) Foundations — the +C; " +
      "(2) Substitution — the workhorse; (3) Parts — LIATE.";
    expect(enumeratedItems(intro)).toBe(3);
  });

  it("is zero when there is no enumeration", () => {
    expect(enumeratedItems("Work the six subtopics below in order.")).toBe(0);
  });

  it("does not count a lone parenthesised number, or an out-of-order one", () => {
    // "(1/a) rule" and "(A) 3" are not list markers; the run must start at (1)
    // and ascend, which is what an enumerated subtopic list does.
    expect(enumeratedItems("the linear-argument (1/a) rule")).toBe(0);
    expect(enumeratedItems("see (2) above, then (1) again")).toBe(0);
  });
});

describe("longestSentenceWords", () => {
  it("measures the longest sentence, not the whole text", () => {
    expect(longestSentenceWords("One two three. Four five.")).toBe(3);
  });

  it("does not split on a decimal point", () => {
    expect(longestSentenceWords("The value 2.5 metres is fixed.")).toBe(6);
  });

  it("ends a Hindi sentence at the danda (RMS CET Class 9 Hindi, 2026-12-08)", () => {
    expect(longestSentenceWords("इसमें 44 प्रश्न हैं। हर भेद याद करें।")).toBe(4);
  });
});

describe("leadsWithBankFact", () => {
  it("reads only the first Hindi sentence, which ends at the danda", () => {
    expect(leadsWithBankFact("हर भेद याद करें। इसमें 44 प्रश्न हैं।")).toBe(false);
  });

  it("accepts a digit count, a spelled-out count and a per-paper rate", () => {
    expect(leadsWithBankFact("165 past-year questions across 2017–2026 cluster around a few techniques. More.")).toBe(true);
    expect(leadsWithBankFact("Alkynes is one of the smallest chapters, eleven past-year questions, but nine are HARD. More.")).toBe(true);
    expect(leadsWithBankFact("Solid State is about three questions a paper in MHT-CET Chemistry. More.")).toBe(true);
    expect(leadsWithBankFact("A small chapter — only a handful of PYQs across 2017–2026. More.")).toBe(true);
  });

  it("rejects an intro whose first sentence is a definition, even when the count follows", () => {
    expect(
      leadsWithBankFact("A vector is a quantity with both magnitude AND direction — an arrow, not a number. 102 PYQs span 2017–2026.")
    ).toBe(false);
  });

  it("does not mistake a single-digit technique count for a bank fact", () => {
    // Digits anywhere in the first sentence count — a chapter that says
    // "4 recognitions cover them" in its opening line is rare enough that the
    // probe's human read is the right filter, not a stricter regex.
    expect(leadsWithBankFact("")).toBe(false);
  });
});

describe("extractHardClaims (2026-11-17)", () => {
  it("reads 'N of them HARD' claims", () => {
    expect(extractHardClaims("52 PYQs, 22 of them HARD. Later 7 PYQs, 3 of them are HARD.")).toEqual([22, 3]);
    expect(extractHardClaims("121 practice questions, and only 15 of them are marked HARD.")).toEqual([15]);
  });
  it("ignores an 'of them' with no HARD", () => {
    expect(extractHardClaims("central tendency alone account for 119 of them")).toEqual([]);
  });
});

describe("extractOfThemClaims (2026-11-17)", () => {
  it("classes difficulty claims", () => {
    expect(extractOfThemClaims("Vocabulary has 1,036 questions, and 820 of them EASY.")).toEqual([{ n: 820, cls: "EASY" }]);
    expect(extractOfThemClaims("26 past-year questions, 23 of them EASY")).toEqual([{ n: 23, cls: "EASY" }]);
    expect(extractOfThemClaims("and 53 of them MODERATE.")).toEqual([{ n: 53, cls: "MODERATE" }]);
    expect(extractOfThemClaims("and 65 of them MODERATE or HARD.")).toEqual([{ n: 65, cls: "MODERATE_OR_HARD" }]);
  });
  it("classes format claims", () => {
    expect(extractOfThemClaims("and 60 of them ask for a number rather than an option.")).toEqual([{ n: 60, cls: "numeric" }]);
    expect(extractOfThemClaims("and 46 of them ask for a numerical answer.")).toEqual([{ n: 46, cls: "numeric" }]);
    expect(extractOfThemClaims("and 24 of them have a numerical answer rather than options.")).toEqual([{ n: 24, cls: "numeric" }]);
    expect(extractOfThemClaims("and 75 of them are numerical answer.")).toEqual([{ n: 75, cls: "numeric" }]);
    expect(extractOfThemClaims("and only 6 of them ask for a number.")).toEqual([{ n: 6, cls: "numeric" }]);
    expect(extractOfThemClaims("and 169 of them are multiple choice.")).toEqual([{ n: 169, cls: "mcq" }]);
  });
  it("leaves HARD to extractHardClaims and the rest as other", () => {
    expect(extractOfThemClaims("52 PYQs, 22 of them HARD.")).toEqual([]);
    expect(extractOfThemClaims("and 71 of them are linear equations.")).toEqual([{ n: 71, cls: "other" }]);
    expect(extractOfThemClaims("Capacitors take 81 of these, about one in three.")).toEqual([{ n: 81, cls: "other" }]);
  });
});
