/**
 * Commit one CUET UG paper (one subject, one sitting) as PRIVATE `pyq` rows,
 * with figures and, for 2025-2026, the Hindi print as a translation.
 *
 *   npx tsx <repo>/scripts/cuet/commit.ts <paper-id>            # dry run: every check, nothing written
 *   npx tsx <repo>/scripts/cuet/commit.ts <paper-id> --apply
 *
 * Run from the MAIN checkout: it reads .env.local from the working directory
 * (never copy .env.local into a worktree) and its data from beside this file.
 * Run seed.ts --subject=<slug> --apply first: commitStaged refuses an unknown
 * subject.
 *
 * Refuses on any transcription issue (cuetPaperIssues), any key issue, ids
 * spanning more than one sitting, anything assemblePaper raises (an unread
 * disagreement with NTA's key, a two-answer question kept on neither accepted
 * option), a missing crop or a flagged watermark, and a paper already PUBLIC.
 *
 * A row's `printNote` (the two printed languages differ) becomes a notice above
 * the solution. Solutions are English only: a Hindi reader falls back to the
 * English solution, so the notice reaches both. Graced questions go in
 * src/lib/mocks/flawed.json beside this file (the worktree, not the checkout it runs from). Rollback:
 * delete from questions where source_file = '<sourceFile(paper)>'.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { uploadImage } from "../../src/lib/storage/images";
import { commitStaged } from "../../src/lib/upload/commit";
import { contentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import type { ParsedRowPayload } from "../../src/lib/upload/validate";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { assemblePaper, type Adjudication, type AssembledRow, type DerivedEntry, type UgcPaper } from "../ugc-net/lib";
import { CREATED_BY, EXAM_NAME, ORG_ID, SUBJECTS, figureDir, hasHindi, paperById, pyqMonth, pyqNote, rowsIn, sourceFile } from "./config";
import { loadPaper, paperFile, paperKey, readJson } from "./io";
import { cuetPaperIssues, keySectionFor, withPrintNotes, type CuetRow } from "./lib";
import { taxonomyFor } from "./taxonomy";

const DIFF = { Easy: "EASY", Moderate: "MODERATE", Hard: "HARD" } as const;
const figureFile = (ref: string) => `q${ref.padStart(2, "0")}.png`;
async function main() {
  const id = process.argv.slice(2).find((a) => !a.startsWith("--"));
  if (!id) throw new Error("usage: commit.ts <paper-id> [--apply]");
  const p = paperById(id);
  const apply = process.argv.includes("--apply");
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

  const paper = loadPaper(p);
  if (!paper) throw new Error(`${id}: no transcription`);
  const hindi = hasHindi(p);
  const { key, sitting: sittingFor, omr, keyByNumber } = paperKey(p);
  const issues = cuetPaperIssues(paper, { taxonomy: taxonomyFor(p.subject), hindi, count: rowsIn(p), omr, keyByNumber });
  const ks = keySectionFor(key, paper.rows);
  issues.push(...ks.issues);
  const sittings = [...new Set(paper.rows.map((r) => JSON.stringify(sittingFor(r.qid) ?? null)))];
  if (sittings.length !== 1 || sittings[0] === "null") issues.push(`${id}: ids span ${sittings.length} sitting(s): ${sittings.join(" ")}`);
  const sitting = JSON.parse(sittings[0]) as { date: string; shift: number; subject: string } | null;

  const derived = readJson<{ answers: DerivedEntry[] }>(paperFile(p, "derived"));
  if (!derived) throw new Error(`${id}: no derivation`);
  const adj = readJson<{ adjudications: Adjudication[] }>(paperFile(p, "adjudication"));
  const ugc: UgcPaper = {
    shift: id,
    rows: paper.rows.map((r) => ({
      ref: r.ref, qid: r.qid, chapter: r.chapter, subtopic: r.subtopic, text: r.text, options: r.options,
      ...(r.context ? { context: r.context } : {}),
      ...(r.figure ? { figure: { file: r.figure.file, ...(r.figure.note ? { note: r.figure.note } : {}) } as UgcPaper["rows"][number]["figure"] } : {}),
    })),
  };
  const res = assemblePaper({ paper: ugc, keys: [ks.section], derived: derived.answers, adjudications: withPrintNotes(paper.rows, adj?.adjudications ?? []) });
  issues.push(...res.issues);
  const rows: AssembledRow[] = res.rows;
  if (rows.length !== paper.rows.length) issues.push(`${id}: ${paper.rows.length - rows.length} row(s) held or refused`);

  for (const r of rows) {
    if (!r.figure) continue;
    const path = join(figureDir(p), figureFile(r.ref));
    if (!existsSync(path)) {
      issues.push(`${id} Q${r.ref}: figure not cropped (python scripts/cuet/crop.py ${id})`);
      continue;
    }
    const wm = figureWatermarkIssue(`${id} Q${r.ref}`, await checkFigureFile(path), paper.rows.find((x) => x.ref === r.ref)?.figure?.watermark);
    if (wm) issues.push(wm);
  }

  const subject = SUBJECTS[p.subject].name;
  const payload: ParsedRowPayload[] = rows.map((r) => ({
    sourceRow: Number(r.ref),
    questionNumber: r.ref,
    subjectName: subject,
    chapterName: r.chapter,
    subtopicName: r.subtopic,
    text: r.text,
    ...(r.context ? { context: r.context } : {}),
    difficulty: DIFF[r.difficulty],
    solution: r.solution,
    questionFormat: "mcq",
    options: r.options.map((o) => ({ label: o.label, text: o.text, isCorrect: o.isCorrect })),
    contentHash: contentHash(r.text, r.options.map((o) => o.text), r.answer),
  }));
  if (new Set(payload.map((x) => x.contentHash)).size !== payload.length) issues.push("two rows share a content_hash; one would be silently dropped");

  const src = sourceFile(p);
  console.log(`${id}: ${payload.length} rows  source_file="${src}"`);
  if (sitting) console.log(`  sitting ${sitting.subject}: pyq ${pyqMonth(sitting)} ${p.year} "${pyqNote(sitting)}"`);
  console.log(`  figures: ${rows.filter((r) => r.figure).map((r) => `Q${r.ref}`).join(", ") || "none"}`);
  console.log(`  notices: ${rows.filter((r) => r.solution.startsWith("**Note:**")).map((r) => `Q${r.ref}`).join(", ") || "none"}`);
  console.log(`  grace in mocks: ${rows.filter((r) => r.grace).map((r) => `Q${r.ref}`).join(", ") || "none"}`);
  console.log(`  hindi: ${hindi ? `${paper.rows.filter((r) => r.hi).length} translation(s)` : "none (printed in English only)"}`);
  console.log(`  answers by slot: ${["A", "B", "C", "D"].map((l) => `${l} ${rows.filter((r) => r.answer === l).length}`).join(", ")}`);
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply) return console.log("\nDRY RUN: pass --apply to write.");

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", EXAM_NAME).maybeSingle();
  if (!exam) throw new Error(`exam "${EXAM_NAME}" missing: run seed.ts --subject=${p.subject} --apply first`);
  const examId = exam.id as string;
  const { count: live } = await client
    .from("questions").select("id", { count: "exact", head: true })
    .eq("exam_id", examId).eq("source_file", src).eq("visibility", "PUBLIC");
  if ((live ?? 0) > 0) throw new Error(`${live} row(s) of ${src} are PUBLIC; refusing to re-commit a live paper`);

  const out = await commitStaged(client, {
    orgId: ORG_ID, examId, filename: src, createdBy: CREATED_BY, rows: payload,
    pyqYear: p.year, pyqMonth: pyqMonth(sitting!), pyqNote: pyqNote(sitting!), visibility: "PRIVATE", questionKind: "pyq",
  });
  console.log(`inserted ${out.inserted} | skipped ${out.skipped} | failed ${out.failed}`);
  for (const e of out.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
  if (out.failed) process.exit(1);

  const ids = await sync(client, examId, src, p, rows, payload);
  if (hindi) await translate(client, paper.rows, ids);
  recordGrace(src, rows, ids);
}

/** Solution, difficulty and figure onto THIS paper's rows, by content_hash. */
async function sync(
  client: SupabaseClient, examId: string, src: string, p: ReturnType<typeof paperById>, rows: AssembledRow[], payload: ParsedRowPayload[]
): Promise<Map<string, string>> {
  const ids = new Map<string, string>();
  const { data, error } = await client.from("questions").select("id, content_hash, image_url").eq("exam_id", examId).eq("source_file", src);
  if (error) throw new Error(`row lookup failed: ${error.message}`);
  const byHash = new Map((data ?? []).map((q) => [q.content_hash as string, q]));
  let synced = 0;
  let uploaded = 0;
  for (const [i, r] of rows.entries()) {
    const q = byHash.get(payload[i].contentHash);
    if (!q) {
      console.log(`  Q${r.ref}: deduped into a row outside this paper; left as it is`);
      continue;
    }
    ids.set(r.ref, q.id as string);
    const update: Record<string, string> = { solution: payload[i].solution!, difficulty: payload[i].difficulty };
    if (r.figure && !q.image_url) {
      update.image_url = await uploadImage(client, ORG_ID, readFileSync(join(figureDir(p), figureFile(r.ref))), "image/png");
      uploaded++;
    }
    const { error: uErr } = await client.from("questions").update(update).eq("id", q.id);
    if (uErr) throw new Error(`Q${r.ref}: sync failed: ${uErr.message}`);
    synced++;
  }
  console.log(`synced ${synced} row(s); ${uploaded} picture(s) uploaded; ${(data ?? []).length} row(s) under "${src}"`);
  return ids;
}

