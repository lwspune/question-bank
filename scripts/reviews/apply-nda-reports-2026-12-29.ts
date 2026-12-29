/**
 * Settle the 124 open NDA "wrong answer" reports (owner, 2026-12-29: "fix them end to end").
 *
 *   npx tsx ../<worktree>/scripts/reviews/apply-nda-reports-2026-12-29.ts            # dry run
 *   npx tsx .../apply-nda-reports-2026-12-29.ts --apply --backup=<file.json>
 *
 * Run from the MAIN checkout (reads .env.local from the working folder). The rulings are in
 * nda-reports-2026-12-29.data.ts. Every row is fixed in place (id kept); the live key and hash
 * are asserted first, each find must occur once, new text must pass the solution checks, and
 * every touched row is written to the backup file before any write. One question_reviews row
 * per question; every report closed with its reason.
 *
 * AFTER --apply: regrace-flawed.ts for GRACE, then regrade-attempt.ts for the mocks printed below.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { contentHash } from "../../src/lib/upload/hash";
import { solutionProblems } from "../lib/solutionText";
import { FIXES, KEEPS, ROTATE, ROTATE_NOTE, type Fix } from "./nda-reports-2026-12-29.data";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const BACKUP = process.argv.find((a) => a.startsWith("--backup="))?.slice("--backup=".length);
const RESOLVER = "28528215-c968-40bf-abac-acdc19cc306f"; // the superadmin who approved this run
const RUN = "nda-reports-2026-12-29";
const EXPECTED = 124;

type Opt = { id: string; label: string; text: string; is_correct: boolean };
type Row = {
  id: string; org_id: string; exam_id: string; text: string; solution: string | null; content_hash: string;
  source_file: string; question_number: string | null; image_url: string | null; solution_visual: unknown; cancelled_note: string | null; options: Opt[];
};
type Report = { id: string; questions: Row };
type Plan = { row: Row; fix: Fix; text: string; opts: Opt[]; solution: string; key: string; hash: string; hindiOld: string | null };

const problems: string[] = [];
const bad = (id: string, msg: string) => problems.push(`${id}: ${msg}`);

async function main() {
  if (APPLY && !BACKUP) throw new Error("--apply needs --backup=<file.json>");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const { data, error } = await db
    .from("question_reports")
    .select("id, questions!inner(id, org_id, exam_id, text, solution, content_hash, source_file, question_number, image_url, solution_visual, cancelled_note, exams!inner(name), options(id, label, text, is_correct))")
    .eq("status", "open").eq("category", "wrong-answer").eq("questions.exams.name", "NDA");
  if (error) throw error;
  const reports = data as unknown as Report[];
  const byShort = new Map(reports.map((r) => [r.questions.id.slice(0, 8), r]));
  if (reports.length !== EXPECTED || byShort.size !== EXPECTED) bad("reports", `${reports.length} open, ${byShort.size} questions, reviewed ${EXPECTED}`);
  const ruled = [...Object.keys(FIXES), ...Object.keys(KEEPS), ...ROTATE];
  if (new Set(ruled).size !== ruled.length) bad("rulings", "an id is ruled twice");
  for (const id of ruled) if (!byShort.has(id)) bad(id, "ruled but has no open report");
  for (const id of byShort.keys()) if (!ruled.includes(id)) bad(id, "open report with no ruling");

  const { data: tr, error: tErr } = await db.from("question_translations").select("question_id, lang, solution").in("question_id", reports.map((r) => r.questions.id));
  if (tErr) throw tErr;
  const hindi = new Map((tr ?? []).map((t) => [t.question_id as string, (t.solution as string | null) ?? ""]));

  const fixes: Record<string, Fix> = { ...FIXES };
  for (const id of ROTATE) fixes[id] = { verdict: "stem_fixed", note: ROTATE_NOTE };

  const plans: Plan[] = [];
  for (const [id, fix] of Object.entries(fixes)) {
    const row = byShort.get(id)?.questions;
    if (!row) continue;
    const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label)).map((o) => ({ ...o }));
    const keys = opts.filter((o) => o.is_correct).map((o) => o.label);
    if (keys.length !== 1) { bad(id, `key [${keys}]`); continue; }
    if (row.image_url || row.solution_visual || row.cancelled_note) bad(id, "has a figure, an animation or a cancelled note");
    if (contentHash(row.text, opts.map((o) => o.text), keys[0]) !== row.content_hash) bad(id, "stored hash does not reproduce");
    if (fix.key && fix.key.from !== keys[0]) bad(id, `key is ${keys[0]}, reviewed ${fix.key.from}`);

    let text = fix.text ?? row.text;
    for (const [find, to] of fix.textEdits ?? []) {
      if (text.split(find).length !== 2) bad(id, `"${find}" occurs ${text.split(find).length - 1} times`);
      text = text.replace(find, () => to);
    }
    if (ROTATE.includes(id)) {
      const t = opts.map((o) => o.text);
      if (t[0] !== "No error") bad(id, "first option is not 'No error'");
      [t[1], t[2], t[3], t[0]].forEach((x, i) => (opts[i].text = x));
    }
    for (const [label, t] of Object.entries(fix.options ?? {})) {
      const o = opts.find((x) => x.label === label);
      if (!o) bad(id, `no option ${label}`);
      else o.text = t;
    }
    if (new Set(opts.map((o) => o.text.trim().toLowerCase())).size !== 4) bad(id, "options are not four different texts");
    const key = fix.key?.to ?? keys[0];
    opts.forEach((o) => (o.is_correct = o.label === key));

    const solution = fix.solution ?? row.solution ?? "";
    const named = solution.match(/Matches option ([A-D])/)?.[1];
    if (named !== key) bad(id, `solution names ${named}, key is ${key}`);
    const issues = fix.solution ? solutionProblems(solution) : [];
    if (issues.length) bad(id, issues.join("; "));
    for (const t of [fix.solution, fix.hindi, fix.text, fix.note, ...Object.values(fix.options ?? {})]) if (t && /[—–]| -- /.test(t)) bad(id, `dash in "${t.slice(0, 40)}"`);
    if (hasMethodNote(solution) || (fix.hindi && hasMethodNote(fix.hindi))) bad(id, "method note");
    const stemChanged = text !== row.text || opts.some((o) => row.options.find((x) => x.id === o.id)!.text !== o.text);
    if (hindi.has(row.id) && (stemChanged || (fix.solution && !fix.hindi))) bad(id, "has a Hindi print that would go stale");
    if (fix.hindi && !hindi.has(row.id)) bad(id, "no Hindi row to update");

    const hash = contentHash(text, opts.map((o) => o.text), key);
    if (hash !== row.content_hash) {
      const { data: clash } = await db.from("questions").select("id").eq("org_id", row.org_id).eq("exam_id", row.exam_id).eq("content_hash", hash).neq("id", row.id);
      if (clash?.length) bad(id, `new hash collides with ${clash[0].id}`);
    }
    plans.push({ row, fix, text, opts, solution, key, hash, hindiOld: hindi.get(row.id) ?? null });
    console.log(`${id} ${row.source_file} Q${row.question_number} ${fix.verdict}: key ${keys[0]}${key === keys[0] ? "" : ` -> ${key}`}${stemChanged ? ", wording" : ""}${fix.solution ? ", solution" : ""}${fix.hindi ? ", Hindi" : ""}`);
  }
  if (Object.values(KEEPS).some((n) => /[—–]/.test(n))) bad("keeps", "dash in a closing note");

  const { data: mocks, error: mErr } = await db.from("mock_tests").select("slug, questions").or("slug.like.nda-%,slug.like.practice-%").limit(1000);
  if (mErr) throw mErr;
  const moved = plans.filter((p) => p.fix.key || ROTATE.includes(p.row.id.slice(0, 8)) || p.fix.verdict === "defect_preserved").map((p) => p.row.id);
  const affected = (mocks ?? []).map((m) => ({ slug: m.slug as string, ids: moved.filter((id) => JSON.stringify(m.questions).includes(id)) })).filter((m) => m.ids.length);
  console.log("\nmocks to regrade:\n" + affected.map((m) => `  ${m.slug}: ${m.ids.join(",")}`).join("\n"));
  const count = (v: string) => plans.filter((p) => p.fix.verdict === v).length;
  console.log(`\nkey_fixed ${count("key_fixed")}, stem_fixed ${count("stem_fixed")}, solution_rewritten ${count("solution_rewritten")}, defect_preserved ${count("defect_preserved")}, confirmed ${Object.keys(KEEPS).length}`);
  if (problems.length) {
    console.error("\nREFUSING:\n  " + problems.join("\n  "));
    process.exit(1);
  }
  if (!APPLY) return console.log("\nDRY RUN. Re-run with --apply --backup=<file.json> to write.");

  writeFileSync(BACKUP!, JSON.stringify(plans.map((p) => ({ row: p.row, hindiSolution: p.hindiOld })), null, 2));
  const review = async (row: { id: string; hash: string }, verdict: string, note: string) => {
    const { error: e } = await db.from("question_reviews").insert({ question_id: row.id, reviewed_content_hash: row.hash, method: "report_triage", verdict, run_label: RUN, derived_model: "claude-opus-5-6", source: "live", note });
    if (e) throw new Error(`${row.id}: review: ${e.message}`);
  };
  const close = async (id: string, note: string, status: "resolved" | "wont-fix") => {
    const { error: e } = await db.from("question_reports").update({ status, resolved_at: new Date().toISOString(), resolved_by: RESOLVER, resolution_note: note }).eq("id", id).eq("status", "open");
    if (e) throw new Error(`report ${id}: ${e.message}`);
  };
  for (const p of plans) {
    // Clear the old key before setting the new one, so a row never holds two right options.
    const changed = p.opts.filter((o) => { const old = p.row.options.find((x) => x.id === o.id)!; return old.text !== o.text || old.is_correct !== o.is_correct; });
    for (const o of changed.sort((a, b) => Number(a.is_correct) - Number(b.is_correct))) {
      const { error: e } = await db.from("options").update({ text: o.text, is_correct: o.is_correct }).eq("id", o.id);
      if (e) throw new Error(`${p.row.id} option ${o.label}: ${e.message}`);
    }
    const { data: upd, error: e } = await db.from("questions").update({ text: p.text, solution: p.solution, content_hash: p.hash }).eq("id", p.row.id).eq("content_hash", p.row.content_hash).select("id");
    if (e || upd?.length !== 1) throw new Error(`${p.row.id}: ${e?.message ?? "row changed under us"}`);
    if (p.fix.hindi) {
      const { error: h } = await db.from("question_translations").update({ solution: p.fix.hindi }).eq("question_id", p.row.id).eq("lang", "hi");
      if (h) throw new Error(`${p.row.id}: Hindi: ${h.message}`);
    }
    await review({ id: p.row.id, hash: p.hash }, p.fix.verdict, p.fix.note);
    await close(byShort.get(p.row.id.slice(0, 8))!.id, p.fix.note, "resolved");
  }
  for (const [id, note] of Object.entries(KEEPS)) {
    const r = byShort.get(id)!;
    await review({ id: r.questions.id, hash: r.questions.content_hash }, "confirmed", note);
    await close(r.id, note, "wont-fix");
  }
  console.log(`\nwritten ${plans.length} fixes, ${Object.keys(KEEPS).length} confirmed, ${reports.length} reports closed; backup ${BACKUP}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
