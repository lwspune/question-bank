/** V+ (0402): what it believes about one idea, from the student's own answers (lib/plus/ideas.ts). */
import { describe, expect, it } from "vitest";
import { HOLD_DAYS, readIdea, type Evidence } from "@/lib/plus/ideas";

const NOW = new Date("2027-01-01T12:00:00+05:30");
/** An answer at an India time; `correct` null = only the solution was seen. */
const q = (questionId: string, at: string, correct: boolean | null): Evidence => ({ kind: "question", questionId, at: `${at}+05:30`, correct });
const check = (at: string, correct: boolean | null): Evidence => ({ kind: "check", at: `${at}+05:30`, correct });
const state = (...e: Evidence[]) => readIdea(e, NOW).state;

describe("what V+ believes about an idea", () => {
  it("says so when it has seen nothing", () => {
    expect(state()).toBe("unseen");
    expect(state(q("a", "2026-12-30T10:00:00", null))).toBe("unseen");
  });

  it("does not call one right answer knowing it", () => {
    expect(state(q("a", "2026-12-30T10:00:00", true))).toBe("shaky");
  });

  it("does not count more right answers on the same day either", () => {
    expect(state(q("a", "2026-12-30T10:00:00", true), q("b", "2026-12-30T10:05:00", true), q("c", "2026-12-30T23:50:00", true))).toBe("shaky");
  });

  it("knows it: a new question right first time on a later day", () => {
    expect(state(q("a", "2026-12-30T10:00:00", false), q("b", "2026-12-31T10:00:00", true))).toBe("knows");
  });

  it("does not know it on a day it was missed or had a lesson: that is what was just read", () => {
    const before = q("a", "2026-12-20T10:00:00", false);
    const right = q("c", "2026-12-31T10:20:00", true);
    expect(state(before, q("b", "2026-12-31T10:00:00", false), right)).toBe("shaky");
    expect(state(before, check("2026-12-31T10:00:00", false), right)).toBe("shaky");
    expect(readIdea([before, right], NOW, ["2026-12-31T10:10:00+05:30"]).state).toBe("shaky");
    expect(readIdea([before, right], NOW, ["2026-12-30T10:10:00+05:30"]).state).toBe("knows");
    expect(readIdea([before, right, q("d", "2027-01-01T09:00:00", true)], NOW, ["2026-12-31T10:10:00+05:30"]).state).toBe("knows");
  });

  it("uses the India day: 11:50 pm and 12:10 am are two days", () => {
    expect(state(q("a", "2026-12-30T23:50:00", true), q("b", "2026-12-31T00:10:00", true))).toBe("knows");
  });

  it("does not count a question already answered, or whose solution was seen", () => {
    expect(state(q("a", "2026-12-30T10:00:00", false), q("a", "2026-12-31T10:00:00", true))).toBe("shaky");
    expect(state(q("a", "2026-12-29T10:00:00", false), q("b", "2026-12-30T10:00:00", null), q("b", "2026-12-31T10:00:00", true))).toBe("shaky");
  });

  it("calls right after wrong tries in one sitting guessed", () => {
    // The pattern this was built on: B, A, C, C, then the right one, in 74 seconds.
    const quick = ["42:56", "43:10", "43:21", "43:39"].map((t) => q("a", `2026-12-21T22:${t}`, false));
    const read = readIdea([...quick, q("a", "2026-12-21T22:43:56", true)], NOW);
    expect(read.state).toBe("guessed");
    expect(read.quickRetries).toBe(1);
    expect(read.firstTry).toEqual({ right: 0, total: 1 });
  });

  it("does not call it guessed when the right answer comes on another day", () => {
    expect(state(q("a", "2026-12-21T22:43:00", false), q("a", "2026-12-24T22:43:00", true))).toBe("shaky");
  });

  it("missing: a quick check on the idea itself wrong or skipped", () => {
    expect(state(check("2026-12-30T10:00:00", false))).toBe("missing");
    expect(state(check("2026-12-30T10:00:00", null))).toBe("missing");
  });

  it("missing: two different questions wrong in the last three", () => {
    expect(state(q("a", "2026-12-28T10:00:00", false), q("b", "2026-12-30T10:00:00", false))).toBe("missing");
    expect(state(q("a", "2026-12-28T10:00:00", false))).toBe("shaky");
    expect(state(q("a", "2026-12-28T10:00:00", false), q("a", "2026-12-30T10:00:00", false))).toBe("shaky");
  });

  it("a wrong answer takes knowing away", () => {
    expect(state(q("a", "2026-12-28T10:00:00", true), q("b", "2026-12-29T10:00:00", true), q("c", "2026-12-30T10:00:00", false))).toBe("shaky");
  });

  it("fades with time, slower each time it is proved", () => {
    expect(state(q("a", "2026-12-10T10:00:00", true), q("b", "2026-12-11T10:00:00", true))).toBe("fading");
    expect(state(q("a", "2026-12-10T10:00:00", true), q("b", "2026-12-11T10:00:00", true), q("c", "2026-12-19T10:00:00", true))).toBe("knows");
    expect(HOLD_DAYS).toEqual([7, 21, 45]);
  });

  it("two proofs on one day are one proof", () => {
    expect(state(q("a", "2026-12-10T10:00:00", true), q("b", "2026-12-20T10:00:00", true), q("c", "2026-12-20T11:00:00", true))).toBe("fading");
  });

  it("reads the evidence in time order whatever order it comes in", () => {
    expect(state(q("b", "2026-12-31T10:00:00", true), q("a", "2026-12-30T10:00:00", false))).toBe("knows");
  });

  it("says why, in the student's own numbers", () => {
    const why = (...e: Evidence[]) => readIdea(e, NOW).why;
    expect(why()).toBe("No answers on this yet.");
    expect(why(q("a", "2026-12-28T10:00:00", false), q("b", "2026-12-30T10:00:00", false))).toBe("Right first time on 0 of 2 questions. Last one wrong, 30 Dec.");
    expect(why(q("a", "2026-12-21T22:43:00", false), q("a", "2026-12-21T22:43:20", true))).toBe("Right first time on 0 of 1 question. Last one right only after a wrong try, 21 Dec.");
    expect(why(q("a", "2026-12-30T10:00:00", false), q("b", "2026-12-31T10:00:00", true))).toBe("Right first time on 1 of 2 questions. Last one right first time, 31 Dec.");
    expect(why(check("2026-12-30T10:00:00", false))).toBe("Quick question on it wrong, 30 Dec.");
  });
});
