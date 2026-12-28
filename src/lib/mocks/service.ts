/**
 * Mock attempt lifecycle (server-only). Every function takes an RLS-bound
 * Supabase client + the acting userId; ownership is enforced by RLS on
 * mock_attempts / attempt_answers (0044), the explicit `.eq("user_id", …)` is
 * belt-and-suspenders. Grading (gradeMock) + timing (remainingSecs) are the pure
 * helpers in attempt.ts — this layer only does the DB reads/writes around them.
 */
import type { RepeatLine } from "@/lib/questions/repeatLine";
import { loadRepeatLinesSafe } from "@/lib/questions/repeatQuery";
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Translation } from "@/lib/i18n/bilingual";
import {
  getTakeableMockBySlug,
  getTakeableMockById,
  loadMockQuestionViews,
  loadReviewQuestions,
  loadAnswerKey,
  type MockQuestionView,
  type MockScope,
  type ReviewOption,
} from "./query";
import { gradeMock, isEarlyExpiredSubmit, questionOutcome, remainingSecs, type MockGradeQuestion } from "./attempt";
import { type OptionLabel, type SavedResponse } from "./answers";
import { logActivity, logActivityBatch } from "@/lib/activity/service";
import { awardFixPoints } from "@/lib/billing/fixPointsService";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  selectAnswerCorrectEvents,
  answerCorrectDedupeKey,
} from "./correctEvents";
import type { ActivityEvent } from "@/lib/activity/events";
import { FREE_MOCK_LIMIT_CODE, type MockQuota } from "./quota";
import { chapterTestContext } from "./instructionContext";
import { MISS_KINDS } from "@/lib/drill/select";
import { practiceUsedUpLine } from "@/lib/practiceTests/quotaCopy";
import { getExamByName } from "@/lib/exam/examContext";
import { canSaveInSection } from "./sectionClock";
import { secsForAttempt, sectionTimingFor } from "./sectionTiming";

export class MockError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/**
 * A "time is up" submit while the server's clock shows time left (a phone whose
 * clock runs fast). Nothing is graded; the runner resyncs from `remainingSecs`.
 */
export class EarlyExpiryError extends MockError {
  constructor(public remainingSecs: number) {
    super(409, "The test still has time left.");
  }
}

/**
 * One saved response, mirroring the two `attempt_answers` response columns
 * (migration 0087). At most one is non-null; both null means unanswered.
 */
export type SavedAnswer = SavedResponse & {
  isFlagged: boolean;
  timeSpentSecs: number;
};

/**
 * Create a fresh attempt, or return the live in-progress one (resume, on the
 * clock it started with). `sectionTimed` asks for a timer per subject where the
 * paper offers the choice; the paper's own rule decides (sectionTiming.ts).
 */
