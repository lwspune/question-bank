// Written tests graded for nda-tracker (CROSS_APP_SYNC.md section 4 there;
// runbook scripts/tracker-grade/README.md). The pure core of tracker-grade:*.
import { describe, it, expect } from "vitest";
import {
  parseWtQueue,
  buildWrittenReport,
  withoutScores,
  feedbackRows,
  chaptersProblem,
  gradeCommand,
  UNREADABLE_REASON,
  planPull,
  mergeTestFile,
  readyRounds,
  markRoundSent,
  sameSchemeShape,
  type QueuedTest,
  type TestFile,
} from "../scripts/tracker-grade/core";
import type { Scheme } from "../scripts/grading/offline/scheme";

const scheme: Scheme = {
  title: "Unit test 3",
  totalMarks: 5,
  questions: [
    { number: "1", section: "A", marks: 2, type: "calculation", question: "q1", answer: "v = 5 m/s", steps: [{ marks: 1, point: "formula" }, { marks: 1, point: "value" }] },
    { number: "2a", section: "B", marks: 3, type: "descriptive", question: "q2a", answer: "Newton's first law", steps: [{ marks: 3, point: "statement" }] },
    { number: "2b", section: "B", marks: 3, type: "descriptive", question: "q2b", answer: "Inertia", steps: [{ marks: 3, point: "definition" }] },
  ],
  choices: [{ section: "B", attempt: 1, numbers: ["2a", "2b"] }],
  judgmentCalls: [],
};

const gradeFile = {
  wentWell: "Clear working",
  nextSteps: "Write units",
  grades: [
    { position: 1, max: 2, outcome: "scored", awarded: 1, earned: "formula", missing: "unit", cause: "incomplete", topic: "Kinematics" },
    { position: 2, max: 3, outcome: "scored", awarded: 3, earned: "law stated", missing: "", cause: "", topic: "" },
    { position: 3, max: 3, outcome: "not_counted", awarded: null, earned: "", missing: "Q.2a was answered", cause: "", topic: "" },
  ],
  marks: [
    { page: 1, position: 1, kind: "tick", x: 10, y: 20 },
    { page: 1, position: 1, kind: "score", x: 90, y: 20 },
    { page: 2, position: 2, kind: "note", x: 30, y: 40, text: "good", to: { x: 35, y: 45 } },
    { page: 2, position: 2, kind: "circle", x: 50, y: 50, w: 10, h: 5 },
  ],
};
const answer = { checkThese: [{ number: "1", why: "the unit may be on the next line" }, { number: "1", why: "faint" }] };

describe("parseWtQueue", () => {
  it("reads tests and skipped entries", () => {
    const q = parseWtQueue({
      ok: true,
      tests: [{
        testId: "wt_1_ab", name: "Unit test 3", date: "2026-12-20", subject: "Physics", batch: "NDA A", maxMarks: 5,
        round: 1, status: "waiting", sentBackReason: null, createdBy: "t@x", scheme: null,
        paper: [{ path: "wt_1_ab/paper/01.pdf", name: "qp.pdf", type: "application/pdf", size: 9, url: "https://x/p" }],
        sheets: [{ lwsId: "L1", files: [{ path: "wt_1_ab/sheets/L1/01.jpg", name: "a.jpg", type: "image/jpeg", size: 9, url: "https://x/s" }] }],
        absent: ["L2"],
      }],
      skipped: [{ testId: "wt_2", round: 1, reason: "no sheet in this round" }],
    });
    expect(q.tests[0].sheets[0].lwsId).toBe("L1");
    expect(q.tests[0].round).toBe(1);
    expect(q.skipped).toHaveLength(1);
  });

  it("refuses a test id or LWS ID that could leave its folder", () => {
    const bad = (testId: string, lwsId: string) => ({
      ok: true, skipped: [],
      tests: [{ testId, round: 1, name: "x", date: "2026-12-20", subject: "s", batch: "b", maxMarks: 5, status: "waiting", sentBackReason: null, createdBy: null, scheme: null,
        paper: [{ path: "p", name: "p.pdf", type: "application/pdf", size: 1, url: "https://x" }],
        sheets: [{ lwsId, files: [{ path: "p", name: "a.jpg", type: "image/jpeg", size: 1, url: "https://x" }] }], absent: [] }],
    });
    expect(() => parseWtQueue(bad("../etc", "L1"))).toThrow();
    expect(() => parseWtQueue(bad("wt_1", "L1/../x"))).toThrow();
    expect(() => parseWtQueue({ ok: false, error: "Unauthorized" })).toThrow(/Unauthorized/);
    // A tracker deployed before the written-test kinds sends wt-queue down its default path, which answers Unauthorized.
    expect(() => parseWtQueue({ error: "Unauthorized" })).toThrow(/not deployed/);
  });
});

