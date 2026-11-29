/**
 * Email a sitting's answer key (a PDF) to the students preparing for that exam.
 * First run: the Homi Bhabha 2026-27 Std IX paper, 2026-11-28 (owner).
 *
 *   npx tsx scripts/email/send-answer-key.ts                          # DRY RUN: who would get it, who is skipped and why
 *   npx tsx scripts/email/send-answer-key.ts --sample-to=me@x.com     # one rendered email to a reviewer, NO row written
 *   npx tsx scripts/email/send-answer-key.ts --text                   # print the plain-text body
 *   npx tsx scripts/email/send-answer-key.ts --apply                  # send
 *   npx tsx scripts/email/send-answer-key.ts --only=a@b.com --apply
 *
 * Defaults: --paper=hb-9-2026 --exam=homi-bhabha-9 --mock=hb-9-2026
 * --pdf=generated-papers/homi-bhabha-2026-27-std9-answer-key.pdf (cwd-relative).
 * Run from the checkout with the production .env.local.
 *
 * AUDIENCE: students who chose the exam (student_profiles.target_exams) or sat
 * one of its mocks. Staff and intl-only students are never in the roster
 * (readStudents); an opted-out student is skipped. One email per student per
 * paper EVER (dedupe key answer_key:<paper>:<user>, UNIQUE in email_sends).
 *
 * QUOTA: Resend's 100 a day is shared with the three crons and with Supabase
 * Auth mail (OPERATIONS.md). Check the day's sends before a big run.
 */
import { existsSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { createSupabaseAdminClient } from "../../src/lib/supabase/admin";
import { ANSWER_KEY_KIND, selectAnswerKeyRecipients } from "../../src/lib/email/answerKey";
import { buildAnswerKeyEmail } from "../../src/lib/email/templates";
import { newClickToken } from "../../src/lib/email/click";
import { getExamBySlug } from "../../src/lib/exam/examContext";
import { sendEmail, sleep, THROTTLE_MS } from "../../src/lib/email/resend";
import { ensureUnsubscribeTokens, readStudents } from "../../src/lib/email/service";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

function arg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : undefined;
}
const has = (name: string) => process.argv.includes(`--${name}`);