export async function startOrResumeAttempt(
  db: SupabaseClient,
  userId: string,
  slug: string,
  opts: { sectionTimed?: boolean } = {}
): Promise<{ attemptId: string; expiresAt: string; resumed: boolean }> {
  const mock = await getTakeableMockBySlug(db, slug);
  if (!mock) throw new MockError(404, "Mock test not found");

  const { data: live } = await db
    .from("mock_attempts")
    .select("id, expires_at")
    .eq("mock_id", mock.id)
    .eq("user_id", userId)
    .eq("status", "in_progress")
    .maybeSingle();
  if (live) {
    return { attemptId: live.id as string, expiresAt: live.expires_at as string, resumed: true };
  }

  const sectionSecs = secsForAttempt(
    sectionTimingFor({
      examSlug: getExamByName(mock.examName)?.slug ?? null,
      paperCode: mock.paperCode,
      pyqYear: mock.pyqYear,
      source: mock.source,
      scope: mock.scope,
      sectionCount: mock.sections.length,
    }),
    opts.sectionTimed === true
  );
  const now = Date.now();
  const expiresAt = new Date(now + mock.durationSecs * 1000).toISOString();
  const { data: created, error } = await db
    .from("mock_attempts")
    .insert({
      mock_id: mock.id,
      user_id: userId,
      started_at: new Date(now).toISOString(),
      expires_at: expiresAt,
      status: "in_progress",
      ...(sectionSecs ? { section_secs: sectionSecs } : {}),
    })
    .select("id, expires_at")
    .single();

  // The free-mock limit (migration 0120's trigger) refused a NEW mock.
  if (error?.code === FREE_MOCK_LIMIT_CODE) {
    if (mock.scope === "custom") {
      // Name the live daily number (/dashboard/pricing); a quota read that fails falls back to one.
      const limit = (await getMockQuota(db))?.practiceLimit ?? 1;
      throw new MockError(
        402,
        `${practiceUsedUpLine(limit)} Come back tomorrow, or get the Premium Pass for unlimited tests.`
      );
    }
    // 0256: an unmarked paper on an exam that frees marked papers only (IMAT).
    if (error.message.startsWith("This paper needs a pass")) {
      throw new MockError(402, "This paper comes with the pass. Its free papers are marked Free in the list.");
    }
    throw new MockError(402, "You've used your free mock tests. Get the Practice Pass to keep going.");
  }

  // Lost a race with a concurrent start (partial unique index) → resume theirs.
  if (error) {
    const { data: existing } = await db
      .from("mock_attempts")
      .select("id, expires_at")
      .eq("mock_id", mock.id)
      .eq("user_id", userId)
      .eq("status", "in_progress")
      .maybeSingle();
    if (existing) {
      return { attemptId: existing.id as string, expiresAt: existing.expires_at as string, resumed: true };
    }
    throw new MockError(500, `Could not start attempt: ${error.message}`);
  }

  // Engagement spine (0052 + 0105): record that a paper was OPENED. Reached only
  // on a genuinely new attempt — every resume path above returns before here, so
  // a student who reloads mid-paper cannot inflate their own history. Without
  // this, mock_submitted was the only mock signal and a student who opened a
  // paper and walked away left no trace at all (33 such students at the time
  // this shipped), which made the 26% abandonment rate invisible to the spine.
  // Best-effort — never blocks the start.
  await logActivity(db, userId, {
    kind: "mock_started",
    refId: created.id as string,
    refKind: "mock_attempt",
    metadata: { mockId: mock.id, slug, ...(sectionSecs ? { sectionTimed: true } : {}) },
  });

  return { attemptId: created.id as string, expiresAt: created.expires_at as string, resumed: false };
}

/**
 * The caller's free-mock quota (my_mock_quota, migration 0120). Null when it
 * cannot be read — the page then shows the plain Start button and the trigger
 * still guards the insert.
 */
export async function getMockQuota(db: SupabaseClient): Promise<MockQuota | null> {
  const { data, error } = await db.rpc("my_mock_quota");
  if (error || !data) return null;
  return data as MockQuota;
}

type AttemptRow = {
  id: string;
  mock_id: string;
  user_id: string;
  status: "in_progress" | "submitted" | "expired";
  started_at: string;
  expires_at: string;
  /** Seconds per section when each has its own timer (0391); null = one clock. */
  section_secs: number[] | null;
};

/**
 * One attempt row.
 *
 * `userId` NULL means "do not filter by owner" — used only by the superadmin
 * review path, which hands in the service-role client. That is not a hole: the
 * security boundary is RLS plus WHICH CLIENT the caller supplies, and the
 * `.eq(user_id)` is defence in depth on top of it. With the anon client a null
 * here changes nothing, because own-row RLS still applies.
 */
async function loadAttemptRow(
  db: SupabaseClient,
  userId: string | null,
  attemptId: string
): Promise<AttemptRow> {
  let q = db
    .from("mock_attempts")
    .select("id, mock_id, user_id, status, started_at, expires_at, section_secs")
    .eq("id", attemptId);
  if (userId !== null) q = q.eq("user_id", userId);
  const { data, error } = await q.maybeSingle();
  if (error) throw new MockError(500, error.message);
  if (!data) throw new MockError(404, "Attempt not found");
  return data as AttemptRow;
}

