/**
 * Follow-up to apply-cet-row-fixes-2027-01-01.ts: dd47b636 had its key moved
 * from the paper's A to C but no notice saying the paper differs (owner rule,
 * 2026-10-29). Adds it and re-ties the step set. Dry run by default; --apply.
 *   npx tsx --env-file=.env.local scripts/reviews/apply-cet-wavefront-notice-2027-01-01.ts
 */
import { Client } from "pg";
import { solutionHash } from "../../src/lib/chat/boardAnswer";

const NOTE = "**Note:** The paper took \"increases\" (A), but it is the wavelength that increases. The width of the wavefront decreases.\n\n";

(async () => {
  const db = new Client({ connectionString: process.env.SUPABASE_DB_URL });
  await db.connect();
  await db.query("BEGIN");
  const r = (await db.query("SELECT id, solution, solution_visual IS NULL AS still FROM questions WHERE id::text LIKE 'dd47b636-%' FOR UPDATE")).rows[0];
  if (!r?.still || !r.solution.startsWith("The width of the wavefront")) throw new Error("REFUSING: the row is not as expected");
  const sol = NOTE + r.solution;
  await db.query("UPDATE questions SET solution = $2, last_edited_at = now() WHERE id = $1", [r.id, sol]);
  const s = await db.query("UPDATE question_steps SET solution_hash = $2, updated_at = now() WHERE question_id = $1 AND solution_hash = $3", [r.id, solutionHash(sol), solutionHash(r.solution)]);
  if (s.rowCount !== 1) throw new Error("REFUSING: step set not re-tied");
  await db.query(process.argv.includes("--apply") ? "COMMIT" : "ROLLBACK");
  console.log(process.argv.includes("--apply") ? "COMMITTED" : "DRY RUN");
  await db.end();
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