async function main() {
  const apply = has("apply");
  const sampleTo = arg("sample-to");
  const only = arg("only")?.toLowerCase();
  const paper = arg("paper") ?? "hb-9-2026";
  const examSlug = arg("exam") ?? "homi-bhabha-9";
  const mockSlug = arg("mock") ?? "hb-9-2026";
  const pdfPath = resolve(arg("pdf") ?? "generated-papers/homi-bhabha-2026-27-std9-answer-key.pdf");
  if (!existsSync(pdfPath)) throw new Error(`PDF not found: ${pdfPath}`);
  const pdf = readFileSync(pdfPath);
  const attachments = [{ filename: basename(pdfPath), content: pdf }];

  console.log(`\n${sampleTo ? `SAMPLE to ${sampleTo}: no student is mailed, no row written` : apply ? "APPLY: REAL SENDS" : "DRY RUN: nothing will be sent"}`);
  console.log(`paper ${paper} · exam ${examSlug} · mock ${mockSlug} · ${basename(pdfPath)} (${Math.round(pdf.length / 1024)} KB)`);

  const db = createSupabaseAdminClient();

  // The audience: chose the exam, or sat one of its mocks.
  const entry = getExamBySlug(examSlug);
  if (!entry) throw new Error(`unknown exam slug ${examSlug}`);
  const { data: exam, error: eErr } = await db.from("exams").select("id").eq("name", entry.examName).single();
  if (eErr || !exam) throw new Error(`exam ${examSlug}: ${eErr?.message ?? "not found"}`);
  const { data: chose, error: cErr } = await db.from("student_profiles").select("user_id").contains("target_exams", [examSlug]);
  if (cErr) throw new Error(`profiles: ${cErr.message}`);
  const { data: mocks, error: mErr } = await db.from("mock_tests").select("id").eq("exam_id", exam.id);
  if (mErr) throw new Error(`mocks: ${mErr.message}`);
  const { data: sat, error: aErr } = await db
    .from("mock_attempts")
    .select("user_id")
    .in("mock_id", (mocks ?? []).map((m) => m.id as string));
  if (aErr) throw new Error(`attempts: ${aErr.message}`);
  const audience = new Set<string>([
    ...(chose ?? []).map((r) => r.user_id as string),
    ...(sat ?? []).map((r) => r.user_id as string),
  ]);

  const { data: prior, error: pErr } = await db.from("email_sends").select("dedupe_key").eq("kind", ANSWER_KEY_KIND);
  if (pErr) throw new Error(`prior sends: ${pErr.message}`);
  const sentKeys = new Set((prior ?? []).map((r) => r.dedupe_key as string));

  const students = await readStudents(db);
  const { picks, skipped } = selectAnswerKeyRecipients({ students, audience, sentKeys, paper });
  const reasons = new Map<string, number>();
  for (const s of skipped) reasons.set(s.reason, (reasons.get(s.reason) ?? 0) + 1);
  console.log(
    `Audience: ${audience.size} (chose ${chose?.length ?? 0}, sat a mock ${new Set((sat ?? []).map((r) => r.user_id)).size}) · ` +
      `picks ${picks.length} · skipped ${skipped.length}${skipped.length ? ` (${[...reasons].map(([r, n]) => `${n} ${r}`).join(", ")})` : ""}`
  );

  const chosen = picks.filter((p) => !only || p.email.toLowerCase() === only);
  const tokens = await ensureUnsubscribeTokens(db, chosen.map((p) => p.userId));

  let sent = 0;
  let failed = 0;
  for (const p of chosen) {
    const clickToken = newClickToken();
    const email = buildAnswerKeyEmail({ name: p.name, unsubscribeToken: tokens.get(p.userId) ?? "", clickToken, mockSlug });

    if (sampleTo) {
      const out = await sendEmail({ to: sampleTo, subject: `[SAMPLE] ${email.subject}`, text: email.text, html: email.html, replyTo: email.replyTo, attachments });
      console.log(out.ok ? `  SAMPLE sent to ${sampleTo} (provider id ${out.providerId}), no row written` : `  SAMPLE FAILED: ${out.error}`);
      return;
    }
    if (has("text") && sent === 0) console.log(`\n${"-".repeat(70)}\n${email.text}\n${"-".repeat(70)}\n`);
    console.log(`  ${apply ? "send" : "would send"} ${p.email}`);

    if (apply) {
      const out = await sendEmail({
        to: p.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
        replyTo: email.replyTo,
        headers: email.headers,
        attachments,
      });
      // The shared daily quota: stop WITHOUT a row, so the student's one key is
      // not burnt and a run tomorrow still reaches them.
      if (!out.ok && out.error.startsWith("429")) {
        console.log(`       429: ${out.error}\nStopping: Resend's daily quota is used up. Re-run tomorrow; sent students are skipped.`);
        break;
      }
      const { error } = await db.from("email_sends").insert({
        user_id: p.userId,
        kind: ANSWER_KEY_KIND,
        to_email: p.email,
        subject: email.subject,
        ref_id: null,
        ref_kind: "answer_key",
        dedupe_key: p.dedupeKey,
        click_token: clickToken,
        status: out.ok ? "sent" : "failed",
        provider_id: out.ok ? out.providerId : null,
        error: out.ok ? null : out.error.slice(0, 1000),
        metadata: { paper, exam: examSlug, mock: mockSlug, pdf: basename(pdfPath) },
      });
      if (error) throw new Error(`record ${p.dedupeKey}: ${error.message}`);
      if (!out.ok) {
        failed++;
        console.log(`       FAILED: ${out.error}`);
      }
      await sleep(THROTTLE_MS);
    }
    sent++;
  }
  console.log(`\n${apply ? "Sent" : "Would send"}: ${sent}${failed ? ` (${failed} failed)` : ""}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