/** The index of the section a question sits in on a paper, or -1. */
async function sectionIndexOf(db: SupabaseClient, mockId: string, questionId: string): Promise<number> {
  const { data, error } = await db.from("mock_tests").select("sections, questions").eq("id", mockId).maybeSingle();
  if (error) throw new MockError(500, `sectionIndexOf: ${error.message}`);
  const key = (data?.questions as { questionId: string; sectionKey: string }[] | undefined)?.find(
    (q) => q.questionId === questionId
  )?.sectionKey;
  return ((data?.sections as { key: string }[] | undefined) ?? []).findIndex((s) => s.key === key);
}

/**
 * Persist one question's response. Rejects writes after the timer expired, and
 * where each subject has its own timer, writes to a subject that is not open.
 */
export async function saveAnswer(
  db: SupabaseClient,
  userId: string,
  attemptId: string,
  patch: {
    questionId: string;
    selectedLabel: OptionLabel | null;
    /** JEE Section-B (NAT): the value the student typed. */
    numericResponse: number | null;
    /** A multiple-select question's ticked set (migration 0215); null = nothing ticked. */
    selectedLabels?: OptionLabel[] | null;
    isFlagged: boolean;
    timeSpentSecs: number;
  }
): Promise<{ ok: true } | { ok: false; expired: true } | { ok: false; sectionClosed: true }> {
  const attempt = await loadAttemptRow(db, userId, attemptId);
  const left = remainingSecs(attempt.expires_at, Date.now());
  if (attempt.status !== "in_progress" || left <= 0) {
    return { ok: false, expired: true };
  }
  if (attempt.section_secs) {
    const section = await sectionIndexOf(db, attempt.mock_id, patch.questionId);
    if (!canSaveInSection(attempt.section_secs, left, section)) return { ok: false, sectionClosed: true };
  }
  const { error } = await db.from("attempt_answers").upsert(
    {
      attempt_id: attemptId,
      question_id: patch.questionId,
      selected_label: patch.selectedLabel,
      numeric_response: patch.numericResponse,
      selected_labels: patch.selectedLabels && patch.selectedLabels.length > 0 ? patch.selectedLabels : null,
      is_flagged: patch.isFlagged,
      time_spent_secs: Math.max(0, Math.floor(patch.timeSpentSecs)),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "attempt_id,question_id" }
  );
  if (error) throw new MockError(500, `saveAnswer: ${error.message}`);
  return { ok: true };
}

/**
 * Re-grade a stored attempt WITHOUT writing anything.
 *
 * Exists for the `answer_correct` backfill, and it runs the SAME chain
 * submitAttempt does — getMockById → loadAnswerKey → loadSavedAnswers →
 * gradeMock — so a replayed verdict cannot disagree with the one the student
 * was shown. The cheap alternative, joining attempt_answers to
 * `options.is_correct` in SQL, is blind to numeric (JEE Section-B) responses and
 * knows nothing about GRACE, which `verdictFor` scores as correct whether or not
 * the student answered.
 *
 * Returns the per-question grace flags alongside the verdicts because the
 * caller needs both to decide what to record.
 */
export async function regradeAttempt(
  db: SupabaseClient,
  userId: string,
  attemptId: string
): Promise<{
  questions: { questionId: string; sectionKey: string; grace?: boolean }[];
  verdicts: Record<string, 1 | -1 | 0>;
  /** Which paper this was — the attempt-scoped drill names it in its header. */
  mock: { slug: string; title: string };
}> {
  const attempt = await loadAttemptRow(db, userId, attemptId);
  const mock = await getTakeableMockById(db, attempt.mock_id);
  if (!mock) throw new MockError(404, "Mock test not found");

  const ids = mock.questions.map((q) => q.questionId);
  const [key, answers] = await Promise.all([
    loadAnswerKey(db, ids),
    loadSavedAnswers(db, attemptId),
  ]);

  const gradeQuestions: MockGradeQuestion[] = mock.questions.map((q) => ({
    questionId: q.questionId,
    sectionKey: q.sectionKey,
    marks: q.marks,
    negMarks: q.negMarks,
    answer: key[q.questionId] ?? null,
    ...(q.grace ? { grace: true } : {}),
    ...(q.optionMarks ? { optionMarks: q.optionMarks } : {}),
    ...(q.msqScheme ? { msqScheme: q.msqScheme } : {}),
    ...(q.blankMarks ? { blankMarks: q.blankMarks } : {}),
  }));

  const result = gradeMock(gradeQuestions, answers);
  return {
    questions: gradeQuestions.map((q) => ({
      questionId: q.questionId,
      sectionKey: q.sectionKey,
      ...(q.grace ? { grace: true } : {}),
    })),
    verdicts: result.verdicts,
    mock: { slug: mock.slug, title: mock.title },
  };
}

