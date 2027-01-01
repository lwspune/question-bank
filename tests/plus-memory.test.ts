/** What V+ remembers out loud (lib/plus/memory.ts): only what happened. */
import { describe, expect, it } from "vitest";
import { dayWords, habit, memoryLines, recallLine, trippedOn, type Past } from "@/lib/plus/memory";
import type { PlusEvent, PlusLesson, Reason } from "@/lib/plus/session";
import { step, teaching } from "@/lib/plus/teach/core";

const NOW = new Date("2027-01-08T12:00:00+05:30"); // a Friday
const lesson = (o: Partial<PlusLesson> = {}): PlusLesson => ({ id: "l", chapterId: "c", idea: "t/a", recall: [], checks: [], planned: true, gap: "t/a", questions: ["q1", "q2"], taughtAt: "x", startedAt: "2027-01-05T18:00:00+05:30", finishedAt: "2027-01-05T18:15:00+05:30", ...o });
const pick = (ref: string, correct: boolean): PlusEvent => ({ kind: "pick", ref, label: correct ? "A" : "B", correct, reason: null });
const how = (ref: string, reason: Reason): PlusEvent => ({ kind: "how", ref, label: null, correct: null, reason });
const past = (events: PlusEvent[], o: Partial<PlusLesson> = {}, tripped: string | null = null): Past => ({ lesson: lesson(o), events, tripped });
const name = (i: string) => ({ "t/a": "Dot product", "t/b": "Cross product" })[i] ?? i;
const lines = (p: Past[], o: { back?: string[]; yours?: number; worked?: number } = {}) => memoryLines({ past: p, name, now: NOW, back: o.back ?? [], yours: o.yours ?? 0, worked: o.worked ?? 0 });

describe("the day", () => {
  it("is said as people say it", () => {
    expect(dayWords("2027-01-08T08:00:00+05:30", NOW)).toBe("Earlier today");
    expect(dayWords("2027-01-07T23:50:00+05:30", NOW)).toBe("Yesterday");
    expect(dayWords("2027-01-05T10:00:00+05:30", NOW)).toBe("On Tuesday");
    expect(dayWords("2026-12-20T10:00:00+05:30", NOW)).toBe("On 20 December");
  });
});

describe("the last lesson", () => {
  it("is nothing before there is one", () => expect(lines([])).toEqual([]));
  it("says what was worked on and how it went", () => {
    expect(lines([past([pick("q1", true), pick("q2", true)])])[0]).toBe("On Tuesday we worked on this: Dot product. You got both new questions right first time.");
    expect(lines([past([pick("q1", false), pick("q1", true), pick("q2", true)])])[0]).toContain("You got 1 of 2 new questions right first time.");
    expect(lines([past([pick("q1", false), pick("q1", true)])])[0]).toContain("The new question took more than one try.");
  });
  it("names the step that caught them, and says so when it comes back today", () => {
    expect(lines([past([], {}, "What is 2 + 2?")])[1]).toBe("One step caught you there: What is 2 + 2?");
    expect(lines([past([], {}, "What is 2 + 2?")], { back: ["t/a"] })).toContain("So that is where we start today.");
    expect(lines([past([])], { back: ["t/b"] }).join(" ")).not.toContain("where we start");
  });
  it("welcomes them back after days away, without blame", () => {
    expect(lines([past([], { finishedAt: "2026-12-30T10:00:00+05:30" })])).toContain("It has been 9 days. We carry on from where you are.");
  });
  it("counts ideas that became theirs, never a zero", () => {
    expect(lines([past([])], { yours: 3, worked: 7 })).toContain("3 of the 7 ideas we worked on are yours now.");
    expect(lines([past([])], { yours: 1, worked: 1 })).toContain("The idea we worked on is yours now.");
    expect(lines([past([])], { yours: 0, worked: 7 }).join(" ")).not.toContain("0 of");
  });
});

describe("a habit", () => {
  it("needs the same reason twice in the last five lessons, and to be the most common", () => {
    expect(habit([past([how("q1", "slip")])])).toBeNull();
    expect(habit([past([how("q1", "slip")]), past([how("q2", "slip"), how("q1", "formula")])])).toMatch(/working/);
    expect(habit([past([how("q1", "slip"), how("q2", "slip")]), past([how("q3", "formula"), how("q4", "formula")])])).toBeNull();
    const old = Array.from({ length: 5 }, () => past([]));
    expect(habit([...old, past([how("q1", "slip"), how("q2", "slip")])])).toBeNull();
  });
});

describe("an idea that comes back", () => {
  it("is asked about with what happened then", () => {
    expect(recallLine("Dot product", null, NOW)).toBe("Before anything new: did this stay? Dot product.");
    expect(recallLine("Dot product", past([how("q1", "formula")]), NOW)).toBe("On Tuesday we worked on this: Dot product. You said you were not sure of the formula. Did it stay?");
    expect(recallLine("Dot product", past([], {}, "What is 2 + 2?"), NOW)).toBe("On Tuesday we worked on this: Dot product. Did it stay?");
  });
});

describe("the step that caught them", () => {
  const t = teaching("k", step("s1", "Ask 1", "r", [["w", "y"], ["v", "y"]], "x"), step("s2", "Ask 2", "r", [["w", "y"], ["v", "y"]], "x"));
  const tap = (at: number, option: number): PlusEvent => ({ kind: "teach", ref: "l", step: at, label: "ABC"[option], correct: option === t.steps[at].right, reason: null });
  const wrong = (at: number) => [0, 1, 2].filter((i) => i !== t.steps[at].right);
  it("is the one missed twice before one missed once", () => {
    expect(trippedOn(t, [])).toBeNull();
    expect(trippedOn(t, [tap(0, wrong(0)[0]), tap(0, t.steps[0].right)])).toBe("Ask 1");
    expect(trippedOn(t, [tap(0, wrong(0)[0]), tap(0, t.steps[0].right), tap(1, wrong(1)[0]), tap(1, wrong(1)[1])])).toBe("Ask 2");
  });
});
