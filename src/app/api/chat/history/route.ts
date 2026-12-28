/**
 * GET /api/chat/history: a signed-in student's latest conversation with V, so
 * it follows them to another device (migration 0159). Signed out: nothing.
 * The chat window keeps whichever is newer, this or its own copy
 * (lib/chat/localChat preferNewer). `unread` counts late answers (0160) not yet
 * opened: the window shows a badge for them. Never cached: one person's chat.
 * The newest "teach me <chapter>" reply gets its chapter map card back (2026-12-24).
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getSessionUser } from "@/lib/auth";
import { readLatestConversation, readUnreadFollowupConversation } from "@/lib/chat/interactionsAdmin";
import { currentSession, historyTurns, unreadFollowups } from "@/lib/chat/conversation";
import { shownFigureIds } from "@/lib/chat/showDiagram";
import { explainedQuestionId } from "@/lib/chat/solutionFigure";
import { loadQuestionFigures, loadSolutionFigures, loadSolutionVisuals } from "@/lib/chat/solutionFigureServer";
import { lessonToReplay, withLessonMap } from "@/lib/chat/lessonReplay";
import { replayLessonMap } from "@/lib/chat/lessonReplayServer";
import { planSiteForHost } from "@/lib/sites/intl";

export const dynamic = "force-dynamic";
export const maxDuration = 10;

const NO_STORE = { "Cache-Control": "private, no-store" };

export async function GET(request: NextRequest) {
  try {
    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    if (!userId) return NextResponse.json({ ok: true, conversation: null }, { headers: NO_STORE });

    // An unread late answer wins over a newer chat, or the student would never see it.
    const db = createSupabaseAdminClient();
    const unreadRows = await readUnreadFollowupConversation(db, userId);
    const lateAnswer = unreadRows.length > 0;
    const rows = lateAnswer ? unreadRows : await readLatestConversation(db, userId);
    // Only the current session (2026-10-21): an hour with no messages ends one. A late answer is
    // shown however long ago it came, with the session it ends.
    const session = currentSession(rows, lateAnswer ? undefined : Date.now());
    // Read at load, never stored: a figure added to a solution later shows in this chat too.
    const explainedIds = session.map((r) => explainedQuestionId(r.toolCalls)).filter((id): id is string => id !== null);
    const anon = createSupabaseAnonClient();
    const shownIds = shownFigureIds(session.map((r) => r.toolCalls));
    const [figures, visuals, questionFigures] = await Promise.all([
      loadSolutionFigures(anon, [...explainedIds, ...shownIds.answers]),
      loadSolutionVisuals(anon, explainedIds),
      loadQuestionFigures(anon, shownIds.questions),
    ]);
    let turns = historyTurns(session, figures, visuals, questionFigures);
    // The newest chapter map card, rebuilt with today's progress (lib/chat/lessonReplay.ts). Best
    // effort: without it the conversation still loads, as it did before.
    const replay = lessonToReplay(session);
    if (replay && turns.some((t) => t.role === "assistant" && t.id === replay.rowId)) {
      const lesson = await replayLessonMap(replay, userId, planSiteForHost(request.headers.get("host")) === "intl").catch((err) => {
        console.error("chat/history: rebuilding the chapter map failed", replay.input, err);
        return null;
      });
      if (lesson) turns = withLessonMap(turns, replay.rowId, lesson);
    }
    if (session.length === 0 || turns.length === 0) {
      return NextResponse.json({ ok: true, conversation: null }, { headers: NO_STORE });
    }
    const lastAt = Math.max(...session.map((r) => Date.parse(r.createdAt)));
    return NextResponse.json(
      { ok: true, conversation: { conversationId: rows[0].conversationId, lastAt, turns, unread: unreadFollowups(rows) } },
      { headers: NO_STORE }
    );
  } catch (err) {
    console.error("chat/history route error", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500, headers: NO_STORE });
  }
}
