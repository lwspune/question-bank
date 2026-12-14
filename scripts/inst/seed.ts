/**
 * Create an institute exam's row and the subjects a paper's rows use.
 *
 *   npx tsx --env-file=.env.local <worktree>/scripts/inst/seed.ts isi/2024-uga           # dry run
 *   npx tsx --env-file=.env.local <worktree>/scripts/inst/seed.ts isi/2024-uga --apply
 *
 * Idempotent. Run IMMEDIATELY before that paper's first `commit.ts --apply`, never as "setting
 * up": a subject with no questions renders as a /browse filter that returns nothing.
 * commitStaged creates chapters and subtopics.
 *
 * The production settings come from the environment, never a file in this folder: a worktree
 * holds only .env.test.local (2026-11-18 incident).
 */
import { createClient } from "@supabase/supabase-js";
import { EXAMS, paperCfg } from "./config";

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("usage: seed.ts <exam>/<paper> [--apply]");
  const apply = process.argv.includes("--apply");
  const p = paperCfg(id);
  const examName = EXAMS[p.exam].examName;
  const wanted = [...new Set(p.subjects.map(([s]) => s))];

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  let { data: exam } = await client.from("exams").select("id, name").eq("name", examName).maybeSingle();
  if (!exam) {
    if (!apply) return console.log(`[dry run] would create exam "${examName}" and subjects: ${wanted.join(", ")}`);
    const { data, error } = await client.from("exams").insert({ name: examName }).select("id, name").single();
    if (error) throw new Error(`exam insert failed: ${error.message}`);
    exam = data;
    console.log(`created exam ${exam.name}  ${exam.id}`);
  } else console.log(`exam exists: ${exam.name}  ${exam.id}`);

  const { data: subs, error } = await client.from("subjects").select("name").eq("exam_id", exam.id);
  if (error) throw new Error(`subject read failed: ${error.message}`);
  const missing = wanted.filter((n) => !(subs ?? []).some((s) => s.name === n));
  if (!missing.length) return console.log("subjects exist.");
  if (!apply) return console.log(`[dry run] would create subjects: ${missing.join(", ")}`);
  const { error: iErr } = await client.from("subjects").insert(missing.map((name) => ({ exam_id: exam!.id, name })));
  if (iErr) throw new Error(`subject insert failed: ${iErr.message}`);
  console.log(`created subjects: ${missing.join(", ")}`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
