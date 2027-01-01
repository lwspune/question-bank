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
 * `hint`, `steps` (the Step by step set) and `visual` (a whole new animation)
 * replace what the card shows beside the solution. A row whose solution changes
 * must bring new `steps` when it has a set, or the set would silently go stale.
 * `retag` moves a question to another topic of its chapter with its notes tag.
 *
 * Any change to what the question says (text, options, key, number, figure) is
 * refused unless `source` says what the original prints, where, and whose slip
 * it was (scripts/lib/settleSource.ts). `questionNumber` corrects the printed
 * number alone.
 *
 * A question with a Hindi translation must bring the same change for it
 * (`hindiSolution`, `hindiStem`), or the row is refused.
 */
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { rowHash, storedRowHash } from "../lib/rowHash";
import { solutionHash } from "../../src/lib/chat/boardAnswer";
import { loadChapterMetas } from "../../src/lib/notes/chapterMetaSource";
import { hintProblems } from "../../src/lib/questions/hintCheck";
import { type SharedCheck, type StoredStepSet } from "../../src/lib/steps/core";
import { checkVisual, parseSolutionVisual, sentenceStarts, solutionFingerprint, stepTexts } from "../../src/lib/visuals/visual";
import { latexToPlainText } from "../grounding/lib";
import { type Source, sourceProblem } from "../lib/settleSource";
import { solutionProblems } from "../lib/solutionText";
import { stepSetProblems } from "../lib/stepSetCheck";
import { chapterConcepts } from "../steps/lib";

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
  hint?: string; steps?: StoredStepSet; visual?: Visual;
  /** [subtopic name, notes subtopic slug, notes concept slug]: the question now belongs to another topic of its chapter. */
  retag?: [string, string, string];
  questionNumber?: Edit;
  source?: Source;
};
type Visual = { fingerprint: string; steps: { from: number }[] };
type Row = {
  id: string; question_number: string | null; text: string; context: string | null; solution: string; content_hash: string; question_format: string; numeric_answer: number | null;
  plain_text: string | null; image_url: string | null; solution_visual: Visual | null; exam_id: string; org_id: string; chapter_id: string; hint: string | null;
  question_steps: { steps: StoredStepSet; solution_hash: string } | null; question_concept_tags: { subtopic_slug: string; concept_slug: string }[];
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

/** A corrected number says nothing about the answer, so it must not be recorded as the answer worked again. */
const numberOnly = (d: Decision) => Boolean(d.questionNumber) && !d.text && !d.stem && !d.options && !d.optionFix && !d.newKey && !d.solution;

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
      .select("id, question_number, text, context, solution, content_hash, question_format, numeric_answer, plain_text, image_url, solution_visual, exam_id, org_id, chapter_id, hint, question_steps(steps, solution_hash), question_concept_tags(subtopic_slug, concept_slug), options(id, label, text, is_correct, image_url), question_translations(lang, text, solution)")
      .in("id", decisions.slice(i, i + 100).map((d) => d.id));
    if (error) throw error;
    for (const r of data as unknown as Row[]) rows.set(r.id, r);
  }

  const banks = new Map<string, Map<string, SharedCheck>>();
  const bankOf = async (chapter: string) => {
    if (!banks.has(chapter)) {
      const { data, error } = await db.from("step_checks").select("*").eq("chapter_id", chapter).is("retired_at", null);
      if (error) throw error;
      banks.set(chapter, new Map(data.map((c) => [c.id, { id: c.id, kind: c.kind, concept: c.concept, conceptName: c.concept_name, question: c.question, options: c.options, right: c.right_option } as SharedCheck])));
    }
    return banks.get(chapter)!;
  };
  // The published summaries: loading every chapter's source here opens thousands of files.
  const metas = decisions.some((d) => d.steps || d.retag) ? await loadChapterMetas() : new Map();
  const conceptTree = [...metas].map(([key, m]) => [key, "", m.subtopics]) as unknown as Parameters<typeof chapterConcepts>[0];

  const problems: string[] = [];
  const plans: { d: Decision; row: Row; patch: Record<string, unknown>; optionPatch: { id: string; set: Record<string, unknown> }[]; hindi: Record<string, unknown>; newOptions: Record<string, unknown>[] | null; hash: string; note: string; verdict: string; steps: Record<string, unknown> | null }[] = [];
  for (const d of decisions) {
    try {
      const row = rows.get(d.id);
      if (!row) throw new Error("no such question");
      if (d.verdict === "leave" && !d.solution) continue; // already warns; nothing to write
      const unsourced = sourceProblem(d);
      if (unsourced) throw new Error(unsourced);
      if (d.questionNumber && row.question_number !== d.questionNumber.from) throw new Error(`its number is "${row.question_number}", not "${d.questionNumber.from}"`);
      const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label));
      const numeric = row.question_format === "numeric";
      const toNumeric = d.format ? d.format === "numeric" : numeric;
      if (toNumeric !== numeric && (toNumeric ? d.newNumeric === undefined : Object.keys(d.options ?? {}).length !== 4 || !d.newKey)) {
        throw new Error("a format change needs the number, or four options and a key");
      }
      /** A written or number question that becomes an MCQ gets its four options now. */
      const gainsOptions = row.question_format !== "mcq" && d.format === "mcq";
      if (gainsOptions && (Object.keys(d.options ?? {}).length !== 4 || !d.newKey)) throw new Error("a format change needs the number, or four options and a key");
      const nextFormat = d.format ?? row.question_format;
      const hashOf = (text: string, o: typeof opts, format: string) => rowHash(format, text, row.context, o);

      const optionEdits = [d.optionFix ?? []].flat();
      const text = (d.stem ?? []).reduce(once, d.text ?? row.text);
      const base = gainsOptions ? ["A", "B", "C", "D"].map((label) => ({ id: "", label, text: "", is_correct: false, image_url: null })) : opts;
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
        if (!d.oldHash && storedRowHash(row.question_format, row.text, row.context, opts) !== row.content_hash) throw new Error("stored hash cannot be reproduced");
        hash = hashOf(text, next, nextFormat);
        if (hash !== row.content_hash) {
          const { data: clash, error } = await db.from("questions").select("id").eq("exam_id", row.exam_id).eq("org_id", row.org_id).eq("content_hash", hash);
          if (error) throw error;
          if (clash.length) throw new Error(`the corrected question already exists: ${clash[0].id}`);
        }
      }
      const patch: Record<string, unknown> = {};
      if (d.questionNumber) patch.question_number = d.questionNumber.to;
      if (text !== row.text) {
        patch.text = text;
        if (row.plain_text) patch.plain_text = latexToPlainText([row.context, text].filter(Boolean).join("\n"));
      }
      if (hash !== row.content_hash) patch.content_hash = hash;
      if (d.newNumeric !== undefined) Object.assign(patch, { numeric_answer: d.newNumeric, numeric_answer_max: d.newNumericMax ?? null });
      if (nextFormat !== row.question_format) Object.assign(patch, { question_format: toNumeric ? "numeric" : "mcq" }, toNumeric ? {} : { numeric_answer: null, numeric_answer_max: null });
      if (d.clearVisual) patch.solution_visual = null;
      const visual = row.solution_visual && (JSON.parse((d.visualEdits ?? []).reduce((t, [from, to]) => t.split(from).join(to), JSON.stringify(row.solution_visual))) as Visual);
      if (d.solution) {
        const bad = solutionProblems(d.solution);
        if (bad.length) throw new Error(`solution: ${bad.join("; ")}`);
        patch.solution = d.solution;
        if (visual && !d.dropVisualMatch && !d.clearVisual && !d.visual) {
          const { visual: moved, moves } = moveVisual(visual, row.solution, d.solution);
          if (d.visualFrom) moved.steps = moved.steps.map((s, i) => ({ ...s, from: d.visualFrom![i] }));
          patch.solution_visual = moved;
          console.log(`  ${d.id.slice(0, 8)} animation steps ${d.visualFrom?.join(", ") ?? moves.join(", ")}`);
        }
      }
      const solution = d.solution ?? row.solution;
      if (d.visual) {
        const parsed = parseSolutionVisual({ ...d.visual, fingerprint: solutionFingerprint(solution) });
        if (!parsed.ok) throw new Error(`animation: ${parsed.error}`);
        const check = checkVisual(parsed.visual);
        if (!check.ok) throw new Error(`animation: its own working gives ${check.value}, its answer says ${parsed.visual.answer.value}`);
        const texts = stepTexts(parsed.visual, solution);
        if (!texts) throw new Error("animation: its steps do not fit the solution");
        patch.solution_visual = { ...d.visual, fingerprint: solutionFingerprint(solution) };
        if (process.argv.includes("--show")) texts.forEach((t, i) => console.log(`  ${d.id.slice(0, 8)} ${d.visual!.steps[i].from} ${t.replace(/\s+/g, " ").slice(0, 150)}`));
      }
      const key = next.find((o) => o.is_correct);
      if (d.hint) {
        const bad = hintProblems(d.hint, { format: nextFormat as "mcq", text, context: row.context, options: next.map((o) => ({ label: o.label, text: o.text, isCorrect: o.is_correct })), numericAnswer: num });
        if (bad.length) throw new Error(`hint: ${bad.join("; ")}`);
        patch.hint = d.hint;
      }
      const tags = d.retag ? [d.retag[1]] : row.question_concept_tags.map((t) => t.subtopic_slug);
      const live = row.question_steps?.solution_hash === solutionHash(row.solution) ? row.question_steps.steps : null;
      if (d.solution && live && !d.steps) throw new Error("its step set needs the same change");
      const set = d.steps ?? (moved ? live : null);
      if (set) {
        const bad = stepSetProblems(set, {
          stem: text, context: row.context, correctLabel: key?.label ?? null, correctOptionText: key?.text ?? null, numericAnswer: toNumeric ? num : null,
          concepts: chapterConcepts(conceptTree, tags), bank: await bankOf(row.chapter_id),
        });
        if (bad.length) throw new Error(`steps: ${bad.join("; ")}`);
      }
      const steps = d.steps ? { steps: d.steps, solution_hash: solutionHash(solution), checks: d.steps.steps.filter((s) => s.check).length, updated_at: new Date().toISOString() } : null;
      if (d.retag) {
        if (!chapterConcepts(conceptTree, tags).has(`${d.retag[1]}/${d.retag[2]}`)) throw new Error("retag: no such notes concept");
        const { data: sub, error } = await db.from("subtopics").select("id").eq("chapter_id", row.chapter_id).eq("name", d.retag[0]);
        if (error) throw error;
        if (sub.length !== 1) throw new Error(`retag: no topic "${d.retag[0]}" in its chapter`);
        patch.subtopic_id = sub[0].id;
      }
      const hi = row.question_translations.find((t) => t.lang === "hi");
      const hindi: Record<string, unknown> = {};
      if (hi) {
        if (d.solution && hi.solution && !d.hindiSolution) throw new Error("its Hindi solution needs the same change");
        if (text !== row.text && !d.hindiStem) throw new Error("its Hindi text needs the same change");
        if (d.hindiSolution) hindi.solution = d.hindiSolution;
        if (d.hindiStem) hindi.text = d.hindiStem.reduce(once, hi.text);
      }
      const newOptions = gainsOptions ? next.map((o) => ({ question_id: row.id, label: o.label, text: o.text, is_correct: o.is_correct })) : null;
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
        nextFormat !== row.question_format && `${row.question_format} -> ${d.format}`,
        d.stem?.map((e) => `stem "${e.from}" -> "${e.to}"`).join("; "),
        optionEdits.map((e) => `option ${e.label} "${e.from}" -> "${e.to}"`).join("; "),
        oldKey !== newKey && `key ${oldKey} -> ${newKey}`,
        d.figure && "figure rebuilt from the source paper",
        d.figure === null && "figure removed",
        d.optionFigures && `option pictures ${Object.keys(d.optionFigures).join(", ")} redrawn from the source paper`,
        d.solution && "solution rewritten",
        d.hint && "hint rewritten",
        d.steps && "step set rewritten",
        d.visual && "animation redrawn",
        d.retag && `topic moved to ${d.retag[0]}`,
        d.questionNumber && `question number "${d.questionNumber.from}" -> "${d.questionNumber.to}"`,
        d.source && `original (${d.source.file}, ${d.source.at}) prints: ${d.source.prints}; slip: ${d.source.slip}`,
      ].filter(Boolean).join("; ");
      const verdict = oldKey !== newKey ? "key_fixed" : d.stem || d.text || d.options || d.optionFix || d.optionFigures || d.figure !== undefined || d.questionNumber ? "stem_fixed" : "solution_rewritten";
      plans.push({ d, row, patch, optionPatch, hindi, newOptions, hash, verdict, steps, note: `${what}. ${d.proof ?? d.left ?? "Doubt settled: a note added or the working made clear."} Owner: settle all, 2027-01-01.` });
      if (verdict !== "solution_rewritten") console.log(`${d.id.slice(0, 8)} ${verdict}: ${what}`);
    } catch (e) {
      problems.push(`${d.id}: ${(e as Error).message}`);
    }
  }
  console.log(`${plans.length} to write, ${problems.length} refused`);
  for (const p of problems) console.log(`  !! ${p}`);
  if (!apply) return console.log("DRY RUN. Re-run with --apply to write.");

  for (const { d, row, patch, optionPatch, hindi, newOptions, hash, verdict, note, steps } of plans) {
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
    if (steps) {
      const { error: sErr } = await db.from("question_steps").update(steps).eq("question_id", row.id);
      if (sErr) throw new Error(`${row.id}: step set not written: ${sErr.message}`);
    }
    if (d.retag) {
      // Insert first, so a failure never leaves the question with no tag.
      const { error: iErr } = await db.from("question_concept_tags").upsert({ question_id: row.id, subtopic_slug: d.retag[1], concept_slug: d.retag[2], tagged_by_llm: true });
      if (iErr) throw new Error(`${row.id}: tag not added: ${iErr.message}`);
      for (const t of row.question_concept_tags) {
        if (t.subtopic_slug === d.retag[1] && t.concept_slug === d.retag[2]) continue;
        const { error: tErr } = await db.from("question_concept_tags").delete().eq("question_id", row.id).eq("subtopic_slug", t.subtopic_slug).eq("concept_slug", t.concept_slug);
        if (tErr) throw new Error(`${row.id}: old tag not removed: ${tErr.message}`);
      }
    }
    const { error: rErr } = await db.from("question_reviews").insert({
      question_id: row.id, reviewed_content_hash: hash, method: verdict === "solution_rewritten" ? "solution_audit" : numberOnly(d) ? "structural_probe" : "blind_rederivation",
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
