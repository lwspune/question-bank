/**
 * The common trap (2026-12-03): after a wrong answer, one quiet line when the
 * option the student picked is the one most OTHER students who miss the
 * question pick. Measured before building: on 440 questions with 8+ students
 * wrong, 60% picked the same option; in 28 days 1,237 bank wrong answers (459
 * students) were that option.
 */
import { describe, it, expect } from "vitest";
import { commonTrapLine, parseTrap, trapSummary } from "@/lib/questions/commonTrap";
import { trapsByQuestion } from "@/lib/questions/commonTrapServer";

const Q1 = "11111111-1111-4111-8111-111111111111";
const Q2 = "22222222-2222-4222-8222-222222222222";

describe("trapsByQuestion", () => {
  it("names each question's clear top wrong option, from 5+ other students", () => {
    const rows = [
      { question_id: Q1, label: "B", picks: 6 },
      { question_id: Q1, label: "C", picks: 2 },
      // spread out: no single trap
      { question_id: Q2, label: "A", picks: 3 },
      { question_id: Q2, label: "D", picks: 3 },
    ];
    expect(Object.fromEntries(trapsByQuestion(rows))).toEqual({ [Q1]: "B" });
  });

  it("names nothing under 5 wrong students", () => {
    expect(trapsByQuestion([{ question_id: Q1, label: "B", picks: 4 }]).size).toBe(0);
  });
});

describe("the words", () => {
  it("the line under a wrong answer", () => {
    expect(commonTrapLine("B")).toBe("Most students who miss this pick B too. It's this question's common trap.");
  });

  it("the mock review's summary, singular and plural, nothing at zero", () => {
    expect(trapSummary(3, 14)).toBe(
      "3 of your 14 wrong answers were the common trap: the option most students who miss that question pick. Read those solutions first."
    );
    expect(trapSummary(1, 5)).toBe(
      "1 of your 5 wrong answers was the common trap: the option most students who miss that question pick. Read that solution first."
    );
    expect(trapSummary(0, 5)).toBeNull();
  });
});

describe("parseTrap (the bank route's reply)", () => {
  it("takes a question id and one option letter, nothing else", () => {
    expect(parseTrap({ questionId: Q1, label: "B" })).toEqual({ questionId: Q1, label: "B" });
    expect(parseTrap({ questionId: Q1, label: "Z" })).toBeNull();
    expect(parseTrap({ questionId: "x", label: "B" })).toBeNull();
    expect(parseTrap(null)).toBeNull();
  });
});

describe("V is told about the common trap", () => {
  it("V's /browse line on www carries the sentence", async () => {
    const { COMMON_TRAP_V_FACT } = await import("@/lib/questions/commonTrap");
    const { NAV_FACTS } = await import("@/lib/chat/facts");
    expect(COMMON_TRAP_V_FACT).toMatch(/common trap/);
    expect(NAV_FACTS.some((f) => f.startsWith("/browse:") && f.includes(COMMON_TRAP_V_FACT))).toBe(true);
  });
});
