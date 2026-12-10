/**
 * Commit one WBJEE paper into the bank: PRIVATE, question_kind='pyq', then each row's Bengali
 * print as a translation (put_question_translation, migration 0343).
 *
 *   npx tsx --env-file=.env.local <worktree>/scripts/wbjee/commit.ts 2024-maths            # dry run
 *   npx tsx --env-file=.env.local <worktree>/scripts/wbjee/commit.ts 2024-maths --apply
 *
 * Reads data/<paper>.questions.json + data/<paper>.key.json (buildkey.ts) and refuses on any
 * issue planWbPaper raises. The UCEED commit path: MCQ and MSQ rows through SSC CGL's
 * parseCommitRows (figure bytes folded into content_hash). Every figure passes the watermark gate.
 *
 * Re-runnable: an unchanged row is skipped by the upsert, then solution + difficulty and the
 * Bengali are re-synced, so a fix to either is a re-run. Refuses once any row of the paper is
 * PUBLIC. Rollback: delete from questions where source_file = '<wbSitting(paper).sourceFile>'
 * (translations cascade).
 *
 * The production settings come from the environment, never a file in this folder: a worktree
 * holds only .env.test.local (2026-11-18 incident).
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseRichSegments } from "../../src/components/math/parseLatex";
import { parseTableBlocks } from "../../src/components/math/parseTableBlocks";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { uploadImage } from "../../src/lib/storage/images";
import { commitStaged } from "../../src/lib/upload/commit";
import type { ParsedRowPayload } from "../../src/lib/upload/validate";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { parseCommitRows } from "../ssc-cgl/rows";
import { toCommitRow, type PlannedRow, type UceedKey } from "../uceed/lib";
import { solutionKeyIssue } from "../jee-adv/lib";
import { CREATED_BY, DATA, EXAM_NAME, ORG_ID, figurePath } from "./config";
import { bengaliOf, planWbPaper, wbSitting, type WbPaper, type WbQuestion } from "./lib";

/** The words that will render italic or bold, outside code: listed for a person to confirm. */
function emphasis(text: string): string[] {
  return parseTableBlocks(text)
    .flatMap((b) => (b.kind === "text" ? [b.text] : b.kind === "table" ? [...b.headers, ...b.rows.flat()] : []))
    .flatMap((t) => parseRichSegments(t))
    .filter((seg) => seg.type === "text" && (seg.bold || seg.italic))
    .map((seg) => `${seg.bold ? "b" : "i"}:${seg.content.trim().slice(0, 30)}`);
}

