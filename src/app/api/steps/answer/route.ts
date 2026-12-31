/**
 * POST /api/steps/answer: a pick on a Step by step check (migration 0374).
 * Body: { questionId, step, pick, seconds?, surface, visitorId? }: the step
 * the check stands before, the option tapped (0 to 2) or -1 for Skip, how long
 * the check was on screen, where (bank, board, daily, drill, mock, guide,
 * notes, basics, v_basics, back_basics, study), and for a signed-out visitor the visitor counter's browser id (qb_vid, 0318).
 *
 * Graded from the stored set, never from the request, and only while the set
 * matches the solution. One kept answer per person, question and step a day.
 * A signed-in student's first wrong pick of the day puts the question on the
 * Review list (a v_not_understood row, surface step_check), like V's check;
 * not from "basics" (lib/basics, 0395), "v_basics" or "back_basics" (0398) or "study" (0401),
 * whose questions they may never have seen.
 * No AI call.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkAndIncrement } from "@/lib/rate-limit";
import { getSessionUser } from "@/lib/auth";
import { getClientIp } from "@/lib/http";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { CHECK_SKIP } from "@/lib/chat/checkLine";
import { stepAnswerWho, stepCheckResult } from "@/lib/steps/core";
import { keepStepAnswer, loadFreshSteps } from "@/lib/steps/service";
import { VISITOR_ID_RE } from "@/lib/analytics/siteEvents";
import { logActivityOnce } from "@/lib/activity/service";
import { istDayKey } from "@/lib/email/dueNudge";

export const maxDuration = 10;

const HOUR_MS = 60 * 60 * 1000;
const LIMIT = 300; // per person (or connection when signed out) an hour: far above real use
const NO_STORE = { "Cache-Control": "no-store" };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SURFACES = new Set(["bank", "board", "daily", "drill", "mock", "guide", "notes", "basics", "v_basics", "back_basics", "study"]);
/** Quick questions on an idea, not on a question the student was doing: a miss there is no question to review. */
const IDEA_SURFACES = new Set(["basics", "v_basics", "back_basics", "study"]);

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const questionId = typeof body?.questionId === "string" && UUID_RE.test(body.questionId) ? body.questionId.toLowerCase() : null;
    const { step, pick, seconds, surface, visitorId } = body ?? {};
    if (
      !questionId ||
      typeof step !== "number" ||
      !Number.isInteger(step) ||
      typeof pick !== "number" ||
      !Number.isInteger(pick) ||
      pick < CHECK_SKIP ||
      pick > 2 ||
      typeof surface !== "string" ||
      !SURFACES.has(surface)
    ) {
      return fail("Invalid answer.", 400);
    }

    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    const visitor = typeof visitorId === "string" && VISITOR_ID_RE.test(visitorId) ? visitorId : null;
    const who = stepAnswerWho(userId, visitor);
    if (!who) return fail("Invalid answer.", 400);

    const admin = createSupabaseAdminClient();
    const bucket = userId ? `steps-answer:${userId}` : `steps-answer:ip:${getClientIp(request)}`;
    const rl = await checkAndIncrement(admin, bucket, { limit: LIMIT, windowMs: HOUR_MS });
    if (!rl.ok) {
      return NextResponse.json(
        { ok: false, error: "Too many requests." },
        { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfter) } }
      );
    }

    const settings = await readChatSettings(admin);
    if (!settings.stepByStep) return fail("Check not found.", 404);
    const fresh = await loadFreshSteps(admin, questionId);
    if (!fresh) return fail("Check not found.", 404);
    const result = stepCheckResult(fresh.set, step, pick);
    const check = fresh.set.steps[step]?.check;
    if (!result || !check) return fail("Check not found.", 404);

    const now = new Date();
    const day = istDayKey(now);
    const secs = typeof seconds === "number" && Number.isFinite(seconds) ? Math.min(3600, Math.max(0, Math.round(seconds))) : null;
    const { first } = await keepStepAnswer(admin, {
      question_id: questionId,
      step,
      solution_hash: fresh.hash,
      kind: check.kind,
      concept: check.concept,
      check_id: check.checkId ?? null,
      pick,
      correct: result === "skip" ? null : result === "right",
      seconds: secs,
      surface,
      who,
      user_id: userId,
      day,
    });

    const review = first && result === "wrong" && userId !== null && !IDEA_SURFACES.has(surface);
    if (review && userId) {
      await logActivityOnce(admin, userId, {
        kind: "v_not_understood",
        refId: questionId,
        refKind: "question",
        metadata: { surface: "step_check", step, kind: check.kind, concept: check.concept },
        // One per question per day: a second missed check on it is the same miss.
        dedupeKey: `v_not_understood:step:${userId}:${questionId}:${day}`,
      });
    }
    return NextResponse.json({ ok: true, result, first, review }, { headers: NO_STORE });
  } catch (err) {
    console.error("steps/answer route error", err);
    return fail("Something went wrong.", 500);
  }
}
