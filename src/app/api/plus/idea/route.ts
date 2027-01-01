/**
 * GET /api/plus/idea?question=<id>: whether V offers "Teach me this now" under
 * its answer on that question (0406, lib/plus/ask.ts), for students whose V is
 * V+. `offer: null` = no button. Without a question: `today`, the name of the
 * open lesson's idea or today's, for the top of V's window. Worked out from stored answers: no AI.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { shortName } from "@/lib/plus/ask";
import { readPlusInV } from "@/lib/plus/inV";
import { nameOf } from "@/lib/plus/names";
import { revising } from "@/lib/plus/plan";
import { askedIdea, loadMember, loadOpenLesson, todayOf } from "@/lib/plus/query";
import { examOnFor, getBelief } from "@/lib/plus/service";
import { todayLine } from "@/lib/plus/words";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const reply = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) return reply({ ok: false, error: "Please sign in." }, 401);
    const question = z.uuid().nullable().safeParse(request.nextUrl.searchParams.get("question"));
    if (!question.success) return reply({ ok: false, error: "Invalid request." }, 400);
    if (!(await readPlusInV(user.id))) return reply({ ok: true, offer: null, today: null });
    const admin = createSupabaseAdminClient();
    const [member, rl] = await Promise.all([loadMember(admin, user.id), checkAndIncrement(admin, `v-plus:${user.id}`, { limit: 300, windowMs: 60 * 60 * 1000 })]);
    if (!rl.ok) return reply({ ok: false, error: "Too many requests. Please try again in a little while." }, 429);
    if (!member) return reply({ ok: true, offer: null, today: null });
    const now = new Date();
    if (question.data === null) {
      const [rows, examOn, open] = await Promise.all([getBelief(member, now), examOnFor(member, now), loadOpenLesson(admin, user.id, now)]);
      const idea = open ? (open.gap ?? open.idea) : todayOf(rows, now, revising(examOn, now)).idea?.idea;
      return reply({ ok: true, today: idea ? shortName(await nameOf(rows.find((r) => r.idea === idea) ?? { idea, name: null })) : null });
    }
    const row = await askedIdea(admin, await getBelief(member, now), question.data);
    return reply({ ok: true, offer: row ? { name: shortName(await nameOf(row)), why: todayLine(row.reading.state, row.reading.lastRight) } : null });
  } catch (err) {
    console.error("v+ idea route error", err);
    return reply({ ok: false, error: "Something went wrong." }, 500);
  }
}
