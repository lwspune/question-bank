/**
 * The Marathi print of a dumped chapter, beside the English dump, so a notes page writes MPSC's own
 * Marathi term in brackets (owner, 2026-12-14: English prose + the Marathi word for each key term).
 *
 *   npx tsx scripts/mpsc/notes/dump-mr.ts <code>     # reads generated-papers/_cdsk_mpsc<code>.json
 *
 * Writes generated-papers/_cdsk_mpsc<code>.mr.md: id8, the Marathi stem and options (key starred).
 * A Marathi-only row (2017 Group C booklets) has no translation: its stem is already Marathi.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const code = process.argv[2];
  if (!code) throw new Error("usage: dump-mr.ts <code>");
  const dir = join(process.cwd(), "generated-papers");
  const dump = JSON.parse(readFileSync(join(dir, `_cdsk_mpsc${code}.json`), "utf8")) as { questions: { id: string }[] };
  const ids = dump.questions.map((q) => q.id);
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const out: string[] = [];
  for (let i = 0; i < ids.length; i += 150) {
    const chunk = ids.slice(i, i + 150);
    const { data: qt, error: e1 } = await sb.from("question_translations").select("question_id, text").eq("lang", "mr").in("question_id", chunk);
    if (e1) throw e1;
    const { data: opts, error: e2 } = await sb.from("options").select("id, question_id, label, is_correct").in("question_id", chunk);
    if (e2) throw e2;
    const optIds = (opts ?? []).map((o) => o.id);
    const ot = new Map<string, string>();
    for (let j = 0; j < optIds.length; j += 150) {
      const { data, error } = await sb.from("option_translations").select("option_id, text").eq("lang", "mr").in("option_id", optIds.slice(j, j + 150));
      if (error) throw error;
      for (const r of data ?? []) ot.set(r.option_id, r.text);
    }
    const stem = new Map((qt ?? []).map((r) => [r.question_id, r.text]));
    for (const id of chunk) {
      const s = stem.get(id);
      if (!s) continue;
      const o = (opts ?? []).filter((x) => x.question_id === id).sort((a, b) => a.label.localeCompare(b.label));
      out.push(`### ${id.slice(0, 8)}\nQ: ${s}\nO: ${o.map((x) => `${x.label}${x.is_correct ? "*" : ""}) ${ot.get(x.id) ?? "?"}`).join("  ")}\n`);
    }
  }
  writeFileSync(join(dir, `_cdsk_mpsc${code}.mr.md`), out.join("\n"), "utf8");
  console.log(`${out.length} Marathi row(s) of ${ids.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
