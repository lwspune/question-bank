/**
 * Written tests graded for nda-tracker: the pure core of tracker-grade:pull,
 * :send and :feedback (runbook scripts/tracker-grade/README.md; contract
 * nda-tracker CROSS_APP_SYNC.md section 4). The grading itself is
 * grading:offline's, unchanged: this file only translates its files into the
 * tracker's report and the tracker's review back into rows we can learn from.
 */
import { z } from "zod";
import type { Scheme } from "../grading/offline/scheme";
import { TOPIC_CAUSES, type GradeCause } from "../../src/lib/answerSheets/grade";

/** A test id or LWS ID becomes a folder name here, so it must stay one. */
const SAFE_ID = /^[A-Za-z0-9_-]{1,80}$/;

const fileSchema = z.object({
  path: z.string(),
  name: z.string(),
  type: z.string(),
  size: z.number(),
  url: z.string().url(),
});

/** The scheme as the tracker holds it: what every later round must keep. */
const trackerSchemeSchema = z.object({
  questions: z.array(z.object({ label: z.string(), maxMarks: z.number() }).passthrough()),
  choices: z.array(z.object({ numbers: z.array(z.string()), attempt: z.number() }).passthrough()),
}).passthrough();
export type TrackerScheme = z.infer<typeof trackerSchemeSchema>;

// Graded in parts (2026-12-28): one queue entry per ROUND. A later round
// carries the scheme its test was graded with; the first round and a
// send-back (status "returned") carry none.
const testSchema = z.object({
  testId: z.string().regex(SAFE_ID),
  round: z.number().int().positive(),
  name: z.string(),
  date: z.string(),
  subject: z.string(),
  batch: z.string(),
  maxMarks: z.number().positive(),
  status: z.enum(["waiting", "returned"]),
  sentBackReason: z.string().nullable(),
  createdBy: z.string().nullable(),
  scheme: trackerSchemeSchema.nullable(),
  paper: z.array(fileSchema).min(1),
  sheets: z.array(z.object({ lwsId: z.string().regex(SAFE_ID), files: z.array(fileSchema).min(1) })).min(1),
  absent: z.array(z.string()),
});

export type QueuedTest = z.infer<typeof testSchema>;

export function parseWtQueue(json: unknown): { tests: QueuedTest[]; skipped: { testId: string; round?: number; reason: string }[] } {
  const j = json as { ok?: boolean; error?: string };
  if (!j || j.ok !== true) {
    // An older tracker sends an unknown kind down its default path, which answers a bare Unauthorized.
    const hint = j?.error === "Unauthorized" ? " (the shared secret works for qp-queue? then the tracker is not deployed with the written-test kinds yet: push nda-tracker)" : "";
    throw new Error(`tracker refused wt-queue: ${j?.error ?? "no answer"}${hint}`);
  }
  return z
    .object({
      tests: z.array(testSchema),
      skipped: z.array(z.object({ testId: z.string(), round: z.number().optional(), reason: z.string() })),
    })
    .parse(json);
}

/**
 * What the owner runs once a test is laid out. The scheme is approved in the
 * same run when it checks out and adds up to the test's marks. A scheme
 * restored for a late round (the local folder was cleared after publishing) is
 * approved as it is: it was approved once already, and a fresh draft would not
 * match what the other sheets were graded with.
 */
export function gradeCommand(folder: string, maxMarks: number, opts: { restored?: boolean } = {}): string {
  return opts.restored
    ? `npm run grading:offline -- "${folder}" --approve`
    : `npm run grading:offline -- "${folder}" --auto-approve --total=${maxMarks}`;
}

/** test.json in a laid-out test folder: which students came in which round. */
export type PendingRound = { round: number; lwsIds: string[]; regrade: boolean };
export type TestFile = {
  testId: string;
  orgId: string;
  name: string;
  maxMarks: number;
  absent: string[];
  /** Rounds laid out and not yet reported, oldest first. */
  pending: PendingRound[];
  sentRounds: number[];
  /** Every student folder in the test folder. */
  laidOut: string[];
};

