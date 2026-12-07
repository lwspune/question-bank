/**
 * Create the Bihar Board Class 10 exam row and its three subjects.
 *
 *   npx tsx scripts/bseb-matric/seed-exam.ts          # dry-run: report only
 *   npx tsx scripts/bseb-matric/seed-exam.ts --apply  # create what is missing
 *
 * Run from the MAIN checkout (its .env.local is read from the current
 * directory; a worktree carries only .env.test.local). Idempotent. Prints the
 * exam id to paste into config.ts (EXAM_ID_BR_10): every row this lane writes
 * hangs off it, so it comes from a committed script, not ad-hoc SQL.
 *
 * Subjects are created here because commitStaged auto-creates chapters and
 * subtopics but deliberately NOT subjects (a typo would corrupt the top level).
 *
 * VISIBLE SIDE EFFECT: listExams reads every `exams` row, so the new exam joins
 * the /browse exam dropdown at once, empty until a paper is made PUBLIC (this
 * lane commits PRIVATE). Homepage cards, hubs and nav come from EXAM_REGISTRY,
 * which this script does not touch.
 */
import { createClient } from "@supabase/supabase-js";
import { join } from "node:path";
import { EXAM_NAME_BR_10, SUBJECTS } from "./config";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const apply = process.argv.includes("--apply");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  let { data: exam, error } = await client.from("exams").select("id, name").eq("name", EXAM_NAME_BR_10).maybeSingle();
  if (error) throw new Error(`exam read failed: ${error.message}`);
  if (!exam) {
    if (!apply) {
      console.log(`"${EXAM_NAME_BR_10}": missing (dry run: --apply creates it and its subjects)`);
      return;
    }
    const ins = await client.from("exams").insert({ name: EXAM_NAME_BR_10 }).select("id, name").single();
    if (ins.error) throw new Error(`exam insert failed: ${ins.error.message}`);
    exam = ins.data;
    console.log(`"${EXAM_NAME_BR_10}": created`);
  }
  console.log(`"${EXAM_NAME_BR_10}": EXAM_ID_BR_10 = "${exam.id}"`);

  const wanted = Object.values(SUBJECTS).map((s) => s.subjectName);
  const { data: have, error: sErr } = await client.from("subjects").select("name").eq("exam_id", exam.id);
  if (sErr) throw new Error(`subject read failed: ${sErr.message}`);
  const missing = wanted.filter((n) => !(have ?? []).some((h) => h.name === n));
  if (!missing.length) {
    console.log(`  subjects ok: ${wanted.join(", ")}`);
    return;
  }
  if (!apply) {
    console.log(`  subjects missing: ${missing.join(", ")}`);
    return;
  }
  const { error: iErr } = await client.from("subjects").insert(missing.map((n) => ({ exam_id: exam!.id, name: n })));
  if (iErr) throw new Error(`subject insert failed: ${iErr.message}`);
  console.log(`  subjects created: ${missing.join(", ")}`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
