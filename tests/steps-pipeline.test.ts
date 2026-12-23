import { describe, expect, it } from "vitest";
import type { NotesConceptTree } from "@/lib/chat/conceptSearch";
import type { StepSet } from "@/lib/steps/core";
import { bankBlindItems, bankSql, blindFit, blindItems, blindPick, capProblem, chapterConcepts, chapterKey, exportSkip, keepVerified, sampleEvenly, stepsSql } from "../scripts/steps/lib";
import type { SharedCheck, StoredStepSet } from "@/lib/steps/core";

const TREE: NotesConceptTree = [
  ["cbse-12-physics/current", "CBSE Class 12", [
    ["c12-ohm", "Ohm's law", [["ohm-law", "Ohm's law"], ["resistivity", "Resistivity"]]],
    ["c12-kirchhoff", "Kirchhoff", [["kcl", "Junction rule"]]],
  ]],
  ["cbse-12-physics/optics", "CBSE Class 12", [["c12-lens", "Lenses", [["lens-formula", "Lens formula"]]]]],
];

describe("chapterConcepts", () => {
  it("gives every concept of the notes chapter a tag points into", () => {
    const got = chapterConcepts(TREE, ["c12-kirchhoff"]);
    expect([...got.entries()]).toEqual([
      ["c12-ohm/ohm-law", "Ohm's law"],
      ["c12-ohm/resistivity", "Resistivity"],
      ["c12-kirchhoff/kcl", "Junction rule"],
    ]);
  });
  it("joins two chapters when the tags reach both, and is empty with no tags", () => {
    expect(chapterConcepts(TREE, ["c12-ohm", "c12-lens"]).size).toBe(4);
    expect(chapterConcepts(TREE, []).size).toBe(0);
    expect(chapterConcepts(TREE, ["unknown"]).size).toBe(0);
  });
});

const base = {
  question_format: "mcq" as const,
  publish_blocked: null,
  cancelled_note: null,
  solution: "Use V = IR. Here I = 2 A and R = 3 ohm, so V = 6 V. The answer is (B), as worked out.",
  numeric_answer: null,
  options: [
    { label: "A", text: "3 V", is_correct: false },
    { label: "B", text: "6 V", is_correct: true },
  ],
  hasSteps: false,
};

describe("exportSkip", () => {
  it("takes a keyed question with a worked solution", () => {
    expect(exportSkip(base)).toBeNull();
  });
  it("leaves out a row with steps, no solution, a short solution, no key, or a block", () => {
    expect(exportSkip({ ...base, hasSteps: true })).toMatch(/already/);
    expect(exportSkip({ ...base, solution: null })).toMatch(/no solution/);
    expect(exportSkip({ ...base, solution: "(B)" })).toMatch(/too short/);
    expect(exportSkip({ ...base, options: base.options.map((o) => ({ ...o, is_correct: true })) })).toMatch(/correct option/);
    expect(exportSkip({ ...base, publish_blocked: "x" })).toMatch(/blocked/);
    expect(exportSkip({ ...base, cancelled_note: "x" })).toMatch(/cancelled/);
    expect(exportSkip({ ...base, question_format: "numeric" })).toMatch(/numeric/);
  });
});

const check = (right: number) => ({
  kind: "formula" as const,
  concept: "c12-ohm/ohm-law",
  conceptName: "Ohm's law",
  question: "Which relation links V, I and R?",
  options: [
    { text: "V = IR", why: null },
    { text: "V = I/R", why: "That divides." },
    { text: "V = R/I", why: "Upside down." },
  ],
  right,
});

const SET: StepSet = {
  steps: [
    { text: "Write what is given: I = 2 A, R = 3 ohm.", check: null },
    { text: "Use V = IR.", check: check(0) },
    { text: "So V = 6 V.", check: { ...check(1), kind: "calculation", question: "What is 2 x 3?", options: [{ text: "5", why: "Added." }, { text: "6", why: null }, { text: "8", why: "Squared." }] } },
    { text: "The answer is (B).", check: null },
  ],
};

describe("blindItems", () => {
  it("shows a solver the question, the steps BEFORE the check and the three options, never the step or the answer", () => {
    const items = blindItems("q1", { text: "Find V.", context: null, options: [{ label: "A", text: "3 V" }, { label: "B", text: "6 V" }] }, SET);
    expect(items.map((i) => i.key)).toEqual(["q1#1", "q1#2"]);
    expect(items[1].stepsSoFar).toEqual(["Write what is given: I = 2 A, R = 3 ohm.", "Use V = IR."]);
    expect(items[1].options).toEqual(["5", "6", "8"]);
    expect(JSON.stringify(items)).not.toMatch(/"right"|So V = 6 V|is_correct|correct/);
  });
});

