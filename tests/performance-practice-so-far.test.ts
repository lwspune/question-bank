/**
 * "Your practice so far" (2026-12-30): what Progress shows a student with no
 * marked paper. 225 of 461 students who opened the page in two weeks had none,
 * and 88 of them had practised 20 or more questions.
 */
import { describe, it, expect } from "vitest";
import { practiceSoFar, PRACTICE_SO_FAR_MIN } from "@/lib/performance/practiceSoFar";

const lane = (exam: string, subject: string, judged: number, right: number) => ({
  exam,
  subject,
  judged,
  chapters: [
    { correct: right - Math.floor(right / 2) },
    { correct: Math.floor(right / 2) },
  ],
});

describe("practiceSoFar", () => {
  it("adds up the exam's subjects and lists the lowest first", () => {
    const p = practiceSoFar([lane("NDA", "Maths", 20, 18), lane("NDA", "English", 20, 10), lane("CDS", "Maths", 90, 90)], "NDA");
    expect(p).toMatchObject({ exam: "NDA", judged: 40, pct: 70 });
    expect(p!.rows.map((r) => [r.subject, r.judged, r.pct])).toEqual([
      ["English", 20, 50],
      ["Maths", 20, 90],
    ]);
  });

  it("is nothing under the floor: a share of a few answers is noise", () => {
    expect(practiceSoFar([lane("NDA", "Maths", PRACTICE_SO_FAR_MIN - 1, 9)], "NDA")).toBeNull();
    expect(practiceSoFar([lane("NDA", "Maths", PRACTICE_SO_FAR_MIN, 9)], "NDA")).not.toBeNull();
    expect(practiceSoFar([], null)).toBeNull();
  });

  it("counts a subject with one or two answers in the total but gives it no row", () => {
    const p = practiceSoFar([lane("NDA", "Maths", 20, 10), lane("NDA", "English", 2, 0)], "NDA")!;
    expect(p.judged).toBe(22);
    expect(p.rows.map((r) => r.subject)).toEqual(["Maths"]);
  });

  it("with no exam in focus takes the latest exam, or the most practised if that one is too thin", () => {
    const lanes = [lane("NDA", "Maths", 50, 25), lane("CDS", "Maths", 30, 15), lane("AFCAT", "Maths", 5, 5)];
    expect(practiceSoFar(lanes, null, "CDS")!.exam).toBe("CDS");
    expect(practiceSoFar(lanes, null, "AFCAT")!.exam).toBe("NDA");
  });

  it("never swaps in another exam for the one in focus", () => {
    expect(practiceSoFar([lane("NDA", "Maths", 50, 25)], "CDS", "NDA")).toBeNull();
  });
});
