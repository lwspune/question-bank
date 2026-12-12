/**
 * POST /api/diagnose/answer { runId, key }: answer the short question a run is asking.
 * Graded on the server (learn_check_answer, which records nothing: probe answers stay out of
 * Learn mastery); the key and the worked solution reach the browser only here, after the pick.
 *
 * Reply: { ok: true, data: { answer, view } } | { ok: false, error }. `answer` is null when the
 * question was already answered (a double submit); `view` is the next question or the verdict.
 */
import type { NextRequest } from "next/server";
import { parseAnswerBody } from "@/lib/diagnose/run";
import { diagnoseRoute, done, fail } from "@/lib/diagnose/route";
import { answerRun } from "@/lib/diagnose/service";

export const dynamic = "force-dynamic";

const ANSWERS_PER_HOUR = 60;

export async function POST(request: NextRequest) {
  return diagnoseRoute(request, "answer", ANSWERS_PER_HOUR, async ({ userId, body, db }) => {
    const parsed = parseAnswerBody(body);
    if (!parsed.ok) return fail(400, parsed.error);
    const out = await answerRun(db, userId, parsed.runId, parsed.key);
    if (out.kind === "not-found") return fail(404, "That check was not found.");
    return done({ answer: out.answer, view: out.view });
  });
}
