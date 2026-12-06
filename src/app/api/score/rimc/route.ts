/**
 * POST /api/score/rimc  { code, gk, maths, english }  ->  the student's RIMC
 * December 2026 written score (lib/scoreCalc/rimc.ts).
 *
 * `gk` is the 75 GK answers tapped from the booklet ("-" for blank); `maths`
 * and `english` one self-check per written row (R/P/W, a band G/A/W on a
 * writing task, "-" not checked). GK is marked on the bank's key
 * (rimcServer.ts); Maths and English are the student's own estimate.
 *
 * Keeps the marks only (score_checks, migrations 0266 + 0323), never the
 * answers: a hash tells one answer set from another, so the same set checked
 * twice is one row. Signed in, the row carries the student's id and the reply
 * carries how others scored (0302: signed-in students only, shown from 50).
 *
 * Open to visitors without an account, so it is rate-limited per IP.
 *
 * Replies: 200 { ok: true, total, max, papers, allPassed, gkWrong, gkBlank, gkGrace,
 *                gkQuestions, writtenReview, signedIn, standing }
 *          4xx/5xx { ok: false, error } with a message written for the student.
 */
import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { getClientIp } from "@/lib/http";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { RIMC_PAPERS, RIMC_SITTING, isBookletOrder, markRimc, parseRimcInput, toReferenceOrder } from "@/lib/scoreCalc/rimc";
import { getRimcPaper } from "@/lib/scoreCalc/rimcServer";
import { getBookletOrders } from "@/lib/scoreCalc/bookletUploadsServer";
import { markChecked, readStanding } from "@/lib/scoreCalc/standingServer";

const CALCULATOR = "rimc";
const Body = z.object({
  code: z.string().length(1),
  gk: z.string().max(100),
  maths: z.string().max(100),
  english: z.string().max(100),
});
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
  if (!body.success) return fail(400, "Send your GK answers and your Maths and English checks.");

  const admin = createSupabaseAdminClient();
  const rl = await checkAndIncrement(admin, `score-rimc:ip:${getClientIp(request)}`, { limit: LIMIT_PER_HOUR, windowMs: HOUR_MS });
  if (!rl.ok) return fail(429, `Too many checks from this connection. Try again in ${Math.ceil(rl.retryAfter / 60)} minutes.`);

  let paper;
  try {
    paper = await getRimcPaper();
  } catch (e) {
    console.error("[score/rimc] paper read failed", e);
    return fail(503, "We could not load the answer key just now. Try again in a minute.");
  }
  const parsed = parseRimcInput(paper, body.data);
  if (!parsed.ok) return fail(400, parsed.error);

  // Another booklet code: its answers go into code D's order first (0324).
  let ref: number[] | null = null;
  if (!RIMC_SITTING.liveCodes.includes(body.data.code)) {
    try {
      ref = (await getBookletOrders("rimc"))[body.data.code] ?? null;
    } catch (e) {
      console.error("[score/rimc] booklet orders read failed", e);
    }
    if (!ref || !isBookletOrder(ref, RIMC_PAPERS.gk.questions)) {
      return fail(400, `We cannot mark GK booklet code ${body.data.code} yet. Check your Maths and English, and send us your GK photos.`);
    }
    const inD = parseRimcInput(paper, { ...body.data, gk: toReferenceOrder(body.data.gk, ref) });
    if (!inD.ok) return fail(400, inD.error);
    parsed.value.gk = inD.value.gk;
  }
  const marked = markRimc(paper, parsed.value);
  if (!marked.ok) {
    console.error(`[score/rimc] marking refused: ${marked.error}`);
    return fail(503, "We could not mark your answers just now. Try again in a minute.");
  }

  let userId: string | null = null;
  try {
    userId = (await getSessionUser())?.id ?? null;
  } catch {
    userId = null;
  }
  const d = body.data;
  const sheetHash = createHash("sha256").update(`${RIMC_SITTING.sitting}|${d.code}|${d.gk}|${d.maths}|${d.english}`).digest("hex");
  const { error: saveError } = await admin.from("score_checks").upsert(
    {
      calculator: CALCULATOR,
      sitting: RIMC_SITTING.sitting,
      total: marked.total,
      max_marks: marked.max,
      sections: marked.papers.map((p) => ({ key: p.key, marks: p.marks, max: p.max, checked: p.checked, rows: p.rows })),
      sheet_hash: sheetHash,
      user_id: userId,
    },
    { onConflict: "calculator,sitting,sheet_hash", ignoreDuplicates: true },
  );
  if (saveError) console.error(`[score/rimc] score_checks write failed: ${saveError.message}`);
  let standing = null;
  if (!saveError && userId) {
    await markChecked(admin, { calculator: CALCULATOR, sitting: RIMC_SITTING.sitting, sheetHash }, userId);
    standing = await readStanding(admin, CALCULATOR, RIMC_SITTING.sitting, marked.total);
  }

  const showGk = new Set([...marked.gkWrong, ...marked.gkBlank]);
  // Worked solutions for the written rows the student marked Partly or Wrong.
  const writtenReview: Record<string, unknown> = {};
  const review = (rows: typeof paper.maths, checks: string) =>
    rows.forEach((r, i) => {
      if (!r.open && (checks[i] === "P" || checks[i] === "W") && paper.writtenViews[r.questionId]) {
        writtenReview[r.questionId] = paper.writtenViews[r.questionId];
      }
    });
  review(paper.maths, d.maths);
  review(paper.english, d.english);

  return NextResponse.json({
    ok: true,
    total: marked.total,
    max: marked.max,
    papers: marked.papers,
    allPassed: marked.allPassed,
    gkWrong: marked.gkWrong,
    gkBlank: marked.gkBlank,
    gkGrace: marked.gkGrace,
    gkQuestions: paper.gkViews.filter((q) => showGk.has(q.number)),
    // Code D numbers above; the page shows each by the student's own booklet number.
    codeRef: ref,
    writtenReview,
    signedIn: userId !== null,
    standing,
  });
}
