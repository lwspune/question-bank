/**
 * V's question tools (2026-10-19, study-partner Phase 1), run against fake
 * data sources: a hint never carries the key, an explanation is refused past
 * the day's free answers and to a signed-out visitor, a similar question is
 * handed to the chat window as a card, and a pasted question becomes the
 * question the conversation is about.
 */
import { describe, it, expect } from "vitest";
import { notesTappedFrom, questionTools, tappedFrom, type QuestionToolDeps } from "@/lib/chat/questionToolSet";
import type { RevealCheck, VQuestion } from "@/lib/chat/questionTools";

const ID = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";

const Q: VQuestion = {
  id: ID,
  text: "What is 2 + 2?",
  context: null,
  hasFigure: false,
  solution: "Add the two numbers.\nSo the sum is 4.",
  format: "mcq",
  numericAnswer: null,
  options: [
    { label: "A", text: "3", isCorrect: false },
    { label: "B", text: "4", isCorrect: true },
  ],
  exam: "NDA",
  subject: "Mathematics",
  chapter: "Arithmetic",
  subtopic: "Addition",
  subtopicId: "s1",
  origin: null,
};

function deps(over: Partial<QuestionToolDeps> = {}) {
  const seen = { similar: [] as string[], matched: [] as string[], explained: [] as string[] };
  const d: QuestionToolDeps = {
    loadQuestion: async (id) => (id === ID ? Q : null),
    spendReveal: async (): Promise<RevealCheck> => ({ kind: "ok", counts: true }),
    loadSimilar: async () => OTHER,
    searchQuestions: async () => [{ id: ID, snippet: "What is 2 + 2?", where: "NDA, Arithmetic" }],
    onSimilar: (id) => seen.similar.push(id),
    onMatch: (id) => seen.matched.push(id),
    onExplained: (id) => seen.explained.push(id),
    ...over,
  };
  const tools = Object.fromEntries(questionTools(d).map((t) => [t.name, t]));
  return { tools, seen };
}

describe("get_question (a hint)", () => {
  it("shows the question and the first step, never the key or the rest", async () => {
    const out = await deps().tools.get_question.run({ question_id: ID });
    expect(out).toContain("What is 2 + 2?");
    expect(out).toContain("Add the two numbers.");
    expect(out).not.toContain("So the sum is 4.");
    expect(out).not.toContain("Correct answer");
  });

  it("refuses an id that is not a question it may read", async () => {
    expect(await deps().tools.get_question.run({ question_id: OTHER })).toMatch(/not found/i);
    expect(await deps().tools.get_question.run({ question_id: "drop table" })).toMatch(/not found/i);
  });
});

