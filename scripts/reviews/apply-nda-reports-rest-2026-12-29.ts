/**
 * Settle the other 69 open NDA reports, and restore NDA 1 2018 GAT Q33 (owner, 2026-12-29).
 *
 *   npx tsx ../<worktree>/scripts/reviews/apply-nda-reports-rest-2026-12-29.ts            # dry run
 *   npx tsx .../apply-nda-reports-rest-2026-12-29.ts --apply --backup=<file.json>
 *
 * Run from the MAIN checkout (reads .env.local from the working folder). Rulings are in
 * nda-reports-rest-2026-12-29.data.ts. Rows are fixed in place (id kept), no key letter changes
 * except on Q33 (a defective item, grace in mocks). Every check runs before the first write and
 * the old rows go to the backup file.
 *
 * AFTER --apply: regrace-flawed.ts --only=nda-2018-apr-gat, then regrade-attempt.ts for it.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { contentHash } from "../../src/lib/upload/hash";
import { solutionProblems } from "../lib/solutionText";
import { FIXES, KEEPS, MOVES, Q33, SET_CONTEXT } from "./nda-reports-rest-2026-12-29.data";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const BACKUP = process.argv.find((a) => a.startsWith("--backup="))?.slice("--backup=".length);
const RESOLVER = "28528215-c968-40bf-abac-acdc19cc306f"; // the superadmin who approved this run
const RUN = "nda-reports-rest-2026-12-29";
const EXPECTED = 69;
const COLS = "id, org_id, exam_id, text, context, solution, hint, content_hash, subtopic_id, source_file, question_number, image_url, solution_visual, cancelled_note, options(id, label, text, is_correct)";

type Opt = { id: string; label: string; text: string; is_correct: boolean };
type Row = {
  id: string; org_id: string; exam_id: string; text: string; context: string | null; solution: string | null; hint: string | null; content_hash: string;
  subtopic_id: string | null; source_file: string; question_number: string | null; image_url: string | null; solution_visual: unknown; cancelled_note: string | null; options: Opt[];
};
type Plan = { row: Row; text: string; opts: Opt[]; solution: string; hint: string | null; hash: string; hindi?: string; verdict: string; note: string };

const problems: string[] = [];
const bad = (id: string, msg: string) => problems.push(`${id}: ${msg}`);
const short = (id: string) => id.slice(0, 8);

async function main() {
  if (APPLY && !BACKUP) throw new Error("--apply needs --backup=<file.json>");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const ok = async <T>(q: PromiseLike<{ data: unknown; error: { message: string } | null }>, what: string): Promise<T> => {
    const { data, error } = await q;
    if (error) throw new Error(`${what}: ${error.message}`);
    return data as T;
  };

  const reports = await ok<{ id: string; questions: Row }[]>(
    db.from("question_reports").select(`id, questions!inner(${COLS}, exams!inner(name))`).eq("status", "open").eq("questions.exams.name", "NDA"), "reports");
  const byShort = new Map(reports.map((r) => [short(r.questions.id), r]));
  if (reports.length !== EXPECTED || byShort.size !== EXPECTED) bad("reports", `${reports.length} open, ${byShort.size} questions, reviewed ${EXPECTED}`);
  const ruled = [...Object.keys(FIXES), ...Object.keys(KEEPS), SET_CONTEXT.reported, ...MOVES.ids.filter((i) => !MOVES.unreported.includes(i))];
  if (new Set(ruled).size !== ruled.length) bad("rulings", "an id is ruled twice");
  for (const id of ruled) if (!byShort.has(id)) bad(id, "ruled but has no open report");
  for (const id of byShort.keys()) if (!ruled.includes(id)) bad(id, "open report with no ruling");

  const q33 = (await ok<Row[]>(db.from("questions").select(COLS).eq("id", Q33.id), "Q33"))[0];
  if (q33.content_hash !== Q33.hash) bad("Q33", "row changed since it was read");
  const setRows = await ok<Row[]>(db.from("questions").select(COLS).eq("set_id", SET_CONTEXT.setId), "set");
  if (setRows.length !== SET_CONTEXT.rows || setRows.some((r) => !r.context?.includes(SET_CONTEXT.from))) bad("set", `${setRows.length} rows, or other directions`);
  const paper = await ok<Row[]>(db.from("questions").select(COLS).eq("source_file", "NDA2_GAT_2018_PYQ.xlsx").eq("subtopic_id", MOVES.from), "moves");
  const moves = paper.filter((r) => MOVES.ids.includes(short(r.id)));
  if (moves.length !== MOVES.ids.length) bad("moves", `${moves.length} rows found`);

  const hindi = new Map((await ok<{ question_id: string; solution: string | null }[]>(
    db.from("question_translations").select("question_id, solution").in("question_id", [...reports.map((r) => r.questions.id), Q33.id]), "translations")).map((t) => [t.question_id, t.solution]));

  const plans: Plan[] = [];
  const plan = async (id: string, row: Row, fix: { text?: string; textEdits?: [string, string][]; options?: Record<string, string>; solution?: string; hint?: string; hindi?: string; verdict: string; note: string }, newKey?: string) => {
    const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label)).map((o) => ({ ...o }));
    const old = opts.filter((o) => o.is_correct).map((o) => o.label);
    if (old.length !== 1) return bad(id, `key [${old}]`);
    if (row.image_url || row.solution_visual || row.cancelled_note) bad(id, "has a figure, an animation or a cancelled note");
    if (contentHash(row.text, opts.map((o) => o.text), old[0]) !== row.content_hash) bad(id, "hash does not reproduce");
    let text = fix.text ?? row.text;
    for (const [find, to] of fix.textEdits ?? []) {
      if (text.split(find).length !== 2) bad(id, `"${find}" occurs ${text.split(find).length - 1} times`);
      text = text.replace(find, () => to);
    }
    for (const [label, t] of Object.entries(fix.options ?? {})) opts.find((o) => o.label === label)!.text = t;
    if (new Set(opts.map((o) => o.text.trim().toLowerCase())).size !== 4) bad(id, "options are not four different texts");
    const key = newKey ?? old[0];
    opts.forEach((o) => (o.is_correct = o.label === key));
    const solution = fix.solution ?? row.solution ?? "";
    const named = solution.match(/Matches option ([A-D])/)?.[1];
    if (named !== key) bad(id, `solution names ${named}, key is ${key}`);
    const issues = solutionProblems(solution);
    if (issues.length) bad(id, issues.join("; "));
    for (const t of [solution, fix.hindi, fix.text, fix.note, fix.hint, ...Object.values(fix.options ?? {})]) if (t && /[—–]| -- /.test(t)) bad(id, `dash in "${t.slice(0, 40)}"`);
    if (hasMethodNote(solution) || (fix.hindi && hasMethodNote(fix.hindi))) bad(id, "method note");
    const stem = text !== row.text || opts.some((o) => row.options.find((x) => x.id === o.id)!.text !== o.text);
    if (hindi.has(row.id) && (stem || !fix.hindi)) bad(id, "has a Hindi print that would go stale");
    if (fix.hindi && !hindi.has(row.id)) bad(id, "no Hindi row to update");
    if (fix.hindi && fix.hindi.match(/सही विकल्प: ([A-D])/)?.[1] !== key) bad(id, "Hindi names another option");
    const hash = contentHash(text, opts.map((o) => o.text), key);
    if (hash !== row.content_hash) {
      const clash = await ok<{ id: string }[]>(db.from("questions").select("id").eq("org_id", row.org_id).eq("exam_id", row.exam_id).eq("content_hash", hash).neq("id", row.id), "clash");
      if (clash.length) bad(id, `new hash collides with ${clash[0].id}`);
    }
    plans.push({ row, text, opts, solution, hint: fix.hint ?? row.hint, hash, hindi: fix.hindi, verdict: fix.verdict, note: fix.note });
    console.log(`${id} ${row.source_file} Q${row.question_number} ${fix.verdict} (${key})${stem ? ", wording" : ""}${fix.hindi ? ", Hindi" : ""}${fix.hint ? ", hint" : ""}`);
  };
  for (const [id, fix] of Object.entries(FIXES)) if (byShort.has(id)) await plan(id, byShort.get(id)!.questions, fix);
  await plan("Q33", q33, { options: Q33.options, solution: Q33.solution, verdict: "defect_preserved", note: Q33.note }, Q33.key);

  const count = (v: string) => plans.filter((p) => p.verdict === v).length;
  console.log(`\nstem_fixed ${count("stem_fixed")}, solution_rewritten ${count("solution_rewritten")}, defect_preserved ${count("defect_preserved")}, kept ${Object.keys(KEEPS).length}, moved ${moves.length}, directions ${setRows.length}`);
  if (problems.length) {
    console.error("\nREFUSING:\n  " + problems.join("\n  "));
    process.exit(1);
  }
  if (!APPLY) return console.log("\nDRY RUN. Re-run with --apply --backup=<file.json> to write.");

  writeFileSync(BACKUP!, JSON.stringify({ rows: plans.map((p) => ({ row: p.row, hindi: hindi.get(p.row.id) ?? null })), setRows, moves }, null, 2));
  const review = (row: Row, hash: string, verdict: string, note: string) =>
    ok(db.from("question_reviews").insert({ question_id: row.id, reviewed_content_hash: hash, method: "report_triage", verdict, run_label: RUN, derived_model: "claude-opus-5-6", source: "live", note }), `${row.id} review`);
  const close = async (id: string, note: string, status: "resolved" | "wont-fix") => {
    const r = byShort.get(id);
    if (r) await ok(db.from("question_reports").update({ status, resolved_at: new Date().toISOString(), resolved_by: RESOLVER, resolution_note: note }).eq("id", r.id).eq("status", "open"), `${id} report`);
  };
  for (const p of plans) {
    // Clear the old key before setting the new one, so a row never holds two right options.
    const changed = p.opts.filter((o) => { const old = p.row.options.find((x) => x.id === o.id)!; return old.text !== o.text || old.is_correct !== o.is_correct; });
    for (const o of changed.sort((a, b) => Number(a.is_correct) - Number(b.is_correct)))
      await ok(db.from("options").update({ text: o.text, is_correct: o.is_correct }).eq("id", o.id), `${p.row.id} option ${o.label}`);
    const upd = await ok<unknown[]>(db.from("questions").update({ text: p.text, solution: p.solution, hint: p.hint, content_hash: p.hash }).eq("id", p.row.id).eq("content_hash", p.row.content_hash).select("id"), p.row.id);
    if (upd.length !== 1) throw new Error(`${p.row.id}: row changed under us`);
    if (p.hindi) await ok(db.from("question_translations").update({ solution: p.hindi }).eq("question_id", p.row.id).eq("lang", "hi"), `${p.row.id} Hindi`);
    await review(p.row, p.hash, p.verdict, p.note);
    await close(short(p.row.id), p.note, "resolved");
  }
  await ok(db.from("questions").update({ context: SET_CONTEXT.to }).eq("set_id", SET_CONTEXT.setId), "directions");
  for (const r of setRows) await review(r, r.content_hash, "stem_fixed", SET_CONTEXT.note);
  await close(SET_CONTEXT.reported, SET_CONTEXT.note, "resolved");
  await ok(db.from("questions").update({ subtopic_id: MOVES.to }).in("id", moves.map((r) => r.id)), "moves");
  for (const r of moves) {
    await review(r, r.content_hash, "confirmed", MOVES.note);
    await close(short(r.id), MOVES.note, "resolved");
  }
  for (const [id, note] of Object.entries(KEEPS)) {
    const q = byShort.get(id)!.questions;
    await review(q, q.content_hash, "confirmed", note);
    await close(id, note, "wont-fix");
  }
  console.log(`\nwritten ${plans.length} rows, ${setRows.length} directions, ${moves.length} moves; ${reports.length} reports closed; backup ${BACKUP}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
