/**
 * "Write it for the board" (owner, 2026-11-24): under V's explanation of a
 * written board question, the answer a student should write in the exam,
 * sized to the question's printed marks. It is written once from our own
 * solution and stored, so every later student gets the same text, with no AI
 * call; an edited solution makes it stale and it is written again.
 *
 * Why: a Maharashtra HSC student asked V "How to wrote answer for board" and
 * then "Give the topper answer" before V wrote one, and others asked for "CBSE
 * marking scheme" answers. V's explanation is half the solution's length by
 * design (it teaches); the exam answer is a different thing.
 */
import { describe, it, expect, vi } from "vitest";
import {
  BOARD_ANSWER_MAX,
  boardAnswerEligible,
  boardAnswerLines,
  boardAnswerPrompt,
  boardMarksOf,
  cleanBoardAnswer,
  isBoardAnswerAsk,
  isFresh,
  parseBoardAnswerRequest,
  serveBoardAnswer,
  solutionHash,
  type BoardFacts,
  type ServeDeps,
} from "@/lib/chat/boardAnswer";
import { historyTurns, type ConversationRow } from "@/lib/chat/conversation";
import type { PaperMark } from "@/lib/chat/questionExtras";

const ID = "11111111-1111-4111-8111-111111111111";

const FACTS: BoardFacts = {
  id: ID,
  text: "Prove that any vector \\(\\bar{r}\\) can be uniquely expressed as \\(x\\bar{a} + y\\bar{b} + z\\bar{c}\\).",
  context: null,
  solution: "Part 1. Take O as origin...\n\nPart 2. Suppose two ways...\n\nCheck on a case where the answer is already known.",
  hasFigure: false,
  format: "subjective",
  kind: "pyq",
  examName: "Maharashtra HSC Class 12",
  subject: "Mathematics",
  chapter: "Vectors",
  marks: 4,
};

describe("isBoardAnswerAsk: what students typed", () => {
  it.each([
    "Give the topper answer",
    "How to wrote answer for board",
    "CBSE marking scheme pr",
    "Answer do CBSE marking scheme pr",
    "Kitna answer likhna hai",
    "Write it for the board.",
    "board answer please",
    "how should I write this in the exam",
  ])("asks for the board answer: %s", (m) => {
    expect(isBoardAnswerAsk(m)).toBe(true);
  });

  it.each([
    "Explain this question.",
    "which board is better for me",
    "I didn't understand step 2. Please explain it more simply.",
    "Show me the solution",
    "what is a board exam",
  ])("does not: %s", (m) => {
    expect(isBoardAnswerAsk(m)).toBe(false);
  });
});

describe("boardMarksOf", () => {
  const paper = (year: number, marks: number | null, partOf: PaperMark["partOf"] = null): PaperMark => ({
    paperTitle: `Paper ${year}`,
    year,
    printedNumber: "29",
    marks,
    partOf,
  });

  it("takes the newest paper that prints the question's own marks", () => {
    expect(boardMarksOf([paper(2024, 3), paper(2026, 4)])).toBe(4);
  });

  it("skips a part: its marks sit on the whole question and the paper does not split them", () => {
    expect(boardMarksOf([paper(2026, null, { printedNumber: "3", marks: 6 })])).toBeNull();
    expect(boardMarksOf([paper(2026, null, { printedNumber: "3", marks: 6 }), paper(2023, 2)])).toBe(2);
  });

  it("is null with no paper", () => {
    expect(boardMarksOf([])).toBeNull();
  });
});

describe("boardAnswerEligible", () => {
  it("a written past-paper question with printed marks, on an English board", () => {
    expect(boardAnswerEligible(FACTS)).toBe(true);
    expect(boardAnswerEligible({ ...FACTS, examName: "CBSE Class 12" })).toBe(true);
  });

  it("not an MCQ, a numeric, a textbook exercise, or a question with no marks", () => {
    expect(boardAnswerEligible({ ...FACTS, format: "mcq" })).toBe(false);
    expect(boardAnswerEligible({ ...FACTS, format: "numeric" })).toBe(false);
    expect(boardAnswerEligible({ ...FACTS, kind: "practice" })).toBe(false);
    expect(boardAnswerEligible({ ...FACTS, marks: null })).toBe(false);
  });

  it("not with no solution to write it from", () => {
    expect(boardAnswerEligible({ ...FACTS, solution: null })).toBe(false);
    expect(boardAnswerEligible({ ...FACTS, solution: "  " })).toBe(false);
  });

  it("not UP Board: its students read in Hindi, and the answer is English (owner, 2026-11-24)", () => {
    expect(boardAnswerEligible({ ...FACTS, examName: "UP Board Class 12" })).toBe(false);
    expect(boardAnswerEligible({ ...FACTS, examName: "UP Board Class 10" })).toBe(false);
  });
});

