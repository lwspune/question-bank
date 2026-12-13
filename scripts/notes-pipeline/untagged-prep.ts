/**
 * Prep one notes chapter's untagged PYQs for hand tagging (read-only).
 *   npx tsx scripts/notes-pipeline/untagged-prep.ts <subjectRoute/chapterSlug> <examName> <subjectName>
 * Writes generated-papers/untagged-backfill/<route>.dump.json (ids, for tag-chapter.ts)
 * and prints: concepts per subtopic, then untagged questions grouped by subtopic.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { NOTES_CHAPTER_LOADERS } from "../../src/lib/notes/chapterLoaders.generated";
require("dotenv").config({ path: path.join(process.cwd(), ".env.local"), override: true });

const [route, examName, subjectName] = process.argv.slice(2);
const clip = (s: string | null | undefined, n: number) => {
  const t = (s ?? "").replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n) + "…" : t;
};

async function main() {
  const { chapter, notes } = await NOTES_CHAPTER_LOADERS[route]();
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: exam } = await db.from("exams").select("id").eq("name", examName).single();
  const { data: subj } = await db.from("subjects").select("id").eq("exam_id", exam!.id).eq("name", subjectName).single();
  const { data: ch } = await db.from("chapters").select("id").eq("subject_id", subj!.id).eq("name", chapter.chapterName).single();
  const { data: subs } = await db.from("subtopics").select("id,name").eq("chapter_id", ch!.id);
  const subName = new Map((subs ?? []).map((s) => [s.id, s.name as string]));
  const qs: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db
      .from("questions")
      .select("id,pyq_year,subtopic_id,text,context,solution,options(label,text,is_correct)")
      .eq("chapter_id", ch!.id).eq("visibility", "PUBLIC").eq("question_kind", "pyq").order("id").range(from, from + 999);
    if (error) throw error;
    qs.push(...data!);
    if (data!.length < 1000) break;
  }
  const tagged = new Set<string>();
  for (let i = 0; i < qs.length; i += 200) {
    const { data } = await db.from("question_concept_tags").select("question_id").in("question_id", qs.slice(i, i + 200).map((q) => q.id));
    for (const t of data ?? []) tagged.add(t.question_id);
  }
  const untagged = qs.filter((q) => !tagged.has(q.id));
  const dir = path.join("generated-papers", "untagged-backfill");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${route.replace("/", "__")}.dump.json`), JSON.stringify({ questions: untagged.map((q) => ({ id: q.id })) }));

  const slugOfName = new Map<string, string>();
  console.log(`# ${route}: ${untagged.length} untagged of ${qs.length}\n`);
  for (const slug of chapter.subtopicOrder) {
    const n = notes[slug];
    if (!n) continue;
    slugOfName.set(n.subtopicName, slug);
    console.log(`## ${slug} = "${n.subtopicName}"`);
    for (const c of n.concepts) console.log(`  ${c.slug}: ${c.name} | ${clip((c as any).definition ?? (c as any).intuition, 110)}`);
  }
  console.log("");
  const bySub = new Map<string, any[]>();
  for (const q of untagged) {
    const k = subName.get(q.subtopic_id) ?? "?";
    bySub.set(k, [...(bySub.get(k) ?? []), q]);
  }
  for (const [name, list] of bySub) {
    console.log(`### ${slugOfName.get(name) ?? "NO NOTES PAGE"} ("${name}") ${list.length}`);
    for (const q of list) {
      const ans = (q.options ?? []).filter((o: any) => o.is_correct).map((o: any) => clip(o.text, 60)).join(" / ");
      console.log(`${q.id.slice(0, 8)} ${clip(q.text, 230)} => ${ans} || ${clip(q.solution, 110)}`);
    }
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