export type AttemptSummary = {
  attemptId: string;
  status: "submitted" | "expired";
  score: number;
  maxScore: number;
  correct: number;
  /** Multiple-select answers that earned partial credit (0 on every other paper). */
  partial: number;
  wrong: number;
  skipped: number;
  /** `partial` is absent on attempts graded before migration 0215: read it as 0. */
  sectionScores: Record<string, { correct: number; partial?: number; wrong: number; skipped: number; score: number; maxScore: number }>;
};

/**
 * Grade + finalize an attempt. Idempotent: a second submit returns the stored
 * result. `reason` marks whether the timer ran out (status 'expired') or the
 * student submitted (status 'submitted') — both are terminal + graded.
 *
 * `at` is when the submit is recorded as having HAPPENED, and it defaults to
 * now so every live caller is unchanged. The expiry sweep passes the attempt's
 * own `expires_at` instead: grading a July attempt in September must not claim
 * it was sat in September, because `submitted_at` is what the report email
 * filters on and the activity rows' `created_at` is what the drill ladder sorts
 * by. See src/lib/mocks/sweep.ts.
 */
export async function submitAttempt(
  db: SupabaseClient,
  userId: string,
  attemptId: string,
  reason: "manual" | "expired" = "manual",
  at: Date = new Date()
): Promise<AttemptSummary> {
  const attempt = await loadAttemptRow(db, userId, attemptId);
  if (attempt.status !== "in_progress") {
    return readAttemptSummary(db, userId, attemptId);
  }
  // "Time is up" is the phone's claim; our clock decides (2026-12-10: a fast
  // phone clock ended tests 2 seconds in). Checked on the real now, not `at`.
  const nowMs = Date.now();
  if (reason === "expired" && isEarlyExpiredSubmit(attempt.expires_at, nowMs)) {
    throw new EarlyExpiryError(remainingSecs(attempt.expires_at, nowMs));
  }
  const mock = await getTakeableMockById(db, attempt.mock_id);
  if (!mock) throw new MockError(404, "Mock test not found");

  const ids = mock.questions.map((q) => q.questionId);
  const [key, answers] = await Promise.all([
    loadAnswerKey(db, ids),
    loadSavedAnswers(db, attemptId),
  ]);

  const gradeQuestions: MockGradeQuestion[] = mock.questions.map((q) => ({
    questionId: q.questionId,
    sectionKey: q.sectionKey,
    marks: q.marks,
    negMarks: q.negMarks,
    // A key that is somehow missing stays NULL rather than defaulting to "A" —
    // that old fallback silently marked every A-picker correct. verdictFor
    // scores a null key as skipped, so our defect can never cost a student marks.
    answer: key[q.questionId] ?? null,
    ...(q.grace ? { grace: true } : {}),
    ...(q.optionMarks ? { optionMarks: q.optionMarks } : {}),
    ...(q.msqScheme ? { msqScheme: q.msqScheme } : {}),
    ...(q.blankMarks ? { blankMarks: q.blankMarks } : {}),
  }));

  const result = gradeMock(gradeQuestions, answers);
  const status = reason === "expired" ? "expired" : "submitted";

  const { error } = await db
    .from("mock_attempts")
    .update({
      status,
      submitted_at: at.toISOString(),
      score: result.score,
      max_score: result.maxScore,
      correct_count: result.correct,
      partial_count: result.partial,
      wrong_count: result.wrong,
      skipped_count: result.skipped,
      section_scores: result.sectionScores,
      // NOT `at`. `submitted_at` is a claim about when the student stopped and
      // is backdated by the sweep; `updated_at` is a row-audit field and the row
      // is being touched NOW. Backdating it too erases the only trace of when
      // the sweep ran — which is exactly how a backfill becomes unauditable.
      updated_at: new Date().toISOString(),
    })
    .eq("id", attemptId)
    .eq("user_id", userId)
    .eq("status", "in_progress"); // guard: don't overwrite a concurrent submit
  if (error) throw new MockError(500, `submitAttempt: ${error.message}`);

  // Engagement spine (0052): log the graded submit + each missed question as
  // drill fuel. Reached ONLY on the first submit (the in_progress guard above),
  // so it's once-per-attempt. Best-effort — never blocks the result.
  const events: ActivityEvent[] = [
    {
      kind: "mock_submitted",
      refId: attemptId,
      refKind: "mock_attempt",
      metadata: {
        mockId: attempt.mock_id,
        // The mock's TYPE (migration 0088), so a readout can split chapter
        // tests from full papers without joining back to mock_tests.
        source: mock.source,
        scope: mock.scope,
        score: result.score,
        maxScore: result.maxScore,
        correct: result.correct,
        partial: result.partial,
        wrong: result.wrong,
        skipped: result.skipped,
      },
    },
  ];
  for (const gq of gradeQuestions) {
    if (gq.grace) continue; // a grace question is never "wrong" (no drill fuel)
    // Nor is a per-option (decision-making) question: a 1.5-mark judgement is
    // not a mistake to drill, and the drill has no way to show its marks.
    if (gq.optionMarks) continue;
    // Nor a multiple-select question: the drill serves one-answer questions and cannot
    // show a tick set (migration 0215). The bank card's MSQ check is the place to practise it.
    if (gq.answer?.kind === "msq") continue;
    // Read the verdict gradeMock already produced rather than re-deriving it.
    // Re-deriving was a second implementation of right-vs-wrong, and it silently
    // could not see a numeric (JEE Section-B) response at all.
    if (result.verdicts[gq.questionId] === -1) {
      events.push({
        kind: "answer_wrong",
        refId: gq.questionId,
        refKind: "question",
        metadata: { mockId: attempt.mock_id, sectionKey: gq.sectionKey },
      });
    }
  }

  // A correct answer is recorded ONLY where this student had already missed the
  // question — see lib/mocks/correctEvents.ts for why the symmetric version was
  // measured and rejected (20,250 rows to move the drill pool by 484). The read
  // happens before the write below, so rows from THIS attempt cannot count as
  // "previously".
  const recovered = selectAnswerCorrectEvents(
    gradeQuestions,
    result.verdicts,
    await loadPreviouslyMissed(db, userId, ids)
  );
  for (const r of recovered) {
    events.push({
      kind: "answer_correct",
      refId: r.questionId,
      refKind: "question",
      // Keyed so the backfill and this path cannot both write the same row.
      dedupeKey: answerCorrectDedupeKey(attemptId, r.questionId),
      metadata: { mockId: attempt.mock_id, sectionKey: r.sectionKey },
    });
  }

  await logActivityBatch(db, userId, events, at.getTime());
  // Fix Points (0245): each recovered question pays, if its miss was from before
  // the day of this attempt. Best-effort, never costs the submit.
  if (recovered.length > 0) {
    await awardFixPoints(createSupabaseAdminClient(), {
      userId,
      questionIds: recovered.map((r) => r.questionId),
      source: "mock",
      now: at,
    });
  }

  return {
    attemptId,
    status,
    score: result.score,
    maxScore: result.maxScore,
    correct: result.correct,
    partial: result.partial,
    wrong: result.wrong,
    skipped: result.skipped,
    sectionScores: result.sectionScores,
  };
}