export type PullPlan =
  | { kind: "fresh"; restoreScheme: boolean }
  | { kind: "add" }
  | { kind: "reack" }
  | { kind: "refuse"; reason: string };

/**
 * How to take one queued round. fresh: clear the folder and lay it out (the
 * first round, a send-back, or a late round whose folder was cleared after
 * publishing, which then needs its scheme restored). add: put this round's
 * students beside the ones already there. reack: laid out already, only the
 * acknowledgement was lost.
 */
export function planPull(t: QueuedTest, local: TestFile | null): PullPlan {
  if (local && (local.pending.some((p) => p.round === t.round) || local.sentRounds.includes(t.round))) return { kind: "reack" };
  if (t.status === "returned") return { kind: "fresh", restoreScheme: false };
  if (!local) return { kind: "fresh", restoreScheme: t.scheme !== null };
  const clash = t.sheets.map((s) => s.lwsId).filter((id) => local.laidOut.includes(id));
  if (clash.length) return { kind: "refuse", reason: `round ${t.round} brings ${clash.join(", ")}, already in the folder` };
  return { kind: "add" };
}

export function mergeTestFile(local: TestFile | null, t: QueuedTest, orgId: string, plan: PullPlan): TestFile {
  const lwsIds = t.sheets.map((s) => s.lwsId);
  const round: PendingRound = { round: t.round, lwsIds, regrade: t.status === "returned" };
  if (plan.kind === "add" && local) {
    return {
      ...local, name: t.name, maxMarks: t.maxMarks, absent: t.absent,
      pending: [...local.pending, round].sort((a, b) => a.round - b.round),
      laidOut: [...local.laidOut, ...lwsIds],
    };
  }
  return { testId: t.testId, orgId, name: t.name, maxMarks: t.maxMarks, absent: t.absent, pending: [round], sentRounds: [], laidOut: lwsIds };
}

/** Rounds whose every sheet is graded or needs a person, and what the others wait on. */
export function readyRounds(t: TestFile, statusOf: (lwsId: string) => string | undefined) {
  const done = (id: string) => ["graded", "failed"].includes(statusOf(id) ?? "");
  return {
    ready: t.pending.filter((p) => p.lwsIds.every(done)),
    notReady: t.pending.filter((p) => !p.lwsIds.every(done)).map((p) => ({ round: p.round, waiting: p.lwsIds.filter((id) => !done(id)) })),
  };
}

export function markRoundSent(t: TestFile, round: number): TestFile {
  return { ...t, pending: t.pending.filter((p) => p.round !== round), sentRounds: [...t.sentRounds, round].sort((a, b) => a - b) };
}

/** The tracker refuses a later round whose labels, marks or choices differ; this says so before any grading is spent. */
export function sameSchemeShape(tracker: { questions: { label: string; maxMarks: number }[]; choices: { numbers: string[]; attempt: number }[] }, ours: Scheme): boolean {
  const a = JSON.stringify({ q: tracker.questions.map((q) => [q.label, q.maxMarks]), c: tracker.choices.map((c) => [c.numbers, c.attempt]) });
  const b = JSON.stringify({ q: ours.questions.map((q) => [q.number, q.marks]), c: ours.choices.map((c) => [c.numbers, c.attempt]) });
  return a === b;
}

/** What the teacher reads on a sheet grading:offline gave up on (its checker refused the grade twice). */
export const UNREADABLE_REASON = "our grader could not settle the marks on this sheet, so please mark it yourself";

type GradeFile = {
  wentWell: string;
  nextSteps: string;
  grades: { position: number; outcome: string; awarded: number | null; earned: string; missing: string; cause: string; topic: string }[];
  marks: { page: number; position: number; kind: string; x: number; y: number; w?: number; h?: number; text?: string; to?: { x: number; y: number } }[];
};
type Answer = { checkThese?: { number: string; why: string }[] };

export type SheetInput =
  | { lwsId: string; status: "graded"; gradeFile: GradeFile; answer: Answer; pageCount: number }
  | { lwsId: string; status: "failed" };