async function main() {
  const paper = process.argv[2];
  if (!paper) throw new Error("usage: commit.ts <paper> [--apply] [--resync]");
  const apply = process.argv.includes("--apply");
  // --resync: the paper is already committed (live or not); rewrite each row's solution, Bengali, grace and
  // difficulty, and upload a figure it lacks, without re-inserting anything.
  const resync = process.argv.includes("--resync");
  const sitting = wbSitting(paper);
  const read = <T>(f: string): T => JSON.parse(readFileSync(join(DATA, f), "utf8"));
  const transcription = read<WbPaper>(`${paper}.questions.json`);
  const key = read<UceedKey>(`${paper}.key.json`);
  const plan = planWbPaper(paper, transcription, key);
  const issues = [...plan.issues];
  // Each blind-derived solution must reach the key's answer (a swapped key cell shows up here).
  const keyByN = new Map(key.answers.map((a) => [a.n, a]));
  for (const q of transcription.questions) {
    const k = keyByN.get(q.n);
    const issue = k ? solutionKeyIssue(q.solution ?? "", k) : null;
    if (issue) issues.push(issue);
  }

  const fig = (r: PlannedRow) => (r.figure ? figurePath(paper, r.n) : null);
  for (const r of plan.rows) {
    const f = fig(r);
    if (!f) continue;
    if (!existsSync(f)) {
      issues.push(`Q${r.n}: figure ${f} not found (run scripts/wbjee/figures.py ${paper})`);
      continue;
    }
    const declared = transcription.questions.find((q) => q.n === r.n)?.watermark;
    const wm = figureWatermarkIssue(`Q${r.n}`, await checkFigureFile(f), declared);
    if (wm) issues.push(wm);
  }

  const { parsed, errs } = parseCommitRows(plan.rows.map((r) => toCommitRow(r, fig(r))));
  issues.push(...errs);
  const payload: ParsedRowPayload[] = parsed
    .map((p) => ({ ...p, questionNumber: String(p.sourceRow) }))
    .sort((a, b) => a.sourceRow - b.sourceRow);

  console.log(`${sitting.sourceFile}: ${transcription.questions.length} transcribed -> ${payload.length} to commit`);
  const count = (f: string) => plan.rows.filter((r) => r.format === f).length;
  console.log(`  mcq ${count("mcq")} | msq ${count("msq")} | withdrawn ${plan.rows.filter((r) => "cancelledNote" in r && r.cancelledNote).length} | with figure ${plan.rows.filter((r) => r.figure).length}`);
  const noticed = plan.rows.filter((r) => r.notice);
  console.log(`  note + grace in mocks: ${noticed.map((r) => `Q${r.n}`).join(", ") || "none"}`);
  const marked = transcription.questions
    .map((q) => ({ n: q.n, words: [q.text, q.solution ?? "", ...q.options.map((o) => o.text)].flatMap(emphasis) }))
    .filter((m) => m.words.length);
  console.log(`  review: renders bold (b) / italic (i): ${marked.map((m) => `Q${m.n} [${m.words.join(" | ")}]`).join("; ") || "none"}`);
  // Migration 0280's CHECK refuses a solution that opens a method note; catch it in the dry run.
  for (const q of transcription.questions) {
    if (hasMethodNote(q.solution)) issues.push(`Q${q.n}: solution holds a method note (0280)`);
  }
  // One closing answer line per solution (a draft that already ended with one got a second).
  for (const q of transcription.questions) {
    if ((q.solution ?? "").split("**Answer:").length > 2) issues.push(`Q${q.n}: solution states its answer twice`);
  }
  // A literal backslash-n would be refused by commitStaged at --apply; catch it in the dry run.
  for (const q of transcription.questions) {
    for (const [field, v] of [["text", q.text], ["solution", q.solution ?? ""], ...q.options.map((o) => [`option ${o.label}`, o.text])]) {
      if (normalizeNewlines(v) !== v) issues.push(`Q${q.n}: ${field} holds a literal backslash-n`);
      // A control character: a tab, or a backslash escape eaten on the way in (alpha read as BEL + lpha).
      if (/[\u0000-\u0008\u000B-\u001F]/.test(v)) issues.push(`Q${q.n}: ${field} holds a control character`);
    }
  }
  for (const q of transcription.questions) {
    const bn = bengaliOf(q);
    for (const v of bn ? [bn.text, ...bn.options.map((o) => o.text)] : []) {
      if (normalizeNewlines(v) !== v) issues.push(`Q${q.n}: Bengali holds a literal backslash-n`);
      if (/[\u0000-\u0008\u000B-\u001F]/.test(v)) issues.push(`Q${q.n}: Bengali holds a control character`);
    }
  }
  console.log(`  Bengali: ${transcription.questions.filter((q) => q.bn).length} | none: ${transcription.questions.filter((q) => !q.bn).map((q) => `Q${q.n}`).join(", ") || "-"}`);
  const hashes = new Set(payload.map((p) => p.contentHash));
  if (hashes.size !== payload.length) issues.push("two rows share a content_hash; one would be silently dropped");
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply) return console.log("\nDRY RUN: pass --apply to write.");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", EXAM_NAME).maybeSingle();
  if (!exam) throw new Error(`exam "${EXAM_NAME}" missing: run seed.ts ${paper} --apply first`);
  const examId = exam.id as string;
  const { count: live } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", examId)
    .eq("source_file", sitting.sourceFile)
    .eq("visibility", "PUBLIC");
  if (resync) {
    // Bengali + grace are idempotent, so a run cut short after the insert finishes here.
    const ids = await syncRows(client, examId, sitting.sourceFile, plan.rows, payload, fig);
    await syncBengali(client, transcription.questions, ids);
    recordGrace(sitting.mockTitle, noticed, ids);
    return;
  }
  if ((live ?? 0) > 0) throw new Error(`${live} row(s) of ${sitting.sourceFile} are PUBLIC; refusing to re-commit a live paper (--resync rewrites solutions only)`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId,
    filename: sitting.sourceFile,
    createdBy: CREATED_BY,
    rows: payload,
    pyqYear: sitting.year,
    pyqMonth: null,
    pyqNote: null,
    visibility: "PRIVATE",
    questionKind: "pyq",
  });
  console.log(`inserted ${res.inserted} | skipped ${res.skipped} | failed ${res.failed}`);
  for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
  if (res.failed) process.exit(1);

  const ids = await syncRows(client, examId, sitting.sourceFile, plan.rows, payload, fig);
  await syncBengali(client, transcription.questions, ids);
  recordGrace(sitting.mockTitle, noticed, ids);
}

/** Each row's Bengali print, written (or rewritten) through the translation RPC. */
async function syncBengali(client: SupabaseClient<any, any, any>, questions: WbQuestion[], ids: Map<number, string>) {
  let written = 0;
  const problems: string[] = [];
  for (const q of questions) {
    const bn = bengaliOf(q);
    const id = ids.get(q.n);
    if (!bn || !id) continue;
    const { data: opts, error } = await client.from("options").select("id, label").eq("question_id", id);
    if (error) throw new Error(`Q${q.n}: option lookup failed: ${error.message}`);
    const byLabel = new Map((opts ?? []).map((o) => [o.label as string, o.id as string]));
    const { error: tErr } = await client.rpc("put_question_translation", {
      p_question_id: id,
      p_lang: "bn",
      p_text: normalizeNewlines(bn.text),
      p_context: null,
      p_solution: null,
      p_options: bn.options.map((o) => ({ option_id: byLabel.get(o.label), text: normalizeNewlines(o.text) })),
    });
    if (tErr) problems.push(`Q${q.n}: Bengali: ${tErr.message}`);
    else written++;
  }
  console.log(`Bengali: ${written} written`);
  if (problems.length) throw new Error(problems.join("; "));
}

/** A question with a notice is grace in every mock: src/lib/mocks/flawed.json. Idempotent. */
function recordGrace(label: string, noticed: PlannedRow[], ids: Map<number, string>) {
  const file = join(__dirname, "..", "..", "src", "lib", "mocks", "flawed.json"); // the worktree, not the checkout it runs from
  const list: { id: string; reason: string }[] = JSON.parse(readFileSync(file, "utf8"));
  const known = new Set(list.map((f) => f.id));
  let added = 0;
  for (const r of noticed) {
    const id = ids.get(r.n);
    if (!id || known.has(id)) continue;
    list.push({ id, reason: `${label} Q${r.n}: ${r.notice}` });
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
  rows: PlannedRow[],
  payload: ParsedRowPayload[],
  fig: (r: PlannedRow) => string | null,
): Promise<Map<number, string>> {
  const { data, error } = await client
    .from("questions")
    .select("id, content_hash, image_url")
    .eq("exam_id", examId)
    .eq("source_file", src);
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
