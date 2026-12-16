/**
 * Create an MPSC Prelims exam row and its subjects.
 *
 *   npx tsx scripts/mpsc/seed.ts [gbc|ssp]          # dry-run: report only (default gbc)
 *   npx tsx scripts/mpsc/seed.ts ssp --apply        # create whatever is missing
 *
 * Idempotent. Prints the exam id to paste into config.ts EXAMS — every row
 * this pipeline writes hangs off it, so it is created by a script with a record,
 * not by ad-hoc SQL.
 *
 * ONE EXAM, NOT TWO. Group B and Group C sit the same "सामान्य क्षमता चाचणी"
 * (General Ability Test) with the same syllabus, and the 2023 sitting was one
 * joint paper for both. Which group a paper was set for lives in each row's
 * pyq_note, and each paper remains its own mock.
 *
 * Subjects are curated here, not auto-created: commitStaged never creates a
 * subject, so a typo in a transcription batch fails loudly instead of forking
 * the taxonomy. Chapters and subtopics DO auto-create, as for every exam.
 */
import { createClient } from "@supabase/supabase-js";
import { join } from "node:path";
import {
  ASP_CHAPTERS,
  EXAMS,
  FSP_CHAPTERS,
  GCM_P1_CHAPTERS,
  GBC_C_200_CHAPTERS,
  MAINS_P1_CHAPTERS,
  MAINS_P2_CHAPTERS,
  PSI_P2_CHAPTERS,
  type ExamKey,
} from "./config";

export const SUBJECTS: Record<ExamKey, readonly string[]> = {
  // GS and aptitude, plus the Marathi and English sections of the 2017 Group C
  // booklets (added 2026-12-07) and the Book-keeping and Accountancy section of the
  // 200-question Tax Assistant papers (config.ts GBC_C_200_CHAPTERS; 2026-12-08).
  gbc: Object.keys(GBC_C_200_CHAPTERS),
  // GS Paper I: no aptitude (that is CSAT, Paper II); its syllabus names
  // "Environmental Ecology, Bio-diversity and Climate Change" as its own head.
  // CSAT Paper II shares the exam row: its three heads (config.ts SSP_CSAT_CHAPTERS).
  ssp: [
    "History", "Geography", "Polity", "Economics", "General Science", "Environment", "Current Affairs",
    "Comprehension", "Reasoning and Aptitude", "Decision Making",
  ],
  // Forest + Agriculture Service Prelims: a Marathi and an English section, then
  // GS and aptitude (config.ts FSP_CHAPTERS / ASP_CHAPTERS); Agriculture adds its head.
  fsp: Object.keys(FSP_CHAPTERS),
  asp: Object.keys(ASP_CHAPTERS),
  // The Mains rows (2026-12-16): the combined row holds Paper 1 (joint) and, from
  // 2023, the common Paper 2; the post rows hold their own Paper 2 to 2022.
  gbm: [...Object.keys(MAINS_P1_CHAPTERS), ...Object.keys(MAINS_P2_CHAPTERS)],
  psim: Object.keys(PSI_P2_CHAPTERS),
  stim: Object.keys(MAINS_P2_CHAPTERS),
  asom: Object.keys(MAINS_P2_CHAPTERS),
  // Group C Mains: Paper 1 (Marathi & English) and the common Paper 2 from 2023.
  gcm: [...Object.keys(GCM_P1_CHAPTERS), ...Object.keys(MAINS_P2_CHAPTERS)],
};

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const apply = process.argv.includes("--apply");
  const key = (process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "gbc") as ExamKey;
  if (!EXAMS[key]) throw new Error(`unknown exam "${key}" — one of: ${Object.keys(EXAMS).join(", ")}`);
  const EXAM_NAME = EXAMS[key].name;
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  let { data: exam, error } = await client.from("exams").select("id, name").eq("name", EXAM_NAME).maybeSingle();
  if (error) throw new Error(`exam read failed: ${error.message}`);
  if (!exam) {
    console.log(`"${EXAM_NAME}" does not exist yet.`);
    if (!apply) return console.log("[dry-run] pass --apply to create it and its subjects.");
    const ins = await client.from("exams").insert({ name: EXAM_NAME }).select("id, name").single();
    if (ins.error) throw new Error(`exam insert failed: ${ins.error.message}`);
    exam = ins.data;
    console.log(`created exam ${exam.id}`);
  }

  const { data: have, error: sErr } = await client.from("subjects").select("name").eq("exam_id", exam.id);
  if (sErr) throw new Error(`subject read failed: ${sErr.message}`);
  const missing = SUBJECTS[key].filter((s) => !(have ?? []).some((h) => h.name === s));
  console.log(`subjects present ${(have ?? []).length}, missing ${missing.length ? missing.join(", ") : "none"}`);
  if (missing.length && apply) {
    const { error: iErr } = await client.from("subjects").insert(missing.map((name) => ({ exam_id: exam!.id, name })));
    if (iErr) throw new Error(`subject insert failed: ${iErr.message}`);
    console.log(`created ${missing.length} subject(s)`);
  } else if (missing.length) {
    console.log("[dry-run] pass --apply to create them.");
  }
  console.log(`\nEXAMS.${key}.id = "${exam.id}"`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
