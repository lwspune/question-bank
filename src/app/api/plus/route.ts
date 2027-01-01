/**
 * POST /api/plus: V+ (0402, src/lib/plus), for its members only.
 *
 *   { action: "start" }                                   the lesson set aside, else today's, picked by the server
 *   { action: "teach-me", questionId?, idea? }            a lesson on the idea behind a question V explained (0406), or on the idea its card named (0408)
 *   { action: "choose", to, idea | chapterId }            put in the plan ("in", one idea), take out ("out"), or forget that ("back") (0408)
 *   { action: "pick", questionId, label, seconds }        one try; the key is held back until the question is closed
 *   { action: "how", questionId, reason, note? }          after the second wrong try; answers with the solution
 *   { action: "check", checkId, pick | null, seconds }    a quick question (null = skipped)
 *   { action: "teach", step, pick, seconds }             a tap on a teaching step (lib/plus/teach)
 *   { action: "days", days }                             days a week they can study, for the plan (lib/plus/plan)
 *   { action: "taught" }                                  the idea has been read
 *
 * The others work on the caller's own open lesson, and only on the step it has
 * reached.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { revising } from "@/lib/plus/plan";
import { readPlusInV } from "@/lib/plus/inV";
import { answerCheck, answerQuestion, answerTeach, askedIdea, choose, firstTaught, loadMember, loadOpenLesson, markTaught, resumeLesson, sayHow, setDays, startAsked, startLesson } from "@/lib/plus/query";
import { examOnFor, getBelief } from "@/lib/plus/service";
import { DAYS_MAX, DAYS_MIN, REASONS, type Reason } from "@/lib/plus/session";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const NO_STORE = { "Cache-Control": "no-store" };
/** An hour: far above real use. */
const LIMIT = 300;
const seconds = z.number().finite().min(0).max(1e6).transform((s) => Math.min(3600, Math.round(s))).nullable().default(null);
const IDEA = z.string().min(3).max(300);
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start") }),
  z.object({ action: z.literal("teach-me"), questionId: z.uuid().nullable().default(null), idea: IDEA.nullable().default(null) }),
  z.object({ action: z.literal("choose"), to: z.enum(["in", "out", "back"]), idea: IDEA.nullable().default(null), chapterId: z.uuid().nullable().default(null) }),
  z.object({ action: z.literal("pick"), questionId: z.uuid(), label: z.string().regex(/^[A-F]$/), seconds }),
  z.object({ action: z.literal("how"), questionId: z.uuid(), reason: z.enum(Object.keys(REASONS) as [Reason, ...Reason[]]), note: z.string().trim().max(500).nullable().default(null) }),
  z.object({ action: z.literal("check"), checkId: z.uuid(), pick: z.number().int().min(0).max(2).nullable(), seconds }),
  z.object({ action: z.literal("teach"), step: z.number().int().min(0).max(9), pick: z.number().int().min(0).max(2), seconds }),
  z.object({ action: z.literal("days"), days: z.number().int().min(DAYS_MIN).max(DAYS_MAX) }),
  z.object({ action: z.literal("taught") }),
]);

const ok = (body: Record<string, unknown> = {}) => NextResponse.json({ ok: true, ...body }, { headers: NO_STORE });
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });
/** The lesson moved on in another tab. */
const MOVED = "This lesson has moved on. Please open it again.";

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) return fail("Please sign in.", 401);
    const body = Body.safeParse(await request.json().catch(() => null));
    if (!body.success) return fail("Invalid request.", 400);
    const admin = createSupabaseAdminClient();
    const now = new Date();
    const b = body.data;
    // Reads that need no other read go together: a tap waits for each round trip.
    const [member, rl, lesson] = await Promise.all([
      loadMember(admin, user.id),
      checkAndIncrement(admin, `v-plus:${user.id}`, { limit: LIMIT, windowMs: 60 * 60 * 1000 }),
      b.action === "days" || b.action === "teach-me" || b.action === "choose" ? null : loadOpenLesson(admin, user.id, now),
    ]);
    if (!member) return fail("Not found.", 404);
    if (!rl.ok) return fail("Too many requests. Please try again in a little while.", 429);

    if (b.action === "teach-me") {
      const rows = (await readPlusInV(user.id)) ? await getBelief(member, now) : [];
      const row = b.idea ? await firstTaught(rows.filter((r) => r.idea === b.idea)) : b.questionId ? await askedIdea(admin, rows, b.questionId) : null;
      return row && (await startAsked(admin, member, row, b.questionId, now)) ? ok() : fail("There is no lesson for this one yet.", 409);
    }
    if (b.action === "choose") {
      const rows = (await getBelief(member, now)).filter((r) => (b.idea ? r.idea === b.idea : r.chapterId === b.chapterId));
      // What goes first is taught, so it needs its steps; a whole chapter cannot go first.
      if (rows.length === 0 || (b.to === "in" && (!b.idea || !(await firstTaught(rows))))) return fail("That is not something I can plan yet.", 409);
      await choose(admin, member, rows.map((r) => r.idea), b.to, now);
      return ok();
    }
    if (b.action === "start") {
      if (lesson || (await resumeLesson(admin, user.id, now))) return ok();
      const [rows, examOn] = await Promise.all([getBelief(member, now), examOnFor(member, now)]);
      const made = await startLesson(admin, member, rows, now, revising(examOn, now));
      return made ? ok() : fail("There is nothing to work on right now.", 409);
    }
    if (b.action === "days") {
      await setDays(admin, user.id, b.days);
      return ok();
    }
    if (!lesson) return fail(MOVED, 409);
    if (b.action === "taught") {
      await markTaught(admin, lesson, now);
      return ok();
    }
    if (b.action === "teach") return (await answerTeach(admin, member, lesson, b, now)) ? ok() : fail(MOVED, 409);
    if (b.action === "check") return (await answerCheck(admin, member, lesson, b, now)) ? ok() : fail(MOVED, 409);
    if (b.action === "pick") {
      const result = await answerQuestion(admin, member, lesson, b, now);
      return result ? ok({ result }) : fail(MOVED, 409);
    }
    const shown = await sayHow(admin, member, lesson, b, now);
    return shown ? ok({ shown }) : fail(MOVED, 409);
  } catch (err) {
    console.error("v+ route error", err);
    return fail("Something went wrong.", 500);
  }
}
