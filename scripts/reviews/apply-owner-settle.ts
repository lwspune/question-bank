/**
 * Doubtful questions of scripts/steps/NEEDS_OWNER.md, settled in one pass (owner,
 * 2027-01-01: "You fix all" for JEE Mains, then the same for MHT-CET and NDA,
 * then CBSE 12 and HSC 12, checked against their printed papers and books).
 *
 *   npx tsx scripts/reviews/apply-owner-settle.ts <decisions.json> --run=<label>            # dry run
 *   npx tsx scripts/reviews/apply-owner-settle.ts <decisions.json> --run=<label> --apply
 *
 * Each decision may carry a new solution, stem edits, option edits, a new
 * key, a new number (or range), or a new figure. The decisions file is working
 * data (generated-papers/); every row written gets a question_reviews entry
 * saying what changed and why, which is the lasting record.
 *
 * SAFETY: a row is written only if its hash and solution are still the ones
 * reviewed, the hash can be reproduced, each edit finds its text exactly once
 * and the new hash clashes with nothing. The write itself is guarded on the old
 * hash. Ids are kept. A re-run skips rows already done.
 *
 * An animated solution is tied to its sentences, so when the text changes its
 * steps are moved to the matching sentences; `dropVisualMatch` leaves it stale
 * (hidden) where it no longer shows what the solution says.
 *
 * When the stored question is not the paper's question at all, `text` and
 * `options` replace it whole, `format` turns an MCQ into a number question or
 * back, `figure: null` takes the figure away, `optionFigures` gives new option
 * pictures, and `clearVisual` / `visualEdits` drop or relabel its animation.
 *
 * A question with a Hindi translation must bring the same change for it
 * (`hindiSolution`, `hindiStem`), or the row is refused.
 */
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { rowHash } from "../lib/rowHash";
import { sentenceStarts, solutionFingerprint } from "../../src/lib/visuals/visual";
import { latexToPlainText } from "../grounding/lib";
import { solutionProblems } from "../lib/solutionText";

const RUN = process.argv.find((a) => a.startsWith("--run="))?.slice(6) ?? "";
type Edit = { from: string; to: string };
type OptionEdit = Edit & { label: string };
type Decision = {
  id: string; verdict: string; before: string | null; solutionBefore?: string; solution?: string; stem?: Edit[];
  optionFix?: OptionEdit | OptionEdit[]; newKey?: string; newNumeric?: number; newNumericMax?: number;
  proof?: string; left?: string; dropVisualMatch?: boolean; figure?: string | null;
  text?: string; options?: Record<string, string>; format?: "mcq" | "numeric"; optionFigures?: Record<string, string>;
  clearVisual?: boolean; visualEdits?: [string, string][];
  /** The sentence each animation step starts at, set by hand where the match by words goes wrong. */
  visualFrom?: number[];
  /** The stored hash was made from an older text (checked by eye): write the right one. */
  oldHash?: boolean;
  hindiSolution?: string; hindiStem?: Edit[];
};
type Visual = { fingerprint: string; steps: { from: number }[] };
type Row = {
  id: string; text: string; context: string | null; solution: string; content_hash: string; question_format: string; numeric_answer: number | null;
  plain_text: string | null; image_url: string | null; solution_visual: Visual | null; exam_id: string; org_id: string;
  options: { id: string; label: string; text: string; is_correct: boolean; image_url: string | null }[];
  question_translations: { lang: string; text: string; solution: string | null }[];
};

const once = (text: string, e: Edit): string => {
  if (text.split(e.from).length !== 2) throw new Error(`"${e.from}" is not there exactly once`);
  return text.replace(e.from, () => e.to);
};
const words = (s: string) => new Set(s.toLowerCase().match(/[a-z0-9]+/g) ?? []);
const alike = (a: string, b: string) => {
  const x = words(a), y = words(b);
  let n = 0;
  x.forEach((w) => y.has(w) && n++);
  return n / Math.max(1, x.size + y.size - n);
};
const sentences = (t: string) => sentenceStarts(t).map((s, i, all) => t.slice(s, all[i + 1] ?? t.length));

