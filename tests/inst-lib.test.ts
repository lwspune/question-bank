import { describe, expect, it } from "vitest";
import { answerFromSolution, numericFromSolution, parseBlocks, planPaper, toPayload, type PaperSpec } from "../scripts/inst/lib";
import { contentHash, numericContentHash, subjectiveContentHash } from "../src/lib/upload/hash";
import { figureAwareHash } from "../scripts/ssc-cgl/figures";

const BLOCKS = `
@@context P1
Let \\(S=\\{1,2,3\\}\\).

@@ 1 | MCQ | Probability | Classical Probability | E
How many subsets does \\(S\\) have?
(A) 6
(B) 8
(C) 9
(D) 3
==
Each element is in or out: \\(2^3=8\\).

**Answer: (B)**

@@ 2 | MSQ | Algebra | Polynomials | M | fig | ctx=P1 | no=2a
Which are true?
(A) one
two lines
(B) three
(C) four
(D) five
==
A and C hold.

**Answer: (A), (C)**

@@ 3 | SUBJ | Number Theory | Divisibility | H
Prove that \\(n^3-n\\) is divisible by 6.
==
\\(n^3-n=(n-1)n(n+1)\\), a product of three consecutive integers.
`;

describe("parseBlocks", () => {
  const p = parseBlocks(BLOCKS);
  it("reads questions, options, solutions and flags", () => {
    expect(p.issues).toEqual([]);
    expect(p.questions.map((q) => q.n)).toEqual([1, 2, 3]);
    const [a, b, c] = p.questions;
    expect(a).toMatchObject({ type: "MCQ", chapter: "Probability", subtopic: "Classical Probability", difficulty: "Easy", figure: false, no: "1" });
    expect(a.text).toBe("How many subsets does \\(S\\) have?");
    expect(a.options.map((o) => o.text)).toEqual(["6", "8", "9", "3"]);
    expect(a.solution).toBe("Each element is in or out: \\(2^3=8\\).\n\n**Answer: (B)**");
    expect(b).toMatchObject({ type: "MSQ", figure: true, context: "P1", no: "2a", difficulty: "Moderate" });
    expect(b.options[0].text).toBe("one\ntwo lines");
    expect(c).toMatchObject({ type: "SUBJ", options: [], difficulty: "Hard" });
    expect(p.contexts).toEqual({ P1: "Let \\(S=\\{1,2,3\\}\\)." });
  });
  it("refuses a bad header, a missing solution and the wrong option count", () => {
    const bad = parseBlocks(`@@ 1 | MCQ | Ch | Sub | X\nstem\n(A) a\n(B) b\n(C) c\n(D) d\n==\nsol\n\n@@ 2 | MCQ | Ch | Sub | E\nstem\n(A) a\n(B) b\n==\nsol\n\n@@ 3 | SUBJ | Ch | Sub | E\nno solution here`);
    expect(bad.issues.join("\n")).toMatch(/Q1: difficulty/);
    expect(bad.issues.join("\n")).toMatch(/Q2: needs options A-D/);
    expect(bad.issues.join("\n")).toMatch(/Q3: no solution/);
  });
  it("takes empty option texts only when the header says optfig", () => {
    const blk = (flag: string) => `@@ 1 | MCQ | Ch | Sub | E${flag}\nWhich graph?\n(A)\n(B)\n(C)\n(D)\n==\nThe second.\n\n**Answer: (B)**`;
    const ok = parseBlocks(blk(" | optfig"));
    expect(ok.issues).toEqual([]);
    expect(ok.questions[0]).toMatchObject({ optionFigures: true, figure: false });
    expect(ok.questions[0].options.map((o) => o.text)).toEqual(["", "", "", ""]);
    const bad = parseBlocks(blk(""));
    expect(bad.issues.join("\n")).toMatch(/Q1: option A is empty/);
  });
  it("refuses a duplicate number and an unknown context", () => {
    const bad = parseBlocks(`@@ 1 | SUBJ | Ch | Sub | E | ctx=Q9\ns\n==\nx\n\n@@ 1 | SUBJ | Ch | Sub | E\ns\n==\nx`);
    expect(bad.issues.join("\n")).toMatch(/Q1: context Q9 not defined/);
    expect(bad.issues.join("\n")).toMatch(/Q1: duplicate/);
  });
});

