/**
 * Pre-flight for apply-key-fix.ts: read-only.
 *
 *   npx tsx scripts/grounding/preflight-key-fix.ts <name> <backupDir>
 *
 * For each fix in scripts/grounding/data/<name>.keyfix.json: writes a backup of
 * the row and its options to <backupDir>/<name>.backup.json, checks the stored
 * content_hash is what contentHash() gives for the CURRENT key (so the fix
 * recomputes the hash with the same builder that made it), refuses a solution
 * that trips the method-notes rule (0280). The mocks holding each question
 * (they need a re-grade after the fix) are listed by SQL, since PostgREST
 * cannot cast the snapshot column to text.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

type Fix = { id: string; new_label: string; solution: string };

async function main() {
  const [name, backupDir] = process.argv.slice(2);
  if (!name || !backupDir) throw new Error("usage: preflight-key-fix.ts <name> <backupDir>");
  const fixes: Fix[] = JSON.parse(readFileSync(join(process.cwd(), "scripts", "grounding", "data", `${name}.keyfix.json`), "utf8"));
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const backup: unknown[] = [];
  let problems = 0;
  for (const fix of fixes) {
    const { data: q, error } = await db
      .from("questions")
      .select("id, text, context, solution, content_hash, visibility, options(label, text, is_correct)")
      .eq("id", fix.id)
      .single();
    if (error || !q) throw error ?? new Error(`${fix.id} not found`);
    backup.push(q);
    const opts = (q.options as { label: string; text: string; is_correct: boolean }[]).sort((a, b) => a.label.localeCompare(b.label));
    const oldLabel = opts.find((o) => o.is_correct)?.label ?? "?";
    const sameBuilder = contentHash(q.text, opts.map((o) => o.text), oldLabel) === q.content_hash;
    const method = hasMethodNote(fix.solution);
    const flags = [!sameBuilder && "HASH-BUILDER-MISMATCH", method && "METHOD-NOTE", oldLabel === fix.new_label && "SAME-KEY"].filter(Boolean);
    if (flags.length) problems++;
    console.log(`${fix.id.slice(0, 8)} ${oldLabel}->${fix.new_label} ${q.visibility} ${flags.join(" ")}`);
  }
  writeFileSync(join(backupDir, `${name}.backup.json`), JSON.stringify(backup, null, 2));
  console.log(`\n${fixes.length} fixes, ${problems} with problems; backup written.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
