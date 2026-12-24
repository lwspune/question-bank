/**
 * NDA 2 2025 Mathematics Q117: put its frequency table back as a table
 * (2026-12-24, owner's go on a phone screenshot).
 *
 *   npx tsx scripts/reviews/apply-nda-2025-2-q117-table.ts            # dry run
 *   npx tsx scripts/reviews/apply-nda-2025-2-q117-table.ts --apply
 *
 * WHY. The printed paper (Maths_2025_NDA2.pdf, last page) sets the data as a
 * two-row table: Marks 5–15 | 15–25 | 25–35 | 35–45, Number of students
 * 20 | 30 | 30 | 20. The bank stored it flattened into one sentence
 * ("Marks: 5–15, 15–25, ...; Number of students: 20, 30, ..."), in English
 * and in the Hindi translation. Every figure was checked against the print;
 * only the layout changes. Key (B, 25), options and solution stay.
 *
 * HASH: content_hash covers stem + options + key, so it is recomputed, but
 * only after the stored hash is shown to reproduce from the live row; a
 * collision refuses. The uuid is kept, so mocks and item stats are unchanged.
 * The Hindi stem is also fixed in scripts/nda-hindi/hindi/2025-2-maths.txt,
 * so a re-run of that lane agrees with the database.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const RUN_LABEL = "nda-2025-2-q117-table-2026-12-24";
const ID = "e7f15493-52aa-4380-b0c2-8f93f48bc409";

const OLD_TEXT =
  "The frequency distribution of the marks obtained by students in a Science examination is given below: Marks: 5–15, 15–25, 25–35, 35–45; Number of students: 20, 30, 30, 20. What is the arithmetic mean?";
const NEW_TEXT = [
  "The frequency distribution of the marks obtained by students in a Science examination is given below:",
  "",
  "| Marks | 5–15 | 15–25 | 25–35 | 35–45 |",
  "|---|---|---|---|---|",
  "| Number of students | 20 | 30 | 30 | 20 |",
  "",
  "What is the arithmetic mean?",
].join("\n");

const OLD_HI =
  "विज्ञान की परीक्षा में छात्रों द्वारा प्राप्तांकों का बारंबारता बंटन नीचे दिया गया है : अंक: 5–15, 15–25, 25–35, 35–45; छात्रों की संख्या: 20, 30, 30, 20। समांतर माध्य क्या है?";
const NEW_HI = [
  "विज्ञान की परीक्षा में छात्रों द्वारा प्राप्तांकों का बारंबारता बंटन नीचे दिया गया है :",
  "",
  "| अंक | 5–15 | 15–25 | 25–35 | 35–45 |",
  "|---|---|---|---|---|",
  "| छात्रों की संख्या | 20 | 30 | 30 | 20 |",
  "",
  "समांतर माध्य क्या है?",
].join("\n");

type Opt = { label: string; text: string; is_correct: boolean };

const fail = (msg: string): never => {
  console.error("REFUSING: " + msg);
  process.exit(1);
};

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data: row, error } = await db
    .from("questions")
    .select("id, org_id, exam_id, text, content_hash, options(label, text, is_correct)")
    .eq("id", ID)
    .single();
  if (error) throw error;
  const { data: hi, error: hiErr } = await db
    .from("question_translations")
    .select("text")
    .eq("question_id", ID)
    .eq("lang", "hi")
    .single();
  if (hiErr) throw hiErr;

  const already = row.text === NEW_TEXT && hi.text === NEW_HI;
  if (already) {
    console.log("Already fixed: nothing to do.");
    return;
  }
  if (row.text !== OLD_TEXT) fail("the English stem is not the flattened text this script expects");
  if (hi.text !== OLD_HI) fail("the Hindi stem is not the flattened text this script expects");

  const opts = [...(row.options as Opt[])].sort((a, b) => a.label.localeCompare(b.label));
  const key = opts.filter((o) => o.is_correct).map((o) => o.label);
  if (key.length !== 1 || key[0] !== "B") fail(`expected key B, found ${key.join(",") || "none"}`);
  if (contentHash(row.text, opts.map((o) => o.text), key[0]) !== row.content_hash) fail("stored hash does not reproduce");
  const hashAfter = contentHash(NEW_TEXT, opts.map((o) => o.text), key[0]);
  const { data: clash, error: cErr } = await db
    .from("questions")
    .select("id")
    .eq("org_id", row.org_id)
    .eq("exam_id", row.exam_id)
    .eq("content_hash", hashAfter)
    .neq("id", ID);
  if (cErr) throw cErr;
  if ((clash ?? []).length > 0) fail(`new hash collides with ${(clash ?? []).map((c) => c.id).join(",")}`);

  console.log(`hash ${row.content_hash.slice(0, 12)} -> ${hashAfter.slice(0, 12)}`);
  console.log("--- English after ---\n" + NEW_TEXT + "\n--- Hindi after ---\n" + NEW_HI);
  if (!APPLY) {
    console.log("\nDRY RUN. Re-run with --apply to write.");
    return;
  }

  const { error: qErr } = await db.from("questions").update({ text: NEW_TEXT, content_hash: hashAfter }).eq("id", ID).eq("text", OLD_TEXT);
  if (qErr) throw qErr;
  const { error: tErr } = await db.from("question_translations").update({ text: NEW_HI }).eq("question_id", ID).eq("lang", "hi").eq("text", OLD_HI);
  if (tErr) throw tErr;
  const { error: rErr } = await db.from("question_reviews").upsert(
    {
      question_id: ID,
      reviewed_content_hash: hashAfter,
      method: "structural_probe",
      verdict: "stem_fixed",
      run_label: RUN_LABEL,
      derived_model: "claude-opus-5-5",
      source: "live",
      note: "Frequency table flattened into one sentence (English + Hindi) restored as a table from the printed paper; figures unchanged.",
    },
    { onConflict: "question_id,run_label,reviewed_content_hash", ignoreDuplicates: true }
  );
  if (rErr) throw rErr;

  const { data: back } = await db.from("questions").select("text, content_hash").eq("id", ID).single();
  const { data: backHi } = await db.from("question_translations").select("text").eq("question_id", ID).eq("lang", "hi").single();
  if (back?.text !== NEW_TEXT || back?.content_hash !== hashAfter || backHi?.text !== NEW_HI) fail("read-back does not match what was written");
  console.log("\nwritten and read back: English stem, hash, Hindi stem, review row");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
