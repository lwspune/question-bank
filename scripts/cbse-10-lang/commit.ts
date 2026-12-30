/**
 * Commit transcribed papers PRIVATE, in the order given (set 1 first: a copied
 * question then finds set 1's row and is skipped).
 *   npx tsx --env-file=../Question_Bank/.env.local scripts/cbse-10-lang/commit.ts <id...> [--apply]
 * Figures go on after this (attach-images.ts), then flip-public.ts.
 */
import { createClient } from "@supabase/supabase-js";
import { commitStaged } from "../../src/lib/upload/commit";
import { privatizeNewRows, sourceFileIds } from "../lib/privatizeNewRows";
import { latexImbalances } from "../mh-ssc-10/lib";
import { CATALOG, CREATED_BY, EXAM_NAME, ORG_ID, parseId } from "./config";
import { checkPaper } from "./lib";
import { paperRecords, readPaper } from "./io";

async function main() {
  const apply = process.argv.includes("--apply");
  const ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: exam, error: eErr } = await client.from("exams").select("id").eq("name", EXAM_NAME).single();
  if (eErr) throw new Error(eErr.message);
  const examId = exam.id as string;
  let total = 0;
  for (const id of ids) {
    const p = parseId(id);
    const paper = readPaper(id);
    const issues = checkPaper(paper, CATALOG[p.lang], { hindi: p.lang !== "english" });
    if (issues.length) throw new Error(`${id}: ${issues.length} issue(s), first: ${issues[0]}`);
    const { rows } = paperRecords(id, paper);
    const latex = latexImbalances(rows);
    if (latex.length) throw new Error(`${id}: ${latex.join("; ")}`);
    if (!apply) {
      console.log(`${id}: ${rows.length} rows ready`);
      continue;
    }
    const subject = CATALOG[p.lang].subjectName;
    const { data: sub } = await client.from("subjects").select("id").eq("exam_id", examId).eq("name", subject).maybeSingle();
    if (!sub) throw new Error(`subject "${subject}" does not exist under ${EXAM_NAME}; create it first`);
    const { data: job0 } = await client.from("upload_jobs").select("id").eq("org_id", ORG_ID).eq("filename", p.sourceFile).limit(1).maybeSingle();
    let jobId = job0?.id as string | undefined;
    if (!jobId) {
      const { data: job, error } = await client.from("upload_jobs").insert({ org_id: ORG_ID, filename: p.sourceFile, created_by: CREATED_BY, status: "PROCESSING", total_rows: rows.length }).select("id").single();
      if (error) throw new Error(error.message);
      jobId = job.id;
    }
    const before = await sourceFileIds(client, examId, p.sourceFile);
    const r = await commitStaged(client, {
      orgId: ORG_ID, examId, filename: p.sourceFile, createdBy: CREATED_BY, rows, uploadJobId: jobId!,
      pyqYear: p.year, pyqMonth: null as never, pyqNote: p.note, visibility: "PRIVATE",
    });
    await privatizeNewRows(client, { examId, sourceFile: p.sourceFile, before, questionKind: "pyq" });
    await client.from("upload_jobs").update({ status: "COMPLETED", inserted: r.inserted, skipped: r.skipped, finished_at: new Date().toISOString() }).eq("id", jobId!);
    console.log(`${id}: inserted ${r.inserted}, already in the bank ${r.skipped}, failed ${r.failed}`);
    for (const e of r.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
    if (r.failed) process.exit(1);
    total += r.inserted;
  }
  console.log(apply ? `done, ${total} new rows (PRIVATE)` : "[dry run] --apply writes");
}
main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
