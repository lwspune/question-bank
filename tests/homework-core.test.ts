import { describe, it, expect } from "vitest";
import {
  classProgress,
  homeworkRow,
  homeworkStage,
  marksText,
  mostMissed,
  parseHomeworkInput,
  pickFromPool,
  questionMix,
  MAX_HOMEWORK_QUESTIONS,
} from "@/lib/homework/core";

const NOW = new Date("2026-12-29T10:00:00Z");
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const good = {
  title: " Laws of Motion ",
  questionIds: [id(1), id(2)],
  batchIds: [id(9)],
  dueAt: "2026-12-31T15:30:00.000Z",
  note: "",
  state: "open",
};

describe("parseHomeworkInput", () => {
  it("trims and accepts a full request", () => {
    expect(parseHomeworkInput(good, NOW)).toEqual({
      ok: true,
      value: { ...good, title: "Laws of Motion", note: null },
    });
  });

  it.each([
    [{ title: " " }, /name/i],
    [{ questionIds: [] }, /question/i],
    [{ questionIds: ["x"] }, /question/i],
    [{ questionIds: Array.from({ length: MAX_HOMEWORK_QUESTIONS + 1 }, (_, i) => id(i)) }, /100/],
    [{ batchIds: [] }, /batch/i],
    [{ dueAt: "2026-12-29T09:00:00Z" }, /future/i],
    [{ dueAt: "" }, /due date/i],
    [{ note: "x".repeat(201) }, /note/i],
    [{ state: "closed" }, /draft/i],
  ])("refuses %o", (patch, message) => {
    const r = parseHomeworkInput({ ...good, ...patch }, NOW);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(message);
  });

  it("drops repeated questions and batches", () => {
    const r = parseHomeworkInput({ ...good, questionIds: [id(1), id(1), id(2)], batchIds: [id(9), id(9)] }, NOW);
    expect(r.ok && [r.value.questionIds.length, r.value.batchIds.length]).toEqual([2, 1]);
  });
});

describe("homeworkRow", () => {
  const row = homeworkRow({
    id: id(50),
    slug: "homework-abc",
    orgId: id(60),
    title: "Mixed",
    questions: [
      { id: id(1), examId: "nda", format: "mcq", cancelled: false },
      { id: id(2), examId: "nda", format: "subjective", cancelled: false },
      { id: id(3), examId: "jee", format: "numeric", cancelled: false },
      { id: id(4), examId: "nda", format: "mcq", cancelled: true },
    ],
  });

  it("gives one mark a question, nothing off, and no marks to written ones", () => {
    expect(row.questions.map((q) => [q.position, q.marks, q.negMarks, q.written ?? false, q.grace ?? false])).toEqual([
      [1, 1, 0, false, false],
      [2, 0, 0, true, false],
      [3, 1, 0, false, false],
      [4, 1, 0, false, true],
    ]);
    expect(row.total_marks).toBe(3);
    expect(row.total_questions).toBe(4);
  });

  it("is an unlisted homework test under the exam most questions are from", () => {
    expect(row).toMatchObject({ status: "homework", scope: "homework", paper_code: "homework", exam_id: "nda", org_id: id(60) });
  });
});

describe("pickFromPool", () => {
  const pool = Array.from({ length: 30 }, (_, i) => id(i));
  it("skips used questions and returns what is left when short", () => {
    const used = new Set(pool.slice(0, 25));
    const got = pickFromPool(pool, used, 10, () => 0.5);
    expect(got).toHaveLength(5);
    expect(got.every((q) => !used.has(q))).toBe(true);
  });
  it("never repeats a question", () => {
    expect(new Set(pickFromPool(pool, new Set(), 20, Math.random)).size).toBe(20);
  });
});

describe("questionMix", () => {
  it("counts what is marked online and what is written", () => {
    expect(questionMix(["mcq", "msq", "numeric", "subjective"])).toEqual({ marked: 3, written: 1 });
  });
});

describe("homeworkStage", () => {
  it("is to do, started, done, or missed once closed", () => {
    expect(homeworkStage({ state: "open", attempt: null })).toBe("todo");
    expect(homeworkStage({ state: "open", attempt: { submittedAt: null } })).toBe("started");
    expect(homeworkStage({ state: "open", attempt: { submittedAt: "x" } })).toBe("done");
    expect(homeworkStage({ state: "closed", attempt: { submittedAt: "x" } })).toBe("done");
    expect(homeworkStage({ state: "closed", attempt: null })).toBe("missed");
  });
});

describe("marksText", () => {
  it("drops needless decimals, and says so when nothing carries marks", () => {
    expect(marksText(7, 10)).toBe("7 of 10");
    expect(marksText(7.5, 10)).toBe("7.5 of 10");
    expect(marksText(0, 0)).toBe("No marks");
  });
});

describe("classProgress", () => {
  const roster = [
    { userId: "z", name: "Zoya", email: "z@x" },
    { userId: "a", name: "anil", email: "a@x" },
    { userId: "b", name: null, email: "bina@x" },
    { userId: "c", name: "Chetan", email: "c@x" },
  ];
  const DUE = "2026-12-30T00:00:00.000Z";
  const attempt = (userId: string, submittedAt: string | null, score = 5, startedAt = "2026-12-29T01:00:00Z") => ({
    attemptId: `${userId}-${submittedAt}`, userId, startedAt, submittedAt, score, maxScore: 10,
  });

  it("lists students by name, never by marks", () => {
    const rows = classProgress(roster, [attempt("z", "2026-12-29T02:00:00Z", 10), attempt("a", "2026-12-29T02:00:00Z", 1)], DUE);
    expect(rows.map((r) => r.label)).toEqual(["anil", "bina@x", "Chetan", "Zoya"]);
  });

  it("says handed in, late, started and not started", () => {
    const rows = classProgress(
      roster,
      [attempt("a", "2026-12-29T02:00:00Z"), attempt("c", "2026-12-31T00:00:00Z"), attempt("z", null)],
      DUE
    );
    expect(rows.map((r) => [r.userId, r.status, r.late])).toEqual([
      ["a", "handed-in", false],
      ["b", "not-started", false],
      ["c", "handed-in", true],
      ["z", "started", false],
    ]);
  });

  it("counts the first finished try of a mock sat twice", () => {
    const rows = classProgress(
      [roster[1]],
      [attempt("a", "2026-12-29T09:00:00Z", 9, "2026-12-29T08:00:00Z"), attempt("a", "2026-12-29T02:00:00Z", 4)],
      DUE
    );
    expect(rows[0].score).toBe(4);
  });

  it("ignores someone who left the batch", () => {
    expect(classProgress([roster[0]], [attempt("a", "2026-12-29T02:00:00Z")], DUE)).toHaveLength(1);
  });
});

describe("mostMissed", () => {
  it("puts the question most students got wrong first, and leaves out ones nobody did", () => {
    const got = mostMissed(
      [
        { questionId: "q1", position: 1 },
        { questionId: "q2", position: 2 },
        { questionId: "q3", position: 3 },
      ],
      [
        { q1: 1, q2: -1, q3: -1 },
        { q1: 1, q2: 0, q3: -1 },
      ]
    );
    expect(got).toEqual([
      { questionId: "q3", position: 3, wrong: 2, blank: 0, of: 2 },
      { questionId: "q2", position: 2, wrong: 1, blank: 1, of: 2 },
    ]);
  });
});
