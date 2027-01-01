/** V+ (0402): what it says to the student (lib/plus/words.ts). */
import { describe, expect, it } from "vitest";
import { afterHow, marksLine, plainName, minutesFor, todayLine, weekly } from "@/lib/plus/words";
import type { Evidence } from "@/lib/plus/ideas";

describe("V+'s lines", () => {
  it("says what an idea is worth in words a student can use", () => {
    expect(marksLine(1.9)).toBe("It carries about 2 marks in every paper.");
    expect(marksLine(0.8)).toBe("It carries about 1 mark in every paper.");
    expect(marksLine(0.5)).toBe("It carries about 1 mark in every 2 papers.");
    expect(marksLine(0.03)).toBe("It comes now and then.");
  });

  it("says an idea's name without a long dash", () => {
    expect(plainName("Implicit Differentiation — the Core Method")).toBe("Implicit Differentiation: the Core Method");
    expect(plainName("Area – Two Forms")).toBe("Area: Two Forms");
    expect(plainName("Cauchy–Schwarz, n − 1")).toBe("Cauchy–Schwarz, n − 1");
  });

  it("says why this idea, from what happened last", () => {
    expect(todayLine("guessed", false)).toBe("Last time you got there only after trying other options first.");
    expect(todayLine("shaky", true)).toBe("You got it right. Now I want to be sure it stays.");
    expect(todayLine("shaky", false)).toBe("You got it wrong last time.");
    expect(todayLine("missing", false)).toBe("You have missed it more than once.");
    expect(todayLine("fading", true)).toBe("You knew this one. It has been a while.");
    expect(todayLine("unseen", false)).toBe("You have not tried this one yet.");
  });

  it("answers how they got there without blame", () => {
    for (const r of ["start", "formula", "slip", "misread", "guessed"] as const) expect(afterHow(r).length).toBeGreaterThan(20);
    expect(afterHow("slip")).not.toBe(afterHow("guessed"));
  });

  it("gives a time from what the lesson holds", () => {
    expect(minutesFor({ recall: 0, checks: 3 })).toBe(11);
    expect(minutesFor({ recall: 2, checks: 3 })).toBe(15);
  });
});

describe("the weekly measures", () => {
  const q = (questionId: string, at: string, correct: boolean): Evidence => ({ kind: "question", questionId, at, correct });
  it("counts new questions right first time, and quick retries, by India week from Monday", () => {
    const rows = weekly([
      [q("a", "2026-12-21T04:00:00Z", false), q("a", "2026-12-21T04:00:20Z", true), q("b", "2026-12-27T04:00:00Z", true)],
      [q("c", "2026-12-27T20:00:00Z", true), q("b2", "2026-12-28T04:00:00Z", false)],
    ]);
    // 27 Dec 20:00 UTC is Monday 28 Dec in India.
    expect(rows).toEqual([
      { week: "2026-12-21", right: 1, total: 2, retries: 1 },
      { week: "2026-12-28", right: 1, total: 2, retries: 0 },
    ]);
  });
});
