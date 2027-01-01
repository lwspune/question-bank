/**
 * Score 17 JEE Mains, 19 MHT-CET and NDA and 1 HSC question normally again
 * (owner, 2027-01-01). Each was
 * grace because its stem was misprinted; the stem is now corrected
 * (scripts/reviews/apply-owner-settle.ts) and it is off
 * src/lib/mocks/flawed.json. regrace-flawed.ts only ever adds grace.
 *
 *   npx tsx scripts/mocks/ungrace-owner-2027-01.ts            # dry run
 *   npx tsx scripts/mocks/ungrace-owner-2027-01.ts --apply
 *
 * Refuses a question still on flawed.json, and a mock somebody is sitting now.
 * Submitted attempts keep the score they were given.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { FLAWED_QUESTIONS } from "../../src/lib/mocks/flawed";
import type { MockQuestionSnapshot } from "../../src/lib/mocks/reconstruct";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const IDS = [
  // Maharashtra HSC Class 12
  "371fe787-02e3-45d1-928b-beab1f20a316",
  // MHT-CET and NDA
  "7692fb49-a012-4954-a1a3-92fe5012adaa",
  "737ed947-36f8-42f7-a512-b5d1ece1c386",
  "4bfdcf1f-0d5c-4fac-b65d-4d40ab547294",
  "3a21388d-d9be-45c0-9bd6-1df3a85d1b47",
  "3b434363-9610-4942-81c2-d1936d474619",
  "d51815df-63ef-4177-97d1-a4dfb915fad9",
  "08ff0715-3d99-4a07-85e0-45966be6edb9",
  "dd4d0fa5-16f4-4413-9c0a-2e023a27f425",
  "f77d62c3-b9fc-4da3-aac5-48f608f44d0f",
  "f60b0780-bf4e-4232-8272-83fdff337bb4",
  "11181aba-e433-427e-bc3c-d1572d1c78f7",
  "3f3bc59c-10bd-4bdb-a667-af6b4100ea19",
  "9efcd1d4-a4e0-4467-8659-38fc4563bfe6",
  "6243df5f-b5f8-4fe6-94d8-2f57389419ca",
  "d10047b6-f5d6-4745-a876-e8f52774ff86",
  "f1df27c9-64d0-4f81-947c-167bdbd1a903",
  "7404efd2-a78f-48d5-84b0-58536257d503",
  "d8992a46-faa2-4e49-bd2b-e149b2aba4d1",
  "fb76c38a-1808-488e-886f-191ce0d5d6a6",
  // JEE Mains
  "781aee4f-f606-4c0a-a316-116948bc7a60",
  "10b44539-78d7-437d-b0c5-8e7d8f600da2",
  "217d8af1-7262-4c27-baab-7f1a476ba7f3",
  "8a29b2c5-6b5e-4b27-a812-c6b85e3e57cf",
  "e0d42e31-1d48-4c93-8c64-ed2b419fe33d",
  "bbccbc46-2639-420b-b5c3-c25db16dc777",
  "e12e3c13-7a99-4037-b385-e818e1e46345",
  "eaf22a16-4bd3-4f8b-9a02-2533baadcc7a",
  "9d694c83-d78b-4389-8301-68ce56442770",
  "2d59a3fd-ed22-4d4f-82ff-17ead13e9875",
  "4737df67-8449-41d2-83b6-1aab307a7671",
  "148fb538-45c1-4502-a501-833d1e7adf84",
  "2c67d084-76ed-490e-ad5e-535f2220a9a9",
  "30def02b-8d84-4b19-984e-9166cc2a8a48",
  "8b383152-7515-499d-9be0-83f3d0c03d0d",
  "9ad314f1-4471-4fa9-8621-1397311e7ed3",
  "c838c4b7-af54-4ee3-b62f-dc5a23929ee4",
];

async function main() {
  const apply = process.argv.includes("--apply");
  const listed = new Set(FLAWED_QUESTIONS.map((f) => f.id));
  const still = IDS.filter((id) => listed.has(id));
  if (still.length) throw new Error(`still on flawed.json: ${still.join(", ")}`);
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  let changed = 0;
  for (const id of IDS) {
    const { data, error } = await db
      .from("mock_tests")
      .select("id, slug, status, questions")
      .in("status", ["published", "draft"])
      .contains("questions", JSON.stringify([{ questionId: id, grace: true }]));
    if (error) throw error;
    for (const m of data) {
      const { count, error: ce } = await db
        .from("mock_attempts")
        .select("id", { count: "exact", head: true })
        .eq("mock_id", m.id)
        .eq("status", "in_progress")
        .gt("expires_at", new Date().toISOString());
      if (ce) throw ce;
      const after = (m.questions as MockQuestionSnapshot[]).map((q) => {
        if (q.questionId !== id) return q;
        const { grace: _grace, ...rest } = q as MockQuestionSnapshot & { grace?: boolean };
        return rest as MockQuestionSnapshot;
      });
      console.log(`${m.slug} (${m.status}): grace off ${id.slice(0, 8)}${count ? ` · ${count} sitting now, SKIPPED` : ""}`);
      if (count) continue;
      changed++;
      if (apply) {
        const { error: e } = await db.from("mock_tests").update({ questions: after }).eq("id", m.id);
        if (e) throw e;
      }
    }
  }
  console.log(`${changed} ${apply ? "written" : "to change (dry run)"}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
