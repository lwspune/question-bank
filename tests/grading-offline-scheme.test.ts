import { describe, expect, it } from "vitest";
import { autoApproval, schemeItems, schemeMarkdown, schemeStateWithFile, validateScheme } from "../scripts/grading/offline/scheme";
import { sampleScheme } from "./helpers/offlineScheme";

describe("validateScheme", () => {
  it("passes a sound scheme", () => {
    expect(validateScheme(sampleScheme())).toEqual({ ok: true, errors: [] });
  });

  it("checks the printed total against the questions and the attempt-any rules", () => {
    const s = sampleScheme();
    s.totalMarks = 8;
    expect(validateScheme(s).errors).toEqual([
      "The questions add up to 6 (counting only the attempt-any choices that count), but the paper's total is 8.",
    ]);
  });

  it("needs every question's steps to add up to its marks, in halves", () => {
    const s = sampleScheme();
    s.questions[2].steps = [{ marks: 1, point: "Method" }, { marks: 0.75, point: "Answer" }];
    expect(validateScheme(s).errors).toEqual([
      "Q.2.1: step marks go in halves (0.75).",
      "Q.2.1: the steps add up to 1.75, not its 2 marks.",
    ]);
  });

  it("refuses a repeated number, an empty answer and a choice naming a missing question", () => {
    const s = sampleScheme();
    s.questions[1].number = "1.1";
    s.questions[3].answer = " ";
    s.choices[0].numbers = ["2.1", "2.2", "2.9"];
    const { errors } = validateScheme(s);
    expect(errors).toContain("Q.1.1 is listed twice.");
    expect(errors).toContain("Q.2.2: the model answer is empty.");
    expect(errors).toContain("The Q2 choice names Q.2.9, which is not in the scheme.");
  });

  it("refuses an attempt count larger than the choice", () => {
    const s = sampleScheme();
    s.choices[0].attempt = 4;
    expect(validateScheme(s).errors).toContain("The Q2 choice says attempt 4 but lists only 3 questions.");
  });

  it("refuses a question in two choices", () => {
    const s = sampleScheme();
    s.choices.push({ section: "Q2b", attempt: 1, numbers: ["2.3", "2.2"] });
    expect(validateScheme(s).errors).toContain("Q.2.3 is in more than one attempt-any choice.");
  });

  it("names a file that is not a scheme at all", () => {
    expect(validateScheme({ title: "x" }).errors).toEqual(["The scheme needs `title`, `totalMarks`, `questions`, `choices` and `judgmentCalls`."]);
  });
});

describe("schemeItems", () => {
  it("numbers the questions in order as paper items", () => {
    const items = schemeItems(sampleScheme());
    expect(items).toHaveLength(5);
    expect(items[2]).toEqual({
      position: 3,
      printedNumber: "2.1",
      section: "Q2",
      marks: 2,
      alternativeTo: null,
      partOf: null,
      caseKey: null,
      questionId: "offline:2.1",
    });
  });
});

describe("schemeMarkdown", () => {
  it("lays the scheme out for the owner to check", () => {
    const md = schemeMarkdown(sampleScheme());
    expect(md).toContain("# Unit Test 2, Science, Class 9 (total 6)");
    expect(md).toContain("| 2.1 | 2 | W = Fs = 300 J | W = F × s (1) · Substitution (0.5) · 300 J (0.5) |");
    expect(md).toContain("- Q2: attempt any 2 of 2.1, 2.2, 2.3");
    expect(md).toContain("- Q1.1: only (b) is correct.");
  });

  it("keeps a pipe in an answer from breaking the table", () => {
    const s = sampleScheme();
    s.questions[0].answer = "|x| = 2";
    expect(schemeMarkdown(s)).toContain("\\|x\\| = 2");
  });
});

describe("autoApproval", () => {
  it("approves a sound scheme whose total is the one the test was set out of", () => {
    expect(autoApproval(sampleScheme(), 6)).toEqual({ ok: true });
  });

  it("leaves it for a person when the total differs or the check fails", () => {
    expect(autoApproval(sampleScheme(), 20)).toEqual({ ok: false, reason: "it adds up to 6 but the test is out of 20" });
    const s = sampleScheme();
    s.questions[0].answer = "";
    const r = autoApproval(s, 6);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toMatch(/model answer is empty/);
  });
});

// A scheme.json put in by hand (a draft that failed twice, or a scheme restored
// for an nda-tracker test's late round, 2026-12-28) counts as a draft: the run
// waits for --approve instead of drafting a new one over it.
describe("schemeStateWithFile", () => {
  it("treats a hand-placed scheme.json as a draft and leaves the other states alone", () => {
    expect(schemeStateWithFile("none")).toBe("drafted");
    expect(schemeStateWithFile("drafted")).toBe("drafted");
    expect(schemeStateWithFile("approved")).toBe("approved");
  });
});
