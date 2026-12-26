/**
 * POST /api/chat/comeback: V comes back (lib/chat/comeBack.ts, migration
 * 0385). The browser says today's offer was shown, tapped (Try one) or set
 * aside (Not now). Written through the student's own login
 * (v_mark_comeback reads auth.uid() alone and refuses a question they have
 * not asked V about), so a body can never mark someone else's offer.
 * The bubble and card work without the answer: a failed mark only means the
 * rules see one offer fewer.
 */
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSessionUser } from "@/lib/auth";
import { parseComeBackAction } from "@/lib/chat/comeBack";

export const maxDuration = 10;

const NO_STORE = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  try {
    const mark = parseComeBackAction(await request.json().catch(() => null));
    if (!mark) return NextResponse.json({ error: "Invalid request." }, { status: 400, headers: NO_STORE });

    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    if (!userId) return NextResponse.json({ error: "Sign in required." }, { status: 401, headers: NO_STORE });

    const { data, error } = await createSupabaseServerClient().rpc("v_mark_comeback", {
      p_question_id: mark.questionId,
      p_action: mark.action,
    });
    if (error) {
      console.error("chat/comeback: v_mark_comeback failed", error.message);
      return NextResponse.json({ error: "Something went wrong." }, { status: 500, headers: NO_STORE });
    }
    return NextResponse.json({ ok: true, recorded: data === true }, { headers: NO_STORE });
  } catch (err) {
    console.error("chat/comeback route error", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500, headers: NO_STORE });
  }
}