/**
 * The subset of `questionIds` this student has an `answer_wrong` row for.
 *
 * Reads the engagement spine rather than re-deriving from `attempt_answers`,
 * because those rows ARE the record the drill ladder folds over — a second
 * derivation would be free to disagree with the thing it is meant to describe.
 *
 * Chunked at 200 because `.in()` puts the list in the URL: a 150-question GAT
 * paper is already close, and PostgREST answers an overflowed request line with
 * a bare `Bad Request`. That is a different limit from the 1000-row result cap.
 */
async function loadPreviouslyMissed(
  db: SupabaseClient,
  userId: string,
  questionIds: readonly string[]
): Promise<Set<string>> {
  const out = new Set<string>();
  const CHUNK = 200;
  for (let i = 0; i < questionIds.length; i += CHUNK) {
    const chunk = questionIds.slice(i, i + CHUNK);
    if (chunk.length === 0) continue;
    const { data, error } = await db
      .from("user_activity")
      .select("ref_id")
      .eq("user_id", userId)
      .in("kind", [...MISS_KINDS])
      .in("ref_id", chunk);
    // Best-effort, like the spine itself: failing to find past mistakes costs
    // one un-recorded recovery, which leaves the question DUE. Extra practice
    // is the safe direction; throwing here would cost the student their score.
    if (error) {
      console.error("loadPreviouslyMissed failed", error.message);
      return out;
    }
    for (const r of (data ?? []) as { ref_id: string }[]) out.add(r.ref_id);
  }
  return out;
}

