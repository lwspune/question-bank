/**
 * Commit one NEST paper into the bank: PRIVATE, question_kind='pyq', then each row's Hindi print
 * as a translation (put_question_translation, lang "hi", migration 0343).
 *
 *   npx tsx --env-file=.env.local <worktree>/scripts/nest/commit.ts 2026            # dry run
 *   npx tsx --env-file=.env.local <worktree>/scripts/nest/commit.ts 2026 --apply
 *   npx tsx --env-file=.env.local <worktree>/scripts/nest/commit.ts 2026 --resync   # committed: rewrite solutions, Hindi, pictures
 *
 * Reads data/<paper>.questions.json and refuses on any issue planNestPaper raises. The UCEED
 * commit path: rows through SSC CGL's parseCommitRows, every picture's bytes folded into
 * content_hash, every picture through the watermark gate. Option pictures are cut in PRINTED
 * order (figures.py) and mapped to the stored order here, so a shuffled paper keeps each picture
 * on its own option.
 *
 * Re-runnable: an unchanged row is skipped by the upsert, then solution, difficulty, pictures and
 * Hindi are re-synced. Refuses once any row of the paper is PUBLIC (--resync is the way then).
 * A question NEST printed no key for (2024 Chemistry and Mathematics) carries our solve as its
 * answer and is stamped derived_model (DERIVED_MODEL), so it never reads as NEST's key.
 *
 * Rollback: delete from questions where source_file = '<nestPaper(paper).sourceFile>'
 * (translations and options cascade).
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
import type { ParsedRowPayload } from "../../src/lib/upload/validate";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { parseCommitRows, type CommitRow } from "../ssc-cgl/rows";
import { toCommitRow, type PlannedRow } from "../uceed/lib";
import { solutionKeyIssue } from "../jee-adv/lib";
import { CREATED_BY, DATA, DERIVED_MODEL, EXAM_NAME, ORG_ID, figurePath } from "./config";
import { buildKey, derivedQuestions, hindiOf, nestPaper, planNestPaper, storedQuestion, type NestQuestion, type NestTranscription } from "./lib";

const LETTERS = ["A", "B", "C", "D"];
type Pictures = { stem: string | null; options: string[] | null };

async function main() {
  const paper = process.argv[2];
  if (!paper) throw new Error("usage: commit.ts <paper> [--apply] [--resync]");
  const apply = process.argv.includes("--apply");
  const resync = process.argv.includes("--resync");
  const meta = nestPaper(paper);
  const transcription = JSON.parse(readFileSync(join(DATA, `${paper}.questions.json`), "utf8")) as NestTranscription;
  const plan = planNestPaper(paper, transcription);
  const issues = [...plan.issues];
  const byN = new Map(transcription.questions.map((q) => [q.n, q]));

  // Each solution must reach the key's answer (in stored letters, after the shuffle).
  const key = buildKey(paper, transcription.questions);
  for (const r of plan.rows) {
    const k = key.answers.find((a) => a.n === r.n);
    const issue = k && r.solution ? solutionKeyIssue(r.solution, k) : null;
    if (issue) issues.push(issue);
  }

  const pictures = (n: number): Pictures => {
    const q = byN.get(n)!;
    const stored = storedQuestion(paper, q);
    return {
      stem: q.figure ? figurePath(paper, n) : null,
      options: q.optionFigures ? stored.printedOrder.map((p) => figurePath(paper, n, LETTERS[p])) : null,
    };
  };
  for (const r of plan.rows) {
    const q = byN.get(r.n)!;
    const p = pictures(r.n);
    for (const f of [p.stem, ...(p.options ?? [])]) {
      if (!f) continue;
      if (!existsSync(f)) {
        issues.push(`Q${r.n}: picture ${f} not found (run scripts/nest/figures.py ${paper})`);
        continue;
      }
      const wm = figureWatermarkIssue(`Q${r.n}`, await checkFigureFile(f), q.watermark);
      if (wm) issues.push(wm);
    }
  }

  const rows: CommitRow[] = plan.rows.map((r) => ({ ...toCommitRow(r, null), figures: pictures(r.n) }));
  const { parsed, errs } = issues.length ? { parsed: [], errs: [] } : parseCommitRows(rows);
  issues.push(...errs);
  const payload: ParsedRowPayload[] = parsed
    // a comprehension passage rides as the row's context (the shared rows builder has no field for it)
    .map((p) => ({ ...p, questionNumber: String(p.sourceRow), ...(byN.get(p.sourceRow)?.context ? { context: byN.get(p.sourceRow)!.context } : {}) }))
    .sort((a, b) => a.sourceRow - b.sourceRow);

  console.log(`${meta.sourceFile}: ${transcription.questions.length} transcribed -> ${payload.length} to commit`);
  const count = (f: string) => plan.rows.filter((r) => r.format === f).length;
  console.log(
    `  mcq ${count("mcq")} | msq ${count("msq")} | dropped ${plan.rows.filter((r) => "cancelledNote" in r && r.cancelledNote).length}` +
      ` | stem picture ${plan.rows.filter((r) => byN.get(r.n)!.figure).length} | option pictures ${plan.rows.filter((r) => byN.get(r.n)!.optionFigures).length}`,
  );
  const noticed = plan.rows.filter((r) => r.notice);
  console.log(`  note + grace in mocks: ${noticed.map((r) => `Q${r.n}`).join(", ") || "none"}`);
  console.log(`  with a passage: ${transcription.questions.filter((q) => q.context).map((q) => `Q${q.n}`).join(", ") || "none"}`);
  const derived = derivedQuestions(transcription.questions);
  console.log(`  no printed key, our solve (derived_model): ${derived.length ? `${derived.length} (Q${derived[0]}-Q${derived[derived.length - 1]})` : "none"}`);
  for (const q of transcription.questions) {
    if (hasMethodNote(q.solution)) issues.push(`Q${q.n}: solution holds a method note (0280)`);
    const hi = hindiOf(q);
    const fields: [string, string][] = [
      ["text", q.text],
      ["context", q.context ?? ""],
      ["solution", q.solution ?? ""],
      ...q.options.map((o): [string, string] => [`option ${o.label}`, o.text]),
      ...(hi ? [["Hindi", hi.text] as [string, string], ...hi.options.map((o): [string, string] => [`Hindi ${o.label}`, o.text])] : []),
    ];
    for (const [field, v] of fields) {
      if (normalizeNewlines(v) !== v) issues.push(`Q${q.n}: ${field} holds a literal backslash-n`);
      if (/[\u0000-\u0008\u000B-\u001F]/.test(v)) issues.push(`Q${q.n}: ${field} holds a control character`);
    }
  }
  console.log(`  Hindi: ${transcription.questions.filter((q) => hindiOf(q)).length} | none: ${transcription.questions.filter((q) => !hindiOf(q)).map((q) => `Q${q.n}`).join(", ") || "-"}`);
  if (new Set(payload.map((p) => p.contentHash)).size !== payload.length) issues.push("two rows share a content_hash; one would be silently dropped");
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply && !resync) return console.log("\nDRY RUN: pass --apply to write.");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", EXAM_NAME).maybeSingle();
  if (!exam) throw new Error(`exam "${EXAM_NAME}" missing: run seed.ts ${paper} --apply first`);
  const examId = exam.id as string;
  if (!resync) {
    const { count: live } = await client
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("exam_id", examId)
      .eq("source_file", meta.sourceFile)
      .eq("visibility", "PUBLIC");
    if ((live ?? 0) > 0) throw new Error(`${live} row(s) of ${meta.sourceFile} are PUBLIC; refusing to re-commit a live paper (use --resync)`);
    const res = await commitStaged(client, {
      orgId: ORG_ID,
      examId,
      filename: meta.sourceFile,
      createdBy: CREATED_BY,
      rows: payload,
      pyqYear: meta.year,
      pyqMonth: null,
      pyqNote: meta.session ? `Session ${meta.session}` : null,
      visibility: "PRIVATE",
      questionKind: "pyq",
    });
    console.log(`inserted ${res.inserted} | skipped ${res.skipped} | failed ${res.failed}`);
    for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
    if (res.failed) process.exit(1);
  }
  const ids = await syncRows(client, examId, meta.sourceFile, plan.rows, payload, pictures);
  await syncHindi(client, paper, transcription.questions, ids);
  recordGrace(meta.label, noticed, ids);
  await stampDerived(client, derived, ids);
}

/** Rows answered by our solve alone: derived_model says so wherever the answer is shown. */
async function stampDerived(client: SupabaseClient, derived: number[], ids: Map<number, string>) {
  const rowIds = derived.map((n) => ids.get(n)).filter((id): id is string => Boolean(id));
  if (rowIds.length !== derived.length) throw new Error(`derived stamp: ${derived.length - rowIds.length} question(s) have no row`);
  if (!rowIds.length) return;
  const { error, count } = await client
    .from("questions")
    .update({ derived_model: DERIVED_MODEL, derived_at: new Date().toISOString() }, { count: "exact" })
    .in("id", rowIds);
  if (error) throw new Error(`derived stamp failed: ${error.message}`);
  console.log(`stamped ${count} row(s) derived_model`);
}

