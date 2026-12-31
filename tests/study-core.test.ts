/** Study with V (2026-12-31, migration 0401): the lesson's rules (lib/study/core). */
import { describe, expect, it } from "vitest";
import type { DueQuestion } from "@/lib/drill/select";
import { DEFAULT_CHAT_SETTINGS } from "@/lib/chat/settings";
import {
  LESSON,
  leftLine,
  lengthThatFits,
  recallIdea,
  lessonPart,
  lessonResult,
  minutesLeft,
  missedIdeas,
  pickPractice,
  pickRecall,
  rankLessonChapters,
  recallDue,
  studyOn,
  parseMinutes,
  type Candidate,
  type Lesson,
  type LessonAnswers,
} from "@/lib/study/core";

const lesson = (over: Partial<Lesson> = {}): Lesson => ({
  id: "L",
  chapterId: "C",
  minutes: 20,
  checks: [
    { checkId: "k1", questionId: "h1", step: 0, concept: "t/a" },
    { checkId: "k2", questionId: "h2", step: 1, concept: "t/b" },
    { checkId: "k3", questionId: "h3", step: 0, concept: "t/a" },
  ],
  ideas: null,
  practice: [],
  fixId: "fix",
  recallId: null,
  startedAt: "2026-12-31T10:00:00Z",
  learntAt: null,
  finishedAt: null,
  ...over,
});
const answers = (checks: Record<string, boolean | null> = {}, questions: Record<string, boolean | { correct: boolean; marked: boolean }> = {}): LessonAnswers => ({
  checks: new Map(Object.entries(checks)),
  questions: new Map(Object.entries(questions).map(([k, v]) => [k, typeof v === "boolean" ? { correct: v, marked: false } : v])),
});
const all = new Set(["p1", "p2", "p3", "fix"]);
const DONE = { k1: false, k2: true, k3: true };
const practised = { ideas: ["t/a"], learntAt: "x", practice: [{ id: "p1", idea: "t/a" }, { id: "p2", idea: "t/a" }, { id: "p3", idea: null }] };

describe("lessonPart: where the student is, from their answers alone", () => {
  it("starts at the first quick check not answered, a skip counting as answered", () => {
    expect(lessonPart(lesson(), answers(), all)).toEqual({ part: "check", at: 0 });
    expect(lessonPart(lesson(), answers({ k1: null, k2: true }), all)).toEqual({ part: "check", at: 2 });
  });
  it("asks for the questions to be picked once the checks are done", () => {
    expect(lessonPart(lesson(), answers(DONE), all)).toEqual({ part: "pick" });
  });
  it("teaches when an idea was missed, and goes straight to practice when none was", () => {
    expect(lessonPart(lesson({ ...practised, learntAt: null }), answers(DONE), all)).toEqual({ part: "learn" });
    expect(lessonPart(lesson({ ...practised, ideas: [], learntAt: null }), answers(DONE), all).part).toBe("practise");
  });
  it("carries on practice at the first question left", () => {
    expect(lessonPart(lesson(practised), answers(DONE, { p1: true }), all)).toEqual({ part: "practise", left: ["p2", "p3"], done: 1, total: 3 });
  });
  it("never sticks on a question that can no longer be served", () => {
    expect(lessonPart(lesson(practised), answers(DONE, { p1: true, p2: false }), new Set(["fix"]))).toEqual({ part: "fix", id: "fix" });
    expect(lessonPart(lesson(practised), answers(DONE, { p1: true, p2: false, p3: true }), new Set()).part).toBe("end");
  });
  it("ends once the old mistake was tried", () => {
    expect(lessonPart(lesson(practised), answers(DONE, { p1: true, p2: true, p3: true, fix: false }), all).part).toBe("end");
  });
});

describe("minutesLeft", () => {
  it("is the whole lesson at the start and falls as parts are done", () => {
    expect(minutesLeft(lesson(), answers(), all)).toBe(20);
    expect(minutesLeft(lesson({ minutes: 10 }), answers(), all)).toBe(10);
    const later = minutesLeft(lesson(practised), answers(DONE, { p1: true }), all);
    expect(later).toBeLessThan(12);
    expect(later).toBeGreaterThanOrEqual(1);
  });
  it("says no minutes for teaching that will not happen", () => {
    const none = minutesLeft(lesson({ ...practised, ideas: [], learntAt: null }), answers(DONE), all);
    expect(none).toBe(minutesLeft(lesson({ ...practised }), answers(DONE), all));
  });
});

