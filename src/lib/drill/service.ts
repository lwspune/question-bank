/**
 * `server-only` wrapper for the weak-area drill: session, client, and the order
 * the pieces run in. The rules live in the pure select.ts, the rows in query.ts.
 *
 * READS AND WRITES AS THE STUDENT. Every query here goes through the
 * RLS-bound client, so `user_activity`'s own-row policy is the authorization
 * and there is no service-role call for a route to mis-gate.
 */
import type { RepeatLine } from "@/lib/questions/repeatLine";
import { loadRepeatLinesSafe } from "@/lib/questions/repeatQuery";
import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logActivity, logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { selfMarkDedupeKey, type SelfMark } from "@/lib/questions/selfMark";
import { regradeAttempt, MockError } from "@/lib/mocks/service";
import { getOnboardingState } from "@/lib/profile/service";
import { siteFillExam } from "@/lib/sites/siteScope";
import { holdsSitePass } from "@/lib/billing/passScope";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { loadFocus } from "@/lib/me/focusServer";
import { getExamBySlug } from "@/lib/exam/examContext";
import { composeDailySet, fillUnseen, loadOwnPool } from "./compose";
import { readTraps } from "@/lib/questions/commonTrapServer";
import { ageText, checkBacksDue, MAX_CHECKS_IN_FILL, type CheckBack } from "./recheck";
import { onSite } from "@/lib/sites/siteScope";
import { fixedCount, questionState, scopeToAttempt, scopeToChapter, scopeToExam, selectDrill, DRILL_SIZE, type DrillEvent, type DueQuestion, type QuestionState } from "./select";
import type { DrillScope } from "./scope";
import { answerProgress, type AnswerProgress } from "./progress";
import { awardAnsweredMilestone } from "@/lib/celebrate/service";
import { awardFixPoints } from "@/lib/billing/fixPointsService";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { crowdTiers } from "@/lib/celebrate/crowdService";
import type { CrowdTier } from "@/lib/celebrate/crowd";
import { getPremiumLimits } from "@/lib/billing/premiumLimits";
import { istDayStartIso } from "@/lib/email/dueNudge";
import { ensureTodayExemptions } from "@/lib/path/service";
import { canAnswerDrillQuestion, drillAllowance, servedCount, type DrillAllowance, type DrillAllowanceInput } from "./allowance";
import {
  gradeDrillAnswer,
  loadDrillAnsweredToday,
  loadDrillEvents,
  loadDrillQuestions,
  loadQuestionEvents,
  loadQuestionRefs,
  loadWrittenAnswer,
  type DrillQuestion,
  type DrillVerdict,
} from "./query";

/** The surface tag on every activity row the drill writes.
 *
 *  Absent means the mock grader, which is where `answer_wrong` has come from
 *  since migration 0052 — the same "absent is the original surface" convention
 *  0107 set for `question_practiced`. Without it, a miss recorded in a drill
 *  would be indistinguishable in /dashboard/pmf from a miss in a real timed
 *  paper, and those two facts do not mean the same thing. */
export const DRILL_SURFACE = "drill";

/** A served question, flagged when it is NEW to this student (the daily-set
 *  fill, ENGAGEMENT_SPEC.md B2) rather than one they got wrong before. */
/** `repeat`: the "Asked in 3 papers" line shown after the answer (lib/questions/repeatLine).
 *  `check`: served as a check-back (lib/drill/recheck), with how long ago it was fixed. */
export type ServedQuestion = DrillQuestion & { isNew: boolean; repeat: RepeatLine | null; check: { age: string } | null };

export type OwnDrill = {
  questions: ServedQuestion[];
  /** How many of the served questions are new, not due. */
  fresh: number;
  /** Everything currently due, not just the five served — what the entry
   *  screen counts so the student can see the pool shrink. */
  dueTotal: number;
  /** Set when the drill was scoped to one attempt ("Fix these mistakes" from a
   *  result page): the paper's name for the header, and its due count. */
  scope: DrillScope | null;
  /** Today's free allowance (2026-10-05): "open" with a pass or the limit off. */
  allowance: DrillAllowance;
  /** The general drill narrowed to the exam in focus on /me (2026-11-08):
   *  its display name, for "MHT-CET only". Null with no focus or a scope. */
  focusExam: string | null;
};

