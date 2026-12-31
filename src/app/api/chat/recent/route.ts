/**
 * GET /api/chat/recent: the signed-in student's last few questions, for V's
 * "A different question" (2026-12-31, lib/chat/onScreen.ts). The same list
 * V's recent_questions tool reads, with their own login (RLS), so it costs no
 * message and no free answer. Never their answers, only how each went.
 *
 * { questions: [] } for a visitor, with the switch off, or on a failed read:
 * the window then asks the student to type the question.
 */
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseAnonClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { loadRecentQuestions } from "@/lib/chat/myQuestionsServer";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const none = () => NextResponse.json({ questions: [] }, { headers: NO_STORE });

export async function GET() {
  try {
    const user = await getSessionUser().catch(() => null);
    if (!user) return none();
    const s = await readChatSettings(createSupabaseAdminClient());
    if (!(s.aiEnabled && s.explainEnabled && s.knowsScreen)) return none();
    const list = await loadRecentQuestions(createSupabaseServerClient(), createSupabaseAnonClient(), user.id, new Date());
    return NextResponse.json(
      { questions: list.map((q) => ({ id: q.id, stem: q.stem || q.snippet, outcome: q.outcome, chose: q.chose ?? null, at: q.at })) },
      { headers: NO_STORE }
    );
  } catch (err) {
    console.error("chat/recent GET failed", err);
    return none();
  }
}
