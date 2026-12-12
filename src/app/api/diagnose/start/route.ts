/**
 * POST /api/diagnose/start { questionId, source }: "Find what's missing" after a wrong
 * answer (knowledge-graph pilot, 2026-12-12). Starts a run, resumes an open one, or shows a
 * run finished in the last day again. Replies with the first short question (no key) or, when
 * the student's earlier answers already settle it, the verdict.
 *
 * Reply: { ok: true, data: RunView } | { ok: false, error }. 404 for a question the pilot
 * does not cover (the button is shown only where it does).
 */
import type { NextRequest } from "next/server";
import { parseStartBody } from "@/lib/diagnose/run";
import { diagnoseRoute, done, fail } from "@/lib/diagnose/route";
import { startRun } from "@/lib/diagnose/service";

export const dynamic = "force-dynamic";

/** A run is up to 4 requests; 20 starts an hour is far past a real review. */
const STARTS_PER_HOUR = 20;

export async function POST(request: NextRequest) {
  return diagnoseRoute(request, "start", STARTS_PER_HOUR, async ({ userId, body, db }) => {
    const parsed = parseStartBody(body);
    if (!parsed.ok) return fail(400, parsed.error);
    const out = await startRun(db, userId, parsed.questionId, parsed.source);
    if (out.kind === "not-eligible") return fail(404, "This question has no check yet.");
    return done(out.view);
  });
}
