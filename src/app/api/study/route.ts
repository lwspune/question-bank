/**
 * POST /api/study: Study with V (0401, src/lib/study), signed in only.
 *
 *   { action: "start", chapterId, minutes, practice? }  makes the lesson (the
 *     server picks what is in it) and drops one left open. `practice`: straight
 *     to the questions, for "I know the basics".
 *   { action: "learnt", id }  the student has read the ideas.
 *
 * Everything else about a lesson comes from the answers the quick checks and
 * the drill already store, so there is nothing more to send.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { loadOwnPool } from "@/lib/drill/compose";
import { getOwnAllowance } from "@/lib/drill/service";
import { checkAndIncrement } from "@/lib/rate-limit";
import { isIntlHost } from "@/lib/sites/intl";
import { getBasicsPlan } from "@/lib/basics/service";
import { lengthThatFits, parseMinutes, studyOn } from "@/lib/study/core";
import { markLearnt, pickQuestions, startLesson } from "@/lib/study/query";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE = { "Cache-Control": "no-store" };
/** An hour: far above real use. */
const LIMIT = 60;

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });
const uuid = (v: unknown) => (typeof v === "string" && UUID_RE.test(v) ? v.toLowerCase() : null);

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) return fail("Please sign in.", 401);
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const id = uuid(body?.action === "learnt" ? body.id : body?.action === "start" ? body.chapterId : null);
    if (!body || !id) return fail("Invalid request.", 400);
    if (isIntlHost(request.headers.get("host"))) return fail("Not found.", 404);

    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `study:${user.id}`, { limit: LIMIT, windowMs: 60 * 60 * 1000 });
    if (!rl.ok) return fail("Too many requests. Please try again in a little while.", 429);
    if (!studyOn(await readChatSettings(admin))) return fail("Not found.", 404);

    const now = new Date();
    if (body.action === "learnt") {
      await markLearnt(admin, user.id, id, now);
      return NextResponse.json({ ok: true }, { headers: NO_STORE });
    }

    const db = createSupabaseServerClient();
    const [pool, allowance] = await Promise.all([loadOwnPool(db, user.id, now), getOwnAllowance(db, user.id, now, false)]);
    const minutes = lengthThatFits(parseMinutes(body.minutes), allowance.kind === "open" ? null : allowance.kind === "free" ? allowance.left : 0);
    if (!minutes) return fail("You've used today's free questions. More come back tomorrow.", 402);
    const plan = await getBasicsPlan(user.id, id, pool.drillable, now, { skipToday: true });
    if (!plan) return fail("There is no lesson on this chapter right now. Please pick another.", 409);
    const lesson = await startLesson(admin, { userId: user.id, chapterId: id, minutes, plan, now });
    if (body.practice === true) await pickQuestions(db, admin, user.id, lesson, []);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (err) {
    console.error("study route error", err);
    return fail("Something went wrong.", 500);
  }
}
