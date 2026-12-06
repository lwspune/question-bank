/**
 * Commit one SOLVED Bihar Board Class 12 paper: PRIVATE, question_kind 'pyq',
 * English rows through commitStaged, then figures, then the grace list.
 *
 *   npx tsx <worktree>/scripts/bseb-inter/commit.ts 2026-117-A          # dry-run
 *   npx tsx <worktree>/scripts/bseb-inter/commit.ts 2026-117-A --apply
 *
 * Run from the MAIN checkout: .env.local is read from the current directory,
 * and a worktree must never hold the production keys. Every lane file is
 * found from this script's own folder, never from the current directory.
 *
 * No question_reviews rows: BSEB's key is not open (config.ts), so there is no
 * key to cross-check the blind pass against; a pen tick is a reading, not a key.
 *
 * Refuses unless the paper passes the solved-stage gate (lib.paperIssues) and
 * every figure row has its crop, free of a printed watermark. PRIVATE is
 * written AT INSERT, so an unreviewed row is never public, not even briefly.
 *
 * Rollback: every row carries the paper's source_file, so
 *     delete from questions where source_file = '<lib.sourceFileFor>';
 * removes exactly this paper.
 *
 * Re-running is safe: commitStaged skips an existing content_hash and the
 * solution is synced in place (it is not hashed). Editing a STEM, an option or
 * a key changes content_hash: delete by source_file first, or the edit inserts
 * a second row.
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { uploadImage } from "../../src/lib/storage/images";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { CREATED_BY, DATA, EXAM_ID_BR_12, ORG_ID, SUBJECTS, subtopicCatalog } from "./config";
import { buildRows, paperIssues, pyqNoteFor, sourceFileFor, type BiPaper } from "./lib";

/** Section A prints 70 MCQs (Mathematics 100). */
const EXPECT_MCQ: Record<string, number> = { physics: 70, chemistry: 70, biology: 70, maths: 100 };
/** The BSEB Intermediate annual exam is sat in February (both years). */
const MONTH = "February";

