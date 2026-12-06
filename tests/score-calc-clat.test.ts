import { describe, expect, it } from "vitest";
import { CLAT_PAPER } from "@/lib/mocks/blueprints";
import { calculatorBySlug } from "@/lib/scoreCalc/score";
import { CLAT_SET_ORDER } from "@/lib/scoreCalc/clatSets";
import {
  CLAT_ARGUED,
  CLAT_CALC_PAPER,
  CLAT_CALC_SECTIONS,
  CLAT_SETS,
  CLAT_SITTING,
  markAnswers,
  parseAnswers,
  parseSet,
  setNumber,
  toSetO,
  type ClatLabel,
  type KeySlot,
} from "@/lib/scoreCalc/clat";

const LABELS: ClatLabel[] = ["A", "B", "C", "D"];

/** A 120-question key in Set O numbering: question n's answer is LABELS[n % 4]. */
function key(grace: number[] = []): KeySlot[] {
  return Array.from({ length: 120 }, (_, i) => ({ number: i + 1, label: LABELS[(i + 1) % 4], grace: grace.includes(i + 1) }));
}
const allRight = () => key().map((k) => k.label as ClatLabel | null);
const wrongFor = (n: number): ClatLabel => LABELS[(n + 1) % 4];

describe("CLAT 2027's four booklet sets", () => {
  it("are O, *, ^ and #, each the same 120 questions in its own order", () => {
    expect(CLAT_SETS).toEqual(["O", "*", "^", "#"]);
    for (const s of CLAT_SETS) expect([...CLAT_SET_ORDER[s]].sort((a, b) => a - b)).toEqual(Array.from({ length: 120 }, (_, i) => i + 1));
    expect(CLAT_SET_ORDER.O).toEqual(Array.from({ length: 120 }, (_, i) => i + 1));
  });

  it("put whole passages in a new place: Set * opens with Set O's last Legal Reasoning passage", () => {
    expect(CLAT_SET_ORDER["*"].slice(0, 5)).toEqual([111, 112, 113, 114, 115]);
  });

  it("turns a student's answers in their set's numbering into Set O numbering", () => {
    const mine: (ClatLabel | null)[] = Array.from({ length: 120 }, () => null);
    mine[1] = "A"; // Set * Q2 = Set O Q112
    const o = toSetO("*", mine);
    expect(o[111]).toBe("A");
    expect(o.filter((x) => x !== null)).toHaveLength(1);
    expect(setNumber("*", 112)).toBe(2);
    expect(setNumber("O", 112)).toBe(112);
  });

  it("reads a set from the request, and nothing else", () => {
    expect(parseSet("^")).toBe("^");
    expect(parseSet("A")).toBeNull();
  });
});

describe("the CLAT calculator's paper", () => {
  it("marks with the mock's own scheme: +1, minus 0.25", () => {
    expect(CLAT_CALC_PAPER.marking).toBe(CLAT_PAPER.marking);
    expect(CLAT_CALC_PAPER.marking).toEqual({ correct: 1, wrong: -0.25 });
  });

  it("splits into Set O's printed sections", () => {
    expect(CLAT_CALC_SECTIONS.map((s) => [s.label, s.from, s.to])).toEqual([
      ["Current Affairs including General Knowledge", 1, 28],
      ["Logical Reasoning", 29, 52],
      ["English Language", 53, 76],
      ["Quantitative Techniques", 77, 88],
      ["Legal Reasoning", 89, 120],
    ]);
  });

  it("is a live calculator on /score-calculator/clat, practising on the CLAT mocks", () => {
    const c = calculatorBySlug("clat");
    expect(c?.live).toBe(true);
    expect(c?.blueprint).toBe(CLAT_CALC_PAPER);
    expect(c?.practiceHref).toBe("/mock/exam/clat");
  });

  it("reads the key from the published CLAT 2027 mock, ours until the Consortium posts its own", () => {
    expect(CLAT_SITTING.mockSlug).toBe("clat-2027");
    expect(CLAT_SITTING.keyBy).toBe("pyqvault");
  });
});

describe("marking a CLAT 2027 sheet", () => {
  it("parses 120 answers, blank as -", () => {
    const p = parseAnswers("A".repeat(119) + "-");
    expect(p.ok && p.answers[119]).toBeNull();
    expect(parseAnswers("A".repeat(100)).ok).toBe(false);
  });

  it("gives 120 for every answer right", () => {
    const m = markAnswers(key(), allRight());
    expect(m.ok && m.score.total).toBe(120);
  });

  it("takes 0.25 for a wrong answer and nothing for a blank", () => {
    const a = allRight();
    a[0] = wrongFor(1);
    a[1] = null;
    const m = markAnswers(key(), a);
    if (!m.ok) throw new Error(m.error);
    expect(m.score.total).toBe(118 - 0.25);
    expect(m.wrong).toEqual([1]);
    expect(m.blank).toEqual([2]);
    expect(m.score.sections[0]).toMatchObject({ right: 26, wrong: 1, blank: 1 });
  });

  it("gives a grace question's mark to everyone", () => {
    const a = allRight();
    a[4] = wrongFor(5);
    const m = markAnswers(key([5]), a);
    expect(m.ok && m.score.total).toBe(120);
  });

  it("refuses a key that misses a question rather than guessing", () => {
    expect(markAnswers(key().slice(1), allRight()).ok).toBe(false);
  });
});

describe("the questions that can be argued", () => {
  it("lists Q38, 83, 84, 101, 104 and 112", () => {
    expect(Object.keys(CLAT_ARGUED).map(Number)).toEqual([38, 83, 84, 101, 104, 112]);
  });

  it("shows how far the score could rise if the Consortium takes the other reading", () => {
    const k = key();
    const a = allRight();
    const alt84 = (CLAT_ARGUED[84] as { alt: ClatLabel[] }).alt[0];
    k[83] = { number: 84, label: LABELS.find((l) => l !== alt84)!, grace: false };
    a[83] = alt84; // the other reading of Q84: wrong on our key
    a[37] = null; // Q38 left blank: worth a mark if it is dropped
    const m = markAnswers(k, a);
    if (!m.ok) throw new Error(m.error);
    expect(m.score.total).toBe(118 - 0.25);
    expect(m.argued).toEqual([
      { number: 38, gain: 1 },
      { number: 84, gain: 1.25 },
    ]);
    expect(m.upTo).toBe(120);
  });
});
