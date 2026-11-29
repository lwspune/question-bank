/**
 * Commit one CTET booklet into the bank: PRIVATE, question_kind 'pyq', via
 * commitStaged (dedup / taxonomy / content_hash) plus an upload_jobs row, then
 * the Hindi of every bilingual question as a translation, the figure, and the
 * grace list for mocks.
 *
 *   cd <main checkout>
 *   npx tsx ../qb-ctet/scripts/ctet/commit.ts 2026-02-p1-07feb          # dry run
 *   npx tsx ../qb-ctet/scripts/ctet/commit.ts 2026-02-p1-07feb --apply
 *
 * RUN IT FROM THE MAIN CHECKOUT: it reads .env.local from the working folder,
 * and a worktree must never hold one (the 2026-11-18 incident). It writes
 * flawed.json beside ITSELF, in the checkout the script lives in.
 *
 * Reads  data/<id>.merged.json       the transcription (merge.ts)
 *        data/<id>.answers.json      CBSE's letter + the working (keycheck.ts)
 *        data/<id>.notices-hi.json   a Hindi section's notices in Hindi
 *        figures/<id>/<section>-<n>.png
 *
 * Row layout and languages: commit-lib.ts. Rollback is by `source_file`
 * (CTET_<id>.pdf): one DELETE removes exactly this booklet.
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { validateRow } from "../../src/lib/upload/validate";
import { uploadImage } from "../../src/lib/storage/images";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import {
  CREATED_BY,
  EXAM_IDS,
  EXAM_NAMES,
  LANE,
  ORG_ID,
  dataPath,
  expectedSections,
  figureDir,
  pyqMonthFor,
  pyqNoteFor,
  pyqYearFor,
  requireBooklet,
  sourceFileFor,
} from "./config";
import { buildCtetRows, type CtetAnswer, type CtetQuestion, type HindiNotices } from "./commit-lib";

const nl = (s: string) => normalizeNewlines(s);
const FLAWED = join(LANE, "..", "..", "src", "lib", "mocks", "flawed.json");

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const args = process.argv.slice(2);
  const b = requireBooklet(args.find((a) => !a.startsWith("--")));
  const apply = args.includes("--apply");
  const examId = EXAM_IDS[b.paper];
  const sourceFile = sourceFileFor(b);

  const questions: CtetQuestion[] = JSON.parse(readFileSync(dataPath(b.id, "merged"), "utf8")).questions;
  const answers: CtetAnswer[] = JSON.parse(readFileSync(dataPath(b.id, "answers"), "utf8")).answers;
  const noticeFile = dataPath(b.id, "notices-hi");
  const hindiNotices: HindiNotices = existsSync(noticeFile) ? JSON.parse(readFileSync(noticeFile, "utf8")) : {};

  const built = buildCtetRows(b.paper, questions, answers, hindiNotices);
  const errs = [...built.errors];
  for (const r of built.rows) {
    r.question = nl(r.question);
    if (r.context) r.context = nl(r.context);
    if (r.solution) r.solution = nl(r.solution);
    if (hasMethodNote(r.solution)) errs.push(`row ${r.sourceRow}: solution carries a method note`);
  }

  const expected = Object.values(expectedSections(b.paper)).reduce((s, [lo, hi]) => s + hi - lo + 1, 0);
  if (built.rows.length !== expected) errs.push(`${built.rows.length} rows built, the booklet prints ${expected}`);

  // The SAME validator the Excel upload uses, so this lane cannot write a row
  // shape the normal ingest would have refused.
  const parsed = [];
  for (const r of built.rows) {
    const v = validateRow(r);
    if (v.errors.length) errs.push(`row ${r.sourceRow} (${built.keys[r.sourceRow - 1]}): ${v.errors.join("; ")}`);
    else parsed.push(v.parsed!);
  }

  for (const f of built.figures) {
    const path = join(figureDir(b.id), f.file);
    if (!existsSync(path)) {
      errs.push(`${f.key}: figure not cropped (${path})`);
      continue;
    }
    const wm = figureWatermarkIssue(f.key, await checkFigureFile(path), undefined);
    if (wm) errs.push(wm);
  }

  console.log(`${b.id}  ${EXAM_NAMES[b.paper]}  "${pyqNoteFor(b)}"  source_file ${sourceFile}`);
  console.log(
    `${built.rows.length} rows, ${built.translations.length} Hindi translations, ` +
      `${built.grace.length} grace, ${built.figures.length} figure(s), ${Object.keys(hindiNotices).length} Hindi notice(s)`
  );
  if (errs.length) {
    console.log(`VALIDATION: ${errs.length} error(s)`);
    for (const e of errs.slice(0, 40)) console.log(`  - ${e}`);
  } else console.log(`VALIDATION: ok`);

  if (!apply) {
    console.log("[dry run] pass --apply to write. Nothing inserted.");
    return;
  }
  if (errs.length) throw new Error("refusing to commit with validation errors: fix the source first.");
  if (!examId) throw new Error(`EXAM_IDS[${b.paper}] is empty in config.ts: run seed-exam.ts --apply first`);

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  const { data: existingJob } = await client
    .from("upload_jobs")
    .select("id")
    .eq("org_id", ORG_ID)
    .eq("filename", sourceFile)
    .limit(1)
    .maybeSingle();
  let jobId = existingJob?.id as string | undefined;
  if (!jobId) {
    const { data: job, error } = await client
      .from("upload_jobs")
      .insert({ org_id: ORG_ID, filename: sourceFile, created_by: CREATED_BY, status: "PROCESSING", total_rows: parsed.length })
      .select("id")
      .single();
    if (error) throw new Error(`upload_jobs insert failed: ${error.message}`);
    jobId = job.id;
  }

  // Was this booklet already live before this run? Counted BEFORE inserting:
  // afterwards it would see its own fresh rows.
  const { count: publicBefore } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", examId)
    .eq("source_file", sourceFile)
    .eq("visibility", "PUBLIC");
  if ((publicBefore ?? 0) > 0 && !args.includes("--allow-unpublish")) {
    throw new Error(`${publicBefore} row(s) of ${sourceFile} are PUBLIC; this run would set them PRIVATE. Pass --allow-unpublish to mean it.`);
  }

  const result = await commitStaged(client, {
    orgId: ORG_ID,
    examId,
    filename: sourceFile,
    createdBy: CREATED_BY,
    rows: parsed,
    uploadJobId: jobId,
    pyqYear: pyqYearFor(b),
    pyqMonth: pyqMonthFor(b),
    pyqNote: pyqNoteFor(b),
    visibility: "PRIVATE", // at insert, so an interrupted run never leaves rows public
  });
  console.log(`commit: inserted=${result.inserted} skipped=${result.skipped} failed=${result.failed}`);
  for (const e of result.errors) console.log(`  err row ${e.sourceRow}: ${e.message}`);
  if (result.skipped > 0) {
    console.log(`!! ${result.skipped} row(s) SKIPPED as duplicates: a question this booklet shares with one already in the bank. Investigate before a mock is built.`);
  }

  const { data: rows, error: rErr } = await client
    .from("questions")
    .select("id, source_row, solution, image_url, options(id, label)")
    .eq("exam_id", examId)
    .eq("source_file", sourceFile);
  if (rErr) throw new Error(`read-back failed: ${rErr.message}`);
  const bySourceRow = new Map((rows ?? []).map((r) => [Number(r.source_row), r]));

  // Solutions in place: commitStaged skips a row whose hash exists, so a re-run
  // after a ruling changed would leave the stored text stale. Not in the hash.
  let synced = 0;
  for (const r of built.rows) {
    const row = bySourceRow.get(r.sourceRow);
    if (!row || row.solution === r.solution) continue;
    const { error } = await client.from("questions").update({ solution: r.solution }).eq("id", row.id);
    if (error) throw new Error(`row ${r.sourceRow}: solution sync failed: ${error.message}`);
    synced++;
  }
  console.log(`solutions: ${synced} updated in place`);

  const problems: string[] = [];
  let translated = 0;
  for (const t of built.translations) {
    const row = bySourceRow.get(t.sourceRow);
    if (!row) {
      problems.push(`row ${t.sourceRow}: no committed row`);
      continue;
    }
    const opts = [...(row.options as { id: string; label: string }[])].sort((x, y) => x.label.localeCompare(y.label));
    if (opts.length !== 4) {
      problems.push(`row ${t.sourceRow}: ${opts.length} options in the bank`);
      continue;
    }
    const { error } = await client.rpc("put_question_translation", {
      p_question_id: row.id,
      p_lang: "hi",
      p_text: nl(t.stem),
      p_context: t.context ? nl(t.context) : null,
      p_solution: t.solution,
      p_options: opts.map((o, i) => ({ option_id: o.id, text: nl(t.options[i]) })),
    });
    if (error) problems.push(`row ${t.sourceRow}: ${error.message}`);
    else translated++;
  }
  console.log(`hindi: ${translated} translated`);
  if (problems.length) {
    for (const p of problems) console.log(`  !! ${p}`);
    throw new Error(`${problems.length} translation problem(s)`);
  }

  for (const f of built.figures) {
    const row = bySourceRow.get(f.sourceRow);
    if (!row || row.image_url) continue;
    const url = await uploadImage(client, ORG_ID, readFileSync(join(figureDir(b.id), f.file)), "image/png");
    const { error } = await client.from("questions").update({ image_url: url }).eq("id", row.id);
    if (error) throw new Error(`${f.key}: image_url update failed: ${error.message}`);
    console.log(`figure: ${f.key} uploaded`);
  }

  // Grace in every mock: src/lib/mocks/flawed.json is the one list the builders read.
  if (built.grace.length) {
    const list: { id: string; reason: string }[] = JSON.parse(readFileSync(FLAWED, "utf8"));
    const known = new Set(list.map((x) => x.id));
    let added = 0;
    for (const g of built.grace) {
      const row = bySourceRow.get(g.sourceRow);
      if (!row || known.has(row.id)) continue;
      list.push({ id: row.id, reason: `CTET ${b.id} ${g.key}: ${g.notice.slice(0, 160)} (scripts/ctet)` });
      added++;
    }
    if (added) writeFileSync(FLAWED, JSON.stringify(list, null, 2) + "\n");
    console.log(`grace: ${added} added to ${FLAWED}`);
  }

  const linked = rows?.length ?? 0;
  await client
    .from("upload_jobs")
    .update({ status: "COMPLETED", total_rows: linked, inserted: result.inserted, skipped: result.skipped, finished_at: new Date().toISOString() })
    .eq("id", jobId);
  console.log(`done. ${linked} rows linked to job ${jobId}.`);
  if (linked !== expected) console.log(`!! expected ${expected} rows, found ${linked}.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
