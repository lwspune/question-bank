/**
 * Commit one institute paper into the bank: PRIVATE, question_kind='pyq'.
 *
 *   npx tsx --env-file=.env.local <worktree>/scripts/inst/commit.ts isi/2024-uga            # dry run
 *   npx tsx --env-file=.env.local <worktree>/scripts/inst/commit.ts isi/2024-uga --apply
 *   npx tsx --env-file=.env.local <worktree>/scripts/inst/commit.ts isi/2024-uga --resync   # committed: rewrite solutions, difficulty, pictures
 *
 * Plans the paper exactly as check.ts does and refuses on any issue. Every figure goes through
 * the watermark gate and its bytes are folded into content_hash (lib.ts toPayload). A paper with
 * no key (config `derived`) is stamped derived_model on every row; a question with a notice is
 * grace in every mock (src/lib/mocks/flawed.json).
 *
 * Re-runnable: an unchanged row is skipped by the upsert, then solution, difficulty and pictures
 * are re-synced. Refuses once any row of the paper is PUBLIC (--resync is the way then).
 *
 * Rollback: delete from questions where source_file = '<paperCfg(id).sourceFile>' (options cascade).
 *
 * The production settings come from the environment, never a file in this folder: a worktree
 * holds only .env.test.local (2026-11-18 incident).
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { uploadImage } from "../../src/lib/storage/images";
import { commitStaged } from "../../src/lib/upload/commit";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { CHAPTERS, CREATED_BY, DERIVED_MODEL, EXAMS, ORG_ID, dataFile, figurePath, optionFigurePath, paperCfg, subjectOf } from "./config";
import { parseBlocks, planPaper, toPayload, type PlannedRow } from "./lib";

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("usage: commit.ts <exam>/<paper> [--apply] [--resync]");
  const apply = process.argv.includes("--apply");
  const resync = process.argv.includes("--resync");
  const p = paperCfg(id);
  const read = (ext: string) => (existsSync(dataFile(p, ext)) ? JSON.parse(readFileSync(dataFile(p, ext), "utf8")) : undefined);
  const parsed = parseBlocks(readFileSync(dataFile(p, "blocks.txt"), "utf8"));
  const plan = planPaper({ authority: EXAMS[p.exam].authority, subjectOf: subjectOf(p), chapters: CHAPTERS }, parsed, {
    key: read("key.json"),
    pass2: read("pass2.json"),
    adjudications: read("adjudication.json"),
  });
  const issues = [...plan.issues];

  // a box may say watermark "none": a blue drawing, looked at, that the light-blue rule misreads
  const boxes: Record<string, { watermark?: string }> = read("figures.json") ?? {};
  const figures = new Map<number, Buffer>();
  for (const r of plan.rows.filter((x) => x.figure)) {
    const f = figurePath(p, r.n);
    if (!existsSync(f)) {
      issues.push(`Q${r.n}: picture ${f} not found (run py -P -E scripts/inst/figures.py ${id})`);
      continue;
    }
    const wm = figureWatermarkIssue(`Q${r.n}`, await checkFigureFile(f), boxes[r.n]?.watermark);
    if (wm) issues.push(wm);
    figures.set(r.n, readFileSync(f));
  }
  // optfig: four option pictures, each through the same gate; their bytes join the hash too
  const optionPics = new Map<number, { label: string; path: string; bytes: Buffer }[]>();
  for (const r of plan.rows.filter((x) => x.optionFigures)) {
    const pics: { label: string; path: string; bytes: Buffer }[] = [];
    for (const o of r.options) {
      const f = optionFigurePath(p, r.n, o.label);
      if (!existsSync(f)) {
        issues.push(`Q${r.n}: option picture ${f} not found (add "options" to its figures.json entry)`);
        continue;
      }
      const wm = figureWatermarkIssue(`Q${r.n} option ${o.label}`, await checkFigureFile(f), boxes[r.n]?.watermark);
      if (wm) issues.push(wm);
      pics.push({ label: o.label, path: f, bytes: readFileSync(f) });
    }
    optionPics.set(r.n, pics);
  }
  for (const r of plan.rows) {
    if (hasMethodNote(r.solution)) issues.push(`Q${r.n}: solution holds a method note (0280)`);
    const fields: [string, string][] = [["text", r.text], ["context", r.context ?? ""], ["solution", r.solution], ...r.options.map((o): [string, string] => [`option ${o.label}`, o.text])];
    for (const [field, v] of fields) {
      if (normalizeNewlines(v) !== v) issues.push(`Q${r.n}: ${field} holds a literal backslash-n`);
      if (/[\u0000-\u0008\u000B-\u001F]/.test(v)) issues.push(`Q${r.n}: ${field} holds a control character`);
    }
  }
  const payload = plan.rows.map((r) =>
    toPayload(r, [...(figures.has(r.n) ? [figures.get(r.n)!] : []), ...(optionPics.get(r.n) ?? []).map((x) => x.bytes)]),
  );
  if (new Set(payload.map((x) => x.contentHash)).size !== payload.length) issues.push("two rows share a content_hash; one would be silently dropped");

  const graced = plan.rows.filter((r) => r.grace);
  console.log(`${p.sourceFile}: ${parsed.questions.length} transcribed -> ${payload.length} to commit`);
  console.log(
    `  mcq ${plan.rows.filter((r) => r.format === "mcq").length} | numeric ${plan.rows.filter((r) => r.format === "numeric").length} | written ${plan.rows.filter((r) => r.format === "subjective").length}` +
      ` | figures ${figures.size} | picture options ${optionPics.size} | grace ${graced.map((r) => `Q${r.n}`).join(", ") || "none"} | derived_model ${p.derived ? "all rows" : "none"}`,
  );
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply && !resync) return console.log("\nDRY RUN: pass --apply to write.");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  const examName = EXAMS[p.exam].examName;
  const { data: exam } = await client.from("exams").select("id").eq("name", examName).maybeSingle();
  if (!exam) throw new Error(`exam "${examName}" missing: run seed.ts ${id} --apply first`);
  const examId = exam.id as string;
  if (!resync) {
    const { count: live } = await client
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("exam_id", examId)
      .eq("source_file", p.sourceFile)
      .eq("visibility", "PUBLIC");
    if ((live ?? 0) > 0) throw new Error(`${live} row(s) of ${p.sourceFile} are PUBLIC; refusing to re-commit a live paper (use --resync)`);
    const res = await commitStaged(client, {
      orgId: ORG_ID,
      examId,
      filename: p.sourceFile,
      createdBy: CREATED_BY,
      rows: payload,
      pyqYear: p.year,
      pyqMonth: null,
      pyqNote: p.pyqNote,
      visibility: "PRIVATE",
      questionKind: "pyq",
    });
    console.log(`inserted ${res.inserted} | skipped ${res.skipped} | failed ${res.failed}`);
    for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
    if (res.failed) process.exit(1);
  }
  const ids = await syncRows(client, examId, p.sourceFile, plan.rows, payload, (n) => (figures.has(n) ? figurePath(p, n) : null));
  await syncOptionPictures(client, optionPics, ids);
  recordGrace(p.sourceFile, graced, ids);
  if (p.derived) await stampDerived(client, [...ids.values()]);
}

async function stampDerived(client: SupabaseClient, rowIds: string[]) {
  const { error, count } = await client
    .from("questions")
    .update({ derived_model: DERIVED_MODEL, derived_at: new Date().toISOString() }, { count: "exact" })
    .in("id", rowIds);
  if (error) throw new Error(`derived stamp failed: ${error.message}`);
  console.log(`stamped ${count} row(s) derived_model`);
}

/** A question with grace is grace in every mock: src/lib/mocks/flawed.json. Idempotent. */
function recordGrace(label: string, graced: PlannedRow[], ids: Map<number, string>) {
  const file = join(__dirname, "..", "..", "src", "lib", "mocks", "flawed.json"); // the worktree, not the checkout it runs from
  const list: { id: string; reason: string }[] = JSON.parse(readFileSync(file, "utf8"));
  const known = new Set(list.map((f) => f.id));
  let added = 0;
  for (const r of graced) {
    const id = ids.get(r.n);
    if (!id || known.has(id)) continue;
    const note = /^\*\*Note:\*\* (.+?)\n/.exec(r.solution)?.[1] ?? r.cancelledNote ?? "";
    list.push({ id, reason: `${label} Q${r.no}: ${note}` });
    added++;
  }
  if (added) writeFileSync(file, JSON.stringify(list, null, 2) + "\n");
  console.log(`grace: ${added} question(s) added to src/lib/mocks/flawed.json`);
}

