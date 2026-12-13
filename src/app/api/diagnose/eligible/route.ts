/**
 * POST /api/diagnose/eligible { questionId }: can "Find what's missing" start from this
 * question? Asked by a bank or /board card after a wrong pick (owner, 2026-12-13: the button in
 * all four places, for every subject), because those pages are cached for everyone and cannot
 * carry a per-question answer worked out for the signed-in student. Mock review and /drill ask
 * the same question on the server (diagnosableAmong) and need no request.
 *
 * Reply: { ok: true, data: { eligible: boolean } } | { ok: false, error }. Signed out: 401, and
 * the card shows nothing.
 */
import type { NextRequest } from "next/server";
import { parseEligibleBody } from "@/lib/diagnose/run";
import { diagnoseRoute, done, fail } from "@/lib/diagnose/route";
import { diagnosableAmong } from "@/lib/diagnose/service";

export const dynamic = "force-dynamic";

/** One per wrong pick, at most: 300 an hour is far past a real session. */
const CHECKS_PER_HOUR = 300;

export async function POST(request: NextRequest) {
  return diagnoseRoute(request, "eligible", CHECKS_PER_HOUR, async ({ body, db }) => {
    const parsed = parseEligibleBody(body);
    if (!parsed.ok) return fail(400, parsed.error);
    const ok = await diagnosableAmong(db, [parsed.questionId]);
    return done({ eligible: ok.length > 0 });
  });
}
