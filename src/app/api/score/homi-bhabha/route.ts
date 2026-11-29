/**
 * POST /api/score/homi-bhabha  { answers }  ->  the student's Homi Bhabha score.
 *
 * `answers` is the 100 answers tapped from the question booklet, one letter
 * each ("-" for blank: lib/scoreCalc/homiBhabha.ts). Marked against the
 * published hb-9-2026 mock's key (homiBhabhaServer.ts, one cached read), with
 * the four grace questions a mark for everyone.
 *
 * Keeps the marks only (score_checks, migrations 0266 + 0301), never the
 * answers: a hash tells one answer set from another, so the same set checked
 * twice is one row. Signed in, the row carries the student's id.
 *
 * Open to visitors without an account (the score is the reward), so it is
 * rate-limited per IP: each call may write a row.
 *
 * Signed in, the row is stamped as the student's latest check and the reply
 * carries how others scored (migration 0302: signed-in students only, each
 * once, shown from 50). Signed out, `standing` is null and the page asks them
 * to sign in to compare.
 *
 * Replies: 200 { ok: true, keyBy, score, wrong, blank, grace, questions, signedIn, standing }
 *          4xx/5xx { ok: false, error } with a message written for the student.
 */
import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { getClientIp } from "@/lib/http";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { HB_SITTING, markAnswers, parseAnswers } from "@/lib/scoreCalc/homiBhabha";
import { getHomiBhabhaPaper } from "@/lib/scoreCalc/homiBhabhaServer";
import { markChecked, readStanding } from "@/lib/scoreCalc/standingServer";

const CALCULATOR = "homi-bhabha";
const Body = z.object({ answers: z.string().length(100) });
const LIMIT_PER_HOUR = 60;
const HOUR_MS = 60 * 60 * 1000;

function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: NextRequest) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return fail(400, "Something went wrong sending your answers. Try again.");
  }
  const body = Body.safeParse(raw);
  if (!body.success) return fail(400, "Send all 100 answers.");
  const parsed = parseAnswers(body.data.answers);
  if (!parsed.ok) return fail(400, parsed.error);

  const admin = createSupabaseAdminClient();
  const rl = await checkAndIncrement(admin, `score-hb:ip:${getClientIp(request)}`, {
    limit: LIMIT_PER_HOUR,
    windowMs: HOUR_MS,
  });
  if (!rl.ok) return fail(429, `Too many checks from this connection. Try again in ${Math.ceil(rl.retryAfter / 60)} minutes.`);

  let paper;
  try {
    paper = await getHomiBhabhaPaper();
  } catch (e) {
    console.error("[score/homi-bhabha] key read failed", e);
    return fail(503, "We could not load the answer key just now. Try again in a minute.");
  }
  const marked = markAnswers(paper.key, parsed.answers);
  if (!marked.ok) {
    console.error(`[score/homi-bhabha] marking refused: ${marked.error}`);
    return fail(503, "We could not mark your answers just now. Try again in a minute.");
  }

  let userId: string | null = null;
  try {
    userId = (await getSessionUser())?.id ?? null;
  } catch {
    userId = null;
  }
  const sheetHash = createHash("sha256").update(`${HB_SITTING.sitting}|${body.data.answers}`).digest("hex");
  const { error: saveError } = await admin.from("score_checks").upsert(
    {
      calculator: CALCULATOR,
      sitting: HB_SITTING.sitting,
      total: marked.score.total,
      max_marks: marked.score.max,
      sections: marked.score.sections.map((s) => ({ key: s.key, marks: s.marks, right: s.right, wrong: s.wrong, blank: s.blank })),
      sheet_hash: sheetHash,
      user_id: userId,
    },
    { onConflict: "calculator,sitting,sheet_hash", ignoreDuplicates: true },
  );
  if (saveError) console.error(`[score/homi-bhabha] score_checks write failed: ${saveError.message}`);
  let standing = null;
  if (!saveError && userId) {
    await markChecked(admin, { calculator: CALCULATOR, sitting: HB_SITTING.sitting, sheetHash }, userId);
    standing = await readStanding(admin, CALCULATOR, HB_SITTING.sitting, marked.score.total);
  }

  const show = new Set([...marked.wrong, ...marked.blank]);
  return NextResponse.json({
    ok: true,
    keyBy: HB_SITTING.keyBy,
    score: marked.score,
    wrong: marked.wrong,
    blank: marked.blank,
    grace: marked.grace,
    questions: paper.questions.filter((q) => show.has(q.number)),
    signedIn: userId !== null,
    standing,
  });
}
