import { describe, expect, it } from "vitest";
import { HOMI_BHABHA_9_PAPER } from "@/lib/mocks/blueprints";
import { calculatorBySlug, promotedCalculator } from "@/lib/scoreCalc/score";
import { scoreInsights } from "@/lib/scoreCalc/insights";
import {
  HB_SECTIONS,
  HB_SITTING,
  HOMI_BHABHA_CALC_PAPER,
  encodeAnswers,
  hbShareText,
  insightScore,
  keyName,
  keySlotFor,
  markAnswers,
  parseAnswers,
  type HbLabel,
  type KeySlot,
} from "@/lib/scoreCalc/homiBhabha";

const LABELS: HbLabel[] = ["A", "B", "C", "D"];
const GRACE = [36, 62, 71, 89];

/** A 100-question key: question n's answer is LABELS[n % 4], the four 2026 grace slots marked. */
function key(): KeySlot[] {
  return Array.from({ length: 100 }, (_, i) => ({
    number: i + 1,
    label: LABELS[(i + 1) % 4],
    grace: GRACE.includes(i + 1),
  }));
}

const allRight = () => key().map((k) => k.label);
const allBlank = (): (HbLabel | null)[] => Array.from({ length: 100 }, () => null);
/** The wrong letter for question n (the next one round). */
const wrongFor = (n: number): HbLabel => LABELS[(n + 1) % 4];

describe("the Homi Bhabha calculator's paper", () => {
  it("marks with the mock's own scheme, never a second copy", () => {
    expect(HOMI_BHABHA_CALC_PAPER.marking).toBe(HOMI_BHABHA_9_PAPER.marking);
    expect(HOMI_BHABHA_CALC_PAPER.marking).toEqual({ correct: 1, wrong: 0 });
  });

  it("splits into the booklet's printed sections: Physics 1-30, Chemistry 31-60, Biology 61-90, Current Affairs 91-100", () => {
    expect(HB_SECTIONS.map((s) => [s.label, s.from, s.to])).toEqual([
      ["Physics", 1, 30],
      ["Chemistry", 31, 60],
      ["Biology", 61, 90],
      ["Current Affairs", 91, 100],
    ]);
    expect(HOMI_BHABHA_CALC_PAPER.sections.map((s) => s.count)).toEqual([30, 30, 30, 10]);
  });

  it("is a live calculator on /score-calculator/homi-bhabha, practising on the Homi Bhabha mocks", () => {
    const c = calculatorBySlug("homi-bhabha");
    expect(c?.live).toBe(true);
    expect(c?.blueprint).toBe(HOMI_BHABHA_CALC_PAPER);
    expect(c?.practiceHref).toBe("/mock/exam/homi-bhabha-9");
  });

  it("reads the key from the published 2026 mock", () => {
    expect(HB_SITTING.mockSlug).toBe("hb-9-2026");
    expect(HB_SITTING.sitting).toBe("hb-9-2026");
  });

  it("marks on MSTA's key since it was applied to the bank (updated key, 14 Dec 2026)", () => {
    expect(HB_SITTING.keyBy).toBe("msta");
    expect(keyName(HB_SITTING.keyBy)).toBe("MSTA's answer key");
  });
});

describe("keySlotFor (MSTA's two-answer questions)", () => {
  it("keeps the mock's key and grace where MSTA accepts one answer", () => {
    expect(keySlotFor(5, "A", false)).toEqual({ number: 5, label: "A", grace: false });
    expect(keySlotFor(36, "C", true)).toEqual({ number: 36, label: "C", grace: true });
  });

  it("turns 2026 Q62 from the mock's grace into B or C, as MSTA's key accepts", () => {
    // The mock gives Q62 to everyone (its grader takes one letter); MSTA gives it
    // only to a B or a C, so the calculator must not.
    expect(keySlotFor(62, "B", true)).toEqual({ number: 62, label: "B", grace: false, alsoAccepted: ["C"] });
  });
});

describe("parseAnswers", () => {
  it("reads 100 letters A to D, a dash for a blank", () => {
    const raw = "A".repeat(50) + "-".repeat(10) + "BCDA".repeat(10);
    const r = parseAnswers(raw);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.answers).toHaveLength(100);
    expect(r.answers[0]).toBe("A");
    expect(r.answers[50]).toBeNull();
    expect(r.answers[99]).toBe("A");
    expect(encodeAnswers(r.answers)).toBe(raw);
  });

  it("refuses anything that is not exactly 100 answers", () => {
    expect(parseAnswers("A".repeat(99)).ok).toBe(false);
    expect(parseAnswers("A".repeat(101)).ok).toBe(false);
    expect(parseAnswers("").ok).toBe(false);
  });

  it("refuses a letter the booklet does not print", () => {
    expect(parseAnswers("E" + "A".repeat(99)).ok).toBe(false);
    expect(parseAnswers("a" + "A".repeat(99)).ok).toBe(false);
  });
});

