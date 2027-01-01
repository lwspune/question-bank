/**
 * JEE Mains 24 Jan 2023 Q98 (137a6c38): key B (45 V) -> D (40 V), solution
 * rewritten (owner, 2027-01-01, scripts/steps/NEEDS_OWNER.md).
 *
 *   npx tsx scripts/reviews/apply-voltmeter-key-fix.ts            # dry run
 *   npx tsx scripts/reviews/apply-voltmeter-key-fix.ts --apply
 *
 * WHY. "A voltmeter of resistance 400 ohm is used to measure the potential
 * difference across each resistor": one meter, so 80 ohm in series with 100 ohm,
 * 0.5 A, 40 V. The stored 45 V (from the answer file beside our paper) needs two
 * meters at once. Cracku and ExamSIDE both print 40 V; NTA's own key not found.
 *
 * SAFETY: asserts the live hash and key before writing; the uuid is kept. The
 * animation is replaced after this: npm run visuals:run -- fix-voltmeter-137a6c38
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const ID = "137a6c38-c66a-478d-bd0d-80a3547fd13c";
const HASH_BEFORE = "623c97471e9a918e4ec57f59743148914756eb83da2886e86509660a7e34678f";
const KEY_FROM = "B";
const KEY_TO = "D";

const SOLUTION = String.raw`The \(400\Omega\) voltmeter is connected across one \(100\Omega\) resistor at a time. It is in parallel with that resistor, so together they are \(\frac{100 \times 400}{100 + 400} = 80\Omega\). This is in series with the other \(100\Omega\) resistor, so the current is \(I = \frac{90}{80 + 100} = 0.5\text{ }A\). The voltmeter reads \(V = 0.5 \times 80 = 40\text{ }V\), option (d). The two resistors are equal, so the reading is the same across either one.`;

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
    run_label: "steps-jee-owner-2027-01-01",
    derived_model: "claude-opus-5-6",
    source: "live",
    note: "JEE Mains 24 Jan 2023 Q98, voltmeter across each resistor. Key B (45 V) needs two meters at once; the stem has one: 80 + 100 = 180 ohm, 0.5 A, 40 V = D. Cracku and ExamSIDE print 40 V; NTA key not found. Owner decision 2027-01-01.",
  });
  if (rErr) throw rErr;
  console.log("written");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
