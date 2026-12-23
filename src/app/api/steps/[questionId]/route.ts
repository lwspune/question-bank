/**
 * GET /api/steps/[questionId]: a question's Step by step view (migration
 * 0374, lib/steps): its stored steps, each check with its options and right
 * answer (a learning check, not a test: the card marks the answer itself, and
 * POST /api/steps/answer grades again from the stored set before keeping a
 * pick). 404 while the switch is off, for a question with no steps, or for
 * steps written from an older solution. Anyone may read it, like the question.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { loadFreshSteps } from "@/lib/steps/service";

export const maxDuration = 10;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Short, so a switch flip or a rewritten set reaches students within minutes.
const CACHE = { "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600" };
const NO_STORE = { "Cache-Control": "no-store" };

const fail = (error: string, status: number, headers: Record<string, string> = CACHE) =>
  NextResponse.json({ ok: false, error }, { status, headers });

export async function GET(_request: NextRequest, { params }: { params: Promise<{ questionId: string }> }) {
  const { questionId } = await params;
  if (!UUID_RE.test(questionId)) return fail("Invalid question.", 400);
  try {
    const admin = createSupabaseAdminClient();
    const settings = await readChatSettings(admin);
    if (!settings.stepByStep) return fail("No steps.", 404);
    const fresh = await loadFreshSteps(admin, questionId.toLowerCase());
    if (!fresh) return fail("No steps.", 404);
    return NextResponse.json({ ok: true, steps: fresh.set }, { headers: CACHE });
  } catch (err) {
    console.error("steps route error", err);
    return fail("Something went wrong.", 500, NO_STORE);
  }
}
