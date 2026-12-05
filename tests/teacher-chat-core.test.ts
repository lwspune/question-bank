/**
 * The teacher chat's pure core (TEACHER_SITE_SPEC.md Phase 3): the request it
 * accepts, the picker that chooses real questions (the model never names an
 * id), the tool inputs it accepts, and the lines the model and teacher read.
 */
import { describe, it, expect } from "vitest";
import {
  applyRemove,
  describePaper,
  parseAddInput,
  parseChatRequest,
  parseRemoveInput,
  pickQuestions,
  snippetOf,
  summariseAdded,
  type Candidate,
} from "@/lib/teacher/chat/core";

const U = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

describe("parseChatRequest", () => {
  it("accepts a message, a conversation id, the paper and the picked exam", () => {
    const r = parseChatRequest({
      message: "  20 trig questions  ",
      conversationId: U(1),
      paperIds: [U(2), U(3), U(2)],
      examId: U(9),
    });
    expect(r).toEqual({
      ok: true,
      value: { message: "20 trig questions", conversationId: U(1), paperIds: [U(2), U(3)], examId: U(9) },
    });
  });

  it("refuses an empty or over-long message, a bad conversation id, or a paper over 200", () => {
    expect(parseChatRequest({ message: " ", conversationId: U(1), paperIds: [] }).ok).toBe(false);
    expect(parseChatRequest({ message: "x".repeat(1001), conversationId: U(1), paperIds: [] }).ok).toBe(false);
    expect(parseChatRequest({ message: "hi", conversationId: "nope", paperIds: [] }).ok).toBe(false);
    const big = Array.from({ length: 201 }, (_, i) => U(i + 10));
    expect(parseChatRequest({ message: "hi", conversationId: U(1), paperIds: big }).ok).toBe(false);
  });

  it("drops paper entries that are not question ids, and a bad exam id", () => {
    const r = parseChatRequest({ message: "hi", conversationId: U(1), paperIds: [U(2), "x", 5], examId: "nope" });
    expect(r).toEqual({ ok: true, value: { message: "hi", conversationId: U(1), paperIds: [U(2)], examId: null } });
  });
});

function cands(chapter: string, years: number[], diff: Candidate["difficulty"] = "MODERATE", start = 100): Candidate[] {
  return years.map((y, i) => ({ id: U(start + i), chapterId: chapter, year: y, difficulty: diff }));
}

describe("pickQuestions", () => {
  it("spreads a pick evenly across chapters", () => {
    const pool = [...cands("A", [2018, 2019, 2020, 2021, 2022, 2023], "MODERATE", 100), ...cands("B", [2018, 2019, 2020, 2021], "MODERATE", 200)];
    const ids = pickQuestions(pool, 6, { exclude: new Set(), seed: "s" });
    expect(ids).toHaveLength(6);
    const fromA = ids.filter((id) => pool.find((c) => c.id === id)!.chapterId === "A").length;
    expect(fromA).toBe(3);
  });

  it("spreads a chapter's pick across years before repeating one", () => {
    const pool = cands("A", [2018, 2018, 2018, 2019, 2020, 2021]);
    const ids = pickQuestions(pool, 4, { exclude: new Set(), seed: "s" });
    const years = ids.map((id) => pool.find((c) => c.id === id)!.year);
    expect(new Set(years).size).toBe(4);
  });

  it("never picks a question already in the paper, and gives what exists when fewer match", () => {
    const pool = cands("A", [2018, 2019, 2020]);
    const ids = pickQuestions(pool, 10, { exclude: new Set([pool[0].id]), seed: "s" });
    expect(ids.sort()).toEqual([pool[1].id, pool[2].id].sort());
  });

  it("gives the same pick for the same seed and a different order for another", () => {
    const pool = cands("A", Array.from({ length: 30 }, (_, i) => 1990 + i));
    const a = pickQuestions(pool, 5, { exclude: new Set(), seed: "one" });
    expect(pickQuestions(pool, 5, { exclude: new Set(), seed: "one" })).toEqual(a);
    expect(pickQuestions(pool, 5, { exclude: new Set(), seed: "two" })).not.toEqual(a);
  });
});