/** The inputs to the free daily allowance. A failed read is "no limit": a
 *  student is never walled by our own error. */
async function readDrillAllowanceInput(
  db: ReturnType<typeof createSupabaseServerClient>,
  userId: string,
  now: Date,
  intl = false
): Promise<DrillAllowanceInput> {
  // Both reads at once: the server is a long way from the database, so a read
  // that waits for another costs a full round trip. Today's answers are read
  // even when no limit applies; a small own-row read is cheaper than the wait.
  const [limits, today, path] = await Promise.all([
    getPremiumLimits(db),
    loadDrillAnsweredToday(db, userId, istDayStartIso(now)).then(
      (rows) => ({ ok: true as const, rows }),
      (e: unknown) => ({ ok: false as const, e })
    ),
    // Today's board-path Fix questions (migration 0225) are not counted. A
    // failed read exempts nothing; with no pick yet, a path student gets today picked first.
    ensureTodayExemptions(db, userId, now),
  ]);
  // The pass that lifts THIS site's limit: on intl an IMAT pass, not www's.
  const hasPass = limits ? holdsSitePass(limits, intl ? "intl" : "pyqvault") : false;
  if (!limits || hasPass || limits.drillPerDay === null) {
    return { limit: null, hasPass, answeredToday: [], exempt: path.drillIds };
  }
  if (!today.ok) {
    console.error("drill allowance read failed", today.e);
    return { limit: null, hasPass: false, answeredToday: [], exempt: path.drillIds };
  }
  return { limit: limits.drillPerDay, hasPass: false, answeredToday: today.rows, exempt: path.drillIds };
}

/** How many of the oldest check-backs to resolve taxonomy for: enough to fill a
 *  five-question set after the ineligible ones drop out, without reading a
 *  heavy student's whole history of fixes on every drill. */
const CHECK_CANDIDATES = 40;

/**
 * Check-backs this student can be served HERE: still a drillable PUBLIC
 * question (the same eligibility gate as the due pool), on this site, and in
 * the exam focus when there is one. Oldest fix first.
 */
async function eligibleCheckBacks(
  db: ReturnType<typeof createSupabaseServerClient>,
  events: readonly DrillEvent[],
  now: Date,
  intl: boolean,
  focusExamName: string | null
): Promise<CheckBack[]> {
  const due = checkBacksDue(events, now).slice(0, CHECK_CANDIDATES);
  if (due.length === 0) return [];
  const refs = await loadQuestionRefs(db, due.map((c) => c.questionId));
  return due.filter((c) => {
    const ref = refs.get(c.questionId);
    return ref !== undefined && onSite(ref.exam, intl) && (!focusExamName || ref.exam === focusExamName);
  });
}

