/**
 * Two options of APJ Maths Mock 5 were transcribed wrongly (stacked halves read as 12, -1/3 ...).
 * Checked against UPSC's own print: NDA 2 2024 Q49 option (c) and Q50 option (b), 2027-01-01.
 * Both are wrong options, so no answer changes. Also points the tracker's Maths Straight Line
 * Test at the real NDA 2 2024 rows instead of these practice copies.
 *
 *   npx tsx --env-file=<prod env> scripts/reviews/fix-apj-mock5-garbled-options.ts --out=<dir>   # dry run, writes the SQL
 * Run the SQL with psql (one transaction; it aborts unless every row is as expected).
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

const PAPER = "cfe42a2e-5f24-4b62-8018-cc0b26ec5ee6";
const FIXES = [
  {
    id: "86cab74a-c586-4673-906f-6e223a89e6ce", label: "B", pyq: "486a9fce-2497-49e3-a827-32ccec6085ed",
    from: String.raw`\(\begin{pmatrix} 1/2 & -1/2 & 0 \\ -1/3 & 1 & -2 \\ -1/3 & 2 & -3/2 \end{pmatrix}\)`,
    to: String.raw`\(\begin{pmatrix} 1/2 & -1/2 & 0 \\ -1 & 3/2 & -2 \\ -1 & 3/2 & -3/2 \end{pmatrix}\)`,
  },
  {
    id: "ceef473e-abab-4e12-993e-c8487b152182", label: "C", pyq: "c0398a94-8ff3-43ba-8ac2-85f4ac761442",
    from: String.raw`\(12I\)`, to: String.raw`\(\frac{1}{2}I\)`,
  },
];
const q = (s: string) => `$q$${s}$q$`;

async function main() {
  const out = process.argv.find((a) => a.startsWith("--out="))?.slice(6);
  if (!out) throw new Error("--out=<dir> is required");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data, error } = await db.from("questions").select("*,options(*)").in("id", FIXES.map((f) => f.id));
  if (error) throw new Error(error.message);
  writeFileSync(join(out, "garbled-options-before.json"), JSON.stringify(data, null, 1));
  const one = (sql: string) => `DO $do$ DECLARE n int; BEGIN ${sql}; GET DIAGNOSTICS n = ROW_COUNT; IF n <> 1 THEN RAISE EXCEPTION 'expected 1 row, got %', n; END IF; END $do$;`;
  const sql = ["BEGIN;"];
  for (const f of FIXES) {
    const row = data!.find((r) => r.id === f.id)!;
    const opts = row.options as { label: string; text: string; is_correct: boolean }[];
    if (opts.find((o) => o.label === f.label)?.text !== f.from) throw new Error(`${f.id}: option ${f.label} is not as expected`);
    const key = opts.find((o) => o.is_correct)!.label;
    if (contentHash(row.text, opts.map((o) => o.text), key) !== row.content_hash) throw new Error(`${f.id}: stored hash is not ours`);
    const hash = contentHash(row.text, opts.map((o) => (o.label === f.label ? f.to : o.text)), key);
    const { count } = await db.from("questions").select("id", { count: "exact", head: true }).eq("exam_id", row.exam_id).eq("content_hash", hash);
    if (count) throw new Error(`${f.id}: the corrected question already exists`);
    console.log(f.label, f.from, "->", f.to, "| plain_text mentions old:", (row.plain_text ?? "").includes("12I") || (row.plain_text ?? "").includes("-1/3"), "| hint:", row.hint);
    sql.push(
      one(`UPDATE options SET text = ${q(f.to)} WHERE question_id = '${f.id}' AND label = '${f.label}' AND text = ${q(f.from)} AND NOT is_correct`),
      one(`UPDATE questions SET content_hash = '${hash}' WHERE id = '${f.id}' AND content_hash = '${row.content_hash}'`),
      one(`UPDATE paper_questions SET question_id = '${f.pyq}' WHERE paper_id = '${PAPER}' AND question_id = '${f.id}'`),
    );
  }
  sql.push("COMMIT;");
  writeFileSync(join(out, "garbled-options.sql"), sql.join("\n"));
}
main();
