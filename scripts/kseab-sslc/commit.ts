/**
 * Commit one SOLVED Karnataka SSLC paper: PRIVATE, question_kind 'pyq',
 * English rows through commitStaged, then figures, then the grace list.
 *
 *   npx tsx <worktree>/scripts/kseab-sslc/commit.ts 2026-83E-A          # dry-run
 *   npx tsx <worktree>/scripts/kseab-sslc/commit.ts 2026-83E-A --apply
 *
 * Run from the MAIN checkout: .env.local is read from the current directory,
 * and a worktree must never hold the production keys. Every lane file is found
 * from this script's own folder.
 *
 * Refuses unless the paper passes validate.checkPaper (the solved gate, its
 * printed maximum, every blind/tick disagreement settled) and every figure row
 * has its crop (crop.py), under the 1 MiB upload limit and free of a printed
 * watermark. PRIVATE is written AT
 * INSERT, so an unreviewed row is never public, not even briefly.
 * --replace-figures re-uploads a figure whose crop was corrected after an
 * earlier commit (a stored image is otherwise left alone).
 *
 * Rollback: delete from questions where source_file = '<lib.sourceFileFor>';
 * Re-running is safe: commitStaged skips an existing content_hash and the
 * solution is synced in place. Editing a stem, an option or a key changes
 * content_hash: delete by source_file first.
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { MAX_SIZE_BYTES, uploadImage } from "../../src/lib/storage/images";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { CREATED_BY, EXAM_ID_KA_10, FIGURES, ORG_ID, PAPERS } from "./config";
import { buildRows, pyqNoteFor, sourceFileFor } from "./lib";
import { checkPaper } from "./validate";

export const figurePath = (paperId: string, ref: string) => join(FIGURES, paperId, `${ref}.png`);
const FLAWED = join(__dirname, "..", "..", "src", "lib", "mocks", "flawed.json");

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const id = process.argv[2];
  const apply = process.argv.includes("--apply");
  const replaceFigures = process.argv.includes("--replace-figures");
  if (!id || id.startsWith("--")) throw new Error("usage: commit.ts <paperId> [--apply] [--replace-figures]");
  const { paper, summary, errors } = checkPaper(id);
  const src = sourceFileFor(paper);
  const month = PAPERS[id].month; // per paper: each year's sitting ran from March into April
  const rows = errors.length ? [] : buildRows(paper);
  const hashes = rows.map((r) => r.contentHash);
  if (new Set(hashes).size !== hashes.length) errors.push("two rows of this paper share a content_hash");
  const figureRefs = paper.questions.filter((q) => q.figure).map((q) => q.ref);
  for (const ref of figureRefs) {
    const path = figurePath(id, ref);
    if (!existsSync(path)) {
      errors.push(`${ref}: figure not cropped (${path})`);
      continue;
    }
    // The question-images bucket refuses a file over 1 MiB, mid-run (2025 Maths
    // Q14, a scanned graph sheet, was 1.37 MB): quantise it before committing.
    const size = statSync(path).size;
    if (size > MAX_SIZE_BYTES) errors.push(`${ref}: figure is ${Math.round(size / 1024)} KB, over the ${MAX_SIZE_BYTES / 1024} KB upload limit`);
    const wm = figureWatermarkIssue(ref, await checkFigureFile(path), undefined);
    if (wm) errors.push(wm);
  }

  console.log(summary);
  console.log(`source_file ${src}  note "${pyqNoteFor(paper)}"  month ${month}  figures ${figureRefs.join(", ") || "none"}`);
  if (errors.length) {
    for (const e of errors.slice(0, 40)) console.log(`  - ${e}`);
    throw new Error(`${errors.length} error(s): nothing written`);
  }
  if (!apply) return console.log("[dry-run] ok; pass --apply to write.");
  if (!EXAM_ID_KA_10) throw new Error("EXAM_ID_KA_10 is empty in config.ts: run seed-exam.ts --apply first");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { count: publicBefore } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_KA_10)
    .eq("source_file", src)
    .eq("visibility", "PUBLIC");
  if ((publicBefore ?? 0) > 0) throw new Error(`${publicBefore} row(s) of ${src} are PUBLIC already; this script only writes PRIVATE`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId: EXAM_ID_KA_10,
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

  type Row = { id: string; content_hash: string; solution: string | null; image_url: string | null };
  const mine = new Map<string, Row>();
  for (let i = 0; i < hashes.length; i += 150) {
    const { data, error } = await client
      .from("questions")
      .select("id, content_hash, solution, image_url")
      .eq("exam_id", EXAM_ID_KA_10)
      .eq("source_file", src)
      .in("content_hash", hashes.slice(i, i + 150));
    if (error) throw new Error(`read-back failed: ${error.message}`);
    for (const r of data as Row[]) mine.set(r.content_hash, r);
  }
  const absorbed = paper.questions.filter((_, i) => !mine.has(hashes[i])).map((q) => q.ref);
  if (absorbed.length) console.log(`  ${absorbed.length} row(s) already in the bank under another paper, left as they are: ${absorbed.join(", ")}`);

  let synced = 0;
  let figures = 0;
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
    if (q.figure && (!row.image_url || replaceFigures)) {
      const url = await uploadImage(client, ORG_ID, readFileSync(figurePath(id, q.ref)), "image/png");
      const { error: fErr } = await client.from("questions").update({ image_url: url }).eq("id", row.id);
      if (fErr) problems.push(`${q.ref}: image_url: ${fErr.message}`);
      else figures++;
    }
  }
  console.log(`solutions synced ${synced}, figures uploaded ${figures}`);

  const graceRows = paper.questions.map((q, i) => ({ q, row: mine.get(hashes[i]) })).filter(({ q, row }) => q.grace && row);
  if (graceRows.length) {
    const list: { id: string; reason: string }[] = JSON.parse(readFileSync(FLAWED, "utf8"));
    const known = new Set(list.map((f) => f.id));
    let added = 0;
    for (const { q, row } of graceRows) {
      if (known.has(row!.id)) continue;
      list.push({ id: row!.id, reason: `${q.grace!.slice(0, 200)}` });
      added++;
    }
    if (added) writeFileSync(FLAWED, JSON.stringify(list, null, 2) + "\n");
    console.log(`grace: ${added} question(s) added to ${FLAWED}`);
  }

  const { count: stillPublic } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_KA_10)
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
