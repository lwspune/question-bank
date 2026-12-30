/**
 * POST /api/chat/check: the student's answer to the check inside V's
 * explanation or hint (check as it goes, migration 0373, 2026-12-23). Body:
 * { id, pick }: the reply's row id and the option tapped (0 to 2), or -1 for
 * Skip.
 *
 * The pick is kept on the reply's own row, first tap only, and graded from the
 * check stored there, never from the request. A wrong pick puts the question on
 * the Review list like a No (a v_not_understood row, surface v_check, one per
 * question per day); a skip writes no miss. No AI call, so it uses none of the
 * hour's messages. Signed in only: checks are.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkAndIncrement } from "@/lib/rate-limit";
import { getSessionUser } from "@/lib/auth";
import { setReplyCheckPick } from "@/lib/chat/interactionsAdmin";
import { CHECK_SKIP, checkPickResult } from "@/lib/chat/checkLine";
import { notUnderstoodQuestionId } from "@/lib/chat/understood";
import { basicsCheckOn } from "@/lib/basics/check";
import { keepVCheckPick } from "@/lib/basics/checkQuery";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { logActivityOnce } from "@/lib/activity/service";
import { istDayKey } from "@/lib/email/dueNudge";

export const maxDuration = 10;

const HOUR_MS = 60 * 60 * 1000;
const CHECK_LIMIT = 200; // per student per hour: one tap a check, far above real use
const NO_STORE = { "Cache-Control": "no-store" };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });

export async function POST(request: NextRequest) {
  try {
    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    if (!userId) return fail("Sign in to answer the check.", 401);

    const body = (await request.json().catch(() => null)) as { id?: unknown; pick?: unknown } | null;
    const id = typeof body?.id === "string" && UUID_RE.test(body.id) ? body.id.toLowerCase() : null;
    const pick = body?.pick;
    if (!id || typeof pick !== "number" || !Number.isInteger(pick) || pick < CHECK_SKIP || pick > 2) {
      return fail("Invalid answer.", 400);
    }

    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `chat-check:${userId}`, { limit: CHECK_LIMIT, windowMs: HOUR_MS });
    if (!rl.ok) {
      return NextResponse.json(
        { ok: false, error: "Too many requests." },
        { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfter) } }
      );
    }

    const kept = await setReplyCheckPick(admin, { id, userId, pick });
    if (!kept) return fail("Check not found.", 404);
    const result = checkPickResult(kept.check, kept.pick);
    if (!result) return fail("Check not found.", 404);

    // The explained question, or for a hint the question they tapped Ask V on.
    const questionId = notUnderstoodQuestionId(kept) ?? kept.askedQuestionId;
    // A stored shared check is a pick on its idea too: a miss puts it in Back to basics (0398). Best effort.
    let learn: { concept: string; name: string } | null = null;
    if (kept.first && kept.check.checkId && questionId && result !== "skip" && basicsCheckOn(await readChatSettings(admin))) {
      const idea = await keepVCheckPick(admin, {
        userId,
        questionId,
        checkId: kept.check.checkId,
        picked: kept.check.options[kept.pick].text,
        now: new Date(),
      }).catch((err) => {
        console.error("chat/check idea save failed", err);
        return null;
      });
      if (result === "wrong") learn = idea;
    }
    if (kept.first && result === "wrong" && questionId) {
      const now = new Date();
      await logActivityOnce(admin, userId, {
        kind: "v_not_understood",
        refId: questionId,
        refKind: "question",
        metadata: { surface: "v_check", interactionId: id, after: kept.check.after },
        // One per question per day: a second missed check on it is the same miss.
        dedupeKey: `v_not_understood:check:${userId}:${questionId}:${istDayKey(now)}`,
      });
    }
    return NextResponse.json({ ok: true, result, pick: kept.pick, ...(learn ? { learn } : {}) }, { headers: NO_STORE });
  } catch (err) {
    console.error("chat/check route error", err);
    return fail("Something went wrong.", 500);
  }
}
