/**
 * Flip the ANSWERED rows of a committed paper to PUBLIC: a written row with a
 * model answer, an MCQ with a correct option. A row with neither stays PRIVATE.
 *
 *   npx tsx scripts/mh-hsc-12-lang/flip-public.ts <paperId>          # dry run
 *   npx tsx scripts/mh-hsc-12-lang/flip-public.ts <paperId> --apply  # write
 *
 * --except=<ref,ref> holds named rows PRIVATE (an unresolved figure, say).
 * Production keys as for commit.ts.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { EXAM_ID, requirePaper } from "./config";

async function main() {
  const paper = requirePaper(process.argv[2]);
  const apply = process.argv.includes("--apply");
  const exceptArg = process.argv.find((a) => a.startsWith("--except="));
  const except = exceptArg ? exceptArg.slice("--except=".length).split(",").map((s) => s.trim()).filter(Boolean) : [];
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const { data: rows, error } = await client
    .from("questions")
    .select("id, question_number, question_format, solution, visibility, options(is_correct)")
    .eq("exam_id", EXAM_ID)
    .eq("source_file", paper.sourceFile);
  if (error) throw new Error(`read failed: ${error.message}`);

  const answered = (rows ?? []).filter((r) => {
    if (except.includes(r.question_number ?? "")) return false;
    if (r.question_format === "subjective") return !!r.solution?.trim();
    return (r.options ?? []).some((o: { is_correct: boolean }) => o.is_correct);
  });
  const toFlip = answered.filter((r) => r.visibility !== "PUBLIC");
  console.log(`${paper.id}: ${answered.length}/${rows?.length ?? 0} rows answered, ${toFlip.length} still PRIVATE.`);
  if (except.length) console.log(`  holding PRIVATE: ${except.join(", ")}`);
  if (!apply) {
    console.log("[dry-run] pass --apply to flip them to PUBLIC.");
    return;
  }
  if (!toFlip.length) return console.log("nothing to flip.");
  const { error: uErr, count } = await client.from("questions").update({ visibility: "PUBLIC" }, { count: "exact" }).in("id", toFlip.map((r) => r.id));
  if (uErr) throw new Error(`flip failed: ${uErr.message}`);
  console.log(`flipped ${count} rows to PUBLIC.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
