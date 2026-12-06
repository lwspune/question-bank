import { describe, expect, it } from "vitest";
import {
  RIMC_PAPERS,
  markRimc,
  codeNumberOf,
  isBookletOrder,
  parseRimcInput,
  prettyAnswer,
  toReferenceOrder,
  type RimcGkSlot,
  type RimcWrittenRow,
} from "@/lib/scoreCalc/rimc";
import { RIMC_2026_DEC_ENGLISH, RIMC_2026_DEC_MATHS } from "@/lib/scoreCalc/rimcWritten.generated";

// A small paper shaped like the real one: the counts come from the rows given.
const gkKey: RimcGkSlot[] = Array.from({ length: 75 }, (_, i) => ({
  number: i + 1,
  label: (["A", "B", "C", "D"] as const)[i % 4],
  grace: i + 1 === 49,
}));
const row = (label: string, marks: number, open = false): RimcWrittenRow => ({
  label,
  marks,
  open,
  finalAnswer: "x",
  questionId: `id-${label}`,
});
const maths: RimcWrittenRow[] = [
  ...Array.from({ length: 20 }, (_, i) => row(`Q.${i + 1}`, 5)),
  ...Array.from({ length: 10 }, (_, i) => row(`Q.${i + 21}`, 10)),
];
// 125 marks: 50 short rows of 1 mark, 3 short of 5, 4 open of 10 (= 50 + 15 + 40 + ... adjusted below)
const english: RimcWrittenRow[] = [
  ...Array.from({ length: 70 }, (_, i) => row(`E.${i + 1}`, 1)),
  ...Array.from({ length: 3 }, (_, i) => row(`F.${i + 1}`, 5)),
  ...Array.from({ length: 4 }, (_, i) => row(`W.${i + 1}`, 10, true)),
];
const paper = { gkKey, maths, english };

const allRightGk = gkKey.map((k) => k.label).join("");
const dash = (n: number) => "-".repeat(n);
const englishCodes = (short: string, open: string) =>
  english.map((r) => (r.open ? open : short)).join("");

describe("GK booklet codes: another code's order mapped onto code D", () => {
  // code X question i+1 is code D question ref[i]
  const ref = Array.from({ length: 75 }, (_, i) => 75 - i); // X1 = D75, X75 = D1

  it("accepts only an order that names every code D question once", () => {
    expect(isBookletOrder(ref, 75)).toBe(true);
    expect(isBookletOrder(ref.slice(1), 75)).toBe(false);
    expect(isBookletOrder([...ref.slice(1), 74], 75)).toBe(false); // 74 twice, 75 missing
    expect(isBookletOrder([...ref.slice(1), 0], 75)).toBe(false);
  });

  it("puts a student's code X answers into code D's order before marking", () => {
    const x = "A" + "-".repeat(73) + "D"; // X1 = A, X75 = D
    const d = toReferenceOrder(x, ref);
    expect(d[74]).toBe("A"); // D75
    expect(d[0]).toBe("D"); // D1
    expect([...d].filter((c) => c !== "-")).toHaveLength(2);
  });

  it("names a code D question by the student's own booklet number", () => {
    expect(codeNumberOf(75, ref)).toBe(1);
    expect(codeNumberOf(1, ref)).toBe(75);
    expect(codeNumberOf(49, null)).toBe(49); // code D itself
  });
});

describe("RIMC December 2026 written rows (generated from the bank)", () => {
  it("add up to the printed maxima, with the four writing tasks open", () => {
    expect(RIMC_2026_DEC_MATHS).toHaveLength(30);
    expect(RIMC_2026_DEC_MATHS.reduce((a, r) => a + r.marks, 0)).toBe(200);
    expect(RIMC_2026_DEC_ENGLISH.reduce((a, r) => a + r.marks, 0)).toBe(125);
    expect(RIMC_2026_DEC_ENGLISH.filter((r) => r.open).map((r) => r.label)).toEqual(["Q.11", "Q.12", "Q.13", "Q.14"]);
    for (const r of [...RIMC_2026_DEC_MATHS, ...RIMC_2026_DEC_ENGLISH]) {
      expect(r.questionId).toMatch(/^[0-9a-f-]{36}$/);
      if (!r.open) expect(r.finalAnswer.length).toBeGreaterThan(0);
    }
  });
});

