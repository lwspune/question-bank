/**
 * Commit an LWS test paper into the system:
 *   1. commit ALL its questions as PRIVATE, question_kind='practice' rows (so the
 *      paper can reference every question), and
 *   2. create the /dashboard/papers paper with all questions in printed Q-order
 *      under a single section — "as if the question paper was created there".
 *
 *   npx tsx scripts/practice-paper/commit-paper.ts <slug>          # dry-run
 *   npx tsx scripts/practice-paper/commit-paper.ts <slug> --apply  # write
 *
 * ALL records are committed (the printed test in full); status only governs the
 * later PUBLIC flip (flip-public.ts promotes status:"new" only). dup + flawed
 * stay PRIVATE forever — they back the faithful paper but never enter the
 * browsable practice bank. Idempotent: questions upsert on (org,exam,content_hash)
 * + re-stamp kind/visibility; the paper is reused if one with the same title
 * already exists in the org, and addQuestion is idempotent on (paper,question).
 *
 * Re-commit hazard: editing a stem/option/answer changes content_hash, so a
 * re-commit INSERTS a new row + orphans the old — delete the source's rows first.
 * Editing only `solution` text is safe.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { findLatexImbalance } from "../practice/lib";
import { createPaper, addQuestion } from "../../src/lib/papers/admin";
import type { SectionTemplate } from "../../src/lib/papers/types";
import {
  ORG_ID, CREATED_BY,
  requirePaper, loadRecords, validateRecords, recToParsedRow, statusOf, kindOf, formatOf, examIdOf, chaptersOf,
  recordsToCommit,
} from "./config";

function loadEnv() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
}

async function findOrCreatePaper(client: SupabaseClient, spec: ReturnType<typeof requirePaper>, qCount: number): Promise<string> {
  const { data: existing } = await client
    .from("papers").select("id").eq("org_id", ORG_ID).eq("title", spec.title).limit(1).maybeSingle();
  if (existing?.id) return existing.id as string;
  const template: SectionTemplate = [{ key: spec.section.key, label: spec.section.label, targetCount: qCount, assignedTo: [] }];
  return createPaper(client, { orgId: ORG_ID, createdBy: CREATED_BY, title: spec.title, examId: examIdOf(spec), template });
}

async function main() {
  const apply = process.argv.includes("--apply");
  const spec = requirePaper(process.argv[2]);
  loadEnv();

  const recs = loadRecords(spec);
  validateRecords(spec, recs);
  // No paper: only the genuinely-new rows. With a paper: every row (OMR parity), except
  // a record naming an existing bank row (existingId), which the paper uses instead.
  const commitRecs = recordsToCommit(spec, recs);
  const rows = commitRecs.map((r) => recToParsedRow(spec, r));
  const examId = examIdOf(spec);

  const byStatus = (s: string) => recs.filter((r) => statusOf(r) === s).map((r) => r.n);
  console.log(`Paper "${spec.title}" — ${recs.length} questions (${chaptersOf(spec).join(", ")}).`);
  console.log(`  new   (-> PUBLIC-eligible): ${byStatus("new").length}  [${byStatus("new").join(", ")}]`);
  console.log(`  dup   (stay PRIVATE):       ${byStatus("dup").length}  [${byStatus("dup").join(", ")}]`);
  console.log(`  flawed(stay PRIVATE):       ${byStatus("flawed").length}  [${byStatus("flawed").join(", ")}]`);
  const numericNums = recs.filter((r) => formatOf(r) === "numeric").map((r) => r.n);
  const pyqRecs = recs.filter((r) => kindOf(r) === "pyq");
  if (numericNums.length) console.log(`  numeric (NAT, no options):   ${numericNums.length}  [${numericNums.join(", ")}]`);
  if (pyqRecs.length) {
    const years = [...new Set(pyqRecs.map((r) => r.pyqYear))].sort();
    console.log(`  question_kind='pyq':         ${pyqRecs.length}  [${pyqRecs.map((r) => r.n).join(", ")}]  years ${years.join(", ")}`);
  }
  const linked = recs.filter((r) => r.existingId);
  if (linked.length) console.log(`  existing bank rows (not committed again): ${linked.length}  [${linked.map((r) => r.n).join(", ")}]`);
  if (spec.trackerExamId) console.log(`  tracker paper: ${spec.trackerExamId} (stays PRIVATE to LWS Pune; send tags with tracker-qp:send)`);
  console.log(`  bankAdd: ${spec.bankAdd}`);

  const latexErrors: string[] = [];
  for (const r of rows) {
    const fields: [string, string | undefined][] = [["stem", r.text], ["solution", r.solution], ["context", r.context], ...r.options.map((o) => [`opt ${o.label}`, o.text] as [string, string])];
    for (const [name, val] of fields) {
      const bad = val ? findLatexImbalance(val) : null;
      if (bad) latexErrors.push(`Q${r.sourceRow} ${name}: ${bad}`);
    }
  }
  console.log(latexErrors.length ? `\nLaTeX imbalances (${latexErrors.length}):\n  ${latexErrors.join("\n  ")}` : "\nLaTeX delimiters balanced.");

  if (!apply) {
    console.log("\n[dry-run] pass --apply to write. Nothing inserted.");
    return;
  }
  if (latexErrors.length) throw new Error("refusing to commit with LaTeX imbalances.");
  if (!spec.bankAdd) throw new Error(`bankAdd:false for "${spec.slug}" — this paper is Excel-only. Set bankAdd:true to commit + create the paper.`);

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // 1. Commit all questions as PRIVATE practice.
  const { data: existingJob } = await client
    .from("upload_jobs").select("id").eq("org_id", ORG_ID).eq("filename", spec.sourceFile).limit(1).maybeSingle();
  let jobId = existingJob?.id as string | undefined;
  if (!jobId) {
    const { data: job, error: jErr } = await client
      .from("upload_jobs")
      .insert({ org_id: ORG_ID, filename: spec.sourceFile, created_by: CREATED_BY, status: "PROCESSING", total_rows: rows.length })
      .select("id").single();
    if (jErr) throw new Error(`upload_jobs insert failed: ${jErr.message}`);
    jobId = job.id;
  }
  const result = await commitStaged(client, {
    orgId: ORG_ID, examId, filename: spec.sourceFile, createdBy: CREATED_BY,
    rows, uploadJobId: jobId, pyqYear: null, pyqNote: spec.pyqNote,
    visibility: "PRIVATE", // at insert, so an interrupted run never leaves rows public (2026-11-18)
  });
  console.log(`\ncommit: inserted=${result.inserted} skipped=${result.skipped} failed=${result.failed}`);
  for (const e of result.errors) console.log(`  err row ${e.sourceRow}: ${e.message}`);

  const { error: uErr, count } = await client
    .from("questions")
    .update({ visibility: "PRIVATE", question_kind: "practice" }, { count: "exact" })
    .eq("exam_id", examId).eq("source_file", spec.sourceFile);
  if (uErr) throw new Error(`kind/visibility update failed: ${uErr.message}`);
  console.log(`set ${count} rows to PRIVATE + question_kind='practice'.`);

  // Re-stamp the rows that are REPRINTED past-year questions. A booklet can carry
  // both its own authored practice and real PYQs (e.g. an Allen module's
  // "EXERCISE # JEE-MAIN"); filing the latter as practice would keep them out of the
  // /browse PYQ toggle and out of the weightage analysis for years the bank may have
  // none of. Grouped by (year, note) so this is one statement per distinct sitting,
  // not per row. SCOPED BY source_file, which is also the safety: a BANK-MIRRORED
  // record (its content_hash already existed, so commitStaged inserted nothing) owns
  // no row here and therefore cannot have another ingest's row re-stamped under it.
  const stampRecs = commitRecs.filter((r) => kindOf(r) === "pyq" || r.pyqNote);
  if (stampRecs.length) {
    const groups = new Map<string, { kind: string; year: number | null; note: string | null; nums: string[] }>();
    for (const r of stampRecs) {
      const kind = kindOf(r);
      const year = r.pyqYear ?? null;
      const note = r.pyqNote ?? null;
      const key = `${kind}|${year}|${note}`;
      const g = groups.get(key) ?? { kind, year, note, nums: [] };
      g.nums.push(String(r.n));
      groups.set(key, g);
    }
    for (const g of groups.values()) {
      const patch: Record<string, unknown> = { question_kind: g.kind };
      if (g.year !== null) patch.pyq_year = g.year;
      if (g.note !== null) patch.pyq_note = g.note;
      const { error: sErr, count: sCount } = await client
        .from("questions").update(patch, { count: "exact" })
        .eq("exam_id", examId).eq("source_file", spec.sourceFile).in("question_number", g.nums);
      if (sErr) throw new Error(`kind/year stamp failed: ${sErr.message}`);
      console.log(`  stamped ${sCount}/${g.nums.length} row(s) kind='${g.kind}'${g.year ? ` pyq_year=${g.year}` : ""} [Q${g.nums.join(", Q")}]`);
    }
  }

  await client.from("upload_jobs").update({ status: "COMPLETED", total_rows: count ?? 0, inserted: result.inserted, skipped: result.skipped, finished_at: new Date().toISOString() }).eq("id", jobId);

  // createPaper:false => bank-only ingest (e.g. "create only the Excel" + bank rows).
  // The rows are committed PRIVATE practice; flip-public still promotes status:"new".
  if (spec.createPaper === false) {
    console.log(`\ncreatePaper:false — bank rows committed, no /dashboard/papers paper created.`);
    console.log(`Review the rows, then flip the non-dup/non-flawed rows PUBLIC:`);
    console.log(`  npx tsx scripts/practice-paper/flip-public.ts ${spec.slug} --apply`);
    return;
  }

  // 2. Map question_number -> id, then build the paper in printed Q-order.
  const { data: qrows, error: qErr } = await client
    .from("questions").select("id, question_number").eq("exam_id", examId).eq("source_file", spec.sourceFile);
  if (qErr) throw new Error(`fetch ids failed: ${qErr.message}`);
  const idByNum = new Map<string, string>();
  for (const q of (qrows ?? []) as { id: string; question_number: string | null }[]) {
    if (q.question_number) idByNum.set(q.question_number, q.id);
  }

  // Records that name an existing bank row: verify each exists, then use it.
  for (const r of recs.filter((x) => x.existingId)) {
    const { data: ex, error: exErr } = await client.from("questions").select("id").eq("id", r.existingId!).maybeSingle();
    if (exErr) throw new Error(`existingId lookup failed: ${exErr.message}`);
    if (!ex) throw new Error(`Q${r.n}: existingId ${r.existingId} names no question`);
    idByNum.set(String(r.n), r.existingId!);
  }

  // Fallback for byte-exact dups: commitStaged skips a row whose content_hash already
  // exists (a verbatim duplicate of a bank question under a DIFFERENT source_file), so
  // it isn't in the source_file-scoped map above. The printed test still needs it (OMR
  // Q-number parity), so reference the EXISTING bank row by content_hash. (Its visibility
  // is left untouched — flip-public only ever promotes status:"new" rows of THIS paper.)
  const missingRecs = recs.filter((r) => !idByNum.has(String(r.n)));
  for (const r of missingRecs) {
    const hash = recToParsedRow(spec, r).contentHash;
    const { data: dupRow } = await client
      .from("questions").select("id").eq("exam_id", examId).eq("content_hash", hash).limit(1).maybeSingle();
    if (dupRow?.id) idByNum.set(String(r.n), dupRow.id as string);
  }
  if (missingRecs.length) console.log(`resolved ${missingRecs.filter((r) => idByNum.has(String(r.n))).length}/${missingRecs.length} skipped exact-dup rows via content_hash.`);

  const paperId = await findOrCreatePaper(client, spec, recs.length);
  console.log(`\npaper: ${paperId} ("${spec.title}")`);

  let added = 0, missing = 0;
  for (const r of recs) {
    const qid = idByNum.get(String(r.n));
    if (!qid) { console.log(`  WARN Q${r.n}: no committed row found`); missing++; continue; }
    await addQuestion(client, paperId, qid, { sectionKey: spec.section.key, addedBy: CREATED_BY });
    added++;
  }
  console.log(`added ${added} questions to the paper${missing ? ` (${missing} missing)` : ""}.`);

  // A tracker paper: link the pulled source to this paper so tracker-qp:send can post
  // the tags. Only once the paper is whole: a short paper would fail send's 1..N check.
  if (spec.trackerExamId) {
    if (missing) throw new Error(`not linking ${spec.trackerExamId}: ${missing} question(s) missing from the paper.`);
    const now = new Date().toISOString();
    const { data: linkedRows, error: lErr } = await client
      .from("tracker_paper_sources")
      .update({ paper_id: paperId, status: "ingested", ingested_at: now, updated_at: now })
      .eq("org_id", ORG_ID).eq("tracker_exam_id", spec.trackerExamId)
      .select("id");
    if (lErr) throw new Error(`linking the tracker paper failed: ${lErr.message}`);
    if (!linkedRows?.length) console.log(`  WARN no pulled tracker paper ${spec.trackerExamId} for this org (run tracker-qp:pull first).`);
    else console.log(`\nlinked tracker exam ${spec.trackerExamId}. Next: npm run tracker-qp:send -- ${spec.trackerExamId}`);
    console.log(`Its questions stay PRIVATE to LWS Pune: do not run flip-public.`);
    return;
  }
  console.log(`\nReview at /dashboard/papers/${paperId}. Then flip the non-dup/non-flawed rows PUBLIC:`);
  console.log(`  npx tsx scripts/practice-paper/flip-public.ts ${spec.slug} --apply`);
}

main().catch((e) => { console.error(e); process.exit(1); });