export const figurePath = (paperId: string, ref: string) => join(__dirname, "figures", paperId, `${ref}.png`);
const FLAWED = join(__dirname, "..", "..", "src", "lib", "mocks", "flawed.json");
const nl = (s: string) => normalizeNewlines(s);
const readJson = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const id = process.argv[2];
  const apply = process.argv.includes("--apply");
  const replaceFigures = process.argv.includes("--replace-figures");
  if (!id || id.startsWith("--")) throw new Error("usage: commit.ts <paperId> [--apply] [--replace-figures]");
  const paper = readJson<BiPaper>(join(DATA, `${id}.questions.json`));
  const subject = SUBJECTS[paper.subject];
  const src = sourceFileFor(paper);

  const errs = paperIssues(paper, subtopicCatalog(subject), "solved", { expectMcq: EXPECT_MCQ[paper.subject] });
  const figureRefs = paper.questions.filter((q) => q.figure).map((q) => q.ref);
  for (const ref of figureRefs) {
    const path = figurePath(id, ref);
    if (!existsSync(path)) {
      errs.push(`${ref}: figure not cropped (${path})`);
      continue;
    }
    const wm = figureWatermarkIssue(ref, await checkFigureFile(path), undefined);
    if (wm) errs.push(wm);
  }
  let rows: ReturnType<typeof buildRows> = [];
  try {
    rows = buildRows(paper, subject);
  } catch (e) {
    errs.push((e as Error).message);
  }
  const hashes = rows.map((r) => r.contentHash);
  if (new Set(hashes).size !== hashes.length) errs.push("two rows of this paper share a content_hash");

  console.log(`${id}  ${subject.subjectName}  source_file ${src}  note "${pyqNoteFor(paper)}"  month ${MONTH}`);
  console.log(`${rows.length} rows: ${rows.filter((r) => r.questionFormat === "mcq").length} mcq, ${rows.filter((r) => r.questionFormat === "subjective").length} written; figures ${figureRefs.join(", ") || "none"}; grace ${paper.questions.filter((q) => q.grace).map((q) => q.ref).join(", ") || "none"}`);
  if (errs.length) {
    for (const e of errs.slice(0, 40)) console.log(`  - ${e}`);
    throw new Error(`${errs.length} error(s): nothing written`);
  }
  if (!apply) {
    console.log("[dry-run] ok; pass --apply to write.");
    return;
  }
  if (!EXAM_ID_BR_12) throw new Error("EXAM_ID_BR_12 is empty in config.ts: run seed-exam.ts --apply first");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // A re-commit must not silently take a published paper private.
  const { count: publicBefore } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_BR_12)
    .eq("source_file", src)
    .eq("visibility", "PUBLIC");
  if ((publicBefore ?? 0) > 0) throw new Error(`${publicBefore} row(s) of ${src} are PUBLIC already; this script only writes PRIVATE`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId: EXAM_ID_BR_12,
    filename: src,
    createdBy: CREATED_BY,
    rows,
    pyqYear: paper.year,
    pyqMonth: MONTH,
    pyqNote: pyqNoteFor(paper),
    visibility: "PRIVATE",
    questionKind: "pyq",
  });
  console.log(`commit: inserted ${res.inserted}, skipped ${res.skipped}, failed ${res.failed}`);
  for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
  if (res.failed) throw new Error("commit failed");

  // This paper's rows, by content_hash within its own source_file. A row that
  // deduped into another paper's identical question is that paper's row: it is
  // named, never touched.
  type Row = { id: string; content_hash: string; solution: string | null; image_url: string | null };
  const mine = new Map<string, Row>();
  for (let i = 0; i < hashes.length; i += 150) {
    const { data, error } = await client
      .from("questions")
      .select("id, content_hash, solution, image_url")
      .eq("exam_id", EXAM_ID_BR_12)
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
    const solution = nl(q.solution!);
    if (row.solution !== solution) {
      const { error } = await client.from("questions").update({ solution }).eq("id", row.id);
      if (error) problems.push(`${q.ref}: solution sync: ${error.message}`);
      else synced++;
    }
    // --replace-figures re-uploads a figure whose crop was corrected after an
    // earlier commit (a stored image is otherwise left alone).
    if (q.figure && (!row.image_url || replaceFigures)) {
      const url = await uploadImage(client, ORG_ID, readFileSync(figurePath(id, q.ref)), "image/png");
      const { error: fErr } = await client.from("questions").update({ image_url: url }).eq("id", row.id);
      if (fErr) problems.push(`${q.ref}: image_url: ${fErr.message}`);
      else figures++;
    }
  }
  console.log(`solutions synced ${synced}, figures uploaded ${figures}`);

  // Grace in every mock (owner policy 2026-10-29): flawed.json is the one list
  // the mock builders read. Found from this script's folder, so a run from the
  // main checkout writes this worktree's copy.
  const graceRows = paper.questions.map((q, i) => ({ q, row: mine.get(hashes[i]) })).filter(({ q, row }) => q.grace && row);
  if (graceRows.length) {
    const list: { id: string; reason: string }[] = readJson(FLAWED);
    const known = new Set(list.map((f) => f.id));
    let added = 0;
    for (const { q, row } of graceRows) {
      if (known.has(row!.id)) continue;
      list.push({ id: row!.id, reason: `Bihar Board Class 12 ${paper.year} ${paper.paper} ${q.ref}: ${q.grace!.slice(0, 160)} (scripts/bseb-inter)` });
      added++;
    }
    if (added) writeFileSync(FLAWED, JSON.stringify(list, null, 2) + "\n");
    console.log(`grace: ${added} question(s) added to ${FLAWED}`);
  }

  const { count: stillPublic } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_BR_12)
    .eq("source_file", src)
    .eq("visibility", "PUBLIC");
  if (stillPublic) problems.push(`${stillPublic} row(s) of ${src} are PUBLIC: run update questions set visibility='PRIVATE' where source_file='${src}'`);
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
