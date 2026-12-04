/**
 * NDA 2019-I GAT Q64 (58dfcfd7): key D -> B, solution rewritten (2026-12-03,
 * found while matching exam twins; the owner asked for it to be fixed).
 *
 *   npx tsx scripts/reviews/apply-isoelectronic-key-fix.ts            # dry run
 *   npx tsx scripts/reviews/apply-isoelectronic-key-fix.ts --apply
 *
 * WHY. "In which of the following pairs are the ions isoelectronic?" The stored
 * key D (K+, Ne) is wrong: K+ has 19 - 1 = 18 electrons, neon has 10. B (Na+,
 * O2-) is the only pair with equal counts (10 and 10); A is 10 and 18, C is 10
 * and 18. The old solution even counted neon as 18. The /notes chapter that
 * features this question (nda-chemistry atomic-structure, isotopes.ts) already
 * teaches that K+ and Ne are NOT isoelectronic, so the key now agrees with it.
 *
 * SAFETY: asserts the live hash and key before writing; the uuid is kept. AFTER
 * --apply:
 *   npx tsx scripts/reviews/regrade-attempt.ts nda-2019-apr-gat --apply --allow-lower
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const ID = "58dfcfd7-4dcd-40c1-8b2d-fade0131377a";
const HASH_BEFORE = "b4ff38a35ecf33acac0b756bd97d25451fb1f55bf20c12a0113cfc051b18c953";
const KEY_FROM = "D";
const KEY_TO = "B";

const SOLUTION = String.raw`Isoelectronic species have the same number of electrons. For an ion, electrons = atomic number minus the charge.
(A) \(\text{Mg}^{2+}\): 12 - 2 = 10; Ar: 18. Not equal.
(B) \(\text{Na}^+\): 11 - 1 = 10; \(\text{O}^{2-}\): 8 + 2 = 10. Equal.
(C) \(\text{Al}^{3+}\): 13 - 3 = 10; \(\text{Cl}^-\): 17 + 1 = 18. Not equal.
(D) \(\text{K}^+\): 19 - 1 = 18; Ne: 10. Not equal.
Only \(\text{Na}^+\) and \(\text{O}^{2-}\) have the same number of electrons. Matches option B.`;

const fail = (msg: string): never => {
  console.error("REFUSING: " + msg);
  process.exit(1);
};

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data, error } = await db
    .from("questions")
    .select("id, text, content_hash, options(label, text, is_correct)")
    .eq("id", ID)
    .single();
  if (error) throw error;
  const row = data as { text: string; content_hash: string; options: { label: string; text: string; is_correct: boolean }[] };

  if (row.content_hash !== HASH_BEFORE) fail(`hash is ${row.content_hash}; the row changed since review`);
  const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label));
  const key = opts.filter((o) => o.is_correct).map((o) => o.label);
  if (key.length !== 1 || key[0] !== KEY_FROM) fail(`key is [${key.join(",")}], reviewed ${KEY_FROM}`);
  const optTexts = opts.map((o) => o.text);
  if (contentHash(row.text, optTexts, KEY_FROM) !== row.content_hash) fail("hash not reproducible");

  const hashAfter = contentHash(row.text, optTexts, KEY_TO);
  const { data: clash } = await db.from("questions").select("id").eq("content_hash", hashAfter);
  if ((clash ?? []).length > 0) fail("new hash collides");

  console.log(`key ${KEY_FROM} -> ${KEY_TO} · solution rewritten · hash ${HASH_BEFORE.slice(0, 12)} -> ${hashAfter.slice(0, 12)}`);
  if (!APPLY) {
    console.log("DRY RUN. Re-run with --apply to write.");
    return;
  }

  // Clear the old key first, so the row never holds two correct options.
  for (const label of [KEY_FROM, KEY_TO]) {
    const { error: e } = await db.from("options").update({ is_correct: label === KEY_TO }).eq("question_id", ID).eq("label", label);
    if (e) throw e;
  }
  const { error: qErr } = await db
    .from("questions")
    .update({ solution: SOLUTION, content_hash: hashAfter })
    .eq("id", ID)
    .eq("content_hash", HASH_BEFORE);
  if (qErr) throw qErr;

  const { error: rErr } = await db.from("question_reviews").insert({
    question_id: ID,
    reviewed_content_hash: hashAfter,
    method: "blind_rederivation",
    verdict: "key_fixed",
    run_label: "exam-twins-2026-12-03",
    derived_model: "claude-opus-5-5",
    source: "live",
    note: "NDA 2019-I GAT Q64, isoelectronic pairs. Key D (K+, Ne) was wrong: K+ has 18 electrons, Ne 10. B (Na+, O2-, 10 each) is the only equal pair. Found while matching exam twins against MH State Board Class 11 Structure of Atom; owner asked for the fix 2026-12-03.",
  });
  if (rErr) throw rErr;
  console.log("written");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