async function loadSavedAnswers(
  db: SupabaseClient,
  attemptId: string
): Promise<Record<string, SavedAnswer>> {
  const out: Record<string, SavedAnswer> = {};
  const { data, error } = await db
    .from("attempt_answers")
    .select("question_id, selected_label, numeric_response, selected_labels, is_flagged, time_spent_secs")
    .eq("attempt_id", attemptId);
  if (error) throw new MockError(500, `loadSavedAnswers: ${error.message}`);
  for (const r of (data ?? []) as Record<string, unknown>[]) {
    out[r.question_id as string] = {
      selectedLabel: (r.selected_label as OptionLabel | null) ?? null,
      numericResponse:
        r.numeric_response === null || r.numeric_response === undefined
          ? null
          : Number(r.numeric_response),
      selectedLabels: Array.isArray(r.selected_labels) && r.selected_labels.length > 0 ? (r.selected_labels as OptionLabel[]) : null,
      isFlagged: Boolean(r.is_flagged),
      timeSpentSecs: (r.time_spent_secs as number) ?? 0,
    };
  }
  return out;
}

/** See loadAttemptRow for what a null `userId` means. */
async function readAttemptSummary(
  db: SupabaseClient,
  userId: string | null,
  attemptId: string
): Promise<AttemptSummary> {
  let q = db
    .from("mock_attempts")
    .select("status, score, max_score, correct_count, partial_count, wrong_count, skipped_count, section_scores")
    .eq("id", attemptId);
  if (userId !== null) q = q.eq("user_id", userId);
  const { data, error } = await q.single();
  if (error || !data) throw new MockError(404, "Attempt not found");
  return {
    attemptId,
    status: (data.status as "submitted" | "expired") ?? "submitted",
    score: Number(data.score ?? 0),
    maxScore: Number(data.max_score ?? 0),
    correct: (data.correct_count as number) ?? 0,
    partial: (data.partial_count as number) ?? 0,
    wrong: (data.wrong_count as number) ?? 0,
    skipped: (data.skipped_count as number) ?? 0,
    sectionScores: (data.section_scores as AttemptSummary["sectionScores"]) ?? {},
  };
}

export type RunnerState = {
  attempt: {
    id: string;
    status: "in_progress" | "submitted" | "expired";
    startedAt: string;
    expiresAt: string;
    /** Seconds per section when each subject has its own timer; null = one clock. */
    sectionSecs: number[] | null;
  };
  mock: {
    slug: string;
    title: string;
    /** The exam's DB name: the page reads its question-language default from it. */
    examName: string;
    durationSecs: number;
    sections: { key: string; label: string; count: number }[];
    marking: { correct: number; wrong: number };
    totalQuestions: number;
  };
  questions: MockQuestionView[];
  answers: Record<string, SavedAnswer>;
  /** The server's clock when the page was built: the runner counts down on it, never the phone's. */
  serverNow: string;
};

