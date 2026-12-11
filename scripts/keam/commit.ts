/**
 * Commit one KEAM paper into the bank: PRIVATE, question_kind='pyq', five options per row.
 *
 *   npx tsx --env-file=.env.local <worktree>/scripts/keam/commit.ts 2025-e1            # dry run
 *   npx tsx --env-file=.env.local <worktree>/scripts/keam/commit.ts 2025-e1 --apply
 *   npx tsx --env-file=.env.local <worktree>/scripts/keam/commit.ts 2025-e1 --apply --resync
 *
 * Reads data/<paper>.questions.json + data/<paper>.key.json (keam.py key) and refuses on any
 * issue planKeamPaper raises, a method note, or a figure that fails the watermark gate. Rows are
 * built by keamPayload (the shared validator takes four options) and written by commitStaged.
 *
 * Re-runnable: an unchanged row is skipped by the upsert, then solution + difficulty are
 * re-synced and missing figures uploaded. Refuses once any row of the paper is PUBLIC unless
 * --resync (which rewrites solutions, figures and grace only). Rollback: delete from questions
 * where source_file = '<keamSitting(paper).sourceFile>'.
 *
 * The production settings come from the environment, never a file in this folder: a worktree
 * holds only .env.test.local (2026-11-18 incident).
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { uploadImage } from "../../src/lib/storage/images";
import { commitStaged } from "../../src/lib/upload/commit";
import type { ParsedRowPayload } from "../../src/lib/upload/validate";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { CREATED_BY, DATA, ORG_ID, figurePath } from "./config";
import { keamPayload, keamSitting, planKeamPaper, type KeamKey, type KeamQuestion, type KeamRow } from "./lib";

async function main() {
  const paper = process.argv[2];
  if (!paper) throw new Error("usage: commit.ts <paper> [--apply] [--resync]");
  const apply = process.argv.includes("--apply");
  const resync = process.argv.includes("--resync");
  const sitting = keamSitting(paper);
  const read = <T>(f: string): T => JSON.parse(readFileSync(join(DATA, f), "utf8"));
  const questions = read<{ questions: KeamQuestion[] }>(`${paper}.questions.json`).questions;
  const key = read<KeamKey>(`${paper}.key.json`);
  const plan = planKeamPaper(paper, questions, key);
  const issues = [...plan.issues];
  for (const q of questions) {
    if (hasMethodNote(q.solution)) issues.push(`Q${q.n}: solution holds a method note (0280)`);
    if ((q.solution ?? "").split("**Answer:").length > 2) issues.push(`Q${q.n}: solution states its answer twice`);
    for (const v of [q.text, q.solution ?? "", ...q.options.map((o) => o.text)]) {
      if (/[\u0000-\u0008\u000B-\u001F]/.test(v)) issues.push(`Q${q.n}: control character`);
    }
  }

  const fig = (r: KeamRow) => (r.figure ? figurePath(paper, r.n) : null);
  // A figure looked at and found clean (a light-blue table or graph) says so in its question.
  const declared = new Map(questions.map((q) => [q.n, (q as { watermark?: string }).watermark]));
  const payload: ParsedRowPayload[] = [];
  for (const r of plan.rows) {
    const f = fig(r);
    if (f && !existsSync(f)) {
      issues.push(`Q${r.n}: figure ${f} not found (run keam.py figures ${paper})`);
      continue;
    }
    if (f) {
      const wm = figureWatermarkIssue(`Q${r.n}`, await checkFigureFile(f), declared.get(r.n));
      if (wm) issues.push(wm);
    }
    payload.push(keamPayload(r, f ? readFileSync(f) : null));
  }

  console.log(`${sitting.sourceFile}: ${questions.length} transcribed -> ${payload.length} to commit`);
  console.log(`  cancelled ${plan.rows.filter((r) => r.answer === "CANCELLED").map((r) => `Q${r.n}`).join(", ") || "none"} | with figure ${plan.rows.filter((r) => r.figure).length}`);
  console.log(`  grace in mocks: ${plan.graced.map((g) => `Q${g.n}`).join(", ") || "none"}`);
  const hashes = new Set(payload.map((p) => p.contentHash));
  if (hashes.size !== payload.length) issues.push("two rows share a content_hash; one would be silently dropped");
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.slice(0, 60).join("\n  ")}`);
    process.exit(1);
  }
  if (!apply) return console.log("\nDRY RUN: pass --apply to write.");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", sitting.examName).maybeSingle();
  if (!exam) throw new Error(`exam "${sitting.examName}" missing: run seed.ts ${paper} --apply first`);
  const examId = exam.id as string;
  const { count: live } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", examId)
    .eq("source_file", sitting.sourceFile)
    .eq("visibility", "PUBLIC");
  if (!resync && (live ?? 0) > 0) throw new Error(`${live} row(s) of ${sitting.sourceFile} are PUBLIC; refusing to re-commit a live paper (--resync rewrites solutions only)`);

  if (!resync) {
    const res = await commitStaged(client, {
      orgId: ORG_ID,
      examId,
      filename: sitting.sourceFile,
      createdBy: CREATED_BY,
      rows: payload,
      pyqYear: sitting.year,
      pyqMonth: sitting.pyqMonth,
      pyqNote: sitting.pyqNote,
      visibility: "PRIVATE",
      questionKind: "pyq",
    });
    console.log(`inserted ${res.inserted} | skipped ${res.skipped} | failed ${res.failed}`);
    for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
    if (res.failed) process.exit(1);
  }
  const ids = await syncRows(client, examId, sitting.sourceFile, plan.rows, payload, fig);
  recordGrace(sitting.mockTitle, plan.graced, ids);
}

/** A cancelled or noticed question is grace in every mock: src/lib/mocks/flawed.json. Idempotent. */
function recordGrace(label: string, graced: { n: number; reason: string }[], ids: Map<number, string>) {
  const file = join(__dirname, "..", "..", "src", "lib", "mocks", "flawed.json"); // the worktree, not the checkout it runs from
  const list: { id: string; reason: string }[] = JSON.parse(readFileSync(file, "utf8"));
  const known = new Set(list.map((f) => f.id));
  let added = 0;
  for (const g of graced) {
    const id = ids.get(g.n);
    if (!id || known.has(id)) continue;
    list.push({ id, reason: `${label} Q${g.n}: ${g.reason}` });
    added++;
  }
  if (added) writeFileSync(file, JSON.stringify(list, null, 2) + "\n");
  console.log(`grace: ${added} question(s) added to src/lib/mocks/flawed.json`);
}

