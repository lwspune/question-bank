/**
 * POST /api/chat/board-answer: "Write it for the board" under V's explanation
 * of a written board question (owner, 2026-11-24; lib/chat/boardAnswer.ts,
 * migration 0286). The stored answer when its solution is unchanged, with no
 * AI call; else one written now and stored for every later student.
 *
 * Signed in only, like the explanation it sits under. Uses none of V's hourly
 * messages and no free answer (owner): the explanation already spent one. Its
 * own hourly limit stops a loop. Each answer shown is kept as a typed_question
 * row with reply_source 'board', so it sits in the conversation, V remembers
 * it, and it takes the thumbs.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { checkAndIncrement } from "@/lib/rate-limit";
import { getSessionUser } from "@/lib/auth";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { BOARD_ANSWER_MESSAGE, parseBoardAnswerRequest, serveBoardAnswer } from "@/lib/chat/boardAnswer";
import { boardAnswerDeps } from "@/lib/chat/boardAnswerServer";
import { recordChatInteraction } from "@/lib/chat/interactionsAdmin";
import { cleanPagePath, isConversationId } from "@/lib/chat/conversation";
import { planSiteForHost } from "@/lib/sites/intl";
import { readCountry } from "@/lib/acquisition/country";

// A first answer is one model call at low effort; most taps read the stored one.
export const maxDuration = 60;

const HOUR_MS = 60 * 60 * 1000;
const BOARD_LIMIT = 30; // per student per hour: far above a student working through a paper
const NO_STORE = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  try {
    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    if (!userId) return NextResponse.json({ error: "Sign in to get the board answer." }, { status: 401, headers: NO_STORE });

    const req = parseBoardAnswerRequest(await request.json().catch(() => null));
    if (!req) return NextResponse.json({ error: "Invalid question." }, { status: 400, headers: NO_STORE });

    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `chat-board:${userId}`, { limit: BOARD_LIMIT, windowMs: HOUR_MS });
    if (!rl.ok) {
      return NextResponse.json(
        { error: "Too many requests." },
        { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfter) } }
      );
    }

    const settings = await readChatSettings(admin);
    if (!settings.explainEnabled) {
      return NextResponse.json({ error: "V can't write board answers right now." }, { status: 503, headers: NO_STORE });
    }

    const result = await serveBoardAnswer(req.questionId, boardAnswerDeps(createSupabaseAnonClient(), admin, settings));
    if (result.kind === "not_found") return NextResponse.json({ error: "Question not found." }, { status: 404, headers: NO_STORE });
    if (result.kind === "not_board") {
      return NextResponse.json({ error: "This question has no board answer." }, { status: 422, headers: NO_STORE });
    }
    if (result.kind === "unavailable") {
      return NextResponse.json(
        { error: "V couldn't write the board answer just now. Please try again later." },
        { status: 503, headers: NO_STORE }
      );
    }

    const id = await recordChatInteraction(admin, {
      eventType: "typed_question",
      message: BOARD_ANSWER_MESSAGE,
      userId,
      askedQuestionId: req.questionId,
      reply: { text: result.answer, source: "board" },
      conversationId: isConversationId(req.conversationId) ? req.conversationId : null,
      pagePath: cleanPagePath(req.pagePath),
      site: planSiteForHost(request.headers.get("host")),
      country: readCountry(request.headers),
    });
    return NextResponse.json({ ok: true, answer: result.answer, marks: result.marks, id }, { headers: NO_STORE });
  } catch (err) {
    console.error("chat/board-answer route error", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500, headers: NO_STORE });
  }
}
