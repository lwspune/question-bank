import "server-only";
/**
 * What the three /api/diagnose routes share: sign-in, the per-student rate limit, the reply
 * shape ({ ok: true, data } | { ok: false, error }), and the error log at the boundary.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;
const HOUR_MS = 60 * 60 * 1000;

export const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });
export const done = (data: unknown) => NextResponse.json({ ok: true, data }, { headers: NO_STORE });

/**
 * Runs `handle` for a signed-in student within `perHour` calls of this route, with the body
 * parsed as JSON. Junk bodies still spend the budget.
 */
export async function diagnoseRoute(
  request: NextRequest,
  name: string,
  perHour: number,
  handle: (input: { userId: string; body: unknown; db: ReturnType<typeof createSupabaseAdminClient> }) => Promise<NextResponse>,
): Promise<NextResponse> {
  let user = null;
  try {
    user = await getSessionUser();
  } catch {
    user = null;
  }
  if (!user) return fail(401, "Sign in to use this.");
  const db = createSupabaseAdminClient();
  const rl = await checkAndIncrement(db, `diagnose:${name}:${user.id}`, { limit: perHour, windowMs: HOUR_MS });
  if (!rl.ok) return fail(429, "Slow down a moment.");
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Invalid JSON body");
  }
  try {
    return await handle({ userId: user.id, body, db });
  } catch (err) {
    console.error(`/api/diagnose/${name}:`, err instanceof Error ? err.message : err);
    return fail(500, "Something went wrong. Please try again.");
  }
}