describe("buildWrittenReport", () => {
  const sheets = [
    { lwsId: "L1", status: "graded" as const, gradeFile, answer, pageCount: 2 },
    { lwsId: "L3", status: "failed" as const },
  ];

  it("names questions by their printed number and carries the scheme, choices and check-these", () => {
    const r = buildWrittenReport({ testId: "wt_1", round: 2, maxMarks: 5, scheme, sheets, expected: ["L1", "L3"] });
    if (!r.ok) throw new Error(r.errors.join("; "));
    expect(r.payload.kind).toBe("wt-report");
    expect(r.payload.round).toBe(2);
    expect(r.payload.scheme.questions.map((q) => [q.label, q.maxMarks])).toEqual([["1", 2], ["2a", 3], ["2b", 3]]);
    expect(r.payload.scheme.questions[0].answer).toContain("formula (1)");
    expect(r.payload.scheme.choices).toEqual([{ numbers: ["2a", "2b"], attempt: 1 }]);
    const g = r.payload.sheets[0];
    if (g.status !== "graded") throw new Error("expected graded");
    expect(g.markedPages).toBe(2);
    expect(g.grades[0]).toEqual({ label: "1", outcome: "scored", awarded: 1, earned: "formula", missing: "unit", cause: "incomplete", topic: "Kinematics", checkThis: "the unit may be on the next line; faint" });
    expect(g.grades[2]).toMatchObject({ label: "2b", outcome: "not_counted", awarded: null, cause: null, topic: null, checkThis: null });
    expect(g.marks).toContainEqual({ page: 1, label: "1", kind: "score", x: 90, y: 20, w: null, h: null, text: null, to: null });
    expect(g.marks).toContainEqual({ page: 2, label: "2a", kind: "circle", x: 50, y: 50, w: 10, h: 5, text: null, to: null });
    expect(g.marks).toContainEqual({ page: 2, label: "2a", kind: "note", x: 30, y: 40, w: null, h: null, text: "good", to: { x: 35, y: 45 } });
    expect(r.payload.sheets[1]).toEqual({ lwsId: "L3", status: "unreadable", reason: UNREADABLE_REASON });
    // No chapters.json: no chapter key at all.
    expect(r.payload.scheme.questions.every((q) => !("chapter" in q))).toBe(true);
  });

  // 2026-12-28: the tracker accepts a topic only with a concept or incomplete
  // cause (its homework rule); the grader also writes one on a wrong MCQ.
  it("sends a topic only with a concept or incomplete cause, as the tracker allows", () => {
    const mcq = { ...gradeFile, grades: gradeFile.grades.map((g, i) => (i === 1 ? { ...g, awarded: 0, earned: "", missing: "wrong option", cause: "mcq", topic: "Newton's third law" } : g)) };
    const r = buildWrittenReport({ testId: "wt_1", round: 1, maxMarks: 5, scheme, sheets: [{ lwsId: "L1", status: "graded" as const, gradeFile: mcq, answer, pageCount: 2 }, sheets[1]], expected: ["L1", "L3"] });
    if (!r.ok) throw new Error(r.errors.join("; "));
    const g = r.payload.sheets[0];
    if (g.status !== "graded") throw new Error("expected graded");
    expect(g.grades[1]).toMatchObject({ cause: "mcq", topic: null });
    expect(g.grades[0]).toMatchObject({ cause: "incomplete", topic: "Kinematics" });
  });

  it("carries each question's chapter from chapters.json, leaving out a question with none", () => {
    const chapters = { "1": "Kinematics", "2a": "Laws of Motion", "2b": null };
    const r = buildWrittenReport({ testId: "wt_1", round: 1, maxMarks: 5, scheme, sheets, expected: ["L1", "L3"], chapters });
    if (!r.ok) throw new Error(r.errors.join("; "));
    expect(r.payload.scheme.questions.map((q) => q.chapter)).toEqual(["Kinematics", "Laws of Motion", undefined]);
    expect("chapter" in r.payload.scheme.questions[2]).toBe(false);
  });

  it("refuses a scheme whose total is not the test's max marks", () => {
    const r = buildWrittenReport({ testId: "wt_1", round: 1, maxMarks: 20, scheme, sheets, expected: ["L1", "L3"] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0]).toMatch(/5.*20/);
  });

  it("refuses while a handed-in sheet has no grade yet", () => {
    const r = buildWrittenReport({ testId: "wt_1", round: 1, maxMarks: 5, scheme, sheets, expected: ["L1", "L3", "L4"] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.join(" ")).toMatch(/L4/);
  });
});

describe("withoutScores", () => {
  it("keeps every mark but the score, so the tracker prints the final marks there", () => {
    const out = JSON.parse(withoutScores(JSON.stringify({ pageCount: 2, marks: [{ kind: "tick" }, { kind: "score" }, { kind: "note" }] })));
    expect(out).toEqual({ pageCount: 2, marks: [{ kind: "tick" }, { kind: "note" }] });
  });
});

describe("feedbackRows", () => {
  it("turns a teacher's review into one row per changed, flagged or typed sheet", () => {
    const rows = feedbackRows("org-1", {
      testId: "wt_1", name: "Unit test 3", date: "2026-12-20", subject: "Physics", maxMarks: 5, scheme: null,
      approvedAt: "2026-12-28T10:00:00Z", approvedBy: "t@x", reviewed: 4,
      changes: [{ lwsId: "L1", label: "1", maxMarks: 2, aiOutcome: "scored", aiAwarded: 1, outcome: "scored", awarded: 2, earned: "", missing: "", cause: null, topic: null, checkThis: null, comment: "unit is on the next line", studentNote: "Good" }],
      flaggedAccepted: [{ lwsId: "L1", label: "2a", awarded: 3, checkThis: "faint", comment: null }],
      typedTotals: [{ lwsId: "L3", reason: "x", total: 4, comment: "marked by hand" }],
    });
    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({ org_id: "org-1", tracker_test_id: "wt_1", lws_id: "L1", label: "1", kind: "changed", ai_awarded: 1, awarded: 2, comment: "unit is on the next line" });
    expect(rows[1]).toMatchObject({ kind: "flagged_accepted", label: "2a", check_this: "faint" });
    expect(rows[2]).toMatchObject({ kind: "typed_total", label: "", awarded: 4, comment: "marked by hand" });
  });
});

describe("chaptersProblem", () => {
  it("stops a test nobody tagged, and lets a tagged one or --no-chapters through", () => {
    expect(chaptersProblem(undefined, "f", false)).toMatch(/--chapters --exam=/);
    expect(chaptersProblem({ "1": null }, "f", false)).toMatch(/No question has a chapter/);
    expect(chaptersProblem({ "1": "Circle", "2": null }, "f", false)).toBeNull();
    expect(chaptersProblem(undefined, "f", true)).toBeNull();
  });
});

describe("gradeCommand", () => {
  it("names the folder and the total the scheme must match", () => {
    expect(gradeCommand("C:\\x\\wt_1", 20)).toBe('npm run grading:offline -- "C:\\x\\wt_1" --auto-approve --total=20');
  });
  it("approves a restored scheme instead of drafting a new one", () => {
    expect(gradeCommand("C:\\x\\wt_1", 20, { restored: true })).toBe('npm run grading:offline -- "C:\\x\\wt_1" --approve');
  });
});

// Graded in parts (2026-12-28): the tracker sends a test's sheets in ROUNDS.
// The first round draws the scheme; a later round's students are added to the
// same folder and graded against it; a send-back starts the test afresh.
describe("rounds", () => {
  const file = { path: "p", name: "a.jpg", type: "image/jpeg", size: 1, url: "https://x/a" };
  const queued = (over: Partial<QueuedTest> = {}): QueuedTest => ({
    testId: "wt_1", round: 1, name: "Unit test 3", date: "2026-12-20", subject: "Physics", batch: "NDA A", maxMarks: 5,
    status: "waiting", sentBackReason: null, createdBy: "t@x", scheme: null,
    paper: [{ ...file, name: "qp.pdf", type: "application/pdf" }], sheets: [{ lwsId: "L1", files: [file] }], absent: ["L9"], ...over,
  });
  const local: TestFile = {
    testId: "wt_1", orgId: "org-1", name: "Unit test 3", maxMarks: 5, absent: [],
    pending: [], sentRounds: [1], laidOut: ["L1"],
  };
  const trackerScheme = { questions: [{ label: "1", maxMarks: 2 }, { label: "2a", maxMarks: 3 }, { label: "2b", maxMarks: 3 }], choices: [{ numbers: ["2a", "2b"], attempt: 1 }] };

  it("lays out a first round, or a send-back, afresh", () => {
    expect(planPull(queued(), null)).toEqual({ kind: "fresh", restoreScheme: false });
    expect(planPull(queued({ round: 3, status: "returned", sentBackReason: "Q4" }), local)).toEqual({ kind: "fresh", restoreScheme: false });
  });

  it("adds a later round to the folder, and restores the scheme when the folder was cleared", () => {
    const late = queued({ round: 2, scheme: trackerScheme, sheets: [{ lwsId: "L2", files: [file] }] });
    expect(planPull(late, local)).toEqual({ kind: "add" });
    expect(planPull(late, null)).toEqual({ kind: "fresh", restoreScheme: true });
    // Round 1 still with us and round 2 arrives before the tracker has any scheme.
    expect(planPull(queued({ round: 2, sheets: [{ lwsId: "L2", files: [file] }] }), { ...local, sentRounds: [], pending: [{ round: 1, lwsIds: ["L1"], regrade: false }] })).toEqual({ kind: "add" });
  });

  it("only acknowledges a round it already laid out, and refuses a student already in the folder", () => {
    expect(planPull(queued(), local)).toEqual({ kind: "reack" });
    const plan = planPull(queued({ round: 2, scheme: trackerScheme }), local);
    expect(plan.kind).toBe("refuse");
    if (plan.kind === "refuse") expect(plan.reason).toMatch(/L1/);
  });

  it("keeps each round's students apart in test.json", () => {
    const first = mergeTestFile(null, queued(), "org-1", { kind: "fresh", restoreScheme: false });
    expect(first).toEqual({ testId: "wt_1", orgId: "org-1", name: "Unit test 3", maxMarks: 5, absent: ["L9"], pending: [{ round: 1, lwsIds: ["L1"], regrade: false }], sentRounds: [], laidOut: ["L1"] });
    const second = mergeTestFile(first, queued({ round: 2, sheets: [{ lwsId: "L2", files: [file] }], absent: [] }), "org-1", { kind: "add" });
    expect(second.pending).toEqual([{ round: 1, lwsIds: ["L1"], regrade: false }, { round: 2, lwsIds: ["L2"], regrade: false }]);
    expect(second.laidOut).toEqual(["L1", "L2"]);
    const back = mergeTestFile(second, queued({ round: 3, status: "returned", sentBackReason: "Q4", sheets: [{ lwsId: "L1", files: [file] }, { lwsId: "L2", files: [file] }] }), "org-1", { kind: "fresh", restoreScheme: false });
    expect(back.pending).toEqual([{ round: 3, lwsIds: ["L1", "L2"], regrade: true }]);
    expect(back.sentRounds).toEqual([]);
  });

  it("sends a round once every one of its sheets is graded or needs a person", () => {
    const t: TestFile = { ...local, sentRounds: [], pending: [{ round: 1, lwsIds: ["L1", "L3"], regrade: false }, { round: 2, lwsIds: ["L2"], regrade: false }] };
    const status: Record<string, string> = { L1: "graded", L3: "failed", L2: "pending" };
    const r = readyRounds(t, (id) => status[id]);
    expect(r.ready.map((p) => p.round)).toEqual([1]);
    expect(r.notReady).toEqual([{ round: 2, waiting: ["L2"] }]);
    expect(markRoundSent(t, 1)).toMatchObject({ pending: [{ round: 2, lwsIds: ["L2"], regrade: false }], sentRounds: [1] });
  });

  it("compares the tracker's scheme with ours by labels, marks and choices", () => {
    expect(sameSchemeShape(trackerScheme, scheme)).toBe(true);
    expect(sameSchemeShape({ ...trackerScheme, questions: [{ label: "1", maxMarks: 3 }, ...trackerScheme.questions.slice(1)] }, scheme)).toBe(false);
    expect(sameSchemeShape({ ...trackerScheme, choices: [] }, scheme)).toBe(false);
  });
});