describe("keepVerified", () => {
  it("keeps a check the blind solver got right and drops one it got wrong or did not answer", () => {
    const r = keepVerified(SET, { 1: 0, 2: 2 });
    expect(r.dropped).toEqual([2]);
    expect(r.set.steps[2].check).toBeNull();
    expect(r.set.steps[2].text).toBe("So V = 6 V.");
    expect(r.checks).toBe(1);
    expect(keepVerified(SET, { 2: 1 }).dropped).toEqual([1]);
  });
  it("reports zero checks when every check fails, so the set is not written", () => {
    expect(keepVerified(SET, {}).checks).toBe(0);
  });
});

describe("stepsSql", () => {
  const row = { id: "0b3f5c1e-1a2b-4c3d-8e4f-123456789abc", set: SET, hash: "a".repeat(64), checks: 2 };
  it("inserts dollar-quoted JSON and replaces only a STALE set", () => {
    const sql = stepsSql([row], "t1");
    expect(sql).toContain("INSERT INTO public.question_steps (question_id, steps, solution_hash, checks)");
    expect(sql).toContain("$t1${");
    expect(sql).toContain("ON CONFLICT (question_id) DO UPDATE");
    expect(sql).toContain("WHERE public.question_steps.solution_hash <> excluded.solution_hash");
  });
  it("refuses a bad id, a bad hash or a set holding the quote tag", () => {
    expect(() => stepsSql([{ ...row, id: "x" }], "t1")).toThrow(/uuid/);
    expect(() => stepsSql([{ ...row, hash: "z" }], "t1")).toThrow(/hash/);
    const tagged = { ...row, set: { steps: [...SET.steps.slice(0, 3), { text: "$t1$", check: null }] } };
    expect(() => stepsSql([tagged], "t1")).toThrow(/quote tag/);
  });
});

describe("blindPick", () => {
  const opts = ["\\(V = IR\\)", "Three", "Attached directly to a carbon of the benzene ring"];
  it("takes a pick whose text matches its option, ignoring maths markup, case and spacing", () => {
    expect(blindPick({ pick: 0, text: "V = IR" }, opts)).toBe(0);
    expect(blindPick({ pick: 2, text: "attached directly to a carbon" }, opts)).toBe(2);
    expect(blindPick({ pick: -1, text: "" }, opts)).toBe(-1);
  });
  it("reads maths written in words as the option's markup (alpha, 5x10^-3)", () => {
    const o = ["It is a ketone", "\\(5\\times10^{-3}\\ \\mathrm{mol\\,L^{-1}\\,min^{-1}}\\)", "It has no \\(\\alpha\\)-hydrogen"];
    expect(blindPick({ pick: 2, text: "It has no alpha-hydrogen" }, o)).toBe(2);
    expect(blindPick({ pick: 1, text: "5x10^-3 mol L^-1 min^-1" }, o)).toBe(1);
    expect(blindPick({ pick: 0, text: "It has no alpha-hydrogen" }, o)).toBeUndefined();
    const r = ["\\(\\mathrm{CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O}\\)", "\\(\\mathrm{CH_4 + O_2 \\rightarrow C + 2H_2O}\\)", "None"];
    expect(blindPick({ pick: 0, text: "CH4 + 2O2 -> CO2 + 2H2O" }, r)).toBe(0);
    expect(blindPick({ pick: 1, text: "CH4 + 2O2 -> CO2 + 2H2O" }, r)).toBeUndefined();
  });
  it("drops a pick whose text names another option (a solver that slipped a row), or a bare number", () => {
    expect(blindPick({ pick: 1, text: "Attached directly to a carbon" }, opts)).toBeUndefined();
    expect(blindPick({ pick: 1, text: "" }, opts)).toBeUndefined();
    expect(blindPick(1, opts)).toBeUndefined();
    expect(blindPick({ pick: 5, text: "Three" }, opts)).toBeUndefined();
  });
});

// Shared checks (owner 2026-12-23): the chapter bank, and the fit item for a bank check placed on a step.
const BANK_ID = "0b3f5c1e-1a2b-4c3d-8e4f-123456789abc";
const BANK: SharedCheck = { ...check(0), id: BANK_ID };
const WITH_REF: StoredStepSet = { steps: [SET.steps[0], { text: "Use V = IR.", check: { use: BANK_ID } }, SET.steps[2], SET.steps[3]] };
const Q = { text: "Find V.", context: null, options: [{ label: "A", text: "3 V" }, { label: "B", text: "6 V" }] };

