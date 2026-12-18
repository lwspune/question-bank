/**
 * Commit one HSC language / Computer Science paper into the bank: PRIVATE,
 * question_kind 'pyq', pyq_year + pyq_month from the cover, through the shared
 * commitStaged pipeline (dedup, taxonomy auto-create, content_hash, set_id) and
 * an upload_jobs row. The DB subject must already exist under the HSC exam
 * (subjects never auto-create).
 *
 *   npx tsx scripts/mh-hsc-12-lang/commit.ts <paperId>          # dry run
 *   npx tsx scripts/mh-hsc-12-lang/commit.ts <paperId> --apply  # write
 *
 * Re-commit hazard: editing a stem or passage changes content_hash, so a
 * re-commit INSERTS a new row beside the old one. Fix a committed row in place
 * instead. Editing only `solution` is safe.
 *
 * Reads production keys from .env.local in the CURRENT folder; a worktree has
 * none (it must not), so pass them in the environment for this command only.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { commitStaged } from "../../src/lib/upload/commit";
import { privatizeNewRows, sourceFileIds } from "../lib/privatizeNewRows";
import { buildPaperRecords, latexImbalances, type PaperQuestion } from "../mh-ssc-10/lib";
import { ORG_ID, EXAM_ID, CREATED_BY, requirePaper, paperCatalogs, questionsJsonPath } from "./config";

async function main() {
  const paper = requirePaper(process.argv[2]);
  const apply = process.argv.includes("--apply");
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

  const questions: PaperQuestion[] = JSON.parse(readFileSync(questionsJsonPath(paper.id), "utf8"));
  const { rows, flags } = buildPaperRecords(paperCatalogs(paper), questions);

  console.log(`\nBuilt ${rows.length} rows for ${paper.subjectName} ${paper.month} ${paper.year} (${paper.id}).`);
  const byChap = new Map<string, number>();
  for (const r of rows) byChap.set(r.chapterName, (byChap.get(r.chapterName) ?? 0) + 1);
  for (const [k, n] of [...byChap]) console.log(`  ${k.padEnd(30)} ${n}`);
  const unanswered = questions.filter((q) => !q.solution).length;
  if (unanswered) console.log(`rows without an answer (stay PRIVATE): ${unanswered}`);
  if (flags.length) {
    console.log(`\nflags (${flags.length}):`);
    for (const f of flags) console.log(`  ${f.ref}: ${f.reason}`);
  }
  const latexErrors = latexImbalances(rows);
  console.log(latexErrors.length ? `\nLaTeX imbalances (${latexErrors.length}):\n  ${latexErrors.join("\n  ")}` : "LaTeX delimiters balanced.");

  if (!apply) {
    console.log("\n[dry-run] pass --apply to write. Nothing inserted.");
    return;
  }
  if (latexErrors.length) throw new Error("refusing to commit with LaTeX imbalances; fix the transcription first.");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const { data: subject } = await client.from("subjects").select("id").eq("exam_id", EXAM_ID).eq("name", paper.subjectName).maybeSingle();
  if (!subject) throw new Error(`subject "${paper.subjectName}" does not exist under the HSC exam; create it first`);

  const { data: existingJob } = await client.from("upload_jobs").select("id").eq("org_id", ORG_ID).eq("filename", paper.sourceFile).limit(1).maybeSingle();
  let jobId = existingJob?.id as string | undefined;
  if (!jobId) {
    const { data: job, error } = await client
      .from("upload_jobs")
      .insert({ org_id: ORG_ID, filename: paper.sourceFile, created_by: CREATED_BY, status: "PROCESSING", total_rows: rows.length })
      .select("id")
      .single();
    if (error) throw new Error(`upload_jobs insert failed: ${error.message}`);
    jobId = job.id;
  }

  // Only rows this run inserts go PRIVATE: a re-commit into a published file must not hide it.
  const before = await sourceFileIds(client, EXAM_ID, paper.sourceFile);
  const result = await commitStaged(client, {
    orgId: ORG_ID, examId: EXAM_ID, filename: paper.sourceFile, createdBy: CREATED_BY,
    rows, uploadJobId: jobId, pyqYear: paper.year, pyqMonth: paper.month, pyqNote: paper.note,
    visibility: "PRIVATE",
  });
  console.log(`commit: inserted=${result.inserted} skipped=${result.skipped} failed=${result.failed}`);
  for (const e of result.errors) console.log(`  err row ${e.sourceRow}: ${e.message}`);
  await privatizeNewRows(client, { examId: EXAM_ID, sourceFile: paper.sourceFile, before, questionKind: "pyq" });

  const { count: linked } = await client.from("questions").select("id", { count: "exact", head: true }).eq("exam_id", EXAM_ID).eq("source_file", paper.sourceFile);
  await client
    .from("upload_jobs")
    .update({ status: "COMPLETED", total_rows: linked ?? 0, inserted: result.inserted, skipped: result.skipped, finished_at: new Date().toISOString() })
    .eq("id", jobId);
  console.log(`done. ${linked} rows linked to job ${jobId}.`);
  if (result.failed) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
