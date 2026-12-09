/**
 * Change the key (and solution) of one committed MHT-CET Biology row, in place.
 *
 *   npx tsx --env-file=.env.local ../<worktree>/scripts/mhtcet-bio/fix-key.ts <shift id> <n>            # dry run
 *   npx tsx --env-file=.env.local ../<worktree>/scripts/mhtcet-bio/fix-key.ts <shift id> <n> --apply
 *
 * SOURCE FIRST: edit data/<id>.txt to the new answer and solution, then run this. It plans the
 * shift exactly as commit.ts does, takes row n's new content_hash, and updates the live row
 * (found by source_file + question_number) in place: options' is_correct, solution, content_hash.
 * The row keeps its id, so mocks, attempts and visibility are untouched. The update is
 * conditional on the old hash, and the old row is printed before the write.
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseCommitRows, type CommitRow } from "../ssc-cgl/rows";
import { DATA, EXAM_NAME, SUBJECT } from "./config";
import { bioSitting, parseAuthored, planBioShift, type Draft } from "./lib";

async function main() {
  const [id, nArg] = process.argv.slice(2);
  const n = Number(nArg);
  if (!id || !Number.isInteger(n)) throw new Error("usage: fix-key.ts <shift id> <n> [--apply]");
  const apply = process.argv.includes("--apply");
  const sitting = bioSitting(id);
  const drafts: Draft[] = JSON.parse(readFileSync(join(DATA, `${id}.draft.json`), "utf8"));
  const authored = parseAuthored(readFileSync(join(DATA, `${id}.txt`), "utf8"));
  const pdfKey: Record<string, string | null> = JSON.parse(readFileSync(join(DATA, `${id}.pdfkey.json`), "utf8"));
  const plan = planBioShift(drafts, authored, pdfKey, { complete: true });
  if (plan.issues.length) throw new Error(`plan has issues:\n  ${plan.issues.join("\n  ")}`);
  const r = plan.rows.find((x) => x.n === n);
  if (!r) throw new Error(`Q${n} is not a committed row of ${id}`);
  const row: CommitRow = {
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
  };
  const { parsed, errs } = parseCommitRows([row]);
  if (errs.length) throw new Error(errs.join("; "));
  const next = parsed[0];

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", EXAM_NAME).single();
  if (!exam) throw new Error(`exam ${EXAM_NAME} missing`);
  const { data: rows, error } = await client
    .from("questions")
    .select("id, content_hash, solution, visibility, options(id, label, is_correct)")
    .eq("exam_id", exam.id)
    .eq("source_file", sitting.sourceFile)
    .eq("question_number", String(n));
  if (error) throw error;
  if (rows?.length !== 1) throw new Error(`Q${n}: expected 1 live row, found ${rows?.length}`);
  const live = rows[0] as { id: string; content_hash: string; solution: string; visibility: string; options: { id: string; label: string; is_correct: boolean }[] };
  const was = live.options.find((o) => o.is_correct)?.label;
  console.log(`${sitting.sourceFile} Q${n} (${live.visibility}): key ${was} -> ${r.answer}`);
  console.log(`OLD ROW: ${JSON.stringify(live)}`);
  if (live.content_hash === next.contentHash) return console.log("content_hash unchanged: nothing to fix (use commit.ts for a solution-only change before publishing)");
  const { data: clash } = await client.from("questions").select("id").eq("exam_id", exam.id).eq("content_hash", next.contentHash).neq("id", live.id).maybeSingle();
  if (clash) throw new Error(`the new content_hash already belongs to ${clash.id}`);
  if (!apply) return console.log("DRY RUN: pass --apply to write.");

  const { data: upd, error: uErr } = await client
    .from("questions")
    .update({ content_hash: next.contentHash, solution: next.solution })
    .eq("id", live.id)
    .eq("content_hash", live.content_hash)
    .select("id");
  if (uErr) throw uErr;
  if (upd?.length !== 1) throw new Error("row changed under us; nothing written");
  // Clear the old key before setting the new one, so no moment has two correct options.
  for (const o of [...live.options].sort((a, b) => Number(a.label === r.answer) - Number(b.label === r.answer))) {
    const { error: oErr } = await client.from("options").update({ is_correct: o.label === r.answer }).eq("id", o.id);
    if (oErr) throw oErr;
  }
  console.log("fixed in place");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
