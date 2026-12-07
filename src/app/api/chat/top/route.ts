/**
 * GET /api/chat/top?chapter=<uuid>: a chapter's Top 10 for V's card
 * (2026-12-07, lib/chat/topQuestions.ts). The same list, questions and answers
 * the chapter's Top 10 tab ships in its own page, so it may be cached publicly;
 * an answer opens only through the same free-answer meter the page uses
 * (useBoardReveal), never by reading this payload in the card.
 *
 * 404 while explanations are switched off (/dashboard/chat, 0168), like the
 * other card routes, and for a chapter with no Top 10.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { isChapterId, loadTopPayload } from "@/lib/chat/topQuestionsServer";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    if (!(await readChatSettings(createSupabaseAdminClient())).explainEnabled) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const chapter = request.nextUrl.searchParams.get("chapter");
    if (!isChapterId(chapter)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const top = await loadTopPayload(createSupabaseAnonClient(), chapter);
    if (!top) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(
      { top },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (err) {
    console.error("chat/top GET failed", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