/** Re-sync solution + difficulty, and upload each missing figure, onto THIS paper's rows. */
async function syncRows(
  client: SupabaseClient<any, any, any>,
  examId: string,
  src: string,
  rows: KeamRow[],
  payload: ParsedRowPayload[],
  fig: (r: KeamRow) => string | null,
): Promise<Map<number, string>> {
  const { data, error } = await client.from("questions").select("id, content_hash, image_url").eq("exam_id", examId).eq("source_file", src);
  if (error) throw new Error(`row lookup failed: ${error.message}`);
  const byHash = new Map((data ?? []).map((q) => [q.content_hash as string, q]));
  const ids = new Map<number, string>();
  let synced = 0;
  let uploaded = 0;
  for (const p of payload) {
    const row = rows.find((r) => r.n === p.sourceRow)!;
    const q = byHash.get(p.contentHash);
    if (!q) {
      console.log(`  Q${row.n}: deduped into a row outside this paper; left as it is`);
      continue;
    }
    ids.set(row.n, q.id as string);
    const update: Record<string, string> = { solution: p.solution!, difficulty: p.difficulty };
    const f = fig(row);
    if (f && !q.image_url) {
      update.image_url = await uploadImage(client, ORG_ID, readFileSync(f), f.endsWith(".jpg") ? "image/jpeg" : "image/png");
      uploaded++;
    }
    const { error: uErr } = await client.from("questions").update(update).eq("id", q.id);
    if (uErr) throw new Error(`Q${row.n}: sync failed: ${uErr.message}`);
    synced++;
  }
  console.log(`synced ${synced} row(s); ${uploaded} figure(s) uploaded; ${(data ?? []).length} row(s) under "${src}"`);
  return ids;
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