describe("missedIdeas", () => {
  it("names each missed or skipped idea once, in the order asked, up to the lesson's size", () => {
    expect(missedIdeas(lesson().checks, answers({ k1: false, k2: null, k3: false }).checks, 2)).toEqual(["t/a", "t/b"]);
    expect(missedIdeas(lesson().checks, answers({ k1: false, k2: null, k3: false }).checks, 1)).toEqual(["t/a"]);
    expect(missedIdeas(lesson().checks, answers({ k1: true, k2: true, k3: true }).checks, 2)).toEqual([]);
  });
});

const c = (id: string, rank: 0 | 1 | 2, over: Partial<Candidate> = {}): Candidate => ({ id, rank, idea: rank === 0 ? "t/a" : null, written: false, difficulty: "MODERATE", ...over });

describe("pickPractice", () => {
  it("takes questions on the idea first, then its topic, then the chapter", () => {
    const got = pickPractice([c("x", 2), c("y", 1), c("z", 0)], { seen: new Set(), ideas: ["t/a"], size: 2, not: [] });
    expect(got.map((q) => q.id).sort()).toEqual(["y", "z"]);
  });
  it("leaves out questions already met and the old mistake kept for the end", () => {
    const got = pickPractice([c("a", 0), c("b", 0), c("d", 0)], { seen: new Set(["a"]), ideas: ["t/a"], size: 5, not: ["b"] });
    expect(got.map((q) => q.id)).toEqual(["d"]);
  });
  it("takes turns between two ideas", () => {
    const got = pickPractice([c("a1", 0), c("a2", 0), c("a3", 0), c("b1", 0, { idea: "t/b" })], { seen: new Set(), ideas: ["t/a", "t/b"], size: 2, not: [] });
    expect(got.map((q) => q.idea).sort()).toEqual(["t/a", "t/b"]);
  });
  it("gives easier ones first", () => {
    const got = pickPractice([c("h", 0, { difficulty: "HARD" }), c("e", 0, { difficulty: "EASY" }), c("m", 0)], { seen: new Set(), ideas: ["t/a"], size: 3, not: [] });
    expect(got.map((q) => q.id)).toEqual(["e", "m", "h"]);
  });
  it("keeps written answers to two while there are others, and uses more only to fill the set", () => {
    const w = ["w1", "w2", "w3", "w4"].map((id) => c(id, 0, { written: true }));
    const mixed = pickPractice([...w, c("m1", 1), c("m2", 2), c("m3", 2)], { seen: new Set(), ideas: ["t/a"], size: 5, not: [] });
    expect(mixed.filter((q) => q.id.startsWith("w"))).toHaveLength(2);
    expect(pickPractice(w, { seen: new Set(), ideas: ["t/a"], size: 5, not: [] })).toHaveLength(4);
  });
});

describe("pickRecall: tomorrow's question", () => {
  it("is a new one on the idea learnt, one the server can mark", () => {
    expect(pickRecall([c("p1", 0), c("w", 0, { written: true }), c("n", 0), c("t", 1)], { used: new Set(["p1"]), idea: "t/a" })).toBe("n");
  });
  it("is nothing when no new question tests that idea", () => {
    expect(pickRecall([c("t", 1), c("o", 0, { idea: "t/b" })], { used: new Set(), idea: "t/a" })).toBeNull();
    expect(pickRecall([c("n", 0)], { used: new Set(), idea: null })).toBeNull();
  });
});

describe("lessonResult: says only what the answers show", () => {
  const run = (q: Parameters<typeof answers>[1], over: Partial<Lesson> = {}) => lessonResult(lesson({ ...practised, ...over }), answers(DONE, q));
  it("says you can do it after the last two on the idea were right", () => {
    const r = run({ p1: true, p2: true, p3: false, fix: true });
    expect(r).toMatchObject({ start: { right: 2, total: 3 }, practice: { right: 2, total: 3 }, can: ["t/a"], weak: [], fix: "fixed" });
  });
  it("does not say it after one lucky right answer, or a miss at the end", () => {
    expect(run({ p1: false, p2: true, fix: false })).toMatchObject({ can: [], weak: ["t/a"], fix: "waiting" });
    expect(run({ p1: true, p2: false }).can).toEqual([]);
  });
  it("does not count the student's own marking of a written answer as proof", () => {
    const r = run({ p1: { correct: true, marked: true }, p2: { correct: true, marked: true } });
    expect(r.can).toEqual([]);
    expect(r.practice.marked).toBe(2);
  });
  it("has no fix line when the old mistake was not reached", () => {
    expect(run({ p1: true }).fix).toBeNull();
  });
});

