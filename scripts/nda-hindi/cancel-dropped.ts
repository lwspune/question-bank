/**
 * Move a question UPSC DROPPED from its final answer key to the cancelled shape of
 * migration 0119: key cleared, content_hash recomputed with answer "CANCELLED" (as
 * the upload path does for a cancelled row), `cancelled_note` set, solution
 * replaced. Mocks then award it to every candidate (set `grace` in the snapshot).
 *
 *   npx tsx ../qb-nda-hindi/scripts/nda-hindi/cancel-dropped.ts [--apply]   (main checkout)
 *
 * Every write is guarded on the state read; a re-run is a no-op.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
const APPLY = process.argv.includes("--apply");

type Target = { id: string; label: string; key: string; note: string; solution: string };

export const TARGETS: Target[] = [
  {
    id: "f1c9602b-1230-40b4-a8db-25938906b58d",
    label: "NDA 2025-II GAT Q85",
    key: "B",
    note: "Dropped by UPSC: its final answer key awards this question to every candidate, since no option is right.",
    solution:
      "Senguttuvan (Cheran Senguttuvan) was the famous Chera king of the Sangam age, whose story is told in Ilango Adigal's epic Silappatikaram. " +
      "He was not a Pandya ruler, a Chola king or a minister at the Satavahana court, and the Chera capital was Vanji. So none of the four printed options is right.",
  },
];

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  for (const t of TARGETS) {
    const { data: q, error } = await db
      .from("questions")
      .select("id, org_id, exam_id, text, content_hash, cancelled_note, question_format, options(label, text, is_correct)")
      .eq("id", t.id)
      .single();
    if (error) throw new Error(`${t.label}: ${error.message}`);
    if (q.cancelled_note) { console.log(`${t.label}: already cancelled`); continue; }
    if (q.question_format !== "mcq") throw new Error(`${t.label}: not an MCQ`);
    const opts = [...(q.options as { label: string; text: string; is_correct: boolean }[])].sort((a, b) => a.label.localeCompare(b.label));
    const keys = opts.filter((o) => o.is_correct).map((o) => o.label);
    if (keys.join() !== t.key) throw new Error(`${t.label}: key [${keys}] is not the expected ${t.key}`);
    if (contentHash(q.text, opts.map((o) => o.text), t.key) !== q.content_hash) throw new Error(`${t.label}: stored hash does not reproduce`);
    const hash = contentHash(q.text, opts.map((o) => o.text), "CANCELLED");
    const { data: clash } = await db.from("questions").select("id").eq("org_id", q.org_id).eq("exam_id", q.exam_id).eq("content_hash", hash).neq("id", q.id);
    if (clash?.length) throw new Error(`${t.label}: new hash collides with ${clash[0].id}`);
    console.log(`${t.label}: clear key ${t.key}, rehash ${hash.slice(0, 10)}, notice + solution`);
    if (!APPLY) continue;
    const { error: ke } = await db.from("options").update({ is_correct: false }).eq("question_id", t.id).eq("label", t.key);
    if (ke) throw new Error(`${t.label}: ${ke.message}`);
    const { data: w, error: ue } = await db
      .from("questions")
      .update({ cancelled_note: t.note, solution: t.solution, content_hash: hash })
      .eq("id", t.id).eq("content_hash", q.content_hash).is("cancelled_note", null)
      .select("id");
    if (ue) throw new Error(`${t.label}: ${ue.message}`);
    if (w?.length !== 1) throw new Error(`${t.label}: row changed under us`);
    console.log(`${t.label}: cancelled, new hash ${hash}`);
  }
  console.log(APPLY ? "APPLIED" : "DRY RUN");
}

main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