export type ReviewItem = {
  /** The bank question, for "Ask V about this question" on the review (2026-10-19). */
  questionId: string;
  position: number;
  sectionKey: string;
  text: string;
  context: string | null;
  imageUrl: string | null;
  options: ReviewOption[];
  /** "numeric" is JEE Section-B: no options, a typed answer. "msq": tick every correct option. */
  format: "mcq" | "numeric" | "msq";
  selectedLabel: OptionLabel | null;
  correctLabel: OptionLabel | null;
  /** A multiple-select question: what the student ticked, and every correct option. */
  selectedLabels: OptionLabel[];
  correctLabels: OptionLabel[];
  /** What the student typed, and the key, for a numeric question. */
  numericResponse: number | null;
  correctNumeric: number | null;
  /** The top of a numeric key printed as a range (migration 0214); null when exact. */
  correctNumericMax: number | null;
  verdict: 1 | -1 | 0;
  /** A multiple-select answer that earned partial credit (verdict stays -1). */
  partial: boolean;
  /** The marks this question earned, as the score counted them. */
  marksEarned: number;
  /** Seconds the student spent on it (0 = never opened); the review's time line. */
  timeSpentSecs?: number;
  /** Flagged "not sure" in the runner (Marks you gave back counts how those did). */
  isFlagged?: boolean;
  /** A wrong pick of the common trap (lib/questions/commonTrap), set by the result page. */
  trap?: boolean;
  solution: string | null;
  solutionImageUrl: string | null;
  /** Animated solution (0184), already checked; null when there is none. */
  solutionVisual?: unknown | null;
  /** Officially dropped/bonus: awarded to all. The correct-answer highlight is
   *  suppressed and a disclosure badge shown (see the result review UI). */
  grace: boolean;
  /** Marathi presentation, when the paper printed one (migration 0118). */
  translations?: { mr?: Translation };
  /** Officially cancelled by the exam body (0119) — shown in place of the NTA grace note. */
  cancelledNote?: string | null;
  /** "Asked in 3 papers: ..." (lib/questions/repeatLine), shown above the solution. */
  repeat?: RepeatLine | null;
};

export type AttemptReview = {
  summary: AttemptSummary;
  mock: {
    slug: string;
    title: string;
    /** The exam's DB name: the page reads its question-language default from it. */
    examName: string;
    sections: { key: string; label: string; count: number }[];
    /** 'custom' = a student's own practice test: no public page to link to. */
    scope: MockScope;
    /** The test's length, for sending a practice test to a friend (0163). */
    totalQuestions: number;
    durationSecs: number;
  };
  items: ReviewItem[];
};

