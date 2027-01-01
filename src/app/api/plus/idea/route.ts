/**
 * GET /api/plus/idea?question=<id>: whether V offers "Teach me this now" under
 * its answer on that question (0406, lib/plus/ask.ts), for students whose V is
 * V+. `offer: null` = no button. With ?reply=<id> too, V's own answer to them: when
 * their message says they are stuck, the offer is for the plan as well (0408,
 * lib/plus/choice.ts), read from the stored message, so their words are not sent again. Without either: `today`, the name of the
 * open lesson's idea or today's, for the top of V's window. Worked out from stored answers: no AI.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { readPlusInV } from "@/lib/plus/inV";
import { nameOf } from "@/lib/plus/names";
import { revising } from "@/lib/plus/plan";
import { loadNotesConceptIndex } from "@/lib/chat/conceptSearchServer";
import { explainedQuestionId } from "@/lib/chat/solutionFigure";
import type { ToolCallLog } from "@/lib/chat/anthropic";
import { isStuck, matchTopic, topicOf } from "@/lib/plus/choice";
import { shortName, weakestFirst } from "@/lib/plus/ask";
import { askedIdea, firstTaught, type IdeaRow, loadMember, loadOpenLesson, todayOf } from "@/lib/plus/query";
import { examOnFor, getBelief } from "@/lib/plus/service";
import { todayLine } from "@/lib/plus/words";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const reply = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

type Said = { message: string | null; tool_calls: ToolCallLog[] | null; asked_question_id: string | null };

/** The message V replied to, when it says they are stuck. Their own only. */
async function stuckReply(admin: ReturnType<typeof createSupabaseAdminClient>, userId: string, id: string): Promise<Said | null> {
  const { data, error } = await admin.from("chat_interactions").select("message, tool_calls, asked_question_id").eq("id", id).eq("user_id", userId).maybeSingle();
  if (error) throw new Error(`v+ reply: ${error.message}`);
  const said = data as Said | null;
  return said && isStuck(said.message) ? said : null;
}

async function stuckIdea(admin: ReturnType<typeof createSupabaseAdminClient>, rows: readonly IdeaRow[], said: Said): Promise<IdeaRow | null> {
  const question = explainedQuestionId(said.tool_calls) ?? said.asked_question_id;
  if (question) return askedIdea(admin, rows, question, true);
  const topic = topicOf(said.tool_calls);
  if (!topic) return null;
  const mine = new Map(rows.map((r) => [r.idea, r]));
  const cards = (await loadNotesConceptIndex()).flatMap((c) => (mine.has(`${c.subtopic}/${c.concept}`) ? [{ idea: `${c.subtopic}/${c.concept}`, name: c.name, topic: c.subtopicTitle }] : []));
  const meant = matchTopic(topic, cards).map((i) => mine.get(i)!);
  const weak = weakestFirst(meant, (r) => r.reading);
  return firstTaught([...weak, ...meant.filter((r) => !weak.includes(r))]);
}

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) return reply({ ok: false, error: "Please sign in." }, 401);
    const question = z.uuid().nullable().safeParse(request.nextUrl.searchParams.get("question"));
    const replied = z.uuid().nullable().safeParse(request.nextUrl.searchParams.get("reply"));
    if (!replied.success) return reply({ ok: false, error: "Invalid request." }, 400);
    if (!question.success) return reply({ ok: false, error: "Invalid request." }, 400);
    if (!(await readPlusInV(user.id))) return reply({ ok: true, offer: null, today: null });
    const admin = createSupabaseAdminClient();
    const [member, rl] = await Promise.all([loadMember(admin, user.id), checkAndIncrement(admin, `v-plus:${user.id}`, { limit: 300, windowMs: 60 * 60 * 1000 })]);
    if (!rl.ok) return reply({ ok: false, error: "Too many requests. Please try again in a little while." }, 429);
    if (!member) return reply({ ok: true, offer: null, today: null });
    const now = new Date();
    if (question.data === null && replied.data === null) {
      const [rows, examOn, open] = await Promise.all([getBelief(member, now), examOnFor(member, now), loadOpenLesson(admin, user.id, now)]);
      const idea = open ? (open.gap ?? open.idea) : todayOf(rows, now, revising(examOn, now)).idea?.idea;
      return reply({ ok: true, today: idea ? shortName(await nameOf(rows.find((r) => r.idea === idea) ?? { idea, name: null })) : null });
    }
    const [rows, said] = await Promise.all([getBelief(member, now), replied.data ? stuckReply(admin, user.id, replied.data) : null]);
    const stuck = said ? await stuckIdea(admin, rows, said) : null;
    const row = stuck ?? (question.data ? await askedIdea(admin, rows, question.data) : null);
    return reply({
      ok: true,
      offer: row ? { idea: row.idea, name: shortName(await nameOf(row)), why: todayLine(row.reading.state, row.reading.lastRight), plan: row.card.choice === "in" ? "in" : stuck ? "ask" : null } : null,
    });
  } catch (err) {
    console.error("v+ idea route error", err);
    return reply({ ok: false, error: "Something went wrong." }, 500);
  }
}
