/**
 * Commit one SOLVED Karnataka II PUC paper: PRIVATE, question_kind 'pyq',
 * English rows through commitStaged, then figures, then one question_reviews
 * row per MCQ (method source_key_crosscheck: the blind pass against KSEAB's
 * scheme of evaluation). A paper with no scheme (config NO_SCHEME, keyed from
 * two blind passes) gets no review: there is no scheme to check it against.
 *
 *   npx tsx <worktree>/scripts/kseab-puc/commit.ts 2026-33-EX2          # dry-run
 *   npx tsx <worktree>/scripts/kseab-puc/commit.ts 2026-33-EX2 --apply
 *
 * Run from the MAIN checkout: .env.local is read from the current directory,
 * and a worktree must never hold the production keys. Every lane file is
 * found from this script's own folder, never from the current directory.
 *
 * Refuses unless the paper passes the solved-stage gate (lib.paperIssues) and
 * every figure row has its crop, free of a printed watermark. PRIVATE is
 * written AT INSERT, so an unreviewed row is never public, not even briefly.
 *
 * Rollback: every row carries the paper's source_file, so
 *     delete from questions where source_file = '<lib.sourceFileFor>';
 * removes exactly this paper (reviews cascade).
 *
 * Re-running is safe: commitStaged skips an existing content_hash, the
 * solution is synced in place (it is not hashed) and a review is deduped on
 * (question_id, run_label, reviewed_content_hash). Editing a STEM, an option or
 * a key changes content_hash: delete by source_file first, or the edit inserts
 * a second row.
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { uploadImage } from "../../src/lib/storage/images";
import { recordReviews, formatRecordResult } from "../../src/lib/reviews/service";
import type { ReviewInput } from "../../src/lib/reviews/record";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { CREATED_BY, DATA, DERIVED, EXAM_ID_KA_12, ORG_ID, SUBJECTS, hasScheme, subtopicCatalog } from "./config";
import { buildRows, filesFor, keyReviews, paperIssues, pyqNoteFor, sourceFileFor, type KaPaper, type Label } from "./lib";

/** Part A I prints 15 MCQs in every subject. */
const EXPECT_MCQ = 15;
/** The model that wrote the blind pass the reviews rest on. */
const DERIVED_MODEL = "claude-opus-5-5";
/** Exam 1 is sat in March, Exam 2 in April (2026: the scheme's own header; 2024 and 2025 Exam 1: KSEAB's time tables). */
const MONTH: Record<string, string> = { "1": "March", "2": "April" };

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
  const paper = readJson<KaPaper>(join(DATA, `${id}.questions.json`));
  const subject = SUBJECTS[paper.subject];
  const src = sourceFileFor(paper);
  const exam = id.split("-EX")[1];

  const errs = paperIssues(paper, subtopicCatalog(subject), "solved", { expectMcq: EXPECT_MCQ });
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
  const blind = readJson<{ answers: Record<string, Label | null> }>(join(DERIVED, `${id}.blind.json`));
  let reviews: ReturnType<typeof keyReviews> = [];
  if (hasScheme(id)) {
    const key = readJson<{ answers: Record<string, Label>; alsoAccepted?: Record<string, Label[]> }>(join(DERIVED, `${id}.key.json`));
    try {
      reviews = keyReviews(paper, blind.answers, key.answers, key.alsoAccepted ?? {}, filesFor(id).mp);
    } catch (e) {
      errs.push((e as Error).message);
    }
  }
  let rows: ReturnType<typeof buildRows> = [];
  try {
    rows = buildRows(paper, subject);
  } catch (e) {
    errs.push((e as Error).message);
  }
  const hashes = rows.map((r) => r.contentHash);
  if (new Set(hashes).size !== hashes.length) errs.push("two rows of this paper share a content_hash");

  console.log(`${id}  ${subject.subjectName}  source_file ${src}  note "${pyqNoteFor(paper)}"  month ${MONTH[exam] ?? "?"}`);
  console.log(`${rows.length} rows: ${rows.filter((r) => r.questionFormat === "mcq").length} mcq, ${rows.filter((r) => r.questionFormat === "subjective").length} written; figures ${figureRefs.join(", ") || "none"}`);
  console.log(
    hasScheme(id)
      ? `reviews: ${reviews.filter((r) => r.verdict === "confirmed").length} confirmed, ${reviews.filter((r) => r.verdict !== "confirmed").length} other`
      : "reviews: none (no scheme of evaluation; keyed from two blind passes)"
  );
  if (!MONTH[exam]) errs.push(`exam number "${exam}" has no month`);
  if (errs.length) {
    for (const e of errs.slice(0, 40)) console.log(`  - ${e}`);
    throw new Error(`${errs.length} error(s): nothing written`);
  }
  if (!apply) {
    console.log("[dry-run] ok; pass --apply to write.");
    return;
  }
  if (!EXAM_ID_KA_12) throw new Error("EXAM_ID_KA_12 is empty in config.ts: run seed-exam.ts --apply first");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // A re-commit must not silently take a published paper private.
  const { count: publicBefore } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_KA_12)
    .eq("source_file", src)
    .eq("visibility", "PUBLIC");
  if ((publicBefore ?? 0) > 0) throw new Error(`${publicBefore} row(s) of ${src} are PUBLIC already; this script only writes PRIVATE`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId: EXAM_ID_KA_12,
    filename: src,
    createdBy: CREATED_BY,
    rows,
    pyqYear: paper.year,
    pyqMonth: MONTH[exam],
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
      .eq("exam_id", EXAM_ID_KA_12)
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
      list.push({ id: row!.id, reason: `Karnataka II PUC ${paper.year} ${paper.paper} ${q.questionNumber}: ${q.grace!.slice(0, 160)} (scripts/kseab-puc)` });
      added++;
    }
    if (added) writeFileSync(FLAWED, JSON.stringify(list, null, 2) + "\n");
    console.log(`grace: ${added} question(s) added to ${FLAWED}`);
  }

  // One review per MCQ this paper owns (an absorbed row keeps its own paper's).
  const byRef = new Map(paper.questions.map((q, i) => [q.ref, mine.get(hashes[i])]));
  const inputs: ReviewInput[] = reviews
    .filter((r) => byRef.get(r.ref))
    .map((r) => ({
      questionId: byRef.get(r.ref)!.id,
      reviewedContentHash: byRef.get(r.ref)!.content_hash,
      method: "source_key_crosscheck",
      verdict: r.verdict,
      runLabel: `kseab-puc:${id}-scheme`,
      derivedModel: DERIVED_MODEL,
      source: "live",
      note: r.note,
    }));
  const rec = await recordReviews(client, inputs);
  console.log(formatRecordResult(rec, "reviews"));
  if (rec.error) problems.push(`reviews: ${rec.error}`);
  for (const r of rec.rejected) problems.push(`review rejected [${r.index}]: ${r.reason}`);

  const { count: stillPublic } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", EXAM_ID_KA_12)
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