describe("parseAddInput", () => {
  const refs = new Set(["C1", "C2"]);

  it("accepts chapter refs, a count and filters", () => {
    const r = parseAddInput(
      { chapters: ["c1", "C2", "C9"], count: 12, difficulty: ["hard"], year_from: 2018, year_to: 2024, kind: "pyq", topics: ["Heights"] },
      { refs, room: 200 }
    );
    expect(r).toEqual({
      ok: true,
      value: {
        chapters: ["C1", "C2"],
        topics: ["Heights"],
        count: 12,
        difficulties: ["HARD"],
        yearFrom: 2018,
        yearTo: 2024,
        kind: "pyq",
        format: "all",
      },
    });
  });

  it("defaults to past-year questions of any format and difficulty", () => {
    const r = parseAddInput({ chapters: ["C1"], count: 5 }, { refs, room: 200 });
    expect(r.ok && r.value).toMatchObject({ kind: "pyq", format: "all", difficulties: [], yearFrom: null, yearTo: null });
  });

  it("caps the count at 50 and at the room left in the paper", () => {
    const a = parseAddInput({ chapters: ["C1"], count: 500 }, { refs, room: 200 });
    expect(a.ok && a.value.count).toBe(50);
    const b = parseAddInput({ chapters: ["C1"], count: 30 }, { refs, room: 7 });
    expect(b.ok && b.value.count).toBe(7);
  });

  it("explains a refusal in words the model can act on", () => {
    const none = parseAddInput({ chapters: ["C7"], count: 5 }, { refs, room: 200 });
    expect(none).toEqual({ ok: false, message: expect.stringMatching(/find_chapters/) });
    const full = parseAddInput({ chapters: ["C1"], count: 5 }, { refs, room: 0 });
    expect(full).toEqual({ ok: false, message: expect.stringMatching(/200/) });
  });
});

describe("parseRemoveInput + applyRemove", () => {
  const paper = [U(1), U(2), U(3), U(4)];

  it("removes by 1-based position, ignoring positions outside the paper", () => {
    const r = parseRemoveInput({ positions: [2, 4, 9, 0, 2] }, paper.length);
    expect(r).toEqual({ ok: true, value: { all: false, positions: [2, 4] } });
    if (r.ok) expect(applyRemove(paper, r.value)).toEqual([U(1), U(3)]);
  });

  it("empties the paper on all", () => {
    const r = parseRemoveInput({ all: true }, paper.length);
    if (!r.ok) throw new Error("refused");
    expect(applyRemove(paper, r.value)).toEqual([]);
  });

  it("refuses a call naming nothing to remove", () => {
    expect(parseRemoveInput({ positions: [9] }, paper.length).ok).toBe(false);
  });
});

describe("describePaper + summariseAdded", () => {
  const rows = [
    { id: U(1), chapter: "Trigonometry", year: 2019, difficulty: "HARD" as const },
    { id: U(2), chapter: "Trigonometry", year: null, difficulty: "EASY" as const },
    { id: U(3), chapter: "Matrices", year: 2021, difficulty: "MODERATE" as const },
  ];

  it("numbers the paper for the model", () => {
    expect(describePaper(rows)).toBe(
      ["The paper now has 3 questions:", "1. Trigonometry, 2019, hard", "2. Trigonometry, easy", "3. Matrices, 2021, moderate"].join("\n")
    );
    expect(describePaper([])).toBe("The paper is empty.");
  });

  it("sums up what was added by chapter, years and difficulty", () => {
    expect(summariseAdded(rows, { asked: 5, paperSize: 9 })).toBe(
      "Added 3 of the 5 asked for (only 3 matched): Trigonometry 2, Matrices 1. Years 2019-2021. 1 hard, 1 moderate, 1 easy. The paper now has 9 questions."
    );
    expect(summariseAdded([], { asked: 5, paperSize: 4 })).toMatch(/^No questions matched/);
  });
});

describe("snippetOf", () => {
  const count = (s: string, needle: string) => s.split(needle).length - 1;

  it("keeps short text whole, on one line, math and all", () => {
    expect(snippetOf("What is\n\\(x^2\\) when  x = 3?")).toBe("What is \\(x^2\\) when x = 3?");
  });

  it("cuts a long question at a word, never inside a formula", () => {
    const text = `${"word ".repeat(25)}\\(\\frac{a}{b} + \\frac{c}{d}\\) and more words after it`;
    const out = snippetOf(text);
    expect(out.endsWith("…")).toBe(true);
    expect(count(out, "\\(")).toBe(count(out, "\\)"));
    expect(out.length).toBeLessThanOrEqual(141);
  });

  it("turns a table's pipes into spaces", () => {
    expect(snippetOf("| a | b |\n|---|---|\n| 1 | 2 |")).not.toMatch(/\|/);
  });
});