/** The Hindi print as a translation of each row (the RPC upserts, so a re-run is safe). */
async function translate(client: SupabaseClient, paperRows: readonly CuetRow[], ids: Map<string, string>) {
  const qids = [...ids.values()];
  const { data, error } = await client.from("questions").select("id, options(id, label)").in("id", qids);
  if (error) throw new Error(`translation read-back failed: ${error.message}`);
  const byId = new Map((data ?? []).map((q) => [q.id as string, q.options as { id: string; label: string }[]]));
  const problems: string[] = [];
  let done = 0;
  for (const r of paperRows) {
    const qid = ids.get(r.ref);
    if (!qid || !r.hi) {
      problems.push(`Q${r.ref}: ${qid ? "no Hindi" : "no committed row"}`);
      continue;
    }
    const opts = [...(byId.get(qid) ?? [])].sort((a, b) => a.label.localeCompare(b.label));
    if (opts.length !== 4) {
      problems.push(`Q${r.ref}: ${opts.length} options in the bank`);
      continue;
    }
    const { error: tErr } = await client.rpc("put_question_translation", {
      p_question_id: qid,
      p_lang: "hi",
      p_text: normalizeNewlines(r.hi.text),
      p_context: r.hi.context ? normalizeNewlines(r.hi.context) : null,
      p_solution: null,
      p_options: opts.map((o, i) => ({ option_id: o.id, text: normalizeNewlines(r.hi!.options[i]) })),
    });
    if (tErr) problems.push(`Q${r.ref}: ${tErr.message}`);
    else done++;
  }
  console.log(`hindi: ${done} translation(s) written`);
  if (problems.length) throw new Error(`${problems.length} Hindi problem(s):\n  ${problems.join("\n  ")}`);
}

/** Grace in every mock (owner policy 2026-10-29): src/lib/mocks/flawed.json, the one list the builders read. */
function recordGrace(src: string, rows: AssembledRow[], ids: Map<string, string>) {
  const file = join(__dirname, "..", "..", "src", "lib", "mocks", "flawed.json");
  const list: { id: string; reason: string }[] = JSON.parse(readFileSync(file, "utf8"));
  const known = new Set(list.map((f) => f.id));
  let added = 0;
  for (const r of rows.filter((x) => x.grace)) {
    const qid = ids.get(r.ref);
    if (!qid || known.has(qid)) continue;
    list.push({ id: qid, reason: `${src} Q${r.ref}: ${r.solution.match(/^\*\*Note:\*\* ([^\n]+)/)?.[1]?.slice(0, 120) ?? "defective"} (scripts/cuet)` });
    added++;
  }
  if (added) writeFileSync(file, JSON.stringify(list, null, 2) + "\n");
  console.log(`grace: ${added} question(s) added to src/lib/mocks/flawed.json`);
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
