/**
 * Flip committed Bihar Board Class 10 papers PUBLIC (or back to PRIVATE).
 * Run from the MAIN checkout (its .env.local), like commit.ts:
 *
 *   npx tsx <worktree>/scripts/bseb-matric/flip-public.ts --all            # dry run, every paper in data/
 *   npx tsx <worktree>/scripts/bseb-matric/flip-public.ts 2026-110-D --apply
 *   npx tsx <worktree>/scripts/bseb-matric/flip-public.ts --all --private --apply
 *
 * Only after the owner's OK. Refuses a paper with a row that has no solution,
 * or a figure row with no image_url: both ship as a complete-looking question a
 * student cannot use. Scoped by exam AND source_file, flipped by id in chunks.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { DATA, EXAM_ID_BR_10, SUBJECTS } from "./config";
import { buildRows, sourceFileFor, type BiPaper } from "./lib";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  const target = args.includes("--private") ? "PRIVATE" : "PUBLIC";
  const ids = args.includes("--all")
    ? readdirSync(DATA).filter((f) => f.endsWith(".questions.json")).map((f) => f.replace(".questions.json", "")).sort()
    : args.filter((a) => !a.startsWith("--"));
  if (!ids.length) throw new Error("usage: flip-public.ts <paperId ...> | --all [--private] [--apply]");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // Check every paper before flipping any, so a refusal leaves nothing half done.
  const plan: { src: string; ids: string[] }[] = [];
  const problems: string[] = [];
  for (const id of ids) {
    const paper = JSON.parse(readFileSync(join(DATA, `${id}.questions.json`), "utf8")) as BiPaper;
    const src = sourceFileFor(paper);
    const { data: rows, error } = await client
      .from("questions")
      .select("id, question_number, content_hash, visibility, solution, image_url")
      .eq("exam_id", EXAM_ID_BR_10)
      .eq("source_file", src);
    if (error) throw new Error(error.message);
    if (!rows?.length) problems.push(`${id}: no rows under ${src}`);
    // By content_hash, not question_number: Section A and Section B both number from 1.
    const hashes = buildRows(paper, SUBJECTS[paper.subject]).map((r) => r.contentHash);
    const figureHashes = new Set(paper.questions.flatMap((q, i) => (q.figure ? [hashes[i]] : [])));
    for (const r of rows ?? []) {
      if (!r.solution?.trim()) problems.push(`${id} ${r.question_number}: no solution`);
      if (figureHashes.has(r.content_hash) && !r.image_url) problems.push(`${id} ${r.question_number}: figure not attached`);
    }
    const todo = (rows ?? []).filter((r) => r.visibility !== target).map((r) => r.id);
    console.log(`${src}: ${rows?.length ?? 0} rows, ${todo.length} to flip ${target}`);
    plan.push({ src, ids: todo });
  }
  if (target === "PUBLIC" && problems.length) {
    console.error(`REFUSING:\n  ${problems.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply) return console.log("[dry run] pass --apply.");

  let left = 0;
  for (const { src, ids: todo } of plan) {
    for (let i = 0; i < todo.length; i += 100) {
      const { error } = await client.from("questions").update({ visibility: target }).in("id", todo.slice(i, i + 100));
      if (error) throw new Error(`${src}: flip failed: ${error.message}`);
    }
    const { count } = await client
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("exam_id", EXAM_ID_BR_10)
      .eq("source_file", src)
      .neq("visibility", target);
    left += count ?? 0;
  }
  console.log(`done. rows not ${target}: ${left}`);
  if (left) process.exit(1);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