describe("RIMC score calculator marking", () => {
  it("the fixture matches the paper's maxima", () => {
    expect(maths.reduce((a, r) => a + r.marks, 0)).toBe(RIMC_PAPERS.maths.max);
    expect(english.reduce((a, r) => a + r.marks, 0)).toBe(RIMC_PAPERS.english.max);
  });

  it("scores GK exactly, one mark each, no negative marking", () => {
    const wrongFirst = "B" + allRightGk.slice(1); // Q1 wrong
    const input = parseRimcInput(paper, { code: "D", gk: wrongFirst, maths: dash(30), english: dash(english.length) });
    expect(input.ok).toBe(true);
    if (!input.ok) return;
    const m = markRimc(paper, input.value);
    expect(m.ok).toBe(true);
    if (!m.ok) return;
    const gk = m.papers.find((p) => p.key === "gk")!;
    expect(gk.marks).toBe(74);
    expect(m.gkWrong).toEqual([1]);
    expect(m.gkBlank).toEqual([]);
  });

  it("gives the grace question to everyone, even left blank", () => {
    const blank49 = allRightGk.slice(0, 48) + "-" + allRightGk.slice(49);
    const input = parseRimcInput(paper, { code: "D", gk: blank49, maths: dash(30), english: dash(english.length) });
    if (!input.ok) throw new Error(input.error);
    const m = markRimc(paper, input.value);
    if (!m.ok) throw new Error(m.error);
    expect(m.papers.find((p) => p.key === "gk")!.marks).toBe(75);
    expect(m.gkGrace).toEqual([49]);
    expect(m.gkBlank).toEqual([]);
  });

  it("marks written rows Right = full, Partly = half, Wrong or unchecked = 0", () => {
    const mathsCodes = "R".repeat(10) + "P".repeat(10) + "W".repeat(5) + "-".repeat(5);
    // Q1-10 right (50), Q11-20 partly (25), Q21-25 wrong, Q26-30 unchecked
    const input = parseRimcInput(paper, { code: "D", gk: dash(75), maths: mathsCodes, english: dash(english.length) });
    if (!input.ok) throw new Error(input.error);
    const m = markRimc(paper, input.value);
    if (!m.ok) throw new Error(m.error);
    const p = m.papers.find((x) => x.key === "maths")!;
    expect(p.marks).toBe(75);
    expect(p.checked).toBe(25);
    expect(p.rows).toBe(30);
  });

  it("marks writing tasks by band: Good 8, Average 6, Weak 3 out of 10", () => {
    const codes = english.map((r, i) => (r.open ? (["G", "A", "W", "-"] as const)[i % 4] : "-")).join("");
    const input = parseRimcInput(paper, { code: "D", gk: dash(75), maths: dash(30), english: codes });
    if (!input.ok) throw new Error(input.error);
    const m = markRimc(paper, input.value);
    if (!m.ok) throw new Error(m.error);
    // the four open rows are indexes 73..76: 73%4=1 A, 74%4=2 W, 75%4=3 -, 76%4=0 G
    expect(m.papers.find((x) => x.key === "english")!.marks).toBe(6 + 3 + 0 + 8);
  });

  it("checks each paper against its pass mark, inclusive", () => {
    // English: 62.5 exactly = 55 one-mark rows right + 3 five-mark rows: 2 right + 1 partly (10 + 2.5)
    const short = english.map((r, i) => (r.open ? "-" : r.marks === 1 ? (i < 50 ? "R" : "W") : i === english.length - 5 ? "P" : "R"));
    const input = parseRimcInput(paper, { code: "D", gk: allRightGk, maths: dash(30), english: short.join("") });
    if (!input.ok) throw new Error(input.error);
    const m = markRimc(paper, input.value);
    if (!m.ok) throw new Error(m.error);
    const eng = m.papers.find((x) => x.key === "english")!;
    expect(eng.marks).toBe(62.5);
    expect(eng.passed).toBe(true);
    expect(m.papers.find((x) => x.key === "maths")!.passed).toBe(false);
    expect(m.allPassed).toBe(false);
    expect(m.total).toBe(75 + 0 + 62.5);
    expect(m.max).toBe(400);
  });

  it("refuses input that does not fit the paper", () => {
    const base = { code: "D", gk: dash(75), maths: dash(30), english: dash(english.length) };
    expect(parseRimcInput(paper, { ...base, gk: dash(74) }).ok).toBe(false);
    expect(parseRimcInput(paper, { ...base, gk: "E" + dash(74) }).ok).toBe(false);
    expect(parseRimcInput(paper, { ...base, maths: "G" + dash(29) }).ok).toBe(false); // bands only on writing tasks
    expect(parseRimcInput(paper, { ...base, english: englishCodes("G", "-") }).ok).toBe(false);
    expect(parseRimcInput(paper, { ...base, english: englishCodes("-", "P") }).ok).toBe(false); // no "partly" on a writing task
    expect(parseRimcInput(paper, { ...base, code: "E" }).ok).toBe(false); // a code the booklet does not print
    expect(parseRimcInput(paper, { ...base, code: "A" }).ok).toBe(true); // the route checks its order is stored
  });

  it("shows powers in a final answer as superscripts", () => {
    expect(prettyAnswer("-3a^2 - 2b^2 + x^18")).toBe("-3a² - 2b² + x¹⁸");
    expect(prettyAnswer("₹ 4,050")).toBe("₹ 4,050");
  });

  it("refuses to mark on a key with a gap rather than guess", () => {
    const gapped = { ...paper, gkKey: gkKey.filter((k) => k.number !== 10) };
    const input = parseRimcInput(paper, { code: "D", gk: dash(75), maths: dash(30), english: dash(english.length) });
    if (!input.ok) throw new Error(input.error);
    expect(markRimc(gapped, input.value).ok).toBe(false);
  });
});
