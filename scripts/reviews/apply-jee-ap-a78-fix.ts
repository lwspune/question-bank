/**
 * JEE Mains 28 Jan 2026 Shift 1 Q67 (5719230f): stem a_18 -> a_78, note removed
 * (owner, 2027-01-01, scripts/steps/NEEDS_OWNER.md).
 *
 *   npx tsx scripts/reviews/apply-jee-ap-a78-fix.ts            # dry run
 *   npx tsx scripts/reviews/apply-jee-ap-a78-fix.ts --apply
 *
 * WHY. With a_18 = 327 the first term is 259, which is no option. The key, 19,
 * and the paper's own working both use a_78. The slip is in the retyped source.
 *
 * SAFETY: asserts the live hash before writing; the uuid and key are kept. The
 * grace in mocks (src/lib/mocks/flawed.json) is NOT touched: attempts already
 * made were on the old stem.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const ID = "5719230f-d1e5-45ee-ae3f-965d64d819a5";
const HASH_BEFORE = "d007283dbcdcaecc48173ff82a309d52e16ff545580bf6623f5d4413b06be1c0";
const KEY = "C";

const SOLUTION = String.raw`From \(b_{43}-b_{31}=12d_b=-385-(-277)=-108\Rightarrow d_b=-9\). Then \(d_a=d_b+13=4\). Using the given term of the first A.P.: \(a_{78}=a_1+77d_a=327\Rightarrow a_1=327-308=19\).`;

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
    .select("text, content_hash, options(label, text, is_correct)")
    .eq("id", ID)
    .single();
  if (error) throw error;
  const row = data as { text: string; content_hash: string; options: { label: string; text: string; is_correct: boolean }[] };

  if (row.content_hash !== HASH_BEFORE) fail(`hash is ${row.content_hash}; the row changed since review`);
  const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label));
  const key = opts.filter((o) => o.is_correct).map((o) => o.label);
  if (key.length !== 1 || key[0] !== KEY) fail(`key is [${key.join(",")}], reviewed ${KEY}`);
  const optTexts = opts.map((o) => o.text);
  if (contentHash(row.text, optTexts, KEY) !== row.content_hash) fail("hash not reproducible");
  if (row.text.split("a_{18}").length !== 2) fail("a_{18} is not in the stem exactly once");

  const text = row.text.replace("a_{18}", "a_{78}");
  const hashAfter = contentHash(text, optTexts, KEY);
  const { data: clash, error: cErr } = await db.from("questions").select("id").eq("content_hash", hashAfter);
  if (cErr) throw cErr;
  if (clash.length > 0) fail("new hash collides");

  console.log(`${text}\n\n${SOLUTION}\n\nhash ${HASH_BEFORE.slice(0, 12)} -> ${hashAfter.slice(0, 12)}`);
  if (!APPLY) {
    console.log("DRY RUN. Re-run with --apply to write.");
    return;
  }

  const { data: written, error: qErr } = await db
    .from("questions")
    .update({ text, solution: SOLUTION, content_hash: hashAfter })
    .eq("id", ID)
    .eq("content_hash", HASH_BEFORE)
    .select("id");
  if (qErr) throw qErr;
  if (written.length !== 1) fail("no row written");

  const { error: rErr } = await db.from("question_reviews").insert({
    question_id: ID,
    reviewed_content_hash: hashAfter,
    method: "blind_rederivation",
    verdict: "stem_fixed",
    run_label: "steps-jee-owner-2027-01-01",
    derived_model: "claude-opus-5-6",
    source: "live",
    note: "JEE Mains 28 Jan 2026 Shift 1 Q67: stem a_18 = 327 corrected to a_78 = 327. a_18 gives 259, no option; the key 19 and the paper's working use a_78. Owner decision 2027-01-01.",
  });
  if (rErr) throw rErr;
  console.log("written");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
