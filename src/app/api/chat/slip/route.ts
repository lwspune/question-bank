/**
 * /api/chat/slip?q=<question id>: V remembers the slip (step 4, migration
 * 0355, lib/chat/rememberSlip.ts).
 *
 * GET: the signed-in student's live slip for that question's topic, read by
 * V's window on an Ask V tap after a wrong pick, so the window can open with
 * "Last week, in <topic>, you ... Is it the same thing here?". No AI call.
 * { slip: null } for a visitor, with the switch off, or with nothing live.
 *
 * DELETE: Forget this. Deletes the student's slip for that topic.
 *
 * Both read with the student's own login: RLS and auth.uid() keep each
 * student to their own slips. Never cached.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { forgetSlip, readLiveSlip } from "@/lib/chat/slipServer";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE = { "Cache-Control": "private, no-store" };

async function signedIn(): Promise<string | null> {
  try {
    return (await getSessionUser())?.id ?? null;
  } catch {
    return null;
  }
}

function questionOf(request: NextRequest): string | null {
  const q = request.nextUrl.searchParams.get("q");
  return q && UUID_RE.test(q) ? q : null;
}

export async function GET(request: NextRequest) {
  const questionId = questionOf(request);
  if (!questionId) return NextResponse.json({ error: "Bad question" }, { status: 400, headers: NO_STORE });
  try {
    const userId = await signedIn();
    if (!userId) return NextResponse.json({ slip: null }, { headers: NO_STORE });
    const s = await readChatSettings(createSupabaseAdminClient());
    if (!(s.aiEnabled && s.explainEnabled && s.askFirst && s.rememberSlip)) return NextResponse.json({ slip: null }, { headers: NO_STORE });
    const slip = await readLiveSlip(createSupabaseServerClient(), questionId);
    return NextResponse.json({ slip }, { headers: NO_STORE });
  } catch (err) {
    console.error("chat/slip GET failed", err);
    return NextResponse.json({ slip: null }, { headers: NO_STORE });
  }
}

export async function DELETE(request: NextRequest) {
  const questionId = questionOf(request);
  if (!questionId) return NextResponse.json({ error: "Bad question" }, { status: 400, headers: NO_STORE });
  const userId = await signedIn();
  if (!userId) return NextResponse.json({ error: "Sign in first." }, { status: 401, headers: NO_STORE });
  try {
    await forgetSlip(createSupabaseServerClient(), questionId);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (err) {
    console.error("chat/slip DELETE failed", err);
    return NextResponse.json({ error: "Could not forget it. Please try again." }, { status: 500, headers: NO_STORE });
  }
}
