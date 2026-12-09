/**
 * Commit one MHT-CET PCB shift's 100 Biology questions to the bank, PRIVATE.
 *
 *   npx tsx scripts/mhtcet-bio/commit.ts <shift id>            # dry run: the plan, the issues, the key check
 *   npx tsx --env-file=.env.local ../<worktree>/scripts/mhtcet-bio/commit.ts <shift id> --apply
 *
 * Reads data/<id>.draft.json (extract.py), data/<id>.txt (authored: classification, answer,
 * solution, text fixes) and data/<id>.pdfkey.json (the PDF's third-party key, a cross-check).
 * Refuses on any issue planBioShift raises. Our answer stands where the PDF key differs; each
 * such question is listed for a person to read. A held question (a figure we cannot redraw) is
 * not committed. Creates the MHT-CET "Biology" subject on the first --apply.
 *
 * Re-runnable: an unchanged row is skipped by the upsert, then solution + difficulty are
 * re-synced. Refuses once any row of the shift is PUBLIC.
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { parseCommitRows, type CommitRow } from "../ssc-cgl/rows";
import { CREATED_BY, DATA, EXAM_NAME, ORG_ID, SUBJECT } from "./config";
import { bioSitting, parseAuthored, planBioShift, type Draft } from "./lib";

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("usage: commit.ts <shift id> [--apply]");
  const apply = process.argv.includes("--apply");
  const sitting = bioSitting(id);
  const drafts: Draft[] = JSON.parse(readFileSync(join(DATA, `${id}.draft.json`), "utf8"));
  const authored = parseAuthored(readFileSync(join(DATA, `${id}.txt`), "utf8"));
  const pdfKey: Record<string, string | null> = JSON.parse(readFileSync(join(DATA, `${id}.pdfkey.json`), "utf8"));
  const plan = planBioShift(drafts, authored, pdfKey, { complete: true });
  const issues = [...plan.issues];
  for (const r of plan.rows) if (hasMethodNote(r.solution)) issues.push(`Q${r.n}: solution holds a method note (0280)`);

  const rows: CommitRow[] = plan.rows.map((r) => ({
    sourceRow: r.n,
    questionNumber: String(r.n),
    subject: SUBJECT,
    chapter: r.chapter,
    subtopic: r.subtopic,
    question: r.text,
    optionA: r.options[0].text,
    optionB: r.options[1].text,
    optionC: r.options[2].text,
    optionD: r.options[3].text,
    answer: r.answer,
    difficulty: r.difficulty,
    solution: r.solution,
    flawed: false,
    figures: { stem: null, options: null },
  }));
  const { parsed, errs } = parseCommitRows(rows);
  issues.push(...errs);
  if (new Set(parsed.map((p) => p.contentHash)).size !== parsed.length) issues.push("two rows share a content_hash");

  console.log(`${sitting.sourceFile} (${sitting.pyqNote}): ${plan.rows.length} to commit, ${plan.held.length} held`);
  for (const h of plan.held) console.log(`  held Q${h.n}: ${h.reason}`);
  const levels = ["EASY", "MODERATE", "HARD"].map((l) => `${l.toLowerCase()} ${plan.rows.filter((r) => r.difficulty === l).length}`);
  console.log(`  ${levels.join(" | ")}`);
  console.log(`  our answer differs from the PDF key: ${plan.differs.map((d) => `Q${d.n} (ours ${d.ours}, PDF ${d.pdf ?? "none"})`).join(", ") || "none"}`);
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply) return console.log("\nDRY RUN: pass --apply to write.");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", EXAM_NAME).single();
  if (!exam) throw new Error(`exam ${EXAM_NAME} missing`);
  const examId = exam.id as string;
  const { data: subj } = await client.from("subjects").select("id").eq("exam_id", examId).eq("name", SUBJECT).maybeSingle();
  if (!subj) {
    const { error } = await client.from("subjects").insert({ exam_id: examId, name: SUBJECT });
    if (error) throw new Error(`subject insert failed: ${error.message}`);
    console.log(`created subject ${EXAM_NAME} / ${SUBJECT}`);
  }
  const { count: live } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", examId)
    .eq("source_file", sitting.sourceFile)
    .eq("visibility", "PUBLIC");
  if ((live ?? 0) > 0) throw new Error(`${live} row(s) of ${sitting.sourceFile} are PUBLIC; refusing to re-commit a live shift`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId,
    filename: sitting.sourceFile,
    createdBy: CREATED_BY,
    rows: parsed,
    pyqYear: sitting.year,
    pyqMonth: sitting.month,
    pyqNote: sitting.pyqNote,
    visibility: "PRIVATE",
    questionKind: "pyq",
  });
  console.log(`inserted ${res.inserted} | skipped ${res.skipped} | failed ${res.failed}`);
  for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
  if (res.failed) process.exit(1);

  // Re-sync solution + difficulty onto this shift's rows (a solution fix is a re-run).
  const { data, error } = await client.from("questions").select("id, content_hash").eq("exam_id", examId).eq("source_file", sitting.sourceFile);
  if (error) throw new Error(`row lookup failed: ${error.message}`);
  const byHash = new Map((data ?? []).map((q) => [q.content_hash as string, q.id as string]));
  let synced = 0;
  for (const p of parsed) {
    const qid = byHash.get(p.contentHash);
    if (!qid) {
      console.log(`  Q${p.sourceRow}: deduped into a row of another shift; left as it is`);
      continue;
    }
    const { error: uErr } = await client.from("questions").update({ solution: p.solution, difficulty: p.difficulty }).eq("id", qid);
    if (uErr) throw new Error(`Q${p.sourceRow}: sync failed: ${uErr.message}`);
    synced++;
  }
  console.log(`synced ${synced} row(s); ${(data ?? []).length} row(s) under "${sitting.sourceFile}"`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