describe("markAnswers", () => {
  it("gives everyone the 4 grace marks, even with every answer blank", () => {
    const r = markAnswers(key(), allBlank());
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.score.total).toBe(4);
    expect(r.score.max).toBe(100);
    expect(r.score.blank).toBe(96);
    expect(r.grace).toEqual(GRACE);
    // A grace question is never listed as blank or wrong: there is nothing to fix there.
    expect(r.blank).not.toContain(36);
    expect(r.blank).toHaveLength(96);
    expect(r.wrong).toEqual([]);
  });

  it("scores 100 with every answer right", () => {
    const r = markAnswers(key(), allRight());
    expect(r.ok && r.score.total).toBe(100);
  });

  it("gives a grace mark whatever was marked, and takes nothing for a wrong answer", () => {
    const answers = allRight();
    answers[35] = wrongFor(36); // grace: still a mark
    answers[0] = wrongFor(1); // Physics, wrong: 0, no penalty
    answers[40] = null; // Chemistry, blank
    const r = markAnswers(key(), answers);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.score.total).toBe(98);
    expect(r.wrong).toEqual([1]);
    expect(r.blank).toEqual([41]);
    const bySection = Object.fromEntries(r.score.sections.map((s) => [s.key, s.marks]));
    expect(bySection).toEqual({ physics: 29, chemistry: 29, biology: 30, "current-affairs": 10 });
  });

  it("refuses a key that does not cover questions 1 to 100 once each", () => {
    expect(markAnswers(key().slice(1), allBlank()).ok).toBe(false);
    const dup = key();
    dup[1] = { ...dup[1], number: 1 };
    expect(markAnswers(dup, allBlank()).ok).toBe(false);
  });

  it("refuses a key with an answer missing on a question that is not grace", () => {
    const k = key();
    k[4] = { ...k[4], label: null };
    expect(markAnswers(k, allBlank()).ok).toBe(false);
  });

  it("counts any answer MSTA accepted as right, and anything else as wrong", () => {
    const k = key();
    k[61] = { number: 62, label: "B", grace: false, alsoAccepted: ["C"] };
    const answers = allBlank();
    answers[61] = "C";
    const r = markAnswers(k, answers);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.wrong).not.toContain(62);
    expect(r.grace).not.toContain(62);
    answers[61] = "A";
    const r2 = markAnswers(k, answers);
    if (!r2.ok) throw new Error(r2.error);
    expect(r2.wrong).toContain(62);
    expect(r2.score.total).toBe(r.score.total - 1);
  });

  it("refuses answers that are not 100 long", () => {
    expect(markAnswers(key(), allRight().slice(1)).ok).toBe(false);
  });
});

describe("insightScore", () => {
  it("leaves the grace marks out, so free marks never decide which section carried the score", () => {
    // Biology holds three of the four grace questions (62, 71, 89).
    const answers = allBlank();
    for (let i = 0; i < 10; i++) answers[i] = key()[i].label; // ten right, all in Physics
    const r = markAnswers(key(), answers);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const bio = r.score.sections.find((s) => s.key === "biology")!;
    expect(bio.marks).toBe(3);
    const plain = insightScore(r.score);
    const plainBio = plain.sections.find((s) => s.key === "biology")!;
    expect(plainBio).toMatchObject({ marks: 0, max: 27, bonus: 0 });
    expect(plain.sections.find((s) => s.key === "physics")).toMatchObject({ marks: 10, max: 30 });
    // With the grace in, Physics 10/30 would sit beside Biology's free 3/30.
    expect(scoreInsights(HOMI_BHABHA_CALC_PAPER, plain)[0]).toBe("Physics carried your score.");
  });
});

describe("keyName", () => {
  it("names whose key marked the score", () => {
    expect(keyName("pyqvault")).toBe("PYQ Vault's answer key");
    expect(keyName("msta")).toBe("MSTA's answer key");
  });
});

describe("hbShareText", () => {
  it("says the score, whose key marked it and where to check, with a tagged link", () => {
    expect(hbShareText({ total: 71, max: 100, keyBy: "pyqvault" })).toBe(
      "I scored 71/100 in Homi Bhabha 2026 Std IX on PYQ Vault's answer key. Check yours in 2 minutes: " +
        "https://www.pyqvault.com/score-calculator/homi-bhabha?utm_source=share&utm_medium=score&utm_campaign=score-calc",
    );
    expect(hbShareText({ total: 71, max: 100, keyBy: "msta" })).toContain("on MSTA's answer key");
  });
});

describe("promotedCalculator", () => {
  // 2027-01-31 is the last day the cards show (IST).
  it("offers the Homi Bhabha calculator to a Homi Bhabha Class 9 student until results time", () => {
    expect(promotedCalculator(["homi-bhabha-9"], new Date("2026-11-29T06:00:00Z"))?.slug).toBe("homi-bhabha");
    expect(promotedCalculator(["nda", "homi-bhabha-9"], new Date("2027-01-31T12:00:00Z"))?.slug).toBe("homi-bhabha");
  });

  it("stops at the end of the last day in India, not in London", () => {
    // 20:00 UTC on 31 Jan is 01:30 on 1 Feb in India.
    expect(promotedCalculator(["homi-bhabha-9"], new Date("2027-01-31T20:00:00Z"))).toBeNull();
  });

  it("offers nothing for other exams, Std VI included", () => {
    expect(promotedCalculator(["homi-bhabha-6"], new Date("2026-11-29T06:00:00Z"))).toBeNull();
    expect(promotedCalculator([], new Date("2026-11-29T06:00:00Z"))).toBeNull();
  });
});
