// Written tests graded for nda-tracker (CROSS_APP_SYNC.md section 4 there;
// runbook scripts/tracker-grade/README.md). The pure core of tracker-grade:*.
import { describe, it, expect } from "vitest";
import {
  parseWtQueue,
  buildWrittenReport,
  withoutScores,
  feedbackRows,
  gradeCommand,
  UNREADABLE_REASON,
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
        status: "waiting", sentBackReason: null, createdBy: "t@x",
        paper: [{ path: "wt_1_ab/paper/01.pdf", name: "qp.pdf", type: "application/pdf", size: 9, url: "https://x/p" }],
        sheets: [{ lwsId: "L1", files: [{ path: "wt_1_ab/sheets/L1/01.jpg", name: "a.jpg", type: "image/jpeg", size: 9, url: "https://x/s" }] }],
        absent: ["L2"],
      }],
      skipped: [{ testId: "wt_2", reason: "no sheet was handed in" }],
    });
    expect(q.tests[0].sheets[0].lwsId).toBe("L1");
    expect(q.skipped).toHaveLength(1);
  });

  it("refuses a test id or LWS ID that could leave its folder", () => {
    const bad = (testId: string, lwsId: string) => ({
      ok: true, skipped: [],
      tests: [{ testId, name: "x", date: "2026-12-20", subject: "s", batch: "b", maxMarks: 5, status: "waiting", sentBackReason: null, createdBy: null,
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
    const r = buildWrittenReport({ testId: "wt_1", maxMarks: 5, scheme, sheets, expected: ["L1", "L3"] });
    if (!r.ok) throw new Error(r.errors.join("; "));
    expect(r.payload.kind).toBe("wt-report");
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
  });

  it("refuses a scheme whose total is not the test's max marks", () => {
    const r = buildWrittenReport({ testId: "wt_1", maxMarks: 20, scheme, sheets, expected: ["L1", "L3"] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[0]).toMatch(/5.*20/);
  });

  it("refuses while a handed-in sheet has no grade yet", () => {
    const r = buildWrittenReport({ testId: "wt_1", maxMarks: 5, scheme, sheets, expected: ["L1", "L3", "L4"] });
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

describe("gradeCommand", () => {
  it("names the folder and the total the scheme must match", () => {
    expect(gradeCommand("C:\\x\\wt_1", 20)).toBe('npm run grading:offline -- "C:\\x\\wt_1" --auto-approve --total=20');
  });
});