export async function getOwnDrill(
  opts: { attemptId?: string | null; chapterId?: string | null; path?: boolean; checks?: boolean; now?: Date; intl?: boolean } = {}
): Promise<OwnDrill | null> {
  // intl.pyqvault.com drills the international exams alone (2026-11-06).
  const intl = opts.intl ?? false;
  const now = opts.now ?? new Date();
  const db = createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) return null;

  const unscoped = !opts.path && !opts.attemptId && !opts.chapterId && !opts.checks;
  const [pool, allowanceInput, focus] = await Promise.all([
    loadOwnPool(db, user.id, now, intl),
    readDrillAllowanceInput(db, user.id, now, intl),
    // The exam focus on /me (2026-11-08), for the general drill on www only:
    // a paper, chapter or path scope already names its questions. A failed
    // read is no focus, the drill as it was.
    unscoped && !intl
      ? getExamIdMap()
          .then((ids) => loadFocus(db, user.id, ids))
          .catch((e: unknown) => {
            console.error("drill focus read failed", e instanceof Error ? e.message : e);
            return null;
          })
      : Promise.resolve(null),
  ]);
  const allowance = drillAllowance(allowanceInput);
  // Today's free questions decide the set size: five, or what is left.
  let size = servedCount(allowance, DRILL_SIZE);
  // Focused: the badge on /me counted this exam's mistakes, so serve those.
  let drillable = scopeToExam(pool.drillable, focus?.filterExamName ?? null);
  let scope: OwnDrill["scope"] = null;
  const focusExam =
    focus?.selected && focus.filterExamName ? (getExamBySlug(focus.selected)?.displayName ?? null) : null;

  // The board path's Fix task (2026-11-07): exactly today's Fix questions, the
  // ones the server stored with today's tasks. They are free (§6), so the set
  // is all of them whatever is left of the day's allowance.
  if (opts.path) {
    const fixIds = new Set(allowanceInput.exempt ?? []);
    drillable = pool.drillable.filter((q) => fixIds.has(q.questionId));
    scope = { kind: "path" };
    size = drillable.length;
  }

  // "Fix these mistakes" from a result page: NARROW the pool to that attempt's
  // wrong answers. Narrow only — a question fixed since stays out (see
  // scopeToAttempt). An attempt that is not this student's, or does not exist,
  // degrades to the general drill rather than 404ing a page whose only job is
  // to serve practice.
  if (opts.path) {
    // Narrowed above.
  } else if (opts.attemptId) {
    try {
      const graded = await regradeAttempt(db, user.id, opts.attemptId);
      const wrong = new Set(
        Object.entries(graded.verdicts)
          .filter(([, v]) => v === -1)
          .map(([id]) => id)
      );
      drillable = scopeToAttempt(drillable, wrong);
      scope = { kind: "attempt", attemptId: opts.attemptId, title: graded.mock.title, mockSlug: graded.mock.slug };
    } catch (e) {
      if (!(e instanceof MockError)) throw e;
    }
  } else if (opts.chapterId) {
    // A chapter's Fix button in /me's Weak spots (2026-11-06): the same
    // narrowing, to one chapter. Its name comes from the pool itself; a
    // chapter with nothing due keeps the scope (so the page says "nothing
    // left in this chapter") only if it can still be named.
    const chapterId = opts.chapterId;
    const named = pool.drillable.find((q) => q.chapterId === chapterId)?.chapter ?? (await chapterName(db, chapterId));
    if (named) {
      drillable = scopeToChapter(drillable, chapterId);
      scope = { kind: "chapter", chapterId, title: named };
    }
  }

  // Check-backs only (the Review tab's "Check now", 2026-12-03): fixed
  // questions due a check, oldest fix first, and nothing else.
  if (opts.checks && !opts.path && !opts.attemptId && !opts.chapterId) {
    const checks = await eligibleCheckBacks(db, pool.events, now, intl, null);
    scope = { kind: "checks" };
    if (size === 0 || checks.length === 0) return { questions: [], fresh: 0, dueTotal: checks.length, scope, allowance, focusExam };
    const ids = checks.slice(0, size).map((c) => c.questionId);
    const questions = await serve(db, ids, new Set(), new Map(checks.map((c) => [c.questionId, c.fixedAt])), now);
    return { questions, fresh: 0, dueTotal: checks.length, scope, allowance, focusExam };
  }

  if (size === 0) return { questions: [], fresh: 0, dueTotal: drillable.length, scope, allowance, focusExam };

  const picked = selectDrill(drillable, size);

  // THE FILL (B2). An unscoped drill short of five is topped up with unseen
  // PYQs: from the subtopics this student has got wrong most often, then from
  // their target exam. A scoped drill ("fix these from this paper") is not
  // filled — it promised that paper's mistakes and nothing else.
  let fresh: string[] = [];
  // Check-backs (lib/drill/recheck) take places waiting mistakes left empty,
  // before new questions; the general drill only, as with the fill.
  let checks: CheckBack[] = [];
  if (!scope && picked.length < size) {
    checks = await eligibleCheckBacks(db, pool.events, now, intl, focus?.filterExamName ?? null);
  }
  const checkIds = checks.map((c) => c.questionId);
  const checkSlots = Math.min(checkIds.length, MAX_CHECKS_IN_FILL, Math.max(0, size - picked.length));
  if (!scope && picked.length + checkSlots < size) {
    // A focused drill tops up from the focus exam, never another one.
    const { targetExams } = focus?.selected && focus.filterExamName ? { targetExams: [focus.selected] } : await getOnboardingState(db, user.id);
    const slug = siteFillExam(targetExams, intl);
    const examId = slug ? ((await getExamIdMap())[slug] ?? null) : null;
    fresh = await fillUnseen(db, user.id, pool.events, size - picked.length - checkSlots, examId, intl, focus?.filterExamName ?? null);
  }

  const set = composeDailySet(picked, fresh, size, checkIds);
  if (set.length === 0) return { questions: [], fresh: 0, dueTotal: drillable.length, scope, allowance, focusExam };

  const fixedAt = new Map(checks.map((c) => [c.questionId, c.fixedAt]));
  const questions = await serve(
    db,
    set.map((s) => s.questionId),
    new Set(set.filter((s) => s.origin === "new").map((s) => s.questionId)),
    new Map(set.filter((s) => s.origin === "check").map((s) => [s.questionId, fixedAt.get(s.questionId)!])),
    now
  );

  return {
    questions,
    fresh: questions.filter((q) => q.isNew).length,
    dueTotal: drillable.length,
    scope,
    allowance,
    focusExam,
  };
}