/** Each row's Hindi print, in stored order, written (or rewritten) through the translation RPC. */
async function syncHindi(client: SupabaseClient<any, any, any>, paper: string, questions: NestQuestion[], ids: Map<number, string>) {
  let written = 0;
  const problems: string[] = [];
  for (const raw of questions) {
    const hi = hindiOf(storedQuestion(paper, raw));
    const id = ids.get(raw.n);
    if (!hi || !id) continue;
    const { data: opts, error } = await client.from("options").select("id, label").eq("question_id", id);
    if (error) throw new Error(`Q${raw.n}: option lookup failed: ${error.message}`);
    const byLabel = new Map((opts ?? []).map((o) => [o.label as string, o.id as string]));
    const { error: tErr } = await client.rpc("put_question_translation", {
      p_question_id: id,
      p_lang: "hi",
      p_text: normalizeNewlines(hi.text),
      p_context: hi.context ? normalizeNewlines(hi.context) : null,
      p_solution: null,
      p_options: hi.options.map((o) => ({ option_id: byLabel.get(o.label), text: normalizeNewlines(o.text) })),
    });
    if (tErr) problems.push(`Q${raw.n}: Hindi: ${tErr.message}`);
    else written++;
  }
  console.log(`Hindi: ${written} written`);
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

/** Re-sync solution + difficulty, and upload each missing picture, onto THIS paper's rows. */
async function syncRows(
  client: SupabaseClient<any, any, any>,
  examId: string,
  src: string,
  rows: PlannedRow[],
  payload: ParsedRowPayload[],
  pictures: (n: number) => Pictures,
): Promise<Map<number, string>> {
  const { data, error } = await client
    .from("questions")
    .select("id, content_hash, image_url, options(id, label, image_url)")
    .eq("exam_id", examId)
    .eq("source_file", src);
  if (error) throw new Error(`row lookup failed: ${error.message}`);
  const byHash = new Map((data ?? []).map((q) => [q.content_hash as string, q]));
  const put = (f: string) => uploadImage(client, ORG_ID, readFileSync(f), f.endsWith(".jpg") ? "image/jpeg" : "image/png");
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
    const pics = pictures(row.n);
    if (pics.stem && !q.image_url) {
      update.image_url = await put(pics.stem);
      uploaded++;
    }
    const { error: uErr } = await client.from("questions").update(update).eq("id", q.id);
    if (uErr) throw new Error(`Q${row.n}: sync failed: ${uErr.message}`);
    for (const [i, file] of (pics.options ?? []).entries()) {
      const opt = (q.options as { id: string; label: string; image_url: string | null }[]).find((o) => o.label === LETTERS[i]);
      if (!opt) throw new Error(`Q${row.n}: option ${LETTERS[i]} missing`);
      if (opt.image_url) continue;
      const { error: oErr } = await client.from("options").update({ image_url: await put(file) }).eq("id", opt.id);
      if (oErr) throw new Error(`Q${row.n} option ${LETTERS[i]} image_url: ${oErr.message}`);
      uploaded++;
    }
    synced++;
  }
  console.log(`synced ${synced} row(s); ${uploaded} picture(s) uploaded; ${(data ?? []).length} row(s) under "${src}"`);
  return ids;
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
