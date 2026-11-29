/**
 * Create the two CTET exam rows, "CTET Paper I" and "CTET Paper II".
 *
 *   npx tsx <lane>/seed-exam.ts          # dry run: report only
 *   npx tsx <lane>/seed-exam.ts --apply  # create whichever is absent
 *
 * RUN IT FROM THE MAIN CHECKOUT (it reads .env.local from the working folder;
 * a worktree never holds one). Idempotent: a re-run creates nothing and
 * re-prints the ids, which go into EXAM_IDS in config.ts.
 *
 * Two rows, not one (owner, 2026-11-28): Paper I (Classes I-V) and Paper II
 * (Classes VI-VIII) are separate tests with different sections, so each is its
 * own exam under one picker family, the IPMAT / RRB NTPC pattern.
 *
 * Visible side effect: `listExams` lists every `exams` row, so /browse's exam
 * dropdown gains both names (empty to visitors, since commit.ts writes
 * PRIVATE). The registry entry in examContext.ts comes with publishing.
 */
import { createClient } from "@supabase/supabase-js";
import { join } from "node:path";
import { EXAM_NAMES } from "./config";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const apply = process.argv.includes("--apply");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  for (const paper of [1, 2] as const) {
    const name = EXAM_NAMES[paper];
    const { data: existing, error } = await client.from("exams").select("id, name").eq("name", name).maybeSingle();
    if (error) throw new Error(`exam read failed: ${error.message}`);
    if (existing) {
      console.log(`already exists: ${name}  ${existing.id}`);
      continue;
    }
    if (!apply) {
      console.log(`"${name}" does not exist yet. [dry run] pass --apply to create it.`);
      continue;
    }
    const { data: created, error: iErr } = await client.from("exams").insert({ name }).select("id").single();
    if (iErr) throw new Error(`exam insert failed: ${iErr.message}`);
    // Read back rather than trusting the insert: the id is about to be hardcoded.
    const { data: after, error: rErr } = await client.from("exams").select("id").eq("name", name).single();
    if (rErr || !after || after.id !== created.id) throw new Error(`verify read failed for ${name}`);
    console.log(`created ${name}  ${after.id}   <- EXAM_IDS[${paper}] in config.ts`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