/** Post-submit result + per-question review (student pick vs key + solution). */
export async function getAttemptReview(
  db: SupabaseClient,
  userId: string | null,
  attemptId: string
): Promise<{ status: "in_progress" | "submitted" | "expired"; slug: string; review: AttemptReview | null }> {
  const attempt = await loadAttemptRow(db, userId, attemptId);
  const mock = await getTakeableMockById(db, attempt.mock_id);
  if (!mock) throw new MockError(404, "Mock test not found");
  if (attempt.status === "in_progress") return { status: "in_progress", slug: mock.slug, review: null };

  const [summary, content, answers, repeats] = await Promise.all([
    readAttemptSummary(db, userId, attemptId),
    loadReviewQuestions(db, mock.questions),
    loadSavedAnswers(db, attemptId),
    loadRepeatLinesSafe(db, mock.questions.map((q) => q.questionId)),
  ]);

  const items: ReviewItem[] = mock.questions
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((s) => {
      const c = content.get(s.questionId);
      const grace = s.grace === true;
      const saved = answers[s.questionId];
      const selectedLabel = saved?.selectedLabel ?? null;
      const numericResponse = saved?.numericResponse ?? null;
      const key = c?.key ?? null;
      // Grace questions have no valid key (NTA awarded all): suppress the correct
      // highlight and count the row as awarded (verdict 1) for everyone.
      const correctLabel = grace || key?.kind !== "mcq" ? null : key.label;
      const correctLabels = grace || key?.kind !== "msq" ? [] : key.labels;
      const correctNumeric = grace || key?.kind !== "numeric" ? null : key.value;
      const correctNumericMax = grace || key?.kind !== "numeric" ? null : key.max ?? null;
      const format = c?.format ?? "mcq";
      // The verdict AND the marks come from the same function gradeMock sums, so the
      // score and this list cannot disagree (they were two implementations once).
      const outcome = questionOutcome(
        {
          questionId: s.questionId,
          sectionKey: s.sectionKey,
          marks: s.marks,
          negMarks: s.negMarks,
          answer: key,
          ...(grace ? { grace: true } : {}),
          ...(s.optionMarks ? { optionMarks: s.optionMarks } : {}),
          ...(s.msqScheme ? { msqScheme: s.msqScheme } : {}),
          ...(s.blankMarks ? { blankMarks: s.blankMarks } : {}),
        },
        saved
      );
      return {
        questionId: s.questionId,
        position: s.position,
        sectionKey: s.sectionKey,
        text: c?.text ?? "",
        context: chapterTestContext(c?.context ?? null, mock.scope),
        imageUrl: c?.imageUrl ?? null,
        options: c?.options ?? [],
        format,
        selectedLabel,
        correctLabel,
        selectedLabels: saved?.selectedLabels ?? [],
        correctLabels,
        numericResponse,
        correctNumeric,
        correctNumericMax,
        verdict: outcome.verdict,
        partial: outcome.partial,
        marksEarned: outcome.marks,
        timeSpentSecs: saved?.timeSpentSecs ?? 0,
        isFlagged: saved?.isFlagged ?? false,
        solution: c?.solution ?? null,
        solutionImageUrl: c?.solutionImageUrl ?? null,
        solutionVisual: c?.solutionVisual ?? null,
        grace,
        cancelledNote: c?.cancelledNote ?? null,
        repeat: repeats.get(s.questionId) ?? null,
        ...(c?.translations ? { translations: c.translations } : {}),
      };
    });

  return {
    status: attempt.status,
    slug: mock.slug,
    review: {
      summary,
      mock: {
        slug: mock.slug,
        title: mock.title,
        examName: mock.examName,
        sections: mock.sections,
        scope: mock.scope,
        totalQuestions: mock.totalQuestions,
        durationSecs: mock.durationSecs,
      },
      items,
    },
  };
}

/**
 * The same review, for a superadmin looking at ANOTHER student's attempt.
 *
 * Exists because the student path is own-row by construction — `.eq(user_id)`
 * plus own-row RLS — so every attempt row the admin dashboard rendered linked
 * to a page that 404'd and bounced the superadmin to /mock. This does not relax
 * the student path: it is a separate entry point that must be handed the
 * service-role client, and its ONLY route is superadmin-gated.
 */
export async function getAttemptReviewForAdmin(
  db: SupabaseClient,
  attemptId: string
) {
  return getAttemptReview(db, null, attemptId);
}

/** Everything the runner needs to render (or resume) an attempt. */
export async function getRunnerState(
  db: SupabaseClient,
  userId: string,
  attemptId: string
): Promise<RunnerState> {
  const attempt = await loadAttemptRow(db, userId, attemptId);
  const mock = await getTakeableMockById(db, attempt.mock_id);
  if (!mock) throw new MockError(404, "Mock test not found");
  const [views, answers] = await Promise.all([
    loadMockQuestionViews(db, mock.questions),
    loadSavedAnswers(db, attemptId),
  ]);
  // A chapter test shows a standard Assertion-Reason direction in place of the
  // printed one, whose question numbers belong to the full paper.
  const questions = views.map((q) => ({ ...q, context: chapterTestContext(q.context, mock.scope) }));
  return {
    attempt: {
      id: attempt.id,
      status: attempt.status,
      startedAt: attempt.started_at,
      expiresAt: attempt.expires_at,
      sectionSecs: attempt.section_secs,
    },
    mock: {
      slug: mock.slug,
      title: mock.title,
      examName: mock.examName,
      durationSecs: mock.durationSecs,
      sections: mock.sections,
      marking: mock.marking,
      totalQuestions: mock.totalQuestions,
    },
    questions,
    answers,
    // Read last, after the loads, so the few seconds the page takes to reach the
    // phone can only make the runner's clock gap small (time gained, never lost).
    serverNow: new Date().toISOString(),
  };
}