describe("answerFromSolution", () => {
  it("reads the last answer line", () => {
    expect(answerFromSolution("x\n\n**Answer: (C)**")).toBe("C");
    expect(answerFromSolution("**Answer: (A), (D)**")).toBe("A,D");
    expect(answerFromSolution("**Answer: B**")).toBe("B");
    expect(answerFromSolution("no answer")).toBeNull();
  });
});

const spec = (over: Partial<PaperSpec> = {}): PaperSpec => ({
  authority: "CUSAT's answer key",
  subjectOf: () => "Mathematics",
  ...over,
});
const q = (n: number, ans: string, type: "MCQ" | "MSQ" = "MCQ") =>
  `@@ ${n} | ${type} | Ch | Sub | M\nStem ${n}\n(A) a${n}\n(B) b${n}\n(C) c${n}\n(D) d${n}\n==\nWork.\n\n**Answer: ${ans}**`;

describe("planPaper with an official key", () => {
  const paper = parseBlocks([q(1, "(B)"), q(2, "(C)"), q(3, "(A)"), q(4, "(D)")].join("\n\n"));
  it("keeps agreed rows and stops on a disagreement", () => {
    const plan = planPaper(spec(), paper, { key: { 1: "B", 2: "D", 3: "X", 4: "D/A" } });
    expect(plan.rows.map((r) => r.n)).toEqual([1, 3, 4]);
    expect(plan.issues).toEqual(["Q2: solver C and CUSAT's answer key D disagree; adjudicate"]);
    const r1 = plan.rows[0];
    expect(r1).toMatchObject({ format: "mcq", answer: "B", subject: "Mathematics", difficulty: "Moderate" });
    expect(r1.options.find((o) => o.isCorrect)?.label).toBe("B");
    const r3 = plan.rows[1];
    expect(r3).toMatchObject({ answer: "CANCELLED", grace: true });
    expect(r3.cancelledNote).toMatch(/full marks/);
    const r4 = plan.rows[2];
    expect(r4).toMatchObject({ answer: "D", grace: true });
    expect(r4.solution).toMatch(/^\*\*Note:\*\* CUSAT's answer key accepts both \(D\) and \(A\)/);
  });
  it("takes an adjudication: a rewritten solution, or a corrected key with a notice", () => {
    const keep = planPaper(spec(), paper, {
      key: { 1: "B", 2: "D", 3: "A", 4: "D" },
      adjudications: [{ n: 2, solution: "Redone.\n\n**Answer: (D)**" }],
    });
    expect(keep.issues).toEqual([]);
    expect(keep.rows[1]).toMatchObject({ answer: "D", solution: "Redone.\n\n**Answer: (D)**" });
    const fixed = planPaper(spec(), paper, {
      key: { 1: "B", 2: "D", 3: "A", 4: "D" },
      adjudications: [{ n: 2, correctKey: "C", notice: "The printed key reads (D); the working shows (C)." }],
    });
    expect(fixed.issues).toEqual([]);
    expect(fixed.rows[1]).toMatchObject({ answer: "C" });
    expect(fixed.rows[1].solution).toMatch(/^\*\*Note:\*\* The printed key/);
    const noNotice = planPaper(spec(), paper, { key: { 1: "B", 2: "D", 3: "A", 4: "D" }, adjudications: [{ n: 2, correctKey: "C" }] });
    expect(noNotice.issues).toEqual(["Q2: correcting CUSAT's answer key (D -> C) needs a notice"]);
  });
  it("refuses a rewritten solution that still disagrees with the key", () => {
    const plan = planPaper(spec(), paper, {
      key: { 1: "B", 2: "D", 3: "A", 4: "D" },
      adjudications: [{ n: 2, solution: "Still C.\n\n**Answer: (C)**" }],
    });
    expect(plan.issues).toEqual(["Q2: the rewritten solution says C, the key D"]);
  });
  it("flags a key entry with no question and a question with no key", () => {
    const plan = planPaper(spec(), paper, { key: { 1: "B", 2: "C", 3: "A", 5: "A" } });
    expect(plan.issues).toEqual(["Q4: not in the key", "Q5: in the key but not transcribed"]);
  });
});

describe("planPaper: picture options", () => {
  it("carries optionFigures onto the row", () => {
    const paper = parseBlocks(`@@ 1 | MCQ | Ch | Sub | E | optfig\nWhich graph?\n(A)\n(B)\n(C)\n(D)\n==\nThe second.\n\n**Answer: (B)**`);
    const plan = planPaper(spec(), paper, { key: { 1: "B" } });
    expect(plan.issues).toEqual([]);
    expect(plan.rows[0]).toMatchObject({ optionFigures: true, answer: "B" });
  });
});

describe("planPaper without a key: two blind passes", () => {
  const paper = parseBlocks([q(1, "(B)"), q(2, "(C)"), q(3, "(A), (C)", "MSQ")].join("\n\n"));
  it("needs the second pass to agree, or an adjudicated answer", () => {
    const plan = planPaper(spec(), paper, { pass2: { 1: "B", 2: "D", 3: "A,C" } });
    expect(plan.issues).toEqual(["Q2: first pass C, second pass D; adjudicate"]);
    expect(plan.rows.find((r) => r.n === 3)).toMatchObject({ format: "msq", answers: ["A", "C"] });
    const settled = planPaper(spec(), paper, { pass2: { 1: "B", 2: "D", 3: "A,C" }, adjudications: [{ n: 2, answer: "C", why: "pass 2 misread" }] });
    expect(settled.issues).toEqual([]);
    expect(settled.rows[1]).toMatchObject({ answer: "C" });
  });
  it("refuses a missing second pass", () => {
    const plan = planPaper(spec(), paper, { pass2: { 1: "B", 2: "C" } });
    expect(plan.issues).toEqual(["Q3: no second-pass answer"]);
  });
});

describe("planPaper: written answers and context", () => {
  it("passes a SUBJ row through with its context, no options and no key", () => {
    const paper = parseBlocks(BLOCKS);
    const plan = planPaper(spec(), paper, { pass2: { 1: "B", 2: "A,C" } });
    expect(plan.issues).toEqual([]);
    const s = plan.rows.find((r) => r.n === 3)!;
    expect(s).toMatchObject({ format: "subjective", options: [] });
    expect(plan.rows.find((r) => r.n === 2)).toMatchObject({ context: "Let \\(S=\\{1,2,3\\}\\).", no: "2a", figure: true });
  });
  it("puts a grace notice above the solution", () => {
    const paper = parseBlocks(q(1, "(B)"));
    const plan = planPaper(spec(), paper, { pass2: { 1: "B" }, adjudications: [{ n: 1, grace: true, notice: "Two options fit as printed." }] });
    expect(plan.rows[0]).toMatchObject({ grace: true });
    expect(plan.rows[0].solution).toMatch(/^\*\*Note:\*\* Two options fit as printed\./);
    const bare = planPaper(spec(), paper, { pass2: { 1: "B" }, adjudications: [{ n: 1, grace: true }] });
    expect(bare.issues).toEqual(["Q1: grace needs a notice telling students why"]);
  });
  it("refuses a chapter outside the subject's catalog, after an adjudicated move", () => {
    const paper = parseBlocks(q(1, "(B)"));
    const chapters = { Mathematics: ["Ch", "Probability"] };
    expect(planPaper(spec({ chapters }), paper, { pass2: { 1: "B" } }).issues).toEqual([]);
    const moved = planPaper(spec({ chapters }), paper, { pass2: { 1: "B" }, adjudications: [{ n: 1, chapter: "Trigonometry" }] });
    expect(moved.issues).toEqual(['Q1: chapter "Trigonometry" is not in the Mathematics catalog']);
  });
  it("refuses a dash in a solution", () => {
    const paper = parseBlocks(`@@ 1 | SUBJ | Ch | Sub | E\nShow it.\n==\nTrue — clearly.`);
    expect(planPaper(spec(), paper, {}).issues.join()).toMatch(/Q1 solution: em dash/);
  });
});

describe("toPayload: the row commitStaged takes", () => {
  const base = {
    n: 4, no: "4", subject: "Mathematics", chapter: "Probability", subtopic: "Classical Probability", difficulty: "Moderate" as const,
    text: "Pick one.", solution: "Because.\n\n**Answer: (B)**", figure: false, optionFigures: false,
  };
  const mcq = { ...base, format: "mcq" as const, answer: "B" as const, options: (["A", "B", "C", "D"] as const).map((l) => ({ label: l, text: `opt ${l}`, isCorrect: l === "B" })) };
  it("hashes an MCQ on text, options and answer, and upper-cases difficulty", () => {
    const p = toPayload(mcq, []);
    expect(p).toMatchObject({ sourceRow: 4, questionNumber: "4", questionFormat: "mcq", difficulty: "MODERATE", subjectName: "Mathematics" });
    expect(p.contentHash).toBe(contentHash("Pick one.", ["opt A", "opt B", "opt C", "opt D"], "B"));
    expect(p.options.filter((o) => o.isCorrect).map((o) => o.label)).toEqual(["B"]);
  });
  it("folds a figure's bytes into the hash", () => {
    expect(toPayload(mcq, [Buffer.from("png")]).contentHash).toBe(figureAwareHash(toPayload(mcq, []).contentHash, [Buffer.from("png")]));
  });
  it("hashes a written row on stem and context, with no options", () => {
    const subj = { ...base, format: "subjective" as const, context: "Shared.", options: [] };
    const p = toPayload(subj, []);
    expect(p).toMatchObject({ questionFormat: "subjective", options: [], context: "Shared." });
    expect(p.contentHash).toBe(subjectiveContentHash("Pick one.", "Shared."));
  });
  it("keeps a cancelled MCQ with no correct option and its note", () => {
    const p = toPayload({ ...mcq, answer: "CANCELLED", options: mcq.options.map((o) => ({ ...o, isCorrect: false })), cancelledNote: "Cancelled." }, []);
    expect(p.cancelledNote).toBe("Cancelled.");
    expect(p.options.some((o) => o.isCorrect)).toBe(false);
  });
});

describe("numeric answers (NUM)", () => {
  const SRC = `
@@ 2 | NUM | Probability | Classical Probability | E
What percentage?
==
Count them.

**Answer: 41**

@@ 3 | NUM | Limits and Continuity | Limits | M
To two decimals.
==
Work.

**Answer: -2.50**
`;
  it("parses a NUM block with no options and reads its number", () => {
    const p = parseBlocks(SRC);
    expect(p.issues).toEqual([]);
    expect(p.questions.map((q) => [q.type, q.options.length])).toEqual([["NUM", 0], ["NUM", 0]]);
    expect(numericFromSolution(p.questions[1].solution)).toBe(-2.5);
  });
  it("plans numeric rows against a second pass, and flags a disagreement", () => {
    const p = parseBlocks(SRC);
    const ok = planPaper(spec(), p, { pass2: { 2: "41", 3: "-2.5" } });
    expect(ok.issues).toEqual([]);
    expect(ok.rows[0]).toMatchObject({ format: "numeric", numericAnswer: 41, options: [] });
    const bad = planPaper(spec(), p, { pass2: { 2: "40", 3: "-2.5" } });
    expect(bad.issues).toEqual(["Q2: first pass 41, second pass 40; adjudicate"]);
  });
  it("checks numeric rows against an institute key", () => {
    const p = parseBlocks(SRC);
    expect(planPaper(spec(), p, { key: { 2: "41", 3: "-2.5" } }).issues).toEqual([]);
    expect(planPaper(spec(), p, { key: { 2: "42", 3: "-2.5" } }).issues).toEqual(["Q2: solver 41 and CUSAT's answer key 42 disagree; adjudicate"]);
  });
  it("hashes a numeric row on stem and context, carrying its answer", () => {
    const row = planPaper(spec(), parseBlocks(SRC), { pass2: { 2: "41", 3: "-2.5" } }).rows[0];
    const pay = toPayload(row, []);
    expect(pay).toMatchObject({ questionFormat: "numeric", numericAnswer: 41, options: [] });
    expect(pay.contentHash).toBe(numericContentHash("What percentage?", null));
  });
});