export type ReportSheet =
  | {
      lwsId: string;
      status: "graded";
      wentWell: string;
      nextSteps: string;
      markedPages: number;
      grades: { label: string; outcome: string; awarded: number | null; earned: string; missing: string; cause: string | null; topic: string | null; checkThis: string | null }[];
      marks: { page: number; label: string; kind: string; x: number; y: number; w: number | null; h: number | null; text: string | null; to: { x: number; y: number } | null }[];
    }
  | { lwsId: string; status: "unreadable"; reason: string };

export type WrittenReport = {
  kind: "wt-report";
  testId: string;
  round: number;
  /** `chapter`: the bank chapter of the question (grading:offline --chapters), for the tracker's chapter bars. */
  scheme: { questions: { label: string; maxMarks: number; answer: string; chapter?: string }[]; choices: { numbers: string[]; attempt: number }[] };
  sheets: ReportSheet[];
};

const MAX_ANSWER_CHARS = 2000;
/** The tracker keeps a chapter name up to this long. */
const MAX_CHAPTER_CHARS = 80;
const orNull = (s: string | null | undefined) => (s && s.trim() ? s.trim() : null);

/**
 * The tracker's report for one round from grading:offline's files.
 * `expected`: every LWS ID in that round. Refuses (never sends short) when the scheme does not
 * add up to the test's marks or a handed-in sheet has no grade yet.
 */
export function buildWrittenReport(input: {
  testId: string;
  round: number;
  maxMarks: number;
  scheme: Scheme;
  sheets: SheetInput[];
  expected: string[];
  /** chapters.json's map, printed number -> chapter; absent when the test was never tagged. */
  chapters?: Record<string, string | null>;
}): { ok: true; payload: WrittenReport } | { ok: false; errors: string[] } {
  const { scheme } = input;
  const errors: string[] = [];
  if (scheme.totalMarks !== input.maxMarks) {
    errors.push(`The scheme adds up to ${scheme.totalMarks} but the test is out of ${input.maxMarks}. Fix scheme.json or ask the teacher.`);
  }
  const have = new Map(input.sheets.map((s) => [s.lwsId, s]));
  const missing = input.expected.filter((id) => !have.has(id));
  if (missing.length) errors.push(`No grade yet for ${missing.join(", ")}: run grading:offline again until every sheet is graded or needs a person.`);
  if (errors.length) return { ok: false, errors };

  const labelAt = (position: number) => scheme.questions[position - 1].number;
  const sheets: ReportSheet[] = input.expected.map((id) => {
    const s = have.get(id)!;
    if (s.status === "failed") return { lwsId: id, status: "unreadable", reason: UNREADABLE_REASON };
    const unsure = new Map<string, string[]>();
    for (const c of s.answer.checkThese ?? []) unsure.set(c.number, [...(unsure.get(c.number) ?? []), c.why]);
    return {
      lwsId: id,
      status: "graded",
      wentWell: s.gradeFile.wentWell,
      nextSteps: s.gradeFile.nextSteps,
      markedPages: s.pageCount,
      grades: s.gradeFile.grades.map((g) => ({
        label: labelAt(g.position),
        outcome: g.outcome,
        awarded: g.outcome === "scored" ? g.awarded : null,
        earned: g.earned ?? "",
        missing: g.missing ?? "",
        cause: orNull(g.cause),
        // The tracker takes a topic only with these causes (its homework rule).
        topic: TOPIC_CAUSES.includes(g.cause as GradeCause) ? orNull(g.topic) : null,
        checkThis: unsure.has(labelAt(g.position)) ? unsure.get(labelAt(g.position))!.join("; ").slice(0, 300) : null,
      })),
      marks: s.gradeFile.marks.map((m) => ({
        page: m.page,
        label: labelAt(m.position),
        kind: m.kind,
        x: m.x,
        y: m.y,
        w: m.kind === "circle" ? (m.w ?? null) : null,
        h: m.kind === "circle" ? (m.h ?? null) : null,
        text: m.kind === "note" ? (m.text ?? null) : null,
        to: m.kind === "note" && m.to ? m.to : null,
      })),
    };
  });

  return {
    ok: true,
    payload: {
      kind: "wt-report",
      testId: input.testId,
      round: input.round,
      scheme: {
        questions: scheme.questions.map((q) => ({
          label: q.number,
          maxMarks: q.marks,
          answer: `${q.answer}\nSteps: ${q.steps.map((st) => `${st.point} (${st.marks})`).join("; ")}`.slice(0, MAX_ANSWER_CHARS),
          ...(input.chapters?.[q.number] ? { chapter: input.chapters[q.number]!.slice(0, MAX_CHAPTER_CHARS) } : {}),
        })),
        choices: scheme.choices.map((c) => ({ numbers: c.numbers, attempt: c.attempt })),
      },
      sheets,
    },
  };
}

