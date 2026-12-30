/**
 * GET /api/chat/basics?q=<question id>: the three basics V's window offers
 * after "I guessed" (0398, lib/basics/check), before any AI answer is asked
 * for. After typed working they come with V's reply instead (/api/chat/typed).
 * { basics: null } when there is nothing to offer: signed out, switched off,
 * no steps on the question, fewer than three to ask, or two "Not now" in a row
 * this week. No AI call.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkAndIncrement } from "@/lib/rate-limit";
import { getSessionUser } from "@/lib/auth";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { basicsCheckOn } from "@/lib/basics/check";
import { getBasicsOffer } from "@/lib/basics/checkService";

export const maxDuration = 10;
export const dynamic = "force-dynamic";

const HOUR_MS = 60 * 60 * 1000;
const LIMIT = 100; // offers read per student an hour: far above real use
const NO_STORE = { "Cache-Control": "no-store" };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const none = () => NextResponse.json({ basics: null }, { headers: NO_STORE });

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q");
    if (!q || !UUID_RE.test(q)) return NextResponse.json({ error: "Invalid question." }, { status: 400, headers: NO_STORE });
    const user = await getSessionUser().catch(() => null);
    if (!user) return none();
    const admin = createSupabaseAdminClient();
    if (!basicsCheckOn(await readChatSettings(admin))) return none();
    const rl = await checkAndIncrement(admin, `chat-basics:${user.id}`, { limit: LIMIT, windowMs: HOUR_MS });
    if (!rl.ok) return none();
    return NextResponse.json({ basics: await getBasicsOffer(user.id, q.toLowerCase(), new Date()) }, { headers: NO_STORE });
  } catch (err) {
    console.error("chat/basics route error", err);
    return none();
  }
}
