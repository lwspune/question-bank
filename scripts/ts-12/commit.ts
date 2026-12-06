/**
 * Commit one SOLVED Telangana Board Class 12 paper: PRIVATE, question_kind 'pyq',
 * English written rows through commitStaged, then the model answers synced.
 *
 *   npx tsx <worktree>/scripts/ts-12/commit.ts 2025-0219          # dry-run
 *   npx tsx <worktree>/scripts/ts-12/commit.ts 2025-0219 --apply
 *
 * Run from the MAIN checkout: .env.local is read from the current directory,
 * and a worktree must never hold the production keys. Every lane file is found
 * from this script's own folder.
 *
 * Refuses unless the paper passes validate.checkPaper. PRIVATE is written AT
 * INSERT, so an unreviewed row is never public, not even briefly. The 2025
 * papers print no figure, so there is no figure step.
 *
 * Rollback: delete from questions where source_file = '<lib.sourceFileFor>';
 * Re-running is safe: commitStaged skips an existing content_hash and the
 * solution is synced in place. Editing a stem changes content_hash: delete by
 * source_file first.
 */
import { createClient } from "@supabase/supabase-js";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { CREATED_BY, EXAM_ID_TS_12, ORG_ID } from "./config";
import { buildRows, pyqNoteFor, sourceFileFor } from "./lib";
import { checkPaper } from "./validate";

/** TGBIE sits the second-year papers in March (2025: 6-25 March). */
const monthFor = (_year: number) => "March";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const id = process.argv[2];
  const apply = process.argv.includes("--apply");
  if (!id || id.startsWith("--")) throw new Error("usage: commit.ts <paperId> [--apply]");
  const { paper, summary, errors } = checkPaper(id);
  const src = sourceFileFor(paper);
  const month = monthFor(paper.year);
  const rows = errors.length ? [] : buildRows(paper);
  const hashes = rows.map((r) => r.contentHash);
  if (new Set(hashes).size !== hashes.length) errors.push("two rows of this paper share a content_hash");

  console.log(summary);
  console.log(`source_file ${src}  note "${pyqNoteFor(paper)}"  month ${month}`);
  if (errors.length) {
    for (const e of errors.slice(0, 40)) console.log(`  - ${e}`);
    throw new Error(`${errors.length} error(s): nothing written`);
  }
  if (!apply) return console.log("[dry-run] ok; pass --apply to write.");
  if (!EXAM_ID_TS_12) throw new Error("EXAM_ID_TS_12 is empty in config.ts: run seed-exam.ts --apply first");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { count: publicBefore } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_TS_12)
    .eq("source_file", src)
    .eq("visibility", "PUBLIC");
  if ((publicBefore ?? 0) > 0) throw new Error(`${publicBefore} row(s) of ${src} are PUBLIC already; this script only writes PRIVATE`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId: EXAM_ID_TS_12,
    filename: src,
    createdBy: CREATED_BY,
    rows,
    pyqYear: paper.year,
    pyqMonth: month,
    pyqNote: pyqNoteFor(paper),
    visibility: "PRIVATE",
    questionKind: "pyq",
  });
  console.log(`commit: inserted ${res.inserted}, skipped ${res.skipped}, failed ${res.failed}`);
  for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
  if (res.failed) throw new Error("commit failed");

  type Row = { id: string; content_hash: string; solution: string | null };
  const mine = new Map<string, Row>();
  for (let i = 0; i < hashes.length; i += 150) {
    const { data, error } = await client
      .from("questions")
      .select("id, content_hash, solution")
      .eq("exam_id", EXAM_ID_TS_12)
      .eq("source_file", src)
      .in("content_hash", hashes.slice(i, i + 150));
    if (error) throw new Error(`read-back failed: ${error.message}`);
    for (const r of data as Row[]) mine.set(r.content_hash, r);
  }
  const absorbed = paper.questions.filter((_, i) => !mine.has(hashes[i])).map((q) => q.ref);
  if (absorbed.length) console.log(`  ${absorbed.length} row(s) already in the bank under another paper, left as they are: ${absorbed.join(", ")}`);

  let synced = 0;
  const problems: string[] = [];
  for (let i = 0; i < paper.questions.length; i++) {
    const q = paper.questions[i];
    const row = mine.get(hashes[i]);
    if (!row) continue;
    const solution = normalizeNewlines(q.solution!);
    if (row.solution !== solution) {
      const { error } = await client.from("questions").update({ solution }).eq("id", row.id);
      if (error) problems.push(`${q.ref}: solution sync: ${error.message}`);
      else synced++;
    }
  }
  console.log(`solutions synced ${synced}`);

  const { count: stillPublic } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_TS_12)
    .eq("source_file", src)
    .eq("visibility", "PUBLIC");
  if (stillPublic) problems.push(`${stillPublic} row(s) of ${src} are PUBLIC`);
  if (problems.length) {
    for (const p of problems) console.log(`  !! ${p}`);
    throw new Error(`${problems.length} problem(s) after the insert`);
  }
  console.log(`verified: ${mine.size} row(s) of ${src}, all PRIVATE.`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