/** The served questions for these ids, in the loader's order, each marked new
 *  or check-back. */
async function serve(
  db: ReturnType<typeof createSupabaseServerClient>,
  ids: string[],
  fresh: ReadonlySet<string>,
  checkFixedAt: ReadonlyMap<string, string>,
  now: Date
): Promise<ServedQuestion[]> {
  const [loaded, repeats] = await Promise.all([loadDrillQuestions(db, ids), loadRepeatLinesSafe(db, ids)]);
  return loaded.map((q) => {
    const fixedAt = checkFixedAt.get(q.id);
    return {
      ...q,
      isNew: fresh.has(q.id),
      repeat: repeats.get(q.id) ?? null,
      check: fixedAt ? { age: ageText(fixedAt, now) } : null,
    };
  });
}

/** Today's free allowance, for a page that serves a drill question outside getOwnDrill (/drill/basics). */
export async function getOwnAllowance(
  db: ReturnType<typeof createSupabaseServerClient>,
  userId: string,
  now: Date,
  intl: boolean
): Promise<DrillAllowance> {
  return drillAllowance(await readDrillAllowanceInput(db, userId, now, intl));
}

/** One question the student missed, as the drill serves it; null if it can no longer be served. */
export async function serveMissed(
  db: ReturnType<typeof createSupabaseServerClient>,
  questionId: string,
  now: Date
): Promise<ServedQuestion | null> {
  return (await serve(db, [questionId], new Set(), new Map(), now))[0] ?? null;
}

/** These questions as the drill serves them, in this order, for Study with V (lib/study). One that can no longer be served is left out. */
export function serveThese(
  db: ReturnType<typeof createSupabaseServerClient>,
  questionIds: string[],
  now: Date
): Promise<ServedQuestion[]> {
  return serve(db, questionIds, new Set(), new Map(), now);
}

/** The free daily allowance is used up; the route answers 402. */
export type DrillLimitReached = { limitReached: true; limit: number };

/** The rate limit refused the answer; the route answers 429. Nothing was written. */
export type DrillRateLimited = { rateLimited: true };