describe("rankLessonChapters", () => {
  const due = (id: string, chapterId: string, over: Partial<DueQuestion> = {}): DueQuestion =>
    ({ questionId: id, chapterId, chapter: `Chapter ${chapterId}`, subtopic: "", exam: "NDA", subject: "Physics", place: "Physics · NDA", lastWrongAt: "2026-12-30T00:00:00Z", ...over }) as DueQuestion;
  const many = (n: number, ch: string, over: Partial<DueQuestion> = {}) => Array.from({ length: n }, (_, i) => due(`${ch}${i}`, ch, over));
  it("offers chapters with three or more mistakes waiting, most first", () => {
    const got = rankLessonChapters([...many(3, "a"), ...many(5, "b"), ...many(2, "c")], null);
    expect(got.map((x) => [x.chapterId, x.waiting])).toEqual([["b", 5], ["a", 3]]);
  });
  it("leaves out subjects with no quick checks, and other exams when one is in focus", () => {
    const rows = [...many(4, "h", { subject: "History" }), ...many(4, "j", { exam: "JEE Mains" }), ...many(3, "n")];
    expect(rankLessonChapters(rows, null).map((x) => x.chapterId)).toEqual(["j", "n"]);
    expect(rankLessonChapters(rows, "NDA").map((x) => x.chapterId)).toEqual(["n"]);
  });
});

describe("recallDue", () => {
  const done = lesson({ finishedAt: "2026-12-31T16:00:00Z", recallId: "r" }); // 21:30 IST
  it("waits for the next day in India, then stays three days", () => {
    expect(recallDue(done, false, new Date("2026-12-31T17:00:00Z"))).toBe(false);
    expect(recallDue(done, false, new Date("2026-12-31T19:00:00Z"))).toBe(true); // past midnight IST
    expect(recallDue(done, false, new Date("2027-01-03T10:00:00Z"))).toBe(true);
    expect(recallDue(done, false, new Date("2027-01-04T10:00:00Z"))).toBe(false);
  });
  it("is over once answered, and never due without a question", () => {
    expect(recallDue(done, true, new Date("2027-01-01T10:00:00Z"))).toBe(false);
    expect(recallDue({ ...done, recallId: null }, false, new Date("2027-01-01T10:00:00Z"))).toBe(false);
  });
});

describe("switch and sizes", () => {
  it("needs its own switch and Step by step, whose route keeps the quick checks", () => {
    expect(studyOn({ ...DEFAULT_CHAT_SETTINGS, stepByStep: true, studyLesson: true })).toBe(true);
    expect(studyOn({ ...DEFAULT_CHAT_SETTINGS, stepByStep: false, studyLesson: true })).toBe(false);
    expect(studyOn({ ...DEFAULT_CHAT_SETTINGS, stepByStep: true })).toBe(false);
  });
  it("has two lengths whose parts add up", () => {
    for (const m of [10, 20] as const) {
      const p = LESSON[m].minutes;
      expect(p.check + p.learn + p.practise + p.fix).toBe(m);
    }
    expect(parseMinutes("10")).toBe(10);
    expect(parseMinutes("999")).toBe(20);
  });
});

describe("a lesson fits in today's free questions", () => {
  it("keeps the length asked for while there is room, or with no limit", () => {
    expect(lengthThatFits(20, null)).toBe(20);
    expect(lengthThatFits(20, 6)).toBe(20);
    expect(lengthThatFits(10, 3)).toBe(10);
  });
  it("gives the short one when only that fits, and none when it does not", () => {
    expect(lengthThatFits(20, 5)).toBe(10);
    expect(lengthThatFits(20, 2)).toBeNull();
    expect(lengthThatFits(10, 2)).toBeNull();
  });
});

describe("what is left, on the Stop screen", () => {
  it("names each part still to do and the minutes", () => {
    expect(leftLine({ checks: 2, learn: true, practice: 5, fix: true }, 19)).toBe(
      "Left: 2 quick questions, the ideas you miss, 5 practice questions and 1 old mistake. About 19 minutes."
    );
    expect(leftLine({ checks: 0, learn: false, practice: 1, fix: true }, 4)).toBe("Left: 1 practice question and 1 old mistake. About 4 minutes.");
    expect(leftLine({ checks: 0, learn: false, practice: 0, fix: true }, 1)).toBe("Left: 1 old mistake. About 1 minute.");
  });
});

describe("the idea asked again on a later day", () => {
  it("is the first one missed, or the one practised when nothing was", () => {
    expect(recallIdea(lesson({ ideas: ["t/b"] }))).toBe("t/b");
    expect(recallIdea(lesson({ ideas: [], practice: [{ id: "p1", idea: null }, { id: "p2", idea: "t/a" }] }))).toBe("t/a");
    expect(recallIdea(lesson({ ideas: [] }))).toBeNull();
  });
});
