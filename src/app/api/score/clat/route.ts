/**
 * POST /api/score/clat  { set, answers }  ->  the student's CLAT 2027 score.
 *
 * `set` is the booklet's set (O, *, ^ or #) and `answers` the 120 answers
 * tapped from it in that set's numbering, one letter each ("-" for blank:
 * lib/scoreCalc/clat.ts). Turned into Set O numbers and marked against the
 * Consortium's final key; the questions to review come from the published
 * clat-2027 mock (clatServer.ts, one cached read).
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
 * Replies: 200 { ok: true, keyBy, set, score, wrong, blank, grace, argued, upTo, questions, signedIn, standing }
 *          (question numbers in replies are Set O numbers; the page shows the student's own)
 *          4xx/5xx { ok: false, error } with a message written for the student.
 */
import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { getClientIp } from "@/lib/http";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { CLAT_SITTING, markAnswers, officialKey, parseAnswers, parseSet, toSetO } from "@/lib/scoreCalc/clat";
import { getClatPaper } from "@/lib/scoreCalc/clatServer";
import { markChecked, readStanding } from "@/lib/scoreCalc/standingServer";

const CALCULATOR = "clat";
const Body = z.object({ set: z.string().max(2), answers: z.string().length(120) });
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
  if (!body.success) return fail(400, "Pick your set and send all 120 answers.");
  const set = parseSet(body.data.set);
  if (!set) return fail(400, "Pick the set printed on your booklet: O, *, ^ or #.");
  const parsed = parseAnswers(body.data.answers);
  if (!parsed.ok) return fail(400, parsed.error);

  const admin = createSupabaseAdminClient();
  const rl = await checkAndIncrement(admin, `score-clat:ip:${getClientIp(request)}`, {
    limit: LIMIT_PER_HOUR,
    windowMs: HOUR_MS,
  });
  if (!rl.ok) return fail(429, `Too many checks from this connection. Try again in ${Math.ceil(rl.retryAfter / 60)} minutes.`);

  let paper;
  try {
    paper = await getClatPaper();
  } catch (e) {
    console.error("[score/clat] question read failed", e);
    return fail(503, "We could not load the paper just now. Try again in a minute.");
  }
  const marked = markAnswers(officialKey(), toSetO(set, parsed.answers));
  if (!marked.ok) {
    console.error(`[score/clat] marking refused: ${marked.error}`);
    return fail(503, "We could not mark your answers just now. Try again in a minute.");
  }

  let userId: string | null = null;
  try {
    userId = (await getSessionUser())?.id ?? null;
  } catch {
    userId = null;
  }
  const sheetHash = createHash("sha256").update(`${CLAT_SITTING.sitting}|${set}|${body.data.answers}`).digest("hex");
  const { error: saveError } = await admin.from("score_checks").upsert(
    {
      calculator: CALCULATOR,
      sitting: CLAT_SITTING.sitting,
      total: marked.score.total,
      max_marks: marked.score.max,
      sections: marked.score.sections.map((s) => ({ key: s.key, marks: s.marks, right: s.right, wrong: s.wrong, blank: s.blank })),
      sheet_hash: sheetHash,
      user_id: userId,
    },
    { onConflict: "calculator,sitting,sheet_hash", ignoreDuplicates: true },
  );
  if (saveError) console.error(`[score/clat] score_checks write failed: ${saveError.message}`);
  let standing = null;
  if (!saveError && userId) {
    await markChecked(admin, { calculator: CALCULATOR, sitting: CLAT_SITTING.sitting, sheetHash }, userId);
    standing = await readStanding(admin, CALCULATOR, CLAT_SITTING.sitting, marked.score.total);
  }

  const show = new Set([...marked.wrong, ...marked.blank]);
  return NextResponse.json({
    ok: true,
    keyBy: CLAT_SITTING.keyBy,
    set,
    score: marked.score,
    wrong: marked.wrong,
    blank: marked.blank,
    grace: marked.grace,
    argued: marked.argued,
    upTo: marked.upTo,
    questions: paper.questions.filter((q) => show.has(q.number)),
    signedIn: userId !== null,
    standing,
  });
}
