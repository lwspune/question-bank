/**
 * Doubtful questions of scripts/steps/NEEDS_OWNER.md, settled in one pass (owner,
 * 2027-01-01: "You fix all" for JEE Mains, then the same for MHT-CET and NDA).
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
 * A question with a Hindi translation must bring the same change for it
 * (`hindiSolution`, `hindiStem`), or the row is refused.
 */
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash, numericContentHash } from "../../src/lib/upload/hash";
import { sentenceStarts, solutionFingerprint } from "../../src/lib/visuals/visual";
import { latexToPlainText } from "../grounding/lib";
import { solutionProblems } from "../lib/solutionText";

const RUN = process.argv.find((a) => a.startsWith("--run="))?.slice(6) ?? "";
type Edit = { from: string; to: string };
type OptionEdit = Edit & { label: string };
type Decision = {
  id: string; verdict: string; before: string | null; solutionBefore?: string; solution?: string; stem?: Edit[];
  optionFix?: OptionEdit | OptionEdit[]; newKey?: string; newNumeric?: number; newNumericMax?: number;
  proof?: string; left?: string; dropVisualMatch?: boolean; figure?: string;
  /** The stored hash was made from an older text (checked by eye): write the right one. */
  oldHash?: boolean;
  hindiSolution?: string; hindiStem?: Edit[];
};
type Visual = { fingerprint: string; steps: { from: number }[] };
type Row = {
  id: string; text: string; context: string | null; solution: string; content_hash: string; question_format: string; numeric_answer: number | null;
  plain_text: string | null; image_url: string | null; solution_visual: Visual | null; exam_id: string; org_id: string;
  options: { id: string; label: string; text: string; is_correct: boolean }[];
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
      .select("id, text, context, solution, content_hash, question_format, numeric_answer, plain_text, image_url, solution_visual, exam_id, org_id, options(id, label, text, is_correct), question_translations(lang, text, solution)")
      .in("id", decisions.slice(i, i + 100).map((d) => d.id));
    if (error) throw error;
    for (const r of data as unknown as Row[]) rows.set(r.id, r);
  }

  const problems: string[] = [];
  const plans: { d: Decision; row: Row; patch: Record<string, unknown>; optionPatch: { id: string; set: Record<string, unknown> }[]; hindi: Record<string, unknown>; hash: string; note: string; verdict: string }[] = [];
  for (const d of decisions) {
    try {
      const row = rows.get(d.id);
      if (!row) throw new Error("no such question");
      if (d.verdict === "leave" && !d.solution) continue; // already warns; nothing to write
      const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label));
      const numeric = row.question_format === "numeric";
      const hashOf = (text: string, o: typeof opts) =>
        numeric ? numericContentHash(text, row.context) : contentHash(text, o.map((x) => x.text), o.find((x) => x.is_correct)!.label);

      const optionEdits = [d.optionFix ?? []].flat();
      const text = (d.stem ?? []).reduce(once, row.text);
      const next = opts.map((o) => ({
        ...o,
        text: optionEdits.filter((e) => e.label === o.label).reduce(once, o.text),
        is_correct: d.newKey ? o.label === d.newKey : o.is_correct,
      }));
      if (d.newKey && next.filter((o) => o.is_correct).length !== 1) throw new Error("new key is not one option");
      const num = d.newNumeric ?? row.numeric_answer;
      const moved = Boolean(d.stem || d.optionFix || d.newKey || d.newNumeric !== undefined);
      if (d.before && row.content_hash !== d.before) throw new Error("the question changed since the review");
      if (d.solutionBefore !== undefined && row.solution !== d.solutionBefore) throw new Error("the solution changed since the review");
      let hash = row.content_hash;
      if (moved) {
        if (!d.oldHash && hashOf(row.text, opts) !== row.content_hash) throw new Error("stored hash cannot be reproduced");
        hash = hashOf(text, next);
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
      if (d.solution) {
        const bad = solutionProblems(d.solution);
        if (bad.length) throw new Error(`solution: ${bad.join("; ")}`);
        patch.solution = d.solution;
        if (row.solution_visual && !d.dropVisualMatch) {
          const { visual, moves } = moveVisual(row.solution_visual, row.solution, d.solution);
          patch.solution_visual = visual;
          console.log(`  ${d.id.slice(0, 8)} animation steps ${moves.join(", ")}`);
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
      const optionPatch = next.flatMap((o, i) => {
        const set: Record<string, unknown> = {};
        if (o.text !== opts[i].text) set.text = o.text;
        if (o.is_correct !== opts[i].is_correct) set.is_correct = o.is_correct;
        return Object.keys(set).length ? [{ id: o.id, set }] : [];
      });
      const oldKey = numeric ? String(row.numeric_answer) : opts.find((o) => o.is_correct)?.label;
      const newKey = numeric ? `${num}${d.newNumericMax ? ` to ${d.newNumericMax}` : ""}` : next.find((o) => o.is_correct)?.label;
      const what = [
        d.stem?.map((e) => `stem "${e.from}" -> "${e.to}"`).join("; "),
        optionEdits.map((e) => `option ${e.label} "${e.from}" -> "${e.to}"`).join("; "),
        oldKey !== newKey && `key ${oldKey} -> ${newKey}`,
        d.figure && "figure rebuilt from the source paper",
        d.solution && "solution rewritten",
      ].filter(Boolean).join("; ");
      const verdict = oldKey !== newKey ? "key_fixed" : d.stem || d.optionFix || d.figure ? "stem_fixed" : "solution_rewritten";
      plans.push({ d, row, patch, optionPatch, hindi, hash, verdict, note: `${what}. ${d.proof ?? d.left ?? "Doubt settled: a note added or the working made clear."} Owner: settle all, 2027-01-01.` });
      if (verdict !== "solution_rewritten") console.log(`${d.id.slice(0, 8)} ${verdict}: ${what}`);
    } catch (e) {
      problems.push(`${d.id}: ${(e as Error).message}`);
    }
  }
  console.log(`${plans.length} to write, ${problems.length} refused`);
  for (const p of problems) console.log(`  !! ${p}`);
  if (!apply) return console.log("DRY RUN. Re-run with --apply to write.");

  for (const { d, row, patch, optionPatch, hindi, hash, verdict, note } of plans) {
    if (d.figure) {
      const path = `${row.org_id}/${randomUUID()}.png`;
      const { error } = await db.storage.from("question-images").upload(path, readFileSync(join(dirname(file), d.figure)), { contentType: "image/png", upsert: false });
      if (error) throw error;
      patch.image_url = path;
    }
    const { data, error } = await db.from("questions").update(patch).eq("id", row.id).eq("content_hash", row.content_hash).select("id");
    if (error) throw new Error(`${row.id}: ${error.message}`);
    if (data.length !== 1) throw new Error(`${row.id}: no row written`);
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