describe("the stored answer goes stale when the solution changes", () => {
  it("hashes the solution", () => {
    expect(solutionHash("a")).toMatch(/^[0-9a-f]{64}$/);
    expect(solutionHash("a")).toBe(solutionHash("a"));
    expect(solutionHash("a")).not.toBe(solutionHash("b"));
  });

  it("is fresh only against the solution it was written from", () => {
    const stored = { answer: "x".repeat(40), marks: 4, solutionHash: solutionHash("old") };
    expect(isFresh(stored, "old")).toBe(true);
    expect(isFresh(stored, "new")).toBe(false);
  });
});

describe("boardAnswerPrompt", () => {
  it("gives the model the question, its marks and our solution, and asks for the exam answer alone", () => {
    const { system, user } = boardAnswerPrompt(FACTS);
    expect(user).toContain(FACTS.text);
    expect(user).toContain(FACTS.solution);
    expect(user).toContain("4 marks");
    expect(system).toMatch(/never add a step/i);
    expect(system).toMatch(/never change its final answer/i);
    expect(system).toMatch(/checks?/i);
    expect(system).toMatch(/no markdown/i);
  });

  it("carries the passage, and says when there is a figure it cannot see", () => {
    const { user } = boardAnswerPrompt({ ...FACTS, context: "Read the passage.", hasFigure: true });
    expect(user).toContain("Read the passage.");
    expect(user).toMatch(/figure you cannot see/i);
  });
});

describe("cleanBoardAnswer", () => {
  const body = "Given: a, b, c are non-coplanar.\nTo prove: r = xa + yb + zc uniquely.\nProof\n1. Take O as origin.";

  it("keeps a plain answer as it is, trimmed", () => {
    expect(cleanBoardAnswer(`  ${body}\n`)).toBe(body);
  });

  it("drops an opening line the student should not copy", () => {
    expect(cleanBoardAnswer(`Here is the board answer:\n\n${body}`)).toBe(body);
  });

  it("drops markdown bold and heading marks, which the chat cannot draw", () => {
    expect(cleanBoardAnswer(`**Given:** a, b, c are non-coplanar.\n## Proof\n1. Take O as origin and ${"x".repeat(20)}`)).toBe(
      `Given: a, b, c are non-coplanar.\nProof\n1. Take O as origin and ${"x".repeat(20)}`
    );
  });

  it("refuses an empty, a too-short or a too-long answer", () => {
    expect(cleanBoardAnswer("")).toBeNull();
    expect(cleanBoardAnswer("Hence proved.")).toBeNull();
    expect(cleanBoardAnswer("1. ".concat("x".repeat(BOARD_ANSWER_MAX)))).toBeNull();
  });
});

describe("boardAnswerLines: how the card draws it", () => {
  it("bolds the exam headings and keeps every other line as written", () => {
    expect(
      boardAnswerLines("Given: a and b.\nTo prove: c.\nProof\nPart 1: Existence\n1. Take O.\nHence proved.\nFigure: draw the parallelepiped.")
    ).toEqual([
      { text: "Given: a and b.", kind: "label" },
      { text: "To prove: c.", kind: "label" },
      { text: "Proof", kind: "heading" },
      { text: "Part 1: Existence", kind: "heading" },
      { text: "1. Take O.", kind: "line" },
      { text: "Hence proved.", kind: "line" },
      { text: "Figure: draw the parallelepiped.", kind: "figure" },
    ]);
  });

  it("drops blank lines", () => {
    expect(boardAnswerLines("1. a\n\n\n2. b")).toEqual([
      { text: "1. a", kind: "line" },
      { text: "2. b", kind: "line" },
    ]);
  });
});

describe("parseBoardAnswerRequest", () => {
  it("takes a question id and the conversation", () => {
    expect(parseBoardAnswerRequest({ questionId: ID, conversationId: "c", pagePath: "/board" })).toEqual({
      questionId: ID,
      conversationId: "c",
      pagePath: "/board",
    });
  });

  it("refuses a malformed id", () => {
    expect(parseBoardAnswerRequest({ questionId: "drop table" })).toBeNull();
    expect(parseBoardAnswerRequest(null)).toBeNull();
  });
});

