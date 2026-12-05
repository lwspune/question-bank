/**
 * /api/teacher/chat — the teacher site's chat bar (TEACHER_SITE_SPEC.md
 * Phase 3, migration 0322).
 *
 * POST { message, conversationId, paperIds, examId? }:
 *   1. signed in only;
 *   2. the message is written BEFORE the model is called, and the database
 *      refuses it past the day's limit (5 free, 100 on the Teacher Plan);
 *   3. the model works through the tools (lib/teacher/chat/tools), which pick
 *      real questions; it never names a question id;
 *   4. a failed answer is marked failed, which gives the turn back.
 * Returns { reply, paper, added, removed, allowance }: the browser replaces
 * "Your paper" with `paper`.
 *
 * GET returns today's { allowance } for the bar's "3 of 5 left today".
 * Never cached.
 */
import { NextResponse, type NextRequest } from "next/server";
import { askV } from "@/lib/chat/anthropic";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { parseChatRequest } from "@/lib/teacher/chat/core";
import { TEACHER_CHAT_SYSTEM, buildTeacherSystemTail } from "@/lib/teacher/chat/prompt";
import { readExamName, serverChatLoaders } from "@/lib/teacher/chat/server";
import { finishChatMessage, readChatAllowance, readChatHistory, reserveChatMessage } from "@/lib/teacher/chat/store";
import { buildTeacherChat } from "@/lib/teacher/chat/tools";

export const dynamic = "force-dynamic";
// Up to four model rounds plus the database reads.
export const maxDuration = 60;

const NO_STORE = { "Cache-Control": "no-store, private" } as const;
const HISTORY_EXCHANGES = 6;
const PLAN_LIMIT = 100;

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in to use the chat." }, { status: 401, headers: NO_STORE });
  try {
    const allowance = await readChatAllowance(createSupabaseAdminClient(), user.id);
    return NextResponse.json({ allowance }, { headers: NO_STORE });
  } catch (e) {
    console.error("teacher chat allowance failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not read today's messages." }, { status: 500, headers: NO_STORE });
  }
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in to use the chat." }, { status: 401, headers: NO_STORE });

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400, headers: NO_STORE });
  }
  const parsed = parseChatRequest(raw);
  if (!parsed.ok) return NextResponse.json({ error: parsed.message }, { status: 400, headers: NO_STORE });
  const req = parsed.value;

  const admin = createSupabaseAdminClient();
  let rowId: string;
  try {
    const reserved = await reserveChatMessage(admin, {
      userId: user.id,
      conversationId: req.conversationId,
      message: req.message,
    });
    if (!reserved.ok) {
      return NextResponse.json(
        {
          error: `You have used today's ${reserved.limit} messages. They come back at midnight, India time.`,
          allowance: { used: reserved.limit, limit: reserved.limit },
          offerPlan: reserved.limit < PLAN_LIMIT,
        },
        { status: 429, headers: NO_STORE }
      );
    }
    rowId = reserved.id;
  } catch (e) {
    console.error("teacher chat reserve failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not send. Please try again." }, { status: 500, headers: NO_STORE });
  }

  const failed = async (tokens?: Parameters<typeof finishChatMessage>[2]["tokens"], toolCalls?: unknown) => {
    await finishChatMessage(admin, rowId, { status: "failed", tokens, toolCalls }).catch((e) =>
      console.error("teacher chat: marking failed failed", e instanceof Error ? e.message : e)
    );
    return NextResponse.json(
      { error: "The chat could not answer just now. Please try again; this message was not counted." },
      { status: 502, headers: NO_STORE }
    );
  };

  try {
    const db = createSupabaseServerClient();
    const [history, examName, chat] = await Promise.all([
      readChatHistory(admin, user.id, req.conversationId, HISTORY_EXCHANGES),
      readExamName(db, req.examId),
      buildTeacherChat({ paper: req.paperIds, loaders: serverChatLoaders(db), seed: rowId }),
    ]);
    const answer = await askV({
      system: TEACHER_CHAT_SYSTEM,
      systemTail: buildTeacherSystemTail({ examName, paperText: chat.paperText }),
      message: req.message,
      tools: chat.tools,
      history: history.flatMap((h) => [
        { role: "user" as const, content: h.message },
        { role: "assistant" as const, content: h.reply },
      ]),
    });
    const tokens = {
      tokensIn: answer.tokensIn,
      tokensOut: answer.tokensOut,
      cacheReadTokens: answer.cacheReadTokens,
      cacheWriteTokens: answer.cacheWriteTokens,
      cacheWrite1hTokens: answer.cacheWrite1hTokens,
    };
    if (!answer.ok) {
      console.error("teacher chat answer failed", answer.error);
      return failed(tokens, answer.toolCalls);
    }
    const result = chat.result();
    await finishChatMessage(admin, rowId, {
      status: "ok",
      reply: answer.reply,
      added: result.added.length,
      removed: result.removed,
      tokens,
      toolCalls: answer.toolCalls,
    });
    const allowance = await readChatAllowance(admin, user.id);
    return NextResponse.json(
      { reply: answer.reply, paper: result.paper, added: result.added, removed: result.removed, allowance },
      { headers: NO_STORE }
    );
  } catch (e) {
    console.error("teacher chat failed", e instanceof Error ? e.message : e);
    return failed();
  }
}
