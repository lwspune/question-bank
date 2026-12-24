/**
 * The question page's Next question button (2026-12-24, owner: "plan
 * try-before-answer and next question button"). Spec for
 * lib/questionPages/nextQuestion.
 */
import { describe, it, expect } from "vitest";
import { nextQuestion, type NextCandidate } from "@/lib/questionPages/nextQuestion";

const row = (id: string, subtopic: string | null, year: number | null): NextCandidate => ({ id, subtopic_id: subtopic, pyq_year: year });

describe("nextQuestion", () => {
  // Two topics; within a topic newest first, then by id.
  const chapter = [
    row("a1", "t1", 2024),
    row("a2", "t1", 2026),
    row("a3", "t1", 2025),
    row("b1", "t2", 2026),
    row("b2", "t2", 2023),
  ];

  it("goes to the next question of the same topic, newest first", () => {
    expect(nextQuestion(chapter, "a2", new Set())).toEqual({ id: "a3", sameTopic: true });
    expect(nextQuestion(chapter, "a3", new Set())).toEqual({ id: "a1", sameTopic: true });
  });

  it("moves on to the next topic after a topic's last question", () => {
    expect(nextQuestion(chapter, "a1", new Set())).toEqual({ id: "b1", sameTopic: false });
  });

  it("wraps from the chapter's last question to its first, so a run never dead-ends", () => {
    expect(nextQuestion(chapter, "b2", new Set())).toEqual({ id: "a2", sameTopic: false });
  });

  it("never loops between two pages: following Next visits every question once", () => {
    const seen = new Set<string>();
    let at = "b1";
    for (let i = 0; i < chapter.length; i++) {
      seen.add(at);
      at = nextQuestion(chapter, at, new Set())!.id;
    }
    expect(seen.size).toBe(chapter.length);
    expect(at).toBe("b1");
  });

  it("skips copies of the same question from other papers", () => {
    expect(nextQuestion(chapter, "a2", new Set(["a3"]))).toEqual({ id: "a1", sameTopic: true });
  });

  it("does not depend on the order the rows arrive in", () => {
    const shuffled = [chapter[3], chapter[0], chapter[4], chapter[2], chapter[1]];
    expect(nextQuestion(shuffled, "a2", new Set())).toEqual({ id: "a3", sameTopic: true });
  });

  it("puts questions with no topic after the rest, and no year after dated ones", () => {
    const rows = [row("x", null, 2026), row("y", "t1", null), row("z", "t1", 2020)];
    expect(nextQuestion(rows, "z", new Set())).toEqual({ id: "y", sameTopic: true });
    expect(nextQuestion(rows, "y", new Set())).toEqual({ id: "x", sameTopic: false });
  });

  it("has nothing to offer when the page's question is the only one, or is missing", () => {
    expect(nextQuestion([row("a", "t1", 2026)], "a", new Set())).toBeNull();
    expect(nextQuestion(chapter, "zz", new Set())).toBeNull();
    expect(nextQuestion([row("a", "t1", 2026), row("b", "t1", 2025)], "a", new Set(["b"]))).toBeNull();
  });
});