/** The first step stays at the start (a stored rule); each later one moves to the new sentence most like its old one, always further on. */
function moveVisual(v: Visual, before: string, after: string): { visual: Visual; moves: string[] } {
  const o = sentences(before), n = sentences(after);
  // The first paragraph is the Note: it is never what an animation step shows.
  let floor = after.startsWith("**Note:**") ? sentenceStarts(after).findIndex((s) => s > after.indexOf("\n\n")) : 0;
  floor = Math.max(1, floor);
  const moves: string[] = [];
  const steps = v.steps.map((s, i) => {
    if (i === 0) return s;
    let best = floor, score = -1;
    for (let j = floor; j < n.length; j++) {
      const k = alike(o[s.from] ?? "", n[j]);
      if (k > score) [best, score] = [j, k];
    }
    floor = best + 1;
    if (score < 0) throw new Error("an animation step has no sentence left to move to");
    moves.push(`${s.from}->${best} (${score.toFixed(2)})`);
    return { ...s, from: best };
  });
  return { visual: { ...v, steps, fingerprint: solutionFingerprint(after) }, moves };
}

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const file = process.argv[2];
  if (!/^[a-z0-9-]+$/.test(RUN)) throw new Error("--run=<label> is required");
  const apply = process.argv.includes("--apply");
  const decisions = JSON.parse(readFileSync(file, "utf8")) as Decision[];
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const rows = new Map<string, Row>();
  for (let i = 0; i < decisions.length; i += 100) {
    const { data, error } = await db
      .from("questions")
      .select("id, text, context, solution, content_hash, question_format, numeric_answer, plain_text, image_url, solution_visual, exam_id, org_id, options(id, label, text, is_correct, image_url), question_translations(lang, text, solution)")
      .in("id", decisions.slice(i, i + 100).map((d) => d.id));
    if (error) throw error;
    for (const r of data as unknown as Row[]) rows.set(r.id, r);
  }

  const problems: string[] = [];
  const plans: { d: Decision; row: Row; patch: Record<string, unknown>; optionPatch: { id: string; set: Record<string, unknown> }[]; hindi: Record<string, unknown>; newOptions: Record<string, unknown>[] | null; hash: string; note: string; verdict: string }[] = [];
  for (const d of decisions) {
    try {
      const row = rows.get(d.id);
      if (!row) throw new Error("no such question");
      if (d.verdict === "leave" && !d.solution) continue; // already warns; nothing to write
      const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label));
      const numeric = row.question_format === "numeric";
      const toNumeric = d.format ? d.format === "numeric" : numeric;
      if (toNumeric !== numeric && (toNumeric ? d.newNumeric === undefined : Object.keys(d.options ?? {}).length !== 4 || !d.newKey)) {
        throw new Error("a format change needs the number, or four options and a key");
      }
      const hashOf = (text: string, o: typeof opts, asNumeric = numeric) =>
        rowHash(asNumeric ? "numeric" : row.question_format === "subjective" ? "subjective" : "mcq", text, row.context, o);

      const optionEdits = [d.optionFix ?? []].flat();
      const text = (d.stem ?? []).reduce(once, d.text ?? row.text);
      const base = numeric && !toNumeric ? ["A", "B", "C", "D"].map((label) => ({ id: "", label, text: "", is_correct: false, image_url: null })) : opts;
      const next = base.map((o) => ({
        ...o,
        text: optionEdits.filter((e) => e.label === o.label).reduce(once, d.options?.[o.label] ?? o.text),
        is_correct: d.newKey ? o.label === d.newKey : o.is_correct,
      }));
      if (d.newKey && next.filter((o) => o.is_correct).length !== 1) throw new Error("new key is not one option");
      const num = d.newNumeric ?? row.numeric_answer;
      const moved = Boolean(d.stem || d.text || d.options || d.optionFix || d.format || d.newKey || d.newNumeric !== undefined);
      if (d.before && row.content_hash !== d.before) throw new Error("the question changed since the review");
      if (d.solutionBefore !== undefined && row.solution !== d.solutionBefore) throw new Error("the solution changed since the review");
      let hash = row.content_hash;
      if (moved) {
        if (!d.oldHash && hashOf(row.text, opts) !== row.content_hash) throw new Error("stored hash cannot be reproduced");
        hash = hashOf(text, next, toNumeric);
        if (hash !== row.content_hash) {
          const { data: clash, error } = await db.from("questions").select("id").eq("exam_id", row.exam_id).eq("org_id", row.org_id).eq("content_hash", hash);
          if (error) throw error;
          if (clash.length) throw new Error(`the corrected question already exists: ${clash[0].id}`);
        }
      }
      const patch: Record<string, unknown> = {};
      if (text !== row.text) {
        patch.text = text;
        if (row.plain_text) patch.plain_text = latexToPlainText([row.context, text].filter(Boolean).join("\n"));
      }
      if (hash !== row.content_hash) patch.content_hash = hash;
      if (d.newNumeric !== undefined) Object.assign(patch, { numeric_answer: d.newNumeric, numeric_answer_max: d.newNumericMax ?? null });
      if (toNumeric !== numeric) Object.assign(patch, { question_format: toNumeric ? "numeric" : "mcq" }, toNumeric ? {} : { numeric_answer: null, numeric_answer_max: null });
      if (d.clearVisual) patch.solution_visual = null;
      const visual = row.solution_visual && (JSON.parse((d.visualEdits ?? []).reduce((t, [from, to]) => t.split(from).join(to), JSON.stringify(row.solution_visual))) as Visual);
      if (d.solution) {
        const bad = solutionProblems(d.solution);
        if (bad.length) throw new Error(`solution: ${bad.join("; ")}`);
        patch.solution = d.solution;
        if (visual && !d.dropVisualMatch && !d.clearVisual) {
          const { visual: moved, moves } = moveVisual(visual, row.solution, d.solution);
          if (d.visualFrom) moved.steps = moved.steps.map((s, i) => ({ ...s, from: d.visualFrom![i] }));
          patch.solution_visual = moved;
          console.log(`  ${d.id.slice(0, 8)} animation steps ${d.visualFrom?.join(", ") ?? moves.join(", ")}`);
        }
      }
      const hi = row.question_translations.find((t) => t.lang === "hi");
      const hindi: Record<string, unknown> = {};
      if (hi) {
        if (d.solution && hi.solution && !d.hindiSolution) throw new Error("its Hindi solution needs the same change");
        if (text !== row.text && !d.hindiStem) throw new Error("its Hindi text needs the same change");
        if (d.hindiSolution) hindi.solution = d.hindiSolution;
        if (d.hindiStem) hindi.text = d.hindiStem.reduce(once, hi.text);
      }
      const newOptions = numeric && !toNumeric ? next.map((o) => ({ question_id: row.id, label: o.label, text: o.text, is_correct: o.is_correct })) : null;
      const optionPatch = (newOptions || toNumeric ? [] : next).flatMap((o, i) => {
        const set: Record<string, unknown> = {};
        if (o.text !== opts[i].text) set.text = o.text;
        if (o.is_correct !== opts[i].is_correct) set.is_correct = o.is_correct;
        return Object.keys(set).length ? [{ id: o.id, set }] : [];
      });
      const oldKey = numeric ? String(row.numeric_answer) : opts.find((o) => o.is_correct)?.label;
      const newKey = toNumeric ? `${num}${d.newNumericMax ? ` to ${d.newNumericMax}` : ""}` : next.find((o) => o.is_correct)?.label;
      const what = [
        d.text && `text replaced by the paper's: was "${row.text}"`,
        d.options && Object.entries(d.options).map(([l, t]) => `option ${l} "${opts.find((o) => o.label === l)?.text ?? ""}" -> "${t}"`).join("; "),
        d.format && toNumeric !== numeric && `${row.question_format} -> ${d.format}`,
        d.stem?.map((e) => `stem "${e.from}" -> "${e.to}"`).join("; "),
        optionEdits.map((e) => `option ${e.label} "${e.from}" -> "${e.to}"`).join("; "),
        oldKey !== newKey && `key ${oldKey} -> ${newKey}`,
        d.figure && "figure rebuilt from the source paper",
        d.figure === null && "figure removed",
        d.optionFigures && `option pictures ${Object.keys(d.optionFigures).join(", ")} redrawn from the source paper`,
        d.solution && "solution rewritten",
      ].filter(Boolean).join("; ");
      const verdict = oldKey !== newKey ? "key_fixed" : d.stem || d.text || d.options || d.optionFix || d.optionFigures || d.figure !== undefined ? "stem_fixed" : "solution_rewritten";
      plans.push({ d, row, patch, optionPatch, hindi, newOptions, hash, verdict, note: `${what}. ${d.proof ?? d.left ?? "Doubt settled: a note added or the working made clear."} Owner: settle all, 2027-01-01.` });
      if (verdict !== "solution_rewritten") console.log(`${d.id.slice(0, 8)} ${verdict}: ${what}`);
    } catch (e) {
      problems.push(`${d.id}: ${(e as Error).message}`);
    }
  }
  console.log(`${plans.length} to write, ${problems.length} refused`);
  for (const p of problems) console.log(`  !! ${p}`);
  if (!apply) return console.log("DRY RUN. Re-run with --apply to write.");

  for (const { d, row, patch, optionPatch, hindi, newOptions, hash, verdict, note } of plans) {
    const upload = async (png: string) => {
      const path = `${row.org_id}/${randomUUID()}.png`;
      const { error } = await db.storage.from("question-images").upload(path, readFileSync(join(dirname(file), png)), { contentType: "image/png", upsert: false });
      if (error) throw error;
      return path;
    };
    if (d.figure !== undefined) patch.image_url = d.figure && (await upload(d.figure));
    for (const [label, png] of Object.entries(d.optionFigures ?? {})) {
      const o = row.options.find((x) => x.label === label);
      if (!o) throw new Error(`${row.id}: no option ${label}`);
      const set = { image_url: await upload(png) };
      const has = optionPatch.find((p) => p.id === o.id);
      if (has) Object.assign(has.set, set);
      else optionPatch.push({ id: o.id, set });
    }
    const { data, error } = await db.from("questions").update(patch).eq("id", row.id).eq("content_hash", row.content_hash).select("id");
    if (error) throw new Error(`${row.id}: ${error.message}`);
    if (data.length !== 1) throw new Error(`${row.id}: no row written`);
    if (patch.question_format === "numeric") {
      const { error: dErr } = await db.from("options").delete().eq("question_id", row.id);
      if (dErr) throw new Error(`${row.id}: options not removed: ${dErr.message}`);
    }
    if (newOptions) {
      const { error: nErr } = await db.from("options").insert(newOptions);
      if (nErr) throw new Error(`${row.id}: options not added: ${nErr.message}`);
    }
    // Clear the old right answer before setting the new one.
    for (const o of [...optionPatch].sort((a, b) => Number(a.set.is_correct === true) - Number(b.set.is_correct === true))) {
      const { error: oErr } = await db.from("options").update(o.set).eq("id", o.id);
      if (oErr) throw new Error(`${row.id}: option not written: ${oErr.message}`);
    }
    if (Object.keys(hindi).length) {
      const { error: hErr } = await db.from("question_translations").update({ ...hindi, updated_at: new Date().toISOString() }).eq("question_id", row.id).eq("lang", "hi");
      if (hErr) throw new Error(`${row.id}: Hindi not written: ${hErr.message}`);
    }
    const { error: rErr } = await db.from("question_reviews").insert({
      question_id: row.id, reviewed_content_hash: hash, method: verdict === "solution_rewritten" ? "solution_audit" : "blind_rederivation",
      verdict, run_label: RUN, derived_model: "claude-opus-5-6", source: "live", note,
    });
    if (rErr) throw new Error(`${row.id}: review not written: ${rErr.message}`);
  }
  console.log(`written ${plans.length}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
