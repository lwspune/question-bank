/**
 * Create the CUET UG exam row and one subject; with --order, set chapter and
 * subtopic order_index from taxonomy.ts.
 *
 *   npx tsx <repo>/scripts/cuet/seed.ts --subject=physics             # dry run
 *   npx tsx <repo>/scripts/cuet/seed.ts --subject=physics --apply
 *   npx tsx <repo>/scripts/cuet/seed.ts --subject=physics --order --apply   # after the commits
 *
 * Run from the MAIN checkout (it reads .env.local from the working directory;
 * never copy .env.local into a worktree). Idempotent. Run IMMEDIATELY before a
 * subject's first commit: an empty subject renders as a live /browse filter.
 */
import { createClient } from "@supabase/supabase-js";
import { join } from "node:path";
import { EXAM_NAME, SUBJECTS, type SubjectSlug } from "./config";
import { taxonomyFor } from "./taxonomy";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const slug = process.argv.find((a) => a.startsWith("--subject="))?.slice(10) as SubjectSlug | undefined;
  if (!slug || !(slug in SUBJECTS)) throw new Error(`usage: seed.ts --subject=<${Object.keys(SUBJECTS).join("|")}> [--order] [--apply]`);
  const name = SUBJECTS[slug].name;
  const apply = process.argv.includes("--apply");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  let { data: exam } = await client.from("exams").select("id, name").eq("name", EXAM_NAME).maybeSingle();
  if (!exam) {
    if (!apply) return console.log(`[dry run] would create exam "${EXAM_NAME}" and subject "${name}"`);
    const { data, error } = await client.from("exams").insert({ name: EXAM_NAME }).select("id, name").single();
    if (error) throw new Error(`exam insert failed: ${error.message}`);
    exam = data;
    console.log(`created exam ${exam.name}  ${exam.id}`);
  } else console.log(`exam exists: ${exam.name}  ${exam.id}`);

  const { data: subs, error } = await client.from("subjects").select("id, name").eq("exam_id", exam.id);
  if (error) throw new Error(`subject read failed: ${error.message}`);
  let subject = (subs ?? []).find((s) => s.name === name);
  if (!subject) {
    if (!apply) return console.log(`[dry run] would create subject "${name}"`);
    const { data, error: iErr } = await client.from("subjects").insert({ exam_id: exam.id, name }).select("id, name").single();
    if (iErr) throw new Error(`subject insert failed: ${iErr.message}`);
    subject = data;
    console.log(`created subject ${name}`);
  } else console.log(`subject exists: ${name}`);
  if (!process.argv.includes("--order")) return;

  const tax = taxonomyFor(slug);
  let changed = 0;
  const { data: chapters } = await client.from("chapters").select("id, name, order_index").eq("subject_id", subject.id);
  for (const ch of chapters ?? []) {
    const ci = tax.findIndex((c) => c.name === ch.name);
    if (ci < 0) {
      console.log(`  ${ch.name}: not in the taxonomy, left as it is`);
      continue;
    }
    if (ch.order_index !== ci + 1) {
      changed++;
      if (apply) await client.from("chapters").update({ order_index: ci + 1 }).eq("id", ch.id);
    }
    const { data: sts } = await client.from("subtopics").select("id, name, order_index").eq("chapter_id", ch.id);
    for (const st of sts ?? []) {
      const si = tax[ci].subtopics.indexOf(st.name);
      if (si < 0) console.log(`  ${ch.name} / ${st.name}: not in the subtopic list`);
      else if (st.order_index !== si + 1) {
        changed++;
        if (apply) await client.from("subtopics").update({ order_index: si + 1 }).eq("id", st.id);
      }
    }
  }
  console.log(apply ? `order written (${changed} change(s)).` : `[dry run] ${changed} order change(s); pass --apply to write.`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
