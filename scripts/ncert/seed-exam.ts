/**
 * Create the exam rows for CBSE Classes 6 to 9 with the ids fixed in config.ts.
 *
 *   npx tsx scripts/ncert/seed-exam.ts <6|7|8|9>          # dry run
 *   npx tsx scripts/ncert/seed-exam.ts <6|7|8|9> --apply
 *
 * Idempotent. Run it just before a class's first commit: `listExams` reads every
 * row, so an exam with no questions shows as an empty /browse choice.
 * `pass_scope` keeps its default: same limits and pass as every Indian exam
 * (owner, 2026-12-31).
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { EXAM_ID_CBSE_6, EXAM_ID_CBSE_7, EXAM_ID_CBSE_8, EXAM_ID_CBSE_9 } from "./config";

const IDS: Record<string, string> = {
  "6": EXAM_ID_CBSE_6,
  "7": EXAM_ID_CBSE_7,
  "8": EXAM_ID_CBSE_8,
  "9": EXAM_ID_CBSE_9,
};

async function main() {
  const cls = process.argv[2];
  const id = IDS[cls];
  if (!id) throw new Error("usage: seed-exam.ts <6|7|8|9> [--apply]");
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const name = `CBSE Class ${cls}`;
  const { data, error } = await client.from("exams").select("id, name, pass_scope").eq("name", name).maybeSingle();
  if (error) throw new Error(`exam read failed: ${error.message}`);
  if (data) {
    if (data.id !== id) throw new Error(`"${name}" exists with id ${data.id}, config says ${id}`);
    console.log(`already exists: ${name} ${data.id} (${data.pass_scope})`);
    return;
  }
  if (!process.argv.includes("--apply")) {
    console.log(`[dry-run] would create ${name} ${id}`);
    return;
  }
  const { data: made, error: iErr } = await client.from("exams").insert({ id, name }).select("id, pass_scope").single();
  if (iErr) throw new Error(`exam insert failed: ${iErr.message}`);
  console.log(`created ${name} ${made.id} (${made.pass_scope})`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
