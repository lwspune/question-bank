/**
 * POST /api/score/rimc/report  { code, gk, maths, english }?  ->  the student's
 * full report as a PDF (migration 0325, RIMC December 2026 Phase 3).
 *
 * Only for a signed-in student who bought it (score_report_purchases, active).
 * The answers come in the body (straight after paying, from the phone), or, with
 * no body, from the last report made (/account: "Download again").
 * Marked by the same function as the free score (rimcMarkServer.ts), so the two
 * cannot disagree. The first report made is also emailed as an attachment.
 *
 * Replies: 200 application/pdf | 4xx/5xx { ok: false, error } for the student.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { pdfHead } from "@/lib/export/pdf/assets";
import { printPdf } from "@/lib/export/pdf/printPdf";
import { sendEmail } from "@/lib/email/resend";
import { RIMC_SITTING, codeNumberOf } from "@/lib/scoreCalc/rimc";
import { markRimcRequest } from "@/lib/scoreCalc/rimcMarkServer";
import { readStanding } from "@/lib/scoreCalc/standingServer";
import { readReportPurchase, recordReportMade } from "@/lib/scoreCalc/reportPurchases";
import { buildRimcReportHtml, type RimcReportInput } from "@/lib/scoreCalc/rimcReportHtml";
import { RIMC_EXAM_ID } from "@/lib/scoreCalc/rimcServer";
import { readInChunks } from "@/lib/supabase/readInChunks";

export const maxDuration = 60;

const Answers = z.object({ code: z.string().length(1), gk: z.string().max(100), maths: z.string().max(100), english: z.string().max(100) });

function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

function istDate(d: Date): string {
  return d.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric" });
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser().catch(() => null);
  if (!user) return fail(401, "Sign in to get your report.");
  const admin = createSupabaseAdminClient();
  const purchase = await readReportPurchase(admin, user.id, "rimc", RIMC_SITTING.sitting).catch((e) => {
    console.error("[score/rimc/report] purchase read failed", e);
    return undefined;
  });
  if (purchase === undefined) return fail(503, "We could not check your purchase just now. Try again in a minute.");
  if (!purchase) return fail(402, "Buy the full report first.");

  const raw = await request.json().catch(() => null);
  const given = Answers.safeParse(raw);
  const stored = Answers.safeParse(purchase.answers);
  const answers = given.success ? given.data : stored.success ? stored.data : null;
  if (!answers) return fail(400, "Open the calculator on the phone with your answers and tap Get my report again.");

  const outcome = await markRimcRequest(answers);
  if (!outcome.ok) return fail(outcome.status, outcome.error);
  const { paper, marked, ref } = outcome;

  // Which questions lost marks, with the topic each belongs to.
  const gkById = new Map(paper.gkViews.map((v) => [v.number, v]));
  const gkLostNumbers = [...marked.gkWrong, ...marked.gkBlank].sort((a, b) => a - b);
  const writtenLostRows = [
    ...paper.maths.map((r, i) => ({ r, check: answers.maths[i], paper: "Mathematics" })),
    ...paper.english.map((r, i) => ({ r, check: answers.english[i], paper: "English" })),
  ].filter((x) => !x.r.open && (x.check === "P" || x.check === "W"));
  const ids = [...gkLostNumbers.map((n) => gkById.get(n)?.id), ...writtenLostRows.map((x) => x.r.questionId)].filter((x): x is string => !!x);
  const chapterOf = new Map<string, string>();
  type ChapterRow = { id: string; chapters: { name: string } | { name: string }[] | null };
  const rows = await readInChunks<ChapterRow>(ids, (part, from, to) =>
    admin.from("questions").select("id, chapters(name)").eq("exam_id", RIMC_EXAM_ID).in("id", part).order("id").range(from, to),
  ).catch((e) => {
    console.error("[score/rimc/report] chapters read failed", e instanceof Error ? e.message : e);
    return [] as ChapterRow[];
  });
  for (const q of rows) {
    const c = q.chapters;
    chapterOf.set(q.id, (Array.isArray(c) ? c[0]?.name : c?.name) ?? "Other");
  }

  const standing = await readStanding(admin, "rimc", RIMC_SITTING.sitting, marked.total).catch(() => null);
  const meta = (user as { user_metadata?: Record<string, unknown> }).user_metadata ?? {};
  const studentName = (typeof meta.full_name === "string" && meta.full_name.trim()) || (user.email ?? "").split("@")[0] || "you";
  const input: RimcReportInput = {
    head: pdfHead(),
    studentName,
    code: answers.code,
    generatedOn: istDate(new Date()),
    total: marked.total,
    max: marked.max,
    allPassed: marked.allPassed,
    papers: marked.papers,
    gkLost: gkLostNumbers.flatMap((n) => {
      const view = gkById.get(n);
      if (!view) return [];
      const own = codeNumberOf(n, ref);
      const g = answers.gk[own - 1];
      return [{ own, given: g === "-" ? null : g, answer: view.answer, chapter: chapterOf.get(view.id) ?? "Other", view }];
    }),
    writtenLost: writtenLostRows.flatMap(({ r, check, paper: p }) => {
      const view = paper.writtenViews[r.questionId];
      if (!view) return [];
      return [{ paper: p, label: r.label, marks: r.marks, lost: check === "P" ? r.marks / 2 : r.marks, check, finalAnswer: r.finalAnswer, chapter: chapterOf.get(r.questionId) ?? "Other", view }];
    }),
    standing,
  };

  let pdf: Buffer;
  try {
    pdf = await printPdf(buildRimcReportHtml(input));
  } catch (e) {
    console.error("[score/rimc/report] print failed", e instanceof Error ? e.message : e);
    return fail(503, "We could not make your report just now. Try again in a minute; you will not be charged again.");
  }

  // The first report made is also emailed, so it is never lost with the phone.
  let emailed = false;
  if (!purchase.reportMadeAt && user.email) {
    const sent = await sendEmail({
      to: user.email,
      subject: "Your RIMC December 2026 report",
      text: "Your RIMC December 2026 report is attached. You can download it again from your Account page on PYQ Vault.\n\nPYQ Vault",
      html: "<p>Your RIMC December 2026 report is attached. You can download it again from your <strong>Account</strong> page on PYQ Vault.</p><p>PYQ Vault</p>",
      attachments: [{ filename: "RIMC-December-2026-report.pdf", content: pdf }],
    });
    emailed = sent.ok;
    if (!sent.ok) console.error("[score/rimc/report] email failed", sent.error);
  }
  await recordReportMade(admin, purchase.id, answers, emailed);

  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      "content-type": "application/pdf",
      "content-disposition": 'attachment; filename="RIMC-December-2026-report.pdf"',
      "cache-control": "private, no-store",
    },
  });
}