export type AnswerOutcome = DrillVerdict & {
  recorded: boolean;
  /** What this answer did to the question (lib/drill/progress). */
  progress: AnswerProgress;
  /** Questions fixed in all, set only when THIS answer fixed one. */
  fixedTotal: number | null;
  /** An "N answered" milestone this answer newly reached, else null. */
  milestone: number | null;
  /** "Beat the crowd" tier for a right answer on a checked question, else null. */
  crowd: CrowdTier | null;
  /** THIS answer earned a Vault Point (migration 0245): "next" for a pass holder, whose points lower their next pass. */
  vaultPoint: "pass" | "next" | null;
  /** The common trap's option when a wrong pick chose it (lib/questions/commonTrap), else null. */
  trap: string | null;
};

/** The ladder total, alongside the due pool, for the pulse (2026-10-04). Same
 *  read, same fold, so "Fixed" and the due count cannot disagree. */
export async function getOwnLadder(
  db: ReturnType<typeof createSupabaseServerClient>,
  userId: string,
  now: Date = new Date()
): Promise<{ due: DueQuestion[]; fixed: number; events: DrillEvent[] }> {
  const pool = await loadOwnPool(db, userId, now);
  return { due: pool.drillable, fixed: fixedCount(pool.events, now), events: pool.events };
}

/**
 * Grade one answer and record it.
 *
 * THE RECORD IS THE POINT, and its failure mode is deliberately conservative.
 * `logActivity` is best-effort and swallows its error, which would normally be
 * a poor fit for a write that decides whether a question is ever served again —
 * except that the direction it fails in is the safe one. A lost `answer_correct`
 * leaves the question DUE, so the student sees it again; there is no way for a
 * dropped write to retire a question the student has not actually fixed. Extra
 * practice is the failure, and that is not a failure worth blocking an answer
 * for.
 */
