/**
 * Seed each CTET exam's subjects (config.ts SUBJECTS).
 *
 *   npx tsx <lane>/seed-subjects.ts          # dry run
 *   npx tsx <lane>/seed-subjects.ts --apply  # create the missing ones
 *
 * RUN IT FROM THE MAIN CHECKOUT (.env.local). commitStaged auto-creates
 * chapters and subtopics but refuses an unknown subject, so these must exist
 * before the first booklet commits. Idempotent.
 */
import { createClient } from "@supabase/supabase-js";
import { join } from "node:path";
import { EXAM_IDS, EXAM_NAMES, SUBJECTS } from "./config";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const apply = process.argv.includes("--apply");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  for (const paper of [1, 2] as const) {
    const examId = EXAM_IDS[paper];
    if (!examId) throw new Error(`EXAM_IDS[${paper}] is empty in config.ts: run seed-exam.ts --apply first`);
    const { data: existing, error } = await client.from("subjects").select("name").eq("exam_id", examId);
    if (error) throw new Error(`subject read failed: ${error.message}`);
    const have = new Set((existing ?? []).map((s) => s.name));
    const missing = SUBJECTS[paper].filter((n) => !have.has(n));
    console.log(`${EXAM_NAMES[paper]}: has ${have.size}, missing ${missing.length ? missing.join(", ") : "none"}`);
    if (!missing.length || !apply) continue;
    const { error: iErr } = await client.from("subjects").insert(missing.map((name) => ({ exam_id: examId, name })));
    if (iErr) throw new Error(`subject insert failed: ${iErr.message}`);
    console.log(`  created ${missing.length}`);
  }
  if (!apply) console.log("[dry run] pass --apply to create. Nothing written.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
