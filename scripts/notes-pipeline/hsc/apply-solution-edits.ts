/**
 * Edit live model answers AND every source-of-record copy of them, together.
 *
 *   npx tsx scripts/notes-pipeline/hsc/apply-solution-edits.ts <edits.json>            # dry run
 *   npx tsx scripts/notes-pipeline/hsc/apply-solution-edits.ts <edits.json> --apply
 *   npx tsx scripts/notes-pipeline/hsc/apply-solution-edits.ts --scan "<Exam>" "<Subject>"
 *
 * edits.json = [{ id, lang?, why, find, replace }] (full question uuid). `find` must occur EXACTLY
 * ONCE in the live solution; the edit is refused otherwise, never applied to a near miss. With
 * `lang` (e.g. "hi") the edit targets that translation's solution in question_translations
 * (UP Board Hindi, 2026-12-18): its source copy is found by text the same way, and it has no
 * animation to re-tie. An English fix that changes a FACT needs its translation edit beside it.
 *
 * WHY ONE TOOL FOR EVERY HSC SOURCE (2026-11-23, board notes). An MH HSC 12 row's answer lives in
 * one of three pipelines (a textbook transcription under scripts/stateboard/data, a chapter
 * compilation under scripts/mh-hsc-12-pyq/data, a whole-paper transcription under
 * scripts/mh-hsc-12-pyq/paper/data), sometimes in two files of one pipeline. Each pipeline's own
 * sync tool matches rows a different way (ref, content_hash, source_file + number) and one of them
 * refuses any row whose stem was repaired later. So the source copy is found by its TEXT: the live
 * solution, JSON-escaped, must appear in the source files, and every copy is replaced. A live
 * answer found in no source file means the source already lags the bank: the edit is REFUSED
 * (fix the drift first; `--scan` lists every such row).
 *
 * The DB write is conditional on the solution still being the text that was read, so a concurrent
 * edit fails loudly. `solution` is outside content_hash, so row ids never move.
 *
 * ANIMATED SOLUTIONS (2026-11-23). A row's `solution_visual` ties its steps to sentences of the
 * solution and carries the text's fingerprint, so editing the text cuts the step text off. The
 * Physics + Maths clean-up did that to 425 animations, re-tied afterwards from a backup. Now the
 * visual is re-tied in the SAME write (lib/visuals/retie). A visual that cannot be re-tied is
 * refused unless named in --allow-stale-visual=<id8,...>; a heavy rewrite (under 75% of the old
 * sentences kept) is listed, because a re-tie moves the TEXT only and the picture may still show
 * the old working (it showed a dropped second answer on 307f1662): look at those.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { retieVisual } from "../../../src/lib/visuals/retie";
import { solutionFingerprint } from "../../../src/lib/visuals/visual";
import type { SolutionVisual } from "../../../src/lib/visuals/types";
import { applySolutionEdits, countOccurrences as count, editKey, isSafeSourceMatch, parseEditKey, type SolutionEdit } from "./solutionEditsCore";

const envLocal = join(process.cwd(), ".env.local");
if (existsSync(envLocal)) require("dotenv").config({ path: envLocal, override: true });

// The pipelines whose JSON files hold this exam's answers. HSC by default; another board names its
// own (`--roots=scripts/ncert/data,scripts/cbse-12-pyq/data` for CBSE Class 12, 2026-11-25).
const rootsArg = process.argv.find((a) => a.startsWith("--roots="));
const ROOTS = rootsArg
  ? rootsArg.slice("--roots=".length).split(",").filter(Boolean)
  : ["scripts/stateboard/data", "scripts/mh-hsc-12-pyq/data", "scripts/mh-hsc-12-pyq/paper/data"];

type Edit = SolutionEdit;

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".json") ? [p] : [];
  });
}

/** The ways a string can appear inside a JSON file: JS-style (non-ASCII raw) and ASCII-escaped. */
function encodings(s: string): string[] {
  const js = JSON.stringify(s).slice(1, -1);
  const ascii = js.replace(/[\u007f-￿]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
  return js === ascii ? [js] : [js, ascii];
}


const files = ROOTS.flatMap(walk);
const cache = new Map<string, string>();
const read = (f: string) => cache.get(f) ?? (cache.set(f, readFileSync(f, "utf8")), cache.get(f)!);

/** Source files holding `text` exactly, with the encoding found in each. */
function locate(text: string): { file: string; enc: number; hits: number }[] {
  const encs = encodings(text);
  const out: { file: string; enc: number; hits: number }[] = [];
  for (const f of files) {
    const raw = read(f);
    encs.forEach((e, enc) => {
      const hits = count(raw, e);
      if (hits) out.push({ file: f, enc, hits });
    });
  }
  return out;
}

async function scan(db: SupabaseClient, exam: string, subject: string) {
  const { data: ex } = await db.from("exams").select("id").eq("name", exam).single();
  const { data: sb } = await db.from("subjects").select("id").eq("exam_id", ex!.id).eq("name", subject).single();
  const rows: { id: string; question_number: string; solution: string | null }[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from("questions").select("id, question_number, solution")
      .eq("subject_id", sb!.id).eq("visibility", "PUBLIC").order("id").range(from, from + 999);
    if (error) throw new Error(error.message);
    rows.push(...(data ?? []));
    if ((data ?? []).length < 1000) break;
  }
  const lag = rows.filter((r) => r.solution && locate(r.solution).length === 0);
  console.log(`${exam} ${subject}: ${rows.length} PUBLIC rows; live answer found in NO source file: ${lag.length}`);
  for (const r of lag) console.log(`  ${r.id}  ${r.question_number}`);
}

async function main() {
  const args = process.argv.slice(2);
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  if (args[0] === "--scan") return scan(db, args[1], args[2]);

  const apply = args.includes("--apply");
  // Rows whose live answer was written to the bank directly and has NO source copy (e.g. MCQ
  // answers from a solutions backfill). Named one by one, so nothing else slips past the check.
  const noSource = new Set((args.find((a) => a.startsWith("--allow-no-source="))?.split("=")[1] ?? "").split(",").filter(Boolean));
  const staleOk = new Set((args.find((a) => a.startsWith("--allow-stale-visual="))?.split("=")[1] ?? "").split(",").filter(Boolean));
  const specPath = args.find((a) => !a.startsWith("--"));
  if (!specPath) throw new Error("usage: apply-solution-edits.ts <edits.json> [--apply] | --scan <Exam> <Subject>");
  const edits: Edit[] = JSON.parse(readFileSync(specPath, "utf8"));

  // Read each targeted text once (English on `questions`, a translation on
  // `question_translations`), then apply the edits in order to working copies.
  const original = new Map<string, string>();
  const visuals = new Map<string, SolutionVisual>();
  for (const key of new Set(edits.map(editKey))) {
    const { id, lang } = parseEditKey(key);
    if (lang) {
      const { data } = await db.from("question_translations").select("solution").eq("question_id", id).eq("lang", lang).maybeSingle();
      if (data?.solution) original.set(key, data.solution);
    } else {
      const { data } = await db.from("questions").select("solution, solution_visual").eq("id", id).maybeSingle();
      if (data?.solution) original.set(key, data.solution);
      if (data?.solution_visual) visuals.set(key, data.solution_visual as SolutionVisual);
    }
  }
  const applied = applySolutionEdits(edits, original);
  const live = applied.after;
  const problems: string[] = [...applied.problems];

  // Where each row's source copy is. A textbook row's answer is often stored in pieces (the
  // `[Textbook ...]` note in an errata file, the working in a fragment) and joined at commit, so
  // the full live text exists in no single file. Then each EDIT is located instead: its `find`
  // passage must appear exactly once in each file that holds it, in at most 3 files.
  type Where = { file: string; enc: number; hits: number };
  const plan: { id: string; before: string; after: string; where: Where[]; pieces: { find: string; replace: string; where: Where[] }[]; visual?: SolutionVisual }[] = [];
  const lookAt: string[] = [];
  // Re-tie an animated solution to the edited text, or say why it cannot be.
  const retie = (id: string, before: string, after: string): SolutionVisual | undefined => {
    const v = visuals.get(id);
    if (!v) return undefined;
    if (v.fingerprint !== solutionFingerprint(before)) {
      console.log(`${id.slice(0, 8)}  note: its animation was already out of step with this text; left as it is`);
      return undefined;
    }
    const r = retieVisual(v, before, after);
    if (!r.ok) {
      if (!staleOk.has(id.slice(0, 8))) problems.push(`${id}: its animation cannot be re-tied (${r.reason}); fix the edit or pass --allow-stale-visual=${id.slice(0, 8)}`);
      return undefined;
    }
    if (r.kept < 0.75 || r.folded) lookAt.push(`${id.slice(0, 8)}: ${Math.round(r.kept * 100)}% of the old sentences kept, ${r.folded} step(s) folded`);
    return r.visual;
  };
  for (const [id, after] of live) {
    const before = original.get(id)!;
    if (before === after) continue;
    // A whole answer that names no single row (a bare "True.") falls back to its passages, which
    // must be unique too, so it is refused rather than written into every matching copy.
    const found = locate(before);
    const where = found.length && !isSafeSourceMatch(found) ? [] : found;
    const pieces: { find: string; replace: string; where: Where[] }[] = [];
    const visual = retie(id, before, after);
    if (!where.length && noSource.has(id.slice(0, 8))) {
      plan.push({ id, before, after, where, pieces, visual });
      continue;
    }
    if (!where.length) {
      for (const e of edits.filter((x) => editKey(x) === id)) {
        const w = locate(e.find);
        if (!w.length) problems.push(`${id}: neither the answer nor the passage ${JSON.stringify(e.find.slice(0, 50))} is in any source file`);
        else if (!isSafeSourceMatch(w)) problems.push(`${id}: passage ${JSON.stringify(e.find.slice(0, 50))} is not unique in the sources (${w.length} files); make it longer`);
        else pieces.push({ find: e.find, replace: e.replace, where: w });
      }
    }
    plan.push({ id, before, after, where, pieces, visual });
  }

  const short = (f: string) => f.replace(/\\/g, "/").split("/").slice(-1)[0];
  for (const p of plan) {
    const src = p.where.length ? p.where.map((w) => `${short(w.file)}×${w.hits}`).join(", ") : `by passage: ${[...new Set(p.pieces.flatMap((x) => x.where.map((w) => short(w.file))))].join(", ") || "NONE"}`;
    const { id: qid, lang } = parseEditKey(p.id);
    console.log(`${qid.slice(0, 8)}${lang ? ` [${lang}]` : ""}  ${p.before.length} -> ${p.after.length} chars  sources: ${src}`);
  }
  if (lookAt.length) {
    console.log(`\nANIMATIONS RE-TIED BY A HEAVY REWRITE (check the picture still matches the text):`);
    for (const l of lookAt) console.log(`  ${l}`);
  }
  if (problems.length) {
    console.log(`\nREFUSING (${problems.length}):`);
    for (const p of problems) console.log(`  ${p}`);
    process.exit(1);
  }
  if (!apply) {
    console.log(`\n[dry-run] ${plan.length} row(s); pass --apply to write.`);
    return;
  }
  for (const p of plan) {
    // Live row first, conditional on the text read: a concurrent edit stops here, before any file changes.
    const { id: qid, lang } = parseEditKey(p.id);
    const { data, error } = lang
      ? await db.from("question_translations").update({ solution: p.after })
          .eq("question_id", qid).eq("lang", lang).eq("solution", p.before).select("question_id")
      : await db.from("questions").update(p.visual ? { solution: p.after, solution_visual: p.visual } : { solution: p.after })
          .eq("id", qid).eq("solution", p.before).select("id");
    if (error) throw new Error(`${p.id}: ${error.message}`);
    if (!data?.length) throw new Error(`${p.id}: live solution changed under us; nothing written for this row`);
    for (const w of p.where) {
      const raw = read(w.file);
      const next = raw.split(encodings(p.before)[w.enc]).join(encodings(p.after)[w.enc]);
      cache.set(w.file, next);
      writeFileSync(w.file, next);
    }
    for (const piece of p.pieces) {
      for (const w of piece.where) {
        const raw = read(w.file);
        const next = raw.split(encodings(piece.find)[w.enc]).join(encodings(piece.replace)[w.enc]);
        cache.set(w.file, next);
        writeFileSync(w.file, next);
      }
    }
  }
  const retied = plan.filter((p) => p.visual).length;
  console.log(`\napplied ${plan.length} row(s): live rows and every source copy; ${retied} animation(s) re-tied.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