export async function recordDrillAnswer(
  userId: string,
  questionId: string,
  /** The tapped option's label, or on a WRITTEN question the student's own
   *  verdict (2026-10-28): Understood counts as right, Review later as wrong. */
  answer: string | { selfMark: SelfMark },
  opts: { allowed?: Promise<boolean>; intl?: boolean } = {}
): Promise<AnswerOutcome | DrillLimitReached | DrillRateLimited | null> {
  const db = createSupabaseServerClient();
  const now = new Date();

  // ROUND 1, every read that needs no other read, at once (2026-10-07). The
  // server runs in Washington and the database in Mumbai, so each read that
  // waits for another costs a full round trip: measured that night at ~650 ms,
  // with eight of them in a row, so a tap took ~5 s to show its verdict.
  // `allowed` is the route's rate-limit check, started before this was called:
  // it is awaited here, with the reads, and nothing is written until it says yes.
  // "Missed before?" matters only for a right answer, but a wrong one waiting
  // for it would cost a round, so it is asked every time. Its failure is held
  // until it is needed, so it can never break a wrong answer.
  const [allowed, allowanceInput, verdict, priorWrong] = await Promise.all([
    opts.allowed ?? Promise.resolve(true),
    // Today's free allowance, checked BEFORE the verdict leaves the server:
    // the key first reaches the browser in this answer's reply, so refusing
    // here is a real limit.
    readDrillAllowanceInput(db, userId, now, opts.intl ?? false),
    typeof answer === "string"
      ? gradeDrillAnswer(db, questionId, answer)
      : selfMarkVerdict(db, questionId, answer.selfMark),
    // The question's history BEFORE this answer: "missed before?" for a
    // right answer, and whether it was already fixed (a check-back, 2026-12-03,
    // lib/drill/recheck), which makes the answer "held" or "slipped".
    loadQuestionEvents(db, userId, questionId).then(
      (events) => ({ ok: true as const, yes: events.some((e) => !e.correct), before: questionState(events, now) }),
      (e: unknown) => ({ ok: false as const, e })
    ),
  ]);
  if (!allowed) return { rateLimited: true };
  if (!canAnswerDrillQuestion(allowanceInput, questionId)) {
    return { limitReached: true, limit: allowanceInput.limit ?? 0 };
  }
  if (!verdict) return null;

  // A correct answer is a RECOVERY only if they had got it wrong before — that
  // is what `answer_correct` means (lib/mocks/correctEvents.ts), and one of
  // them fixes the question. A NEW question (the B2 fill) answered
  // right is plain practice: recorded as `question_practiced` so it joins the
  // seen set and never returns as new, without pretending to be a recovery.
  // A wrong answer enters the ladder either way.
  let kind: "answer_wrong" | "answer_correct" | "question_practiced" = "answer_wrong";
  if (verdict.correct) {
    if (!priorWrong.ok) throw priorWrong.e;
    kind = priorWrong.yes ? "answer_correct" : "question_practiced";
  }

  // A check-back's answer says so on its row, for the fix-checks readout.
  const stateBefore = priorWrong.ok ? priorWrong.before : undefined;
  const check = stateBefore === "retired" ? (verdict.correct ? "held" : "slipped") : null;

  // ROUND 2, the write. A self-mark carries `selfMark` where a pick carries
  // `chose`, so a read can always tell a self-judged answer from a graded one,
  // and its tap is recorded beside it (kind self_mark, migration 0196).
  const picked = typeof answer === "string";
  await Promise.all([
    logActivity(db, userId, {
      kind,
      refId: questionId,
      refKind: "question",
      metadata: {
        surface: DRILL_SURFACE,
        ...(picked ? { chose: answer.toUpperCase() } : { selfMark: answer.selfMark }),
        ...(kind === "question_practiced" ? { correct: true } : {}),
        ...(check ? { check } : {}),
      },
    }),
    picked
      ? Promise.resolve()
      : logActivityOnce(db, userId, {
          kind: "self_mark",
          refId: questionId,
          refKind: "question",
          metadata: { surface: DRILL_SURFACE, mark: answer.selfMark },
          dedupeKey: selfMarkDedupeKey(answer.selfMark, DRILL_SURFACE, userId, questionId, now),
        }),
  ]);

  // ROUND 3, everything that reads the log after the write, at once. The
  // milestone counts THIS answer, so it cannot move before the write. No crowd
  // on a written question: nobody's written answer is graded, so there is none.
  // A Fix Point (0245) needs a GRADED fix: a self-marked "Understood" is the
  // student's own word, so it moves the drill but pays nothing. Not on intl,
  // whose passes take no discount.
  const pays = kind === "answer_correct" && picked && !opts.intl;
  // The common trap (2026-12-03): a wrong PICK that chose the option most other
  // students who miss this question pick. Best effort: a failed read shows no line.
  const chose = typeof answer === "string" ? answer.toUpperCase() : null;
  const [readBack, milestone, tiers, earned, trap] = await Promise.all([
    readProgress(db, userId, questionId, kind, verdict.correct, now, stateBefore),
    awardAnsweredMilestone(db, userId),
    verdict.correct && picked ? crowdTiers([questionId]) : Promise.resolve(new Map<string, CrowdTier>()),
    pays
      ? awardFixPoints(createSupabaseAdminClient(), { userId, questionIds: [questionId], source: "drill", now })
      : Promise.resolve([] as string[]),
    !verdict.correct && chose
      ? readTraps(createSupabaseAdminClient(), [questionId], userId)
          .then((m) => (m.get(questionId) === chose ? chose : null))
          .catch((e: unknown) => {
            console.error("drill common trap read failed", e instanceof Error ? e.message : e);
            return null;
          })
      : Promise.resolve(null),
  ]);
  if (trap) {
    const seen = surfaceViewedEvent(userId, "common_trap", now, questionId);
    await logActivityOnce(db, userId, {
      ...seen,
      dedupeKey: `${seen.dedupeKey}:${questionId}`,
      metadata: { ...seen.metadata, action: "shown", from: "drill", questionId },
    });
  }

  return {
    ...verdict,
    recorded: true,
    ...readBack,
    trap,
    milestone,
    crowd: tiers.get(questionId) ?? null,
    // A pass holder's point still counts toward their next pass, but "1% off
    // the pass" means nothing to them today, so V does not say it.
    vaultPoint: earned.length > 0 ? (allowanceInput.hasPass ? "next" : "pass") : null,
  };
}

