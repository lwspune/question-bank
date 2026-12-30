/**
 * Put each language subject's chapters (and their subtopics) in the book order CATALOG lists.
 *   npx tsx --env-file=../Question_Bank/.env.local scripts/cbse-10-lang/order-chapters.ts [--apply]
 * Run after the last commit: a chapter is created by its first question, so it starts in arrival order.
 */
import { createClient } from "@supabase/supabase-js";
import { CATALOG, EXAM_NAME } from "./config";

async function main() {
  const apply = process.argv.includes("--apply");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  type Row = { id: string; name: string; order_index: number };
  const must = <T>(r: { data: unknown; error: { message: string } | null }): T => {
    if (r.error) throw new Error(r.error.message);
    return r.data as T;
  };
  const exam = must<{ id: string }>(await client.from("exams").select("id").eq("name", EXAM_NAME).single());
  for (const c of Object.values(CATALOG)) {
    const sub = must<{ id: string } | null>(await client.from("subjects").select("id").eq("exam_id", exam.id).eq("name", c.subjectName).maybeSingle());
    if (!sub) continue;
    const names = Object.keys(c.chapters);
    const chapters = must<(Row & { subtopics: Row[] })[]>(await client.from("chapters").select("id,name,order_index,subtopics(id,name,order_index)").eq("subject_id", sub.id));
    let moved = 0;
    for (const ch of chapters) {
      const at = names.indexOf(ch.name) + 1;
      if (!at) throw new Error(`${c.subjectName}: chapter "${ch.name}" is not in the catalog`);
      if (ch.order_index !== at) {
        moved++;
        if (apply) must(await client.from("chapters").update({ order_index: at }).eq("id", ch.id));
      }
      for (const st of ch.subtopics) {
        const s = c.chapters[ch.name].indexOf(st.name) + 1;
        if (!s) throw new Error(`${ch.name}: subtopic "${st.name}" is not in the catalog`);
        if (st.order_index === s) continue;
        moved++;
        if (apply) must(await client.from("subtopics").update({ order_index: s }).eq("id", st.id));
      }
    }
    console.log(`${c.subjectName}: ${chapters.length} chapters, ${moved} ${apply ? "moved" : "to move"}`);
  }
}
main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
