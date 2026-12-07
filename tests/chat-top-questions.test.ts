/**
 * V shows a chapter's Top 10 one question at a time (owner, 2026-12-07). 38 of
 * 3,967 typed messages asked for "imp questions", "most repeated" or "top 10";
 * V answered every one with a link, and one student could not find the page.
 * The tool finds the chapter, the server reads the plan's own Top 10 (V never
 * picks the questions), and the card shows them in the chat.
 * Pure core src/lib/chat/topQuestions.ts.
 */
import { describe, it, expect, vi } from "vitest";
import { topQuestionsTool, topStepLine, topClosingLine, askedCount, parseTopCard, type TopQuestionsSummary } from "@/lib/chat/topQuestions";
import type { ChapterSearchRow } from "@/lib/chat/chapterSearch";

const row = (examName: string, chapterName: string, chapterId?: string): ChapterSearchRow => ({
  examSlug: examName.toLowerCase().replace(/\s+/g, "-"),
  examName,
  subjectSlug: "chemistry",
  subjectName: "Chemistry",
  chapterSlug: chapterName.toLowerCase().replace(/\s+/g, "-"),
  chapterName,
  questionCount: 45,
  practiceOnly: false,
  ...(chapterId ? { chapterId } : {}),
});

const ROWS = [
  row("Maharashtra HSC Class 12", "Electrochemistry", "ch-mh"),
  row("CBSE Class 12", "Electrochemistry", "ch-cbse"),
  row("CBSE Class 10", "Nationalism in India", "ch-ss"),
];

const SUMMARY: TopQuestionsSummary = {
  chapterId: "ch-mh",
  chapterName: "Electrochemistry",
  examName: "Maharashtra HSC Class 12",
  planTitle: "HSC 12 Chemistry",
  count: 10,
  firstLabel: "Faraday's laws: charge, current, time, moles or mass deposited",
  firstAsked: "This type asked 7 times",
};

function deps(over: Partial<Parameters<typeof topQuestionsTool>[0]> = {}) {
  const onTop = vi.fn();
  const onPaths = vi.fn();
  const loadTop = vi.fn(async (id: string) => (id === "ch-mh" ? SUMMARY : null));
  return {
    d: { loadChapters: async () => ROWS, page: null, loadTop, onTop, onPaths, ...over },
    onTop,
    onPaths,
    loadTop,
  };
}

const run = (d: Parameters<typeof topQuestionsTool>[0], input: unknown) => topQuestionsTool(d).run(input);