/** Re-sync solution + difficulty, and upload a missing picture, onto THIS paper's rows. */
async function syncRows(
  client: SupabaseClient,
  examId: string,
  src: string,
  rows: PlannedRow[],
  payload: ReturnType<typeof toPayload>[],
  picture: (n: number) => string | null,
): Promise<Map<number, string>> {
  const { data, error } = await client.from("questions").select("id, content_hash, image_url").eq("exam_id", examId).eq("source_file", src);
  if (error) throw new Error(`row lookup failed: ${error.message}`);
  const byHash = new Map((data ?? []).map((q) => [q.content_hash as string, q]));
  const ids = new Map<number, string>();
  let synced = 0;
  let uploaded = 0;
  for (const x of payload) {
    const row = rows.find((r) => r.n === x.sourceRow)!;
    const q = byHash.get(x.contentHash);
    if (!q) {
      console.log(`  Q${row.n}: deduped into a row outside this paper; left as it is`);
      continue;
    }
    ids.set(row.n, q.id as string);
    const update: Record<string, string> = { solution: x.solution!, difficulty: x.difficulty };
    const f = picture(row.n);
    if (f && !q.image_url) {
      update.image_url = await uploadImage(client, ORG_ID, readFileSync(f), f.endsWith(".jpg") ? "image/jpeg" : "image/png");
      uploaded++;
    }
    const { error: uErr } = await client.from("questions").update(update).eq("id", q.id);
    if (uErr) throw new Error(`Q${row.n}: sync failed: ${uErr.message}`);
    synced++;
  }
  console.log(`synced ${synced} row(s); ${uploaded} picture(s) uploaded; ${(data ?? []).length} row(s) under "${src}"`);
  return ids;
}

/** Upload each picture option onto its option row, where that row has none yet. Idempotent. */
async function syncOptionPictures(
  client: SupabaseClient,
  pics: Map<number, { label: string; path: string; bytes: Buffer }[]>,
  ids: Map<number, string>,
) {
  let uploaded = 0;
  for (const [n, list] of pics) {
    const qid = ids.get(n);
    if (!qid) continue;
    const { data, error } = await client.from("options").select("id, label, image_url").eq("question_id", qid);
    if (error) throw new Error(`Q${n}: option lookup failed: ${error.message}`);
    for (const pic of list) {
      const row = (data ?? []).find((o) => o.label === pic.label);
      if (!row) throw new Error(`Q${n}: no option ${pic.label} row`);
      if (row.image_url) continue;
      const url = await uploadImage(client, ORG_ID, pic.bytes, "image/png");
      const { error: uErr } = await client.from("options").update({ image_url: url }).eq("id", row.id);
      if (uErr) throw new Error(`Q${n} option ${pic.label}: ${uErr.message}`);
      uploaded++;
    }
  }
  console.log(`${uploaded} option picture(s) uploaded`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