describe("explain_question", () => {
  it("gives the key and the solution, with the student's pick, and records the explanation", async () => {
    const { tools, seen } = deps();
    const out = await tools.explain_question.run({ question_id: ID, chose: "A" });
    expect(out).toContain("Correct answer: (B) 4");
    expect(out).toContain("So the sum is 4.");
    expect(out).toContain("The student chose (A) 3, which is wrong.");
    expect(seen.explained).toEqual([ID]);
  });

  it("stops at the day's free answers and points to the pass, giving nothing away", async () => {
    const { tools, seen } = deps({ spendReveal: async () => ({ kind: "limit", limit: 30 }) });
    const out = await tools.explain_question.run({ question_id: ID });
    expect(out).toMatch(/used today's 30 free answers/);
    expect(out).toContain("/pricing");
    expect(out).not.toContain("Correct answer");
    expect(seen.explained).toEqual([]);
  });

  it("at the limit, tells the chat window to show the pass offer and keeps the link out of V's words (2026-10-28)", async () => {
    const limits: number[] = [];
    const { tools, seen } = deps({ spendReveal: async () => ({ kind: "limit", limit: 20 }), onLimit: (n) => limits.push(n) });
    const out = await tools.explain_question.run({ question_id: ID });
    expect(limits).toEqual([20]);
    expect(out).toMatch(/used today's 20 free answers/);
    expect(out).toMatch(/shown to them under your reply/);
    expect(out).not.toContain("/pricing");
    expect(out).not.toContain("Correct answer");
    expect(seen.explained).toEqual([]);
  });

  // The card under the reply offers the cheapest pass that lifts the limit
  // (offerForNeed: the Practice Pass on www since 2026-11-03). V's words named
  // the Premium Pass above that card 66 times to 60 students (2026-11-30), so
  // V never names a pass here: the card or /pricing says which.
  it("never names a pass at the limit, with or without the card under the reply", async () => {
    const withCard = deps({ spendReveal: async () => ({ kind: "limit", limit: 10 }), onLimit: () => {} });
    const noCard = deps({ spendReveal: async () => ({ kind: "limit", limit: 10 }) });
    for (const out of [
      await withCard.tools.explain_question.run({ question_id: ID }),
      await noCard.tools.explain_question.run({ question_id: ID }),
    ]) {
      expect(out).not.toMatch(/premium|practice pass/i);
    }
  });

  it("with the day's facts, hands V the warmer note and still gives nothing away (2026-12-29)", async () => {
    const limit = { spendReveal: async () => ({ kind: "limit" as const, limit: 10 }), onLimit: () => {} };
    const facts = { opened: 10, top: { chapter: "Solid State", opened: 6 }, passLabel: "Practice Pass" };
    const out = await deps({ ...limit, loadLimitFacts: async () => facts }).tools.explain_question.run({ question_id: ID });
    expect(out).toContain("6 of them in Solid State");
    expect(out).not.toContain("Correct answer");
    // A failed read costs only the warmer words.
    const failed = await deps({ ...limit, loadLimitFacts: async () => Promise.reject(new Error("x")) }).tools.explain_question.run({ question_id: ID });
    expect(failed).toMatch(/used today's 10 free answers/);
  });

  it("does not report the limit on an explanation that went ahead", async () => {
    const limits: number[] = [];
    await deps({ onLimit: (n) => limits.push(n) }).tools.explain_question.run({ question_id: ID });
    expect(limits).toEqual([]);
  });

  it("asks a signed-out visitor to sign in, giving nothing away", async () => {
    const out = await deps({ spendReveal: null }).tools.explain_question.run({ question_id: ID });
    expect(out).toMatch(/signed out/i);
    expect(out).not.toContain("Correct answer");
  });

  it("names an E pick, the fifth option IMAT prints", async () => {
    const five: VQuestion = { ...Q, options: [...Q.options, { label: "E", text: "5", isCorrect: false }] };
    const out = await deps({ loadQuestion: async () => five }).tools.explain_question.run({ question_id: ID, chose: "e" });
    expect(out).toContain("The student chose (E) 5, which is wrong.");
  });

  it("ignores a pick that is not an option letter", async () => {
    expect(await deps().tools.explain_question.run({ question_id: ID, chose: "Z" })).not.toContain("The student chose");
  });

  // 2026-10-22 (owner): "lets not give 2nd qs ... just answer the asked qs and nothing else".
  // An explanation never brings a similar question; one comes only from similar_question, when asked.
  it("explains without attaching a similar question", async () => {
    const { tools, seen } = deps();
    const out = await tools.explain_question.run({ question_id: ID });
    expect(out).toContain("Correct answer: (B) 4");
    expect(seen.similar).toEqual([]);
    expect(out).not.toMatch(/similar/i);
  });
});

// 2026-11-08: on an Ask V tap the model passed the PREVIOUS tapped question's id (12 of 426 explanations in 30
// days, every one on a tap) and told a student "(B) is wrong, the answer is (A) 17%" about a question whose
// answer was (C) 4%. On a tap the server knows the question, so the tools read it and ignore the model's id.
describe("an Ask V tap pins the question", () => {
  const tapped = { id: ID, chose: "A", entered: null, skipped: false };

  it("explains the tapped question and the tapped pick, whatever id and pick the model passes", async () => {
    const { tools, seen } = deps({ tapped });
    const out = await tools.explain_question.run({ question_id: OTHER, chose: "B" });
    expect(out).toContain("Correct answer: (B) 4");
    expect(out).toContain("The student chose (A) 3, which is wrong.");
    expect(seen.explained).toEqual([ID]);
  });

  it("gives the hint of the tapped question", async () => {
    const out = await deps({ tapped }).tools.get_question.run({ question_id: OTHER });
    expect(out).toContain("What is 2 + 2?");
  });

  it("tells V its earlier replies were about other questions, so it leaves them alone", async () => {
    const out = await deps({ tapped }).tools.explain_question.run({ question_id: ID });
    expect(out).toMatch(/earlier replies were about other questions/i);
    expect(out).toMatch(/do not mention/i);
  });

  it("counts only the window's own tap messages as a tap", () => {
    const asked = { id: ID, chose: "A", entered: null, skipped: false };
    expect(tappedFrom(asked, "I picked (A). Explain this question.")).toEqual({ id: ID, chose: "A", entered: null });
    expect(tappedFrom(asked, "Explain this question.")).toEqual({ id: ID, chose: "A", entered: null });
    expect(tappedFrom(asked, "what about the one before?")).toBeNull();
    expect(tappedFrom(null, "Explain this question.")).toBeNull();
  });

  it("leaves a typed follow-up alone: the student may mean an earlier question", async () => {
    const { tools, seen } = deps({ loadQuestion: async (id) => ({ ...Q, id }) });
    await tools.explain_question.run({ question_id: OTHER });
    expect(seen.explained).toEqual([OTHER]);
  });
});

// 2026-11-11: a student tapped Ask V on a notes question (the integral of cos x from 0 to pi/2) 45 minutes after
// asking about a mock's trigonometry question; V called explain_question on the trigonometry question from its
// memory and explained that, "your pick (B)" and all. The 2026-11-08 pin covered bank taps only.
describe("an Ask V tap on a notes question pins it too", () => {
  it("refuses to look up any bank question, and points V back to the notes question", async () => {
    const { tools, seen } = deps({ notesTapped: true });
    for (const name of ["get_question", "explain_question", "similar_question"] as const) {
      const out = await tools[name].run({ question_id: ID, chose: "B" });
      expect(out).toMatch(/practice question in the notes/);
      expect(out).toMatch(/look up no other question/);
    }
    expect(seen.explained).toEqual([]);
    expect(seen.similar).toEqual([]);
  });

  it("is a notes tap only for the window's own Ask V message on a notes question", () => {
    expect(notesTappedFrom(true, "Explain this question.")).toBe(true);
    expect(notesTappedFrom(true, "Why you put tan")).toBe(false);
    expect(notesTappedFrom(false, "Explain this question.")).toBe(false);
  });
});

describe("similar_question", () => {
  it("hands a similar question to the chat window as a card, without its answer", async () => {
    const { tools, seen } = deps();
    const out = await tools.similar_question.run({ question_id: ID });
    expect(seen.similar).toEqual([OTHER]);
    expect(out).toMatch(/shown to the student as a card/i);
    expect(out).not.toMatch(/answer is/i);
    expect(out).toMatch(/do not describe it/i);
    expect(out).not.toMatch(/below/i);
  });

  it("says so when there is no other question to try", async () => {
    const { tools, seen } = deps({ loadSimilar: async () => null });
    expect(await tools.similar_question.run({ question_id: ID })).toMatch(/no other question/i);
    expect(seen.similar).toEqual([]);
  });
});

describe("find_question (pasted text)", () => {
  // 2026-10-19 check: a silent pick explained the WRONG question. The student confirms on a card instead.
  it("offers the best match as a card to confirm, and does not explain it yet", async () => {
    const { tools, seen } = deps();
    const out = await tools.find_question.run({ text: "what is 2+2" });
    expect(seen.matched).toEqual([ID]);
    expect(out).toMatch(/shown to the student as a card/i);
    expect(out).toMatch(/do not explain it yet/i);
  });

  it("says when nothing in the bank matches, and offers no card", async () => {
    const { tools, seen } = deps({ searchQuestions: async () => [] });
    expect(await tools.find_question.run({ text: "zzz" })).toMatch(/no question in the bank matched/i);
    expect(seen.matched).toEqual([]);
  });

  // 2026-11-08: "Ask them to open the question on the site" sent a student who had TYPED their own question
  // away with nothing, overriding rule 7's fallback. A typed question is taught through its topic instead.
  it("on no match, sends V to explain the topic, never to 'open the question on the site'", async () => {
    const out = await deps({ searchQuestions: async () => [] }).tools.find_question.run({ text: "zzz" });
    expect(out).toMatch(/explain_concept/);
    expect(out).not.toMatch(/open the question on the site/i);
  });

  // 2026-11-19: a question pasted from the notes page the student was on was looked for in the bank only.
  it("on a notes page, explains a question pasted from that page from the notes, with no bank search or card", async () => {
    let searched = false;
    const { tools, seen } = deps({
      findNotesPaste: async (text) => (text.includes("fair hearing") ? "QUESTION\nThe judge...\nANSWER: (b) just" : null),
      searchQuestions: async () => {
        searched = true;
        return [];
      },
    });
    const out = await tools.find_question.run({ text: "The judge promised both sides a fair hearing." });
    expect(out).toContain("ANSWER: (b) just");
    expect(out).toMatch(/explain it now/i);
    expect(searched).toBe(false);
    expect(seen.matched).toEqual([]);
  });

  it("on a notes page, still searches the bank when the paste is not one of the page's questions", async () => {
    const { tools, seen } = deps({ findNotesPaste: async () => null });
    const out = await tools.find_question.run({ text: "what is 2+2" });
    expect(seen.matched).toEqual([ID]);
    expect(out).toMatch(/shown to the student as a card/i);
  });
});

// 2026-10-23 (owner): V spotted "-1 listed twice" in a JEE solution and told only that student. A slip in
// OUR solution now reaches the team as a report; the student gets the correct working and one short line.
describe("report_solution_issue (a slip in our solution)", () => {
  function withReports(result: "filed" | "already" | "failed" = "filed") {
    const filed: { id: string; issue: string; kind: string }[] = [];
    const { tools } = deps({
      reportSolution: async (id, issue, kind) => {
        filed.push({ id, issue, kind });
        return result;
      },
    });
    return { tools, filed };
  }

  it("files the slip for the team and tells V to explain with the correct working, never doubting the answer", async () => {
    const { tools, filed } = withReports();
    const out = await tools.report_solution_issue.run({ question_id: ID, issue: "  The list has -1 twice; the second should be 1.  " });
    expect(filed).toEqual([{ id: ID, issue: "The list has -1 twice; the second should be 1.", kind: "solution" }]);
    expect(out).toMatch(/correct working/i);
    expect(out).toMatch(/at most one short line/i);
    expect(out).toMatch(/never say the answer is wrong/i);
  });

  it("gives V the same guidance when the slip was already reported or could not be saved", async () => {
    for (const r of ["already", "failed"] as const) {
      const out = await withReports(r).tools.report_solution_issue.run({ question_id: ID, issue: "Step 2 has a sign slip." });
      expect(out).toMatch(/at most one short line/i);
    }
  });

  it("files nothing for an unknown question or a missing description", async () => {
    const { tools, filed } = withReports();
    expect(await tools.report_solution_issue.run({ question_id: OTHER, issue: "x" })).toMatch(/not found/i);
    expect(await tools.report_solution_issue.run({ question_id: ID, issue: "   " })).toMatch(/say what is wrong/i);
    expect(await tools.report_solution_issue.run({ question_id: ID, issue: "y".repeat(501) })).toMatch(/say what is wrong/i);
    expect(filed).toEqual([]);
  });

  it("is not offered when reports cannot be filed", () => {
    expect(deps().tools.report_solution_issue).toBeUndefined();
  });
});

// 2026-12-21 (V chat review #4): V saw a stem and its solution disagree (a stray space read
// "f'(1) = 2g'(1) = 4" as "f'(1) = 2, g'(1) = 4"; a student's paper said n/sqrt2 where ours says n/2)
// and told only that student. Such a mismatch now reaches the team too, unless the solution's own
// opening note already explains it (a printed misprint such as JEE's a_18).
describe("report_solution_issue, kind mismatch (the question and its solution disagree)", () => {
  function withReports(result: "filed" | "already" | "failed" = "filed", solution = Q.solution) {
    const filed: { id: string; issue: string; kind: string }[] = [];
    const { tools } = deps({
      loadQuestion: async (id) => (id === ID ? { ...Q, solution } : null),
      reportSolution: async (id, issue, kind) => {
        filed.push({ id, issue, kind });
        return result;
      },
    });
    return { tools, filed };
  }
  const ISSUE = "The stem reads f'(1) = 2, g'(1) = 4; the solution uses f'(1) = 4, g'(1) = 2.";

  it("files a mismatch and tells V to explain from the solution, name the difference once, and never doubt the answer", async () => {
    const { tools, filed } = withReports();
    const out = await tools.report_solution_issue.run({ question_id: ID, issue: ISSUE, kind: "mismatch" });
    expect(filed).toEqual([{ id: ID, issue: ISSUE, kind: "mismatch" }]);
    expect(out).toMatch(/explain from the solution/i);
    expect(out).toMatch(/one short line/i);
    expect(out).toMatch(/never say the answer is wrong/i);
    expect(out).toMatch(/never say no option fits/i);
  });

  it("files nothing when the solution opens with a note, and points V at the note", async () => {
    for (const note of [
      "**Note:** As printed the answer is 259, which is not an option.\n\nFrom ...",
      "**Notice:** This question was cancelled.\n\n...",
      "[Textbook misprint: the book prints 2 for 3.] Working ...",
    ]) {
      const { tools, filed } = withReports("filed", note);
      const out = await tools.report_solution_issue.run({ question_id: ID, issue: ISSUE, kind: "mismatch" });
      expect(filed).toEqual([]);
      expect(out).toMatch(/note/i);
      expect(out).toMatch(/nothing was filed/i);
    }
  });

  it("still files a slip in a solution that opens with a note: the note is about the question, not the slip", async () => {
    const { tools, filed } = withReports("filed", "**Note:** As printed ...\n\nStep 2 ...");
    await tools.report_solution_issue.run({ question_id: ID, issue: "Step 2 has a sign slip." });
    expect(filed.map((f) => f.kind)).toEqual(["solution"]);
  });

  it("reads an unknown kind as a slip", async () => {
    const { tools, filed } = withReports();
    await tools.report_solution_issue.run({ question_id: ID, issue: "Step 2 has a sign slip.", kind: "other" });
    expect(filed.map((f) => f.kind)).toEqual(["solution"]);
  });
});

// Owner, 2026-11-16: "how many questions of this 2026 paper were repeated?" V could only give chapter shares.
describe("paper_repeats (a whole paper's repeats)", () => {
  it("reads the paper on the student's page and returns what it found", async () => {
    let calls = 0;
    const { tools } = deps({
      loadPaperRepeats: async () => {
        calls += 1;
        return "MH SSC Science I March 2026 has 40 questions. 9 were asked as the same question in another paper too: ...";
      },
    });
    const out = await tools.paper_repeats.run({});
    expect(calls).toBe(1);
    expect(out).toMatch(/^MH SSC Science I March 2026 has 40 questions\. 9 were asked/);
    expect(out).toMatch(/never say a question was not asked before/i);
  });

  it("is not offered where it cannot read a paper (V's test runner without it)", () => {
    expect(deps().tools.paper_repeats).toBeUndefined();
  });
});

describe("explain_question points to the Learn lesson (2026-11-22: Learn first wherever it teaches the idea)", () => {
  const LESSON = { href: "/learn/lesson/matrices/matrix-multiplication", title: "Multiplying matrices" };

  it("adds the lesson to V's text and hands its link to the window", async () => {
    const links: { href: string; title: string }[] = [];
    const out = await deps({ learnFor: async () => LESSON, onLearnLink: (l) => links.push(l) }).tools.explain_question.run({ question_id: ID, chose: "A" });
    expect(out).toContain("Learn lesson for this idea: /learn/lesson/matrices/matrix-multiplication (Multiplying matrices)");
    expect(out).toMatch(/one short line/i);
    expect(links).toEqual([LESSON]);
  });

  it("no Learn lesson, or a failed read: the explanation as before", async () => {
    for (const learnFor of [async () => null, async () => { throw new Error("down"); }]) {
      const out = await deps({ learnFor }).tools.explain_question.run({ question_id: ID });
      expect(out).not.toMatch(/Learn lesson/);
    }
  });

  it("never when the explanation was refused (signed out, or today's answers used)", async () => {
    let asked = 0;
    const learnFor = async () => {
      asked++;
      return LESSON;
    };
    await deps({ learnFor, spendReveal: null }).tools.explain_question.run({ question_id: ID });
    await deps({ learnFor, spendReveal: async () => ({ kind: "limit", limit: 10 }) }).tools.explain_question.run({ question_id: ID });
    expect(asked).toBe(0);
  });
});

// V reuses stored steps (owner 2026-12-23, #3): explain_question lists them while checks are on.
describe("explain_question with stored steps", () => {
  const SET = {
    steps: [
      { text: "Write the two numbers.", check: null },
      {
        text: "Add them: 2 + 2 = 4.",
        check: {
          kind: "calculation" as const,
          concept: null,
          conceptName: null,
          question: "What is 2 + 2?",
          options: [
            { text: "4", why: null },
            { text: "5", why: "One too many." },
            { text: "3", why: "One too few." },
          ],
          right: 0,
        },
      },
      { text: "The answer is (B).", check: null },
    ],
  };
  it("adds the steps and the stored checks, and hands the set to the route", async () => {
    const got: string[] = [];
    const { tools } = deps({
      loadQuestion: async (id) => (id === ID ? { ...Q, exam: "CBSE Class 12", subject: "Mathematics" } : null),
      loadSteps: async () => SET,
      onSteps: (id) => got.push(id),
    });
    const out = await tools.explain_question.run({ question_id: ID });
    expect(out).toContain("Stored steps");
    expect(out).toContain("2. Add them: 2 + 2 = 4.");
    expect(out).toContain('[1] before step 2: "What is 2 + 2?" (answer: 4)');
    expect(out).toContain("Check after N: stored K");
    expect(got).toEqual([ID]);
  });
  it("says nothing of steps when none are stored or the tool has no step source", async () => {
    expect(await deps({ loadSteps: async () => null }).tools.explain_question.run({ question_id: ID })).not.toContain("Stored steps");
    expect(await deps().tools.explain_question.run({ question_id: ID })).not.toContain("Stored steps");
    // NDA English has no sets: the steps are not even read.
    let reads = 0;
    const nda = deps({
      loadQuestion: async (id) => (id === ID ? { ...Q, exam: "NDA", subject: "English" } : null),
      loadSteps: async () => (reads++, SET),
    });
    expect(await nda.tools.explain_question.run({ question_id: ID })).not.toContain("Stored steps");
    expect(reads).toBe(0);
  });
});