/**
 * Why a graded test may not be sent yet: every report carries chapter-wise
 * strength (owner, 2027-01-02), so a test nobody tagged stops here. `null` when
 * it may go; `--no-chapters` is for a test on no bank chapter at all.
 */
export function chaptersProblem(chapters: Record<string, string | null> | undefined, folder: string, allowNone: boolean): string | null {
  if (allowNone || Object.values(chapters ?? {}).some(Boolean)) return null;
  return `No question has a chapter, so the report would have no chapter-wise strength. Run npm run grading:offline -- "${folder}" --chapters --exam="<bank exam name>" --subject=<name> first, or write them into chapters.json and run it again. A test on no bank chapter: pass --no-chapters.`;
}

/** preview/marks.json without its score marks: PYQ Vault draws the rest, the tracker prints each final score. */
export function withoutScores(payloadJson: string): string {
  const p = JSON.parse(payloadJson) as { marks: { kind: string }[] };
  return JSON.stringify({ ...p, marks: p.marks.filter((m) => m.kind !== "score") });
}

export type FeedbackEntry = {
  testId: string;
  name: string;
  date: string;
  subject: string;
  maxMarks: number;
  scheme: unknown;
  approvedAt: string;
  /** The last publish: a test comes again, whole, after each one. */
  publishedAt?: string | null;
  approvedBy: string | null;
  reviewed: number;
  changes: {
    lwsId: string; label: string; maxMarks: number; aiOutcome: string; aiAwarded: number | null; outcome: string; awarded: number | null;
    earned: string; missing: string; cause: string | null; topic: string | null; checkThis: string | null; comment: string | null; studentNote: string | null;
  }[];
  flaggedAccepted: { lwsId: string; label: string; awarded: number | null; checkThis: string; comment: string | null }[];
  typedTotals: { lwsId: string; reason: string; total: number | null; comment: string | null }[];
};

/** One tracker_grading_feedback row per question a teacher changed, per unsure reading they accepted, per sheet they marked by hand. */
export function feedbackRows(orgId: string, e: FeedbackEntry) {
  const base = { org_id: orgId, tracker_test_id: e.testId };
  return [
    ...e.changes.map((c) => ({
      ...base, lws_id: c.lwsId, label: c.label, kind: "changed", max_marks: c.maxMarks,
      ai_outcome: c.aiOutcome, ai_awarded: c.aiAwarded, outcome: c.outcome, awarded: c.awarded,
      cause: c.cause, topic: c.topic, check_this: c.checkThis, comment: c.comment, student_note: c.studentNote,
    })),
    ...e.flaggedAccepted.map((c) => ({
      ...base, lws_id: c.lwsId, label: c.label, kind: "flagged_accepted", max_marks: null,
      ai_outcome: null, ai_awarded: c.awarded, outcome: null, awarded: c.awarded,
      cause: null, topic: null, check_this: c.checkThis, comment: c.comment, student_note: null,
    })),
    ...e.typedTotals.map((t) => ({
      ...base, lws_id: t.lwsId, label: "", kind: "typed_total", max_marks: null,
      ai_outcome: null, ai_awarded: null, outcome: null, awarded: t.total,
      cause: null, topic: null, check_this: t.reason, comment: t.comment, student_note: null,
    })),
  ];
}
