/**
 * Send the tags of a read question paper back to its nda-tracker exam.
 *
 *   npm run tracker-qp:send -- <trackerExamId>           # dry run: checks + answer comparison
 *   npm run tracker-qp:send -- <trackerExamId> --apply   # post qp-tags, record the result
 *
 * Needs the paper committed first: commit-paper with `trackerExamId` on its
 * PaperSpec links tracker_paper_sources.paper_id. The tags are built by the SAME
 * builder as the paper push (buildPaperPushPayload walks groupBySet), so Q-numbers
 * match the printed paper by construction, and are refused unless they number
 * 1..N with N the tracker exam's question count.
 *
 * The tracker never replaces its stored answer (Evalbee's key, which graded the
 * students); a different answer is reported back and shown on the exam. The dry
 * run prints the same comparison here first, from the key pull.ts stored.
 *
 * Runbook: scripts/tracker-qp/README.md. Contract: nda-tracker CROSS_APP_SYNC.md §3.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { createClient } from "@supabase/supabase-js";
import { getPaperDetail } from "../../src/lib/papers/admin";
import { queryQuestionsByIds } from "../../src/lib/questions/query";
import { getResourceTagsForQuestions } from "../../src/lib/links/getResourceTagsForQuestions";
import { buildPaperPushPayload } from "../../src/lib/sync/paperPush";
import { checkTags, compareWithKey, trackerImportUrl } from "../../src/lib/sync/trackerPaper";

async function main() {
  const examId = process.argv[2];
  const apply = process.argv.includes("--apply");
  if (!examId || examId.startsWith("--")) throw new Error("usage: tracker-qp:send -- <trackerExamId> [--apply]");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const { data: rows, error } = await admin
    .from("tracker_paper_sources")
    .select("id, org_id, tracker_exam_id, exam_name, question_count, answer_key, paper_id, status")
    .eq("tracker_exam_id", examId);
  if (error) throw new Error(error.message);
  if (!rows?.length) throw new Error(`no pulled paper for tracker exam ${examId} (run tracker-qp:pull first)`);
  if (rows.length > 1) throw new Error(`${rows.length} institutes have a tracker exam ${examId}; this needs an --org option first`);
  const src = rows[0];
  if (!src.paper_id) {
    throw new Error(`${examId} is not read yet: commit its paper with trackerExamId "${examId}" on the PaperSpec (commit-paper --apply)`);
  }

  const detail = await getPaperDetail(admin, src.paper_id);
  if (!detail) throw new Error(`paper ${src.paper_id} not found`);
  const ids = detail.membership.map((m) => m.questionId);
  const questions = await queryQuestionsByIds(admin, ids);
  const byId = new Map(questions.map((q) => [q.id, q]));
  const ordered = ids.map((id) => byId.get(id)).filter((q): q is NonNullable<typeof q> => !!q);
  if (ordered.length !== ids.length) throw new Error(`${ids.length - ordered.length} paper question(s) could not be read`);

  const tagMap = await getResourceTagsForQuestions(admin, ids);
  const conceptTags = new Map(
    Array.from(tagMap.entries())
      .filter(([, t]) => t.conceptTags.length > 0)
      .map(([id, t]) => [id, t.conceptTags[0]] as const),
  );
  const tags = buildPaperPushPayload({ questions: ordered, paperId: src.paper_id, title: detail.title, supabaseUrl: url, conceptTags }).questions;

  console.log(`"${src.exam_name}" (${examId}) -> paper ${src.paper_id} "${detail.title}", status ${src.status}`);
  const check = checkTags(src.question_count, tags);
  if (!check.ok) throw new Error(check.error);
  console.log(`  ${tags.length} questions, numbered 1..${tags.length} like the tracker exam.`);

  const diffs = compareWithKey(src.answer_key as Record<string, string>, tags);
  if (diffs.length === 0) console.log("  every answer agrees with the tracker's results key.");
  else {
    console.log(`  ${diffs.length} answer(s) differ from the tracker's results key (the tracker keeps its key and shows these):`);
    for (const d of diffs) console.log(`    Q${d.q}: key ${d.key}, ours ${d.ours ?? "none"}`);
    console.log("  Re-derive each before sending: one of the two keys is wrong.");
  }

  if (!apply) { console.log("\n[dry run] pass --apply to send."); return; }

  const { data: target, error: tErr } = await admin
    .from("tracker_sync_targets").select("tracker_url, shared_secret").eq("org_id", src.org_id).maybeSingle();
  if (tErr || !target) throw new Error(`no tracker configured for org ${src.org_id}`);

  const res = await fetch(trackerImportUrl(target.tracker_url as string), {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${target.shared_secret}` },
    body: JSON.stringify({ kind: "qp-tags", examId, vaultPaperId: src.paper_id, questions: tags }),
  });
  const out = (await res.json().catch(() => ({}))) as {
    ok?: boolean; error?: string; code?: string; firstSend?: boolean; warning?: string;
    mismatches?: { q: number; tracker: string; vault: string }[]; differences?: { q: number; field: string }[];
  };
  if (!res.ok || !out.ok) throw new Error(`tracker refused (${res.status}${out.code ? `, ${out.code}` : ""}): ${out.error ?? "no reason given"}`);

  console.log(`\nsent. first send: ${out.firstSend}. answers that differ: ${out.mismatches?.length ?? 0}. other fields left unchanged: ${out.differences?.length ?? 0}.`);
  if (out.warning) console.log(`  WARN ${out.warning}`);

  const { error: uErr } = await admin
    .from("tracker_paper_sources")
    .update({ status: "sent", sent_at: new Date().toISOString(), updated_at: new Date().toISOString(), mismatches: out.mismatches ?? [] })
    .eq("id", src.id);
  if (uErr) console.log(`  WARN the tags are on the tracker, but recording it here failed: ${uErr.message}`);
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
