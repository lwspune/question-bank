/**
 * Bring back what teachers changed when they reviewed a graded written test.
 *
 *   npm run tracker-grade:feedback              # dry run: print every approved test's review
 *   npm run tracker-grade:feedback -- --apply   # store it, acknowledge it, clear the local folders
 *
 * Every question a teacher changed, every unsure reading they accepted and every
 * sheet they marked by hand becomes a tracker_grading_feedback row (decision 2:
 * the teacher's review is how the grader gets better; the comment is theirs to
 * us and never reached the student). Read the printout: a pattern in the
 * changes is a GRADING.md rule to write or fix. With --apply the test's folder
 * under grading-inbox/ goes too: it holds copies of the scans.
 *
 * Graded in parts (2026-12-28): a test comes again, whole, after each publish
 * (late sheets published again); the rows are upserted, so nothing doubles.
 * The folder is kept while a late round is laid out and not yet sent; a late
 * round pulled after the folder went brings the stored scheme back.
 *
 * Runbook: scripts/tracker-grade/README.md. Contract: nda-tracker CROSS_APP_SYNC.md section 4.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { rmSync } from "node:fs";
import { join } from "node:path";
import { INBOX } from "../grading/inbox";
import { slug } from "../grading/offline/folder";
import { feedbackRows, type FeedbackEntry } from "./core";
import { TRACKER_INBOX, admin, post, readTestFile, type Target } from "./pull";

const n = (v: number | null) => (v === null ? "not attempted" : String(v));

function printEntry(e: FeedbackEntry) {
  const agree = e.reviewed ? Math.round((100 * (e.reviewed - e.changes.length)) / e.reviewed) : 100;
  const published = (e.publishedAt ?? e.approvedAt).slice(0, 10);
  console.log(`\n  ${e.name} (${e.testId}), ${e.subject}, published ${published}${e.publishedAt && e.publishedAt !== e.approvedAt ? ` (first ${e.approvedAt.slice(0, 10)})` : ""} by ${e.approvedBy ?? "?"}`);
  console.log(`    ${e.reviewed} question(s) reviewed, ${e.changes.length} changed (${agree}% kept as graded)`);
  for (const c of e.changes) {
    console.log(`    CHANGED ${c.lwsId} Q.${c.label}: ${n(c.aiAwarded)} -> ${n(c.awarded)} of ${c.maxMarks}${c.cause ? ` [${c.cause}]` : ""}: ${c.comment}`);
  }
  for (const f of e.flaggedAccepted) console.log(`    KEPT    ${f.lwsId} Q.${f.label} though we were unsure (${f.checkThis})${f.comment ? `: ${f.comment}` : ""}`);
  for (const t of e.typedTotals) console.log(`    BY HAND ${t.lwsId}: total ${n(t.total)}${t.comment ? `: ${t.comment}` : ""}`);
}

async function main() {
  const apply = process.argv.includes("--apply");
  const db = admin();
  const { data: targets, error } = await db.from("tracker_sync_targets").select("org_id, tracker_url, shared_secret");
  if (error) throw new Error(`tracker targets read failed: ${error.message}`);

  for (const target of (targets ?? []) as Target[]) {
    const r = (await post(target, { kind: "wt-feedback" })) as { ok?: boolean; error?: string; feedback?: FeedbackEntry[] };
    if (!r.ok) throw new Error(`tracker refused wt-feedback: ${r.error}`);
    const entries = r.feedback ?? [];
    console.log(`\n${target.tracker_url} (org ${target.org_id}): ${entries.length} published test(s) with feedback`);
    for (const e of entries) printEntry(e);
    if (!apply || !entries.length) continue;

    const done: string[] = [];
    for (const e of entries) {
      const { data: known } = await db.from("tracker_written_tests").select("id, status").eq("org_id", target.org_id).eq("tracker_test_id", e.testId).maybeSingle();
      if (!known) { console.log(`  SKIP ${e.testId}: not pulled by this vault, so not stored`); continue; }
      const rows = feedbackRows(target.org_id, e);
      if (rows.length) {
        const { error: insErr } = await db.from("tracker_grading_feedback").upsert(rows, { onConflict: "org_id,tracker_test_id,lws_id,label,kind" });
        if (insErr) { console.log(`  FAILED ${e.testId}: ${insErr.message}`); continue; }
      }
      // A late round already pulled keeps the row "pulled": it is still ours to grade.
      const { error: upErr } = await db.from("tracker_written_tests").update({
        status: known.status === "pulled" ? "pulled" : "reviewed",
        review: { reviewed: e.reviewed, changed: e.changes.length, approvedAt: e.approvedAt, publishedAt: e.publishedAt ?? e.approvedAt, approvedBy: e.approvedBy, scheme: e.scheme },
        reviewed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }).eq("org_id", target.org_id).eq("tracker_test_id", e.testId);
      if (upErr) { console.log(`  FAILED ${e.testId}: ${upErr.message}`); continue; }
      done.push(e.testId);
    }
    if (!done.length) continue;
    const ack = (await post(target, { kind: "wt-feedback-ack", testIds: done })) as { ok?: boolean; acknowledged?: string[]; error?: string };
    if (!ack.ok) { console.log(`  WARN stored, but the tracker did not take the acknowledgement (${ack.error}); the next run stores it again (harmless)`); continue; }
    const kept: string[] = [];
    for (const id of ack.acknowledged ?? []) {
      if (readTestFile(id)?.pending.length) { kept.push(id); continue; }
      rmSync(join(TRACKER_INBOX, id), { recursive: true, force: true });
      rmSync(join(INBOX, "offline", slug(id)), { recursive: true, force: true });
    }
    console.log(`  stored and acknowledged ${ack.acknowledged?.length ?? 0}; their local folders removed${kept.length ? `, except ${kept.join(", ")} (a late round is still to send)` : ""}`);
  }
  if (!apply) console.log("\n[dry run] pass --apply to store, acknowledge and clear the local folders.");
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
