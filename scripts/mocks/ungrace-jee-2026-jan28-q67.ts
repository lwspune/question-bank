/**
 * Score Q67 of the JEE Mains 28 Jan 2026 Shift 1 mock normally again (owner,
 * 2027-01-01). It was grace because its stem was misprinted; the stem is now
 * corrected (scripts/reviews/apply-jee-ap-a78-fix.ts) and it is off
 * src/lib/mocks/flawed.json. regrace-flawed.ts only ever adds grace.
 *
 *   npx tsx scripts/mocks/ungrace-jee-2026-jan28-q67.ts            # dry run
 *   npx tsx scripts/mocks/ungrace-jee-2026-jan28-q67.ts --apply
 *
 * Submitted attempts keep the score they were given.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import type { MockQuestionSnapshot } from "../../src/lib/mocks/reconstruct";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const ID = "5719230f-d1e5-45ee-ae3f-965d64d819a5";

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data, error } = await db
    .from("mock_tests")
    .select("id, slug, status, questions")
    .in("status", ["published", "draft"])
    .contains("questions", JSON.stringify([{ questionId: ID, grace: true }]));
  if (error) throw error;
  for (const m of data) {
    const after = (m.questions as MockQuestionSnapshot[]).map((q) => {
      if (q.questionId !== ID) return q;
      const { grace: _grace, ...rest } = q as MockQuestionSnapshot & { grace?: boolean };
      return rest as MockQuestionSnapshot;
    });
    console.log(`${m.slug} (${m.status}): ${after.length} questions, grace removed from ${ID.slice(0, 8)}`);
    if (process.argv.includes("--apply")) {
      const { error: e } = await db.from("mock_tests").update({ questions: after }).eq("id", m.id);
      if (e) throw e;
      console.log("written");
    }
  }
  if (data.length === 0) console.log("nothing to change");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
