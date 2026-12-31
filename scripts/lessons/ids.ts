/**
 * Session files are drafted with the first 8 characters of a question's id.
 * This writes the whole id in their place. Read-only on the bank.
 *   npx tsx scripts/lessons/ids.ts <exam> <session file> ...
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const [examName, ...files] = process.argv.slice(2);

(async () => {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data: exam } = await db.from("exams").select("id").eq("name", examName).single();
  const full = new Map<string, string[]>();
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from("questions").select("id").eq("exam_id", exam!.id).eq("visibility", "PUBLIC").order("id").range(from, from + 999);
    if (error) throw error;
    for (const { id } of data) full.set(id.slice(0, 8), [...(full.get(id.slice(0, 8)) ?? []), id]);
    if (data.length < 1000) break;
  }
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    const out = text.replace(/"([0-9a-f]{8})"/g, (_, short: string) => {
      const ids = full.get(short) ?? [];
      if (ids.length !== 1) throw new Error(`${file}: ${short} names ${ids.length} public questions`);
      return `"${ids[0]}"`;
    });
    if (out !== text) writeFileSync(file, out);
    console.log(file, "ok");
  }
})();
