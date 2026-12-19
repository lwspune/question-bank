/**
 * Commit one MH-SSC-10 board paper into the bank — PRIVATE, question_kind='pyq',
 * pyq_year/pyq_month set — via the existing commitStaged pipeline (dedup /
 * taxonomy auto-create / content_hash / set_id) + an upload_jobs row.
 *
 *   npx tsx scripts/mh-ssc-10/commit.ts <paperId>          # dry-run
 *   npx tsx scripts/mh-ssc-10/commit.ts <paperId> --apply  # write
 *
 * Input: data/<id>.questions.json — a PaperQuestion[] (see lib.ts). Mixed MCQ +
 * subjective; MCQ answers are DERIVED, subjective answers AUTHORED, every one
 * REVIEW-flagged in the JSON. Everything commits PRIVATE; flip-public.ts flips
 * the answered subset (per the "derive + REVIEW-flag → publish" decision).
 *
 * Re-commit hazard (same as foundation/stateboard): editing a stem/option/answer
 * changes content_hash → re-commit INSERTS + orphans the old row. Delete the
 * paper's rows first (`delete from questions where source_file='<sourceFile>'`),
 * then re-commit. Editing only `solution` text is safe.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { commitStaged } from "../../src/lib/upload/commit";
import { privatizeNewRows, sourceFileIds } from "../lib/privatizeNewRows";
import { buildPaperRecords, latexImbalances, figureRepeats, type PaperQuestion } from "./lib";
import { ORG_ID, EXAM_ID, CREATED_BY, DATA, requirePaper, paperCatalogs, questionsJsonPath } from "./config";

function loadEnv() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
}

async function main() {
  const id = process.argv[2];
  const apply = process.argv.includes("--apply");
  const paper = requirePaper(id);
  const catalogs = paperCatalogs(paper);
  loadEnv();

  const questions: PaperQuestion[] = JSON.parse(readFileSync(questionsJsonPath(id), "utf8"));
  const { rows, flags } = buildPaperRecords(catalogs, questions);

  const subjectLabel = catalogs.map((c) => c.subjectName).join(" + ");
  console.log(`\nBuilt ${rows.length} PYQ rows for ${subjectLabel} ${paper.year} (${id}).`);
  if (catalogs.length > 1) {
    const bySubj = new Map<string, number>();
    for (const r of rows) bySubj.set(r.subjectName, (bySubj.get(r.subjectName) ?? 0) + 1);
    console.log(`by subject: ${[...bySubj].map(([k, n]) => `${k}=${n}`).join("  ")}`);
  }
  const byChap = new Map<string, number>();
  for (const r of rows) byChap.set(`${r.subjectName} · ${r.chapterName}`, (byChap.get(`${r.subjectName} · ${r.chapterName}`) ?? 0) + 1);
  console.log("by chapter:");
  for (const [k, n] of [...byChap].sort()) console.log(`  ${k.padEnd(58)} ${n}`);
  const fmt = new Map<string, number>();
  for (const r of rows) fmt.set(r.questionFormat ?? "mcq", (fmt.get(r.questionFormat ?? "mcq") ?? 0) + 1);
  console.log(`format: ${[...fmt].map(([k, n]) => `${k}=${n}`).join("  ")}`);

  if (flags.length) {
    console.log(`\nflags (${flags.length}):`);
    for (const f of flags) console.log(`  ${f.ref}: ${f.reason}`);
  }

  const latexErrors = latexImbalances(rows);
  console.log(latexErrors.length ? `\nLaTeX imbalances (${latexErrors.length}):\n  ${latexErrors.join("\n  ")}` : "\nLaTeX delimiters balanced.");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // Rows an earlier sitting already holds: commitStaged will skip them. A text
  // repeat is fine; a FIGURE repeat means this paper's new picture is lost.
  const existing = new Map<string, string>();
  const hashes = [...new Set(rows.map((r) => r.contentHash))];
  for (let i = 0; i < hashes.length; i += 200) {
    const { data, error } = await client.from("questions").select("content_hash, source_file")
      .eq("org_id", ORG_ID).eq("exam_id", EXAM_ID).in("content_hash", hashes.slice(i, i + 200));
    if (error) throw new Error(`repeat lookup failed: ${error.message}`);
    for (const e of data ?? []) if (e.source_file !== paper.sourceFile) existing.set(e.content_hash, e.source_file);
  }
  const repeats = rows.filter((r) => existing.has(r.contentHash));
  if (repeats.length) {
    console.log(`\nrepeats of an earlier sitting (skipped, the older row is used) (${repeats.length}):`);
    for (const r of repeats) console.log(`  ${r.questionNumber}  = ${existing.get(r.contentHash)}`);
  }
  const figRefs = new Set(questions.filter((q) => q.hasFigure).map((q) => q.ref));
  for (const f of readdirSync(DATA).filter((n) => n.startsWith(`${id}.`) && n.endsWith("fig.json"))) {
    for (const e of JSON.parse(readFileSync(join(DATA, f), "utf8")) as { ref: string }[]) figRefs.add(e.ref);
  }
  const figRepeats = figureRepeats(rows, figRefs, new Set(existing.keys()));
  if (figRepeats.length) {
    console.log(`\nFIGURE rows that match an earlier sitting's row (its picture would be used): ${figRepeats.join(", ")}`);
    console.log("  if the picture is new, give the row a figureKey (which printed picture it is, e.g. "<paper id> <ref>"); if it is the same picture, pass --allow-figure-repeat.");
  }

  if (!apply) {
    console.log("\n[dry-run] pass --apply to write. Nothing inserted.");
    return;
  }
  if (latexErrors.length) throw new Error("refusing to commit with LaTeX imbalances — fix the transcription first.");
  if (figRepeats.length && !process.argv.includes("--allow-figure-repeat")) {
    throw new Error(`refusing to commit: figure rows ${figRepeats.join(", ")} would reuse an earlier sitting's row and picture.`);
  }

  const { data: existingJob } = await client
    .from("upload_jobs").select("id").eq("org_id", ORG_ID).eq("filename", paper.sourceFile).limit(1).maybeSingle();
  let jobId = existingJob?.id as string | undefined;
  if (!jobId) {
    const { data: job, error: jErr } = await client
      .from("upload_jobs")
      .insert({ org_id: ORG_ID, filename: paper.sourceFile, created_by: CREATED_BY, status: "PROCESSING", total_rows: rows.length })
      .select("id").single();
    if (jErr) throw new Error(`upload_jobs insert failed: ${jErr.message}`);
    jobId = job.id;
  }
  console.log(`\nupload job: ${jobId}`);

  // Ids before the commit: only rows this run inserts go PRIVATE (a re-commit
  // into a published file must not hide it).
  const before = await sourceFileIds(client, EXAM_ID, paper.sourceFile);
  const result = await commitStaged(client, {
    orgId: ORG_ID, examId: EXAM_ID, filename: paper.sourceFile, createdBy: CREATED_BY,
    rows, uploadJobId: jobId, pyqYear: paper.year, pyqMonth: paper.month, pyqNote: paper.note,
    visibility: "PRIVATE", // at insert, so an interrupted run never leaves rows public (2026-11-18)
  });
  console.log(`commit: inserted=${result.inserted} skipped=${result.skipped} failed=${result.failed}`);
  for (const e of result.errors) console.log(`  err row ${e.sourceRow}: ${e.message}`);

  await privatizeNewRows(client, { examId: EXAM_ID, sourceFile: paper.sourceFile, before, questionKind: "pyq" });

  const { count: linked } = await client
    .from("questions").select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID).eq("source_file", paper.sourceFile);
  await client.from("upload_jobs")
    .update({ status: "COMPLETED", total_rows: linked ?? 0, inserted: result.inserted, skipped: result.skipped, finished_at: new Date().toISOString() })
    .eq("id", jobId);
  console.log(`done. ${linked} rows linked to job ${jobId}.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