describe("top_questions: the tool", () => {
  it("is offered under one stable name, with chapter and exam inputs", () => {
    const t = topQuestionsTool(deps().d);
    expect(t.name).toBe("top_questions");
    expect(t.description).toMatch(/important|most asked|repeated/i);
    expect(Object.keys((t.input_schema as { properties: object }).properties).sort()).toEqual(["chapter", "exam"]);
  });

  it("shows the card for a chapter with a Top 10, and tells V not to list or answer the questions", async () => {
    const { d, onTop } = deps();
    const text = await run(d, { chapter: "electrochemistry", exam: "MH HSC 12" });
    expect(onTop).toHaveBeenCalledWith({ chapterId: "ch-mh" });
    expect(text).toMatch(/card/);
    expect(text).toMatch(/10 questions/);
    expect(text).toMatch(/Faraday's laws/);
    expect(text).toMatch(/do not list/i);
    expect(text).toMatch(/do not answer/i);
    // The card sits under V's reply: V said "the card above" before this was written in.
    expect(text).toMatch(/below your reply/i);
    expect(text).not.toMatch(/card above/i);
  });

  it("uses the chapter of the page the student is on when they say 'this chapter'", async () => {
    const { d, onTop } = deps({ page: { examName: "Maharashtra HSC Class 12", chapterName: "Electrochemistry", chapterId: "ch-mh" } });
    await run(d, {});
    expect(onTop).toHaveBeenCalledWith({ chapterId: "ch-mh" });
  });

  it("asks which chapter when none is named and the page has none", async () => {
    const { d, onTop } = deps();
    const text = await run(d, {});
    expect(onTop).not.toHaveBeenCalled();
    expect(text).toMatch(/which chapter/i);
  });

  it("asks which exam when the chapter is in several and none is known", async () => {
    const { d, onTop } = deps();
    const text = await run(d, { chapter: "electrochemistry" });
    expect(onTop).not.toHaveBeenCalled();
    expect(text).toMatch(/Maharashtra HSC Class 12/);
    expect(text).toMatch(/CBSE Class 12/);
    expect(text).toMatch(/which exam/i);
  });

  it("takes the exam from the page when the student names none", async () => {
    const { d, onTop } = deps({ page: { examName: "Maharashtra HSC Class 12" } });
    await run(d, { chapter: "electrochemistry" });
    expect(onTop).toHaveBeenCalledWith({ chapterId: "ch-mh" });
  });

  it("without a Top 10 list, links the chapter's questions and shows no card", async () => {
    const { d, onTop, onPaths } = deps();
    const text = await run(d, { chapter: "nationalism in india", exam: "CBSE Class 10" });
    expect(onTop).not.toHaveBeenCalled();
    expect(text).toMatch(/no Top 10/i);
    expect(onPaths).toHaveBeenCalled();
    const path = onPaths.mock.calls[0][0][0] as string;
    expect(text).toContain(path);
  });

  it("says so when no chapter matches", async () => {
    const { d, onTop } = deps();
    const text = await run(d, { chapter: "zzzz qqqq" });
    expect(onTop).not.toHaveBeenCalled();
    expect(text).toMatch(/no chapter matched/i);
  });

  it("a failed read is a plain 'cannot show it now', never a made-up list", async () => {
    const { d, onTop } = deps({ loadTop: vi.fn(async () => Promise.reject(new Error("db down"))) });
    vi.spyOn(console, "error").mockImplementation(() => {});
    const text = await run(d, { chapter: "electrochemistry", exam: "MH HSC 12" });
    expect(onTop).not.toHaveBeenCalled();
    expect(text).toMatch(/could not be read/i);
  });
});

describe("topStepLine: V's line before question n", () => {
  it("names the kind of question and how often it was asked", () => {
    expect(
      topStepLine(2, 10, {
        label: "Cell or electrode potential, including the Nernst equation",
        note: "This type asked 4 times: Feb 2020, Mar 2022, Jul 2024, Feb 2026. This one: Feb 2026",
      })
    ).toBe("Number 2 of 10: Cell or electrode potential, including the Nernst equation. This type asked 4 times.");
  });

  it("a repeat says how often the same question was asked", () => {
    expect(topStepLine(4, 10, { label: "Labelled diagram of a lead accumulator", note: "Asked 3 times: Mar 2018, Feb 2025, Feb 2026" })).toBe(
      "Number 4 of 10: Labelled diagram of a lead accumulator. Asked 3 times."
    );
  });

  it("without a group label it gives the count alone", () => {
    expect(topStepLine(9, 10, { label: null, note: "Asked 2 times: Mar 2018, Feb 2026" })).toBe("Number 9 of 10: asked 2 times.");
  });

  it("a question asked once says so, with nothing invented", () => {
    expect(topStepLine(10, 10, { label: null, note: "Asked once: Mar 2019" })).toBe("Number 10 of 10: asked once, in Mar 2019.");
  });

  it("asked once but of a type asked more often says both", () => {
    expect(topStepLine(5, 10, { label: "Faraday's laws.", note: "Asked once: 2018 (same type asked 2 times)" })).toBe(
      "Number 5 of 10: Faraday's laws. Asked once, in 2018. This type asked 2 times."
    );
  });

  it("drops the starred-years footnote of a repeat", () => {
    expect(
      topStepLine(1, 10, { label: null, note: "Asked 2 times: 1 Jul 2024 S1*, 18 Nov 2025 S1 (* = numbers or wording changed that year)" })
    ).toBe("Number 1 of 10: asked 2 times.");
  });

  it("an empty note leaves just the number", () => {
    expect(topStepLine(3, 7, { label: null, note: "" })).toBe("Number 3 of 7.");
  });
});

describe("topClosingLine", () => {
  it("names the chapter and points at Review later's queue, with no counts it cannot know", () => {
    const line = topClosingLine(10, "Electrochemistry");
    expect(line).toMatch(/all 10/);
    expect(line).toMatch(/Electrochemistry/);
    expect(line).toMatch(/Fix your mistakes/);
  });

  it("says 'all 7' for a chapter with fewer than 10", () => {
    expect(topClosingLine(7, "Gravitation")).toMatch(/all 7/);
  });
});

describe("askedCount: the list's 'N×' badge", () => {
  it("reads a type's count", () => {
    expect(askedCount("This type asked 7 times: Mar 2016, Mar 2017. This one: Feb 2025")).toBe(7);
  });
  it("reads a repeat's count", () => {
    expect(askedCount("Asked 3 times: Mar 2018, Feb 2025, Feb 2026")).toBe(3);
  });
  it("a question asked once but of a bigger type counts the type", () => {
    expect(askedCount("Asked once: 2018 (same type asked 2 times)")).toBe(2);
  });
  it("a question asked once is 1", () => {
    expect(askedCount("Asked once: Mar 2019")).toBe(1);
  });
  it("is null for a note it cannot read", () => {
    expect(askedCount("")).toBeNull();
  });
});

describe("parseTopCard: the reply's card field, as the chat window reads it", () => {
  const id = "0b9d6f1e-2c3a-4b5d-8e7f-1a2b3c4d5e6f";
  it("keeps a chapter id", () => {
    expect(parseTopCard({ chapterId: id })).toEqual({ chapterId: id });
  });
  it("drops anything else", () => {
    expect(parseTopCard(undefined)).toBeUndefined();
    expect(parseTopCard({ chapterId: "not-a-uuid" })).toBeUndefined();
    expect(parseTopCard("x")).toBeUndefined();
  });
});