describe("blindItems with a bank check", () => {
  it("asks whether the step uses the bank check, showing the step and the check's answer", () => {
    const items = blindItems("q1", Q, WITH_REF, new Map([[BANK_ID, BANK]]));
    expect(items.map((i) => i.key)).toEqual(["q1#1", "q1#2"]);
    expect(items[0]).toMatchObject({ fit: true, step: "Use V = IR.", question: BANK.question, answer: "V = IR" });
    expect(items[1]).toMatchObject({ fit: false, options: ["5", "6", "8"] });
  });
});

describe("blindFit", () => {
  it("takes a yes or no whose copied step text is this step's", () => {
    expect(blindFit({ fits: true, step: "Use V = IR" }, "Use V = IR.")).toBe(true);
    expect(blindFit({ fits: false, step: "use v" }, "Use V = IR.")).toBe(false);
    expect(blindFit({ fits: true, step: "So V = 6 V" }, "Use V = IR.")).toBeUndefined();
    expect(blindFit({ fits: "yes", step: "Use V" }, "Use V = IR.")).toBeUndefined();
    expect(blindFit(true, "Use V = IR.")).toBeUndefined();
    expect(blindFit({ fits: true, step: "Then halogenate at the alpha carbon with Br2" }, "Then halogenate at the \\(\\alpha\\) carbon with \\(\\mathrm{Br_2}\\) and red phosphorus.")).toBe(true);
    expect(blindFit({ fits: true, step: "A Grignard reagent adds across the C#N bond" }, "A Grignard reagent adds across the \\(\\mathrm{C{\\equiv}N}\\) bond.")).toBe(true);
    expect(blindFit({ fits: true, step: "NaNO_2 + HCl at 0-5 C diazotises aniline" }, "\\(\\mathrm{NaNO_2 + HCl}\\) at \\(0-5\\ ^{\\circ}\\mathrm{C}\\) diazotises aniline.")).toBe(true);
  });
});

describe("keepVerified with a bank check", () => {
  it("keeps a bank check only when the fit answer is yes", () => {
    expect(keepVerified(WITH_REF, { 2: 1 }, { 1: true }).checks).toBe(2);
    const r = keepVerified(WITH_REF, { 2: 1 }, { 1: false });
    expect(r.dropped).toEqual([1]);
    expect(r.set.steps[1].check).toBeNull();
    expect(keepVerified(WITH_REF, { 2: 1 }).dropped).toEqual([1]);
  });
});

describe("the chapter bank", () => {
  it("gives a bank's blind items with no question around them and no answer", () => {
    const items = bankBlindItems([BANK]);
    expect(items).toEqual([{ key: BANK_ID, question: BANK.question, options: ["V = IR", "V = I/R", "V = R/I"] }]);
  });
  it("writes bank rows before any set can name them, never replacing one", () => {
    const sql = bankSql([{ check: BANK, chapterId: "11111111-1111-4111-8111-111111111111" }], "t1");
    expect(sql).toContain("INSERT INTO public.step_checks (id, chapter_id, kind, concept, concept_name, question, options, right_option)");
    expect(sql).toContain("ON CONFLICT (id) DO NOTHING");
    expect(() => bankSql([{ check: BANK, chapterId: "x" }], "t1")).toThrow(/uuid/);
  });
  it("names a chapter's folder from its exam, subject and chapter", () => {
    expect(chapterKey("CBSE Class 12", "Physics", "Alternating Current")).toBe("cbse-class-12--physics--alternating-current");
    expect(chapterKey("Maharashtra HSC Class 12", "Chemistry", "Alcohols, Phenols and Ethers")).toBe("maharashtra-hsc-class-12--chemistry--alcohols-phenols-and-ethers");
  });
  it("samples evenly across a chapter, keeping order", () => {
    expect(sampleEvenly([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3)).toEqual([1, 4, 7]);
    expect(sampleEvenly([1, 2], 5)).toEqual([1, 2]);
  });
});

describe("capProblem (owner, 2026-12-23: at most 3 checks, at most 2 from the bank)", () => {
  const own = { kind: "calculation" as const, concept: null, conceptName: null, question: "q", options: [{ text: "a", why: null }, { text: "b", why: "x" }, { text: "c", why: "y" }], right: 0 };
  const ref = (n: number) => ({ use: `00000000-0000-4000-8000-00000000000${n}` });
  const set = (checks: (typeof own | ReturnType<typeof ref> | null)[]): StoredStepSet => ({ steps: checks.map((check, i) => ({ text: `step ${i}`, check })) });
  it("passes 3 checks with 2 from the bank", () => {
    expect(capProblem(set([ref(1), own, ref(2), null]))).toBeNull();
  });
  it("refuses a fourth check", () => {
    expect(capProblem(set([own, own, ref(1), own, null]))).toMatch(/4 checks/);
  });
  it("refuses a third bank check", () => {
    expect(capProblem(set([ref(1), ref(2), ref(3), null]))).toMatch(/3 bank checks/);
  });
});