/**
 * The verdict for a self-marked WRITTEN question, in the grader's shape: the
 * student's tap decides right or wrong, and the model answer rides back as the
 * solution. Null when the question is not a PUBLIC written one, the same "no
 * key to grade against" null the grader returns.
 */
async function selfMarkVerdict(
  db: ReturnType<typeof createSupabaseServerClient>,
  questionId: string,
  mark: SelfMark
): Promise<DrillVerdict | null> {
  const written = await loadWrittenAnswer(db, questionId);
  if (!written) return null;
  return {
    correct: mark === "understood",
    correctLabel: null,
    solution: written.solution,
    solutionImageUrl: written.solutionImageUrl,
    solutionVisual: null,
  };
}

/**
 * What the answer did, read back from the log the write just joined. If that
 * write was lost the read still sees the miss, so the student is told "right"
 * rather than "fixed" — the same safe direction as the rule.
 */
async function readProgress(
  db: ReturnType<typeof createSupabaseServerClient>,
  userId: string,
  questionId: string,
  kind: "answer_wrong" | "answer_correct" | "question_practiced",
  correct: boolean,
  now: Date,
  stateBefore?: QuestionState
): Promise<{ progress: AnswerProgress; fixedTotal: number | null }> {
  // Already fixed before this answer: a check-back held or slipped. Nothing
  // was newly fixed, so no running total.
  if (stateBefore === "retired") {
    return { progress: answerProgress({ correct, stateAfter: correct ? "retired" : "due", stateBefore }), fixedTotal: null };
  }
  let progress: AnswerProgress = correct ? "right" : "wrong";
  let fixedTotal: number | null = null;
  if (kind !== "answer_correct") return { progress, fixedTotal };
  try {
    const events = await loadQuestionEvents(db, userId, questionId);
    progress = answerProgress({ correct: true, stateAfter: questionState(events, now) });
    if (progress === "fixed") fixedTotal = fixedCount(await loadDrillEvents(db, userId), now);
  } catch (e) {
    console.error("drill progress read failed", e);
  }
  return { progress, fixedTotal };
}

/**
 * Record a finished drill.
 *
 * SEPARATE from the per-answer rows because it answers a different question:
 * those are telemetry about questions, this is the FEATURE event
 * /dashboard/pmf counts adoption and retention lift on (`drill_completed` has
 * carried the label "Weak-area drills" since 0103 with nothing ever emitting
 * it).
 *
 * IT DELIBERATELY CARRIES NO SCORE. The obvious metadata — answered, correct —
 * could only come from the client's own tally, and the browser has no authority
 * over what it got right; a number that is merely asserted has no business in
 * an append-only record next to numbers that were graded. Every verdict is
 * already an `answer_correct` / `answer_wrong` row written by the server at the
 * moment it graded, so a drill's score is DERIVABLE from the log rather than
 * restated in it — the same rule question_item_stats follows about never
 * storing a pooled number it can compute at read time.
 */
export async function recordDrillCompleted(questionIds: readonly string[]): Promise<void> {
  const db = createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) return;

  await logActivity(db, user.id, {
    kind: "drill_completed",
    refKind: "drill",
    // `size` is a shape, not a claim about performance: it says how long the
    // rep was, which is the one thing the answer rows cannot say on their own
    // if the student abandoned it half way.
    metadata: { surface: DRILL_SURFACE, size: questionIds.length },
  });
}

/** A chapter's name, for a chapter-scoped drill with nothing left due. Null
 *  for an id that names no chapter: the page then serves the general drill. */
async function chapterName(db: ReturnType<typeof createSupabaseServerClient>, chapterId: string): Promise<string | null> {
  const { data, error } = await db.from("chapters").select("name").eq("id", chapterId).maybeSingle();
  if (error) {
    console.error("drill chapter name read failed", error.message);
    return null;
  }
  return (data?.name as string | undefined) ?? null;
}