describe("serveBoardAnswer", () => {
  const ANSWER = "Given: a, b, c are non-coplanar.\nProof\n1. Take O as origin.\nHence proved.";
  const deps = (over: Partial<ServeDeps> = {}): ServeDeps => ({
    loadFacts: async (id) => (id === ID ? FACTS : null),
    readStored: async () => null,
    canGenerate: async () => true,
    generate: async () => ({ ok: true, text: ANSWER, model: "claude-opus-5-5", tokensIn: 900, tokensOut: 400 }),
    save: async () => {},
    ...over,
  });

  it("serves the stored answer as it is, with no AI call, while the solution is unchanged", async () => {
    const generate = vi.fn();
    const stored = { answer: "Stored answer, word for word.", marks: 4, solutionHash: solutionHash(FACTS.solution!) };
    const r = await serveBoardAnswer(ID, deps({ readStored: async () => stored, generate }));
    expect(r).toEqual({ kind: "ok", answer: stored.answer, marks: 4, generated: false });
    expect(generate).not.toHaveBeenCalled();
  });

  it("writes and saves it the first time, against the solution it was written from", async () => {
    const save = vi.fn(async () => {});
    const r = await serveBoardAnswer(ID, deps({ save }));
    expect(r).toEqual({ kind: "ok", answer: ANSWER, marks: 4, generated: true });
    expect(save).toHaveBeenCalledWith({
      questionId: ID,
      answer: ANSWER,
      marks: 4,
      solutionHash: solutionHash(FACTS.solution!),
      model: "claude-opus-5-5",
      tokensIn: 900,
      tokensOut: 400,
    });
  });

  it("writes it again when the solution was edited after it was stored", async () => {
    const stale = { answer: "Old answer from the old solution.", marks: 4, solutionHash: solutionHash("old solution") };
    const r = await serveBoardAnswer(ID, deps({ readStored: async () => stale }));
    expect(r).toMatchObject({ kind: "ok", answer: ANSWER, generated: true });
  });

  it("says it is unavailable when it may not write one (AI off or the day's cap reached)", async () => {
    const generate = vi.fn();
    expect(await serveBoardAnswer(ID, deps({ canGenerate: async () => false, generate }))).toEqual({ kind: "unavailable" });
    expect(generate).not.toHaveBeenCalled();
  });

  it("saves nothing when the model fails or writes something unusable", async () => {
    const save = vi.fn(async () => {});
    expect(await serveBoardAnswer(ID, deps({ generate: async () => ({ ok: false, error: "500" }), save }))).toEqual({ kind: "unavailable" });
    expect(await serveBoardAnswer(ID, deps({ generate: async () => ({ ok: true, text: "ok", model: "m", tokensIn: 1, tokensOut: 1 }), save }))).toEqual({
      kind: "unavailable",
    });
    expect(save).not.toHaveBeenCalled();
  });

  it("refuses a question that is not a written board question, and an unknown one", async () => {
    expect(await serveBoardAnswer(ID, deps({ loadFacts: async () => ({ ...FACTS, format: "mcq" }) }))).toEqual({ kind: "not_board" });
    expect(await serveBoardAnswer("22222222-2222-4222-8222-222222222222", deps())).toEqual({ kind: "not_found" });
  });

  it("still serves the answer when saving it fails: the student should not lose it", async () => {
    const r = await serveBoardAnswer(ID, deps({ save: async () => { throw new Error("db down"); } }));
    expect(r).toMatchObject({ kind: "ok", answer: ANSWER, generated: true });
  });
});

describe("a reloaded chat shows the board answer as a board answer", () => {
  it("a 'board' reply comes back with its id and thumbs, marked as a board answer", () => {
    const row: ConversationRow = {
      id: "r2",
      eventType: "typed_question",
      questionId: null,
      createdAt: "2026-11-24T14:21:00Z",
      message: "Write it for the board.",
      reply: "Given: a.\nProof\n1. b.",
      replySource: "board",
      replyLinks: null,
      feedback: -1,
      conversationId: "c1",
      pagePath: null,
      signedIn: true,
      askedQuestionId: ID,
    };
    expect(historyTurns([row])[1]).toEqual({ role: "assistant", text: row.reply, id: "r2", source: "board", feedback: -1 });
  });
});
