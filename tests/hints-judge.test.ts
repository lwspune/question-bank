import { describe, expect, it } from "vitest";
import { judgeHint, hintSql } from "../scripts/hints/lib";
import type { HintQuestion } from "@/lib/questions/hintCheck";

const q: HintQuestion = {
  format: "mcq",
  text: "The refractive index of glass is 1.5. What is the speed of light in glass?",
  context: null,
  options: [
    { label: "A", text: "\\(1 \\times 10^8\\) m/s", isCorrect: false },
    { label: "B", text: "\\(2 \\times 10^8\\) m/s", isCorrect: true },
  ],
  numericAnswer: null,
};
const good = "The refractive index links the speed of light in air (c) to its speed in the glass (v). Which way round do you divide?";

describe("judgeHint", () => {
  it("writes a clean hint", () => {
    expect(judgeHint({ hint: good }, q, { hasImage: false })).toEqual({ kind: "write", hint: good });
  });

  it("trims the hint before writing", () => {
    expect(judgeHint({ hint: `  ${good} ` }, q, { hasImage: false })).toEqual({ kind: "write", hint: good });
  });

  it("passes a skip through with its reason", () => {
    expect(judgeHint({ skip: "pure recall" }, q, { hasImage: false })).toEqual({ kind: "skip", reason: "pure recall" });
  });

  it("refuses a draft with neither a hint nor a skip", () => {
    expect(judgeHint({}, q, { hasImage: false }).kind).toBe("reject");
  });

  it("refuses a figure question whose figure was not opened", () => {
    const v = judgeHint({ hint: good }, q, { hasImage: true });
    expect(v.kind).toBe("reject");
    expect(v.kind === "reject" && v.problems.join()).toContain("figure not opened");
    expect(judgeHint({ hint: good, imageSeen: true }, q, { hasImage: true }).kind).toBe("write");
  });

  it("refuses a hint that gives the answer away", () => {
    const v = judgeHint({ hint: "Divide c by 1.5 and you get \\(2 \\times 10^8\\) m/s." }, q, { hasImage: false });
    expect(v.kind === "reject" && v.problems.join()).toContain("gives the correct option");
  });

  it("refuses LaTeX that lost its backslashes or sits outside maths", () => {
    expect(judgeHint({ hint: "Use the relation n = c/v and apply \\frac to rearrange it for v." }, q, { hasImage: false }).kind).toBe("reject");
    expect(judgeHint({ hint: "Use the relation n = c\tv and rearrange it for the speed in glass." }, q, { hasImage: false }).kind).toBe("reject");
  });
});

describe("hintSql", () => {
  it("writes only where the row still has no hint, dollar-quoted so quotes and backslashes survive", () => {
    const sql = hintSql([{ id: "00000000-0000-4000-8000-000000000001", hint: "It's \\(c/v\\), isn't it? Think again." }], "tag123");
    expect(sql).toContain("UPDATE public.questions SET hint = $tag123$It's \\(c/v\\), isn't it? Think again.$tag123$");
    expect(sql).toContain("WHERE id = '00000000-0000-4000-8000-000000000001' AND hint IS NULL;");
  });

  it("refuses an id that is not a uuid and a hint holding the quote tag", () => {
    expect(() => hintSql([{ id: "x'; drop", hint: good }], "t")).toThrow();
    expect(() => hintSql([{ id: "00000000-0000-4000-8000-000000000001", hint: "a $t$ b and more words here" }], "t")).toThrow();
  });
});
