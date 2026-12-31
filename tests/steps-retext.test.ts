/** Rewording a stored step set (2026-12-31): the texts change, the checks and their places never do. */
import { describe, expect, it } from "vitest";
import { draftTexts, fixedTexts, lateAnswers, newNumbers, retextProblems, retextSet, retextSql, unsaidAnswers } from "../scripts/steps/retext-lib";
import type { SharedCheck, StoredStepSet } from "@/lib/steps/core";

const ID = "11111111-1111-4111-8111-111111111111";
const BANK_ID = "22222222-2222-4222-8222-222222222222";
const HASH = "a".repeat(64);
const own = {
  kind: "calculation" as const, concept: "a/b", conceptName: "B", question: "What is \\(v^2\\)?",
  options: [{ text: "6", why: "Doubled." }, { text: "\\(9\\ m^2/s^2\\)", why: null }, { text: "3", why: "Square it." }], right: 1,
};
const shared: SharedCheck = {
  id: BANK_ID, kind: "formula", concept: "a/b", conceptName: "B", question: "Kinetic energy?",
  options: [{ text: "\\(K = \\frac{1}{2}mv^2\\)", why: null }, { text: "\\(mv\\)", why: "Momentum." }, { text: "\\(mv^2\\)", why: "Half." }], right: 0,
};
const old: StoredStepSet = { steps: [{ text: "Energy.", check: { use: BANK_ID } }, { text: "Square v.", check: own }, { text: "The answer is (B).", check: null }] };
const ctx = {
  stem: "A 2 kg body moves at 3 m/s. Find its kinetic energy.", context: null, correctLabel: "B", correctOptionText: "9 J",
  numericAnswer: null, numericAnswerMax: null, solution: "K = 9 J", bank: new Map([[BANK_ID, shared]]),
};
const GOOD = ["Kinetic energy is \\(K = \\frac{1}{2}mv^2\\).", "Here \\(v^2 = 9\\ m^2/s^2\\).", "So \\(K = 9\\) J. The answer is (B) 9 J."];

describe("retextSet", () => {
  it("changes only the texts", () => {
    const set = retextSet(old, GOOD)!;
    expect(set.steps.map((s) => s.text)).toEqual(GOOD);
    expect(set.steps.map((s) => s.check)).toEqual(old.steps.map((s) => s.check));
  });
  it("is null when the number of steps differs", () => expect(retextSet(old, GOOD.slice(1))).toBeNull());
});

describe("retextProblems", () => {
  it("passes a good rewrite", () => expect(retextProblems(old, GOOD, ctx)).toEqual([]));
  it("refuses another number of steps", () => expect(retextProblems(old, GOOD.slice(1), ctx).join()).toMatch(/3 steps/));
  it("refuses a rewrite that shows a check's answer early", () => {
    expect(retextProblems(old, ["Kinetic energy is \\(K = \\frac{1}{2}mv^2\\), with \\(9\\ m^2/s^2\\).", GOOD[1], GOOD[2]], ctx).join()).toMatch(/already on screen/);
  });
  it("refuses the wrong letter, a bare end and a stub", () => {
    expect(retextProblems(old, [GOOD[0], GOOD[1], "The answer is (C) 9 J."], ctx).join()).toMatch(/option \(B\)/);
    expect(retextProblems(old, [GOOD[0], GOOD[1], "The answer is (B)."], ctx).join()).toMatch(/only names/);
    expect(retextProblems(old, ["Energy.", GOOD[1], GOOD[2]], ctx).join()).toMatch(/says nothing/);
  });
});

describe("draftTexts", () => {
  it("takes a whole rewrite as it is", () => expect(draftTexts(old, GOOD)).toEqual(GOOD));
  it("puts a lone last step after the stored ones", () => {
    expect(draftTexts(old, "So \\(K = 9\\) J. The answer is (B).")).toEqual(["Energy.", "Square v.", "So \\(K = 9\\) J. The answer is (B)."]);
  });
});

describe("fixedTexts", () => {
  it("replaces only the steps it names", () => expect(fixedTexts(["a", "b", "c"], { "2": "B" })).toEqual(["a", "B", "c"]));
  it("leaves the texts alone without fixes", () => expect(fixedTexts(["a", "b"], undefined)).toEqual(["a", "b"]));
  it("refuses a step that is not there", () => expect(() => fixedTexts(["a"], { "2": "B" })).toThrow(/step 2/));
});

describe("lateAnswers", () => {
  it("names a step whose check is answered only in the step after it", () => {
    const late = ["We need the formula for kinetic energy.", "\\(K = \\frac{1}{2}mv^2\\). Now square the speed.", "\\(v^2 = 9\\ m^2/s^2\\), so \\(K = 9\\) J."];
    expect(lateAnswers(old, late, ctx.bank)).toEqual([1, 2]);
  });
  it("reads \\frac12 as \\frac{1}{2}", () => expect(lateAnswers(old, ["\\(K=\\frac12mv^2\\).", GOOD[1], GOOD[2]], ctx.bank)).toEqual([]));
  it("passes steps that state their own check's answer", () => expect(lateAnswers(old, GOOD, ctx.bank)).toEqual([]));
});

describe("newNumbers", () => {
  it("names the numbers a rewrite brings in from nowhere", () => {
    expect(newNumbers(["\\(K = 9\\) J, not 47"], ["mass 2 kg", "K = 9 J"])).toEqual(["47"]);
  });
});

describe("retextSql", () => {
  it("updates only the row it was drafted from", () => {
    const sql = retextSql([{ id: ID, set: retextSet(old, GOOD)!, hash: HASH, oldMd5: "b".repeat(32) }], "t1");
    expect(sql).toContain(`WHERE question_id = '${ID}' AND solution_hash = '${HASH}' AND md5(steps::text) = '${"b".repeat(32)}'`);
    expect(sql).not.toMatch(/INSERT|DELETE/);
  });
});

describe("unsaidAnswers", () => {
  it("names a step that never confirms its check's answer, even when the next step does not either", () => {
    expect(unsaidAnswers(old, ["Use the formula.", "Square the speed.", "So \\(K = 9\\) J."], ctx.bank)).toEqual([1, 2]);
  });
  it("passes steps that state their own check's answer", () => expect(unsaidAnswers(old, GOOD, ctx.bank)).toEqual([]));
});
