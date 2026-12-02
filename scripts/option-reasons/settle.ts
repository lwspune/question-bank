/**
 * Settle one slice into the batch file (QUESTION_PAGES_SPEC.md 8.3, 8.5).
 * The main session's decisions turn the two blind drafts into final rows:
 *
 *   - an agreed row takes the CHECKER's sentence (checked_how both_agreed, or
 *     recomputed): the checkers wrote under the brief's "lead with the pull"
 *     rule (added 2026-12-02 after the writers ran), and theirs read better;
 *     `--prefer=writer` flips it;
 *   - every disagreement needs a decision in decisions-<slice>.json:
 *       { question_id, label, take: "writer" | "checker" | "own",
 *         reason?, no_common_reason?, mistake_kind?, checked_how? }
 *     ("own" = the main session's re-derived row; checked_how settled_by_hand);
 *   - a question with a key doubt needs { question_id, label: "*", key_ok }:
 *     key_ok false holds the question out of the batch (its key is fixed in
 *     place first, then it rejoins a later batch).
 *
 * Every row then passes validateQuestionEntries; one problem and nothing is
 * written. Read-only on the database.
 *
 *   npx tsx scripts/option-reasons/settle.ts --batch=calibration-1 --slice=3
 *
 * `--kind-differs=checker` (or writer) settles a row where both passes give a
 * reason and differ only in mistake_kind by taking that pass's row: from batch
 * 2 on, both passes lead with the pull, and a label difference is not a
 * disagreement about the slip. The main session still reads every such row on
 * the settle sheet and overrides by decision.
 *
 * `--mode=verified` (batch 5 on, VERIFY_BRIEF.md): one writer and a verifier.
 * The writer's rows are the base; every row the verifier flags in
 * verify-<slice>.json needs a decision (take "writer" to keep it, "own", or
 * "suggested" for the verifier's suggestion), and a key_doubt flag ("label":
 * "*") needs a key decision like any other doubt.
 *
 * A decision's question_id may be the 8-character prefix the settle sheet
 * shows; it must match exactly one question of the slice.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { compareDrafts, type DraftRow } from "../../src/lib/optionReasons/compare";
import { validateQuestionEntries, type ReasonEntry, type CheckedHow, type MistakeKind } from "../../src/lib/optionReasons/validate";

function arg(name: string, fallback?: string): string {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  if (hit) return hit.slice(name.length + 3);
  if (fallback !== undefined) return fallback;
  throw new Error(`--${name}= is required`);
}

type Row = DraftRow & { content_hash: string; checked_how?: CheckedHow; key_doubt?: string };
type Decision = {
  question_id: string;
  label: string;
  take?: "writer" | "checker" | "own" | "suggested";
  reason?: string | null;
  no_common_reason?: boolean;
  mistake_kind?: MistakeKind | null;
  checked_how?: CheckedHow;
  key_ok?: boolean;
};
type SliceQuestion = { question_id: string; content_hash: string; options: { label: string; is_key: boolean }[] };

const batch = arg("batch");
const sliceNo = arg("slice");
const dir = join("generated-papers", "option-reasons", batch);
const slice = JSON.parse(readFileSync(join(dir, `slice-${sliceNo}.json`), "utf8")) as SliceQuestion[];
const mode = arg("mode", "blind");
type Flag = { question_id: string; label: string; flag: string; note?: string; suggested?: string };
const writer = JSON.parse(readFileSync(join(dir, `writer-${sliceNo}.json`), "utf8")) as Row[];
// Verified mode has no second author: the writer stands in for the checker, so every row "agrees"
// and the verifier's flags are what need deciding.
const checker = mode === "verified" ? writer : (JSON.parse(readFileSync(join(dir, `checker-${sliceNo}.json`), "utf8")) as Row[]);
const flags = mode === "verified" ? (JSON.parse(readFileSync(join(dir, `verify-${sliceNo}.json`), "utf8")) as Flag[]) : [];
const decisionsPath = join(dir, `decisions-${sliceNo}.json`);
const decisions = existsSync(decisionsPath) ? (JSON.parse(readFileSync(decisionsPath, "utf8")) as Decision[]) : [];
const prefer = arg("prefer", "checker");
const kindDiffers = arg("kind-differs", "");
const fullId = (id: string): string => {
  const hits = slice.filter((q) => q.question_id.startsWith(id));
  if (hits.length !== 1) throw new Error(`decision id ${id} matches ${hits.length} questions in slice ${sliceNo}`);
  return hits[0].question_id;
};
const decided = new Map(decisions.map((d) => [`${fullId(d.question_id)} ${d.label}`, d]));

const { rows } = compareDrafts(writer, checker);
const doubted = new Set([...writer, ...checker].filter((r) => r.key_doubt).map((r) => r.question_id));
const flagged = new Map<string, Flag>();
for (const f of flags) {
  const id = fullId(f.question_id);
  if (f.label === "*" || f.flag === "key_doubt") doubted.add(id);
  else flagged.set(`${id} ${f.label}`, f);
}
const problems: string[] = [];
const out: ReasonEntry[] = [];
const heldOut: string[] = [];

for (const q of slice) {
  // A question can be held out by decision even when no pass doubted its key (a borderline item).
  const hold = decided.get(`${q.question_id} *`);
  if (hold?.key_ok === false) {
    heldOut.push(q.question_id);
    continue;
  }
  if (doubted.has(q.question_id)) {
    const k = hold;
    if (k?.key_ok === undefined) {
      problems.push(`${q.question_id}: key doubt not settled (add { label: "*", key_ok })`);
      continue;
    }
    if (!k.key_ok) {
      heldOut.push(q.question_id);
      continue;
    }
  }
  const entries: ReasonEntry[] = [];
  for (const r of rows.filter((x) => x.question_id === q.question_id)) {
    const d = decided.get(`${r.question_id} ${r.label}`);
    const w = r.writer as Row | null;
    const c = r.checker as Row | null;
    let pick: { reason: string | null; no_common_reason: boolean; mistake_kind: MistakeKind | null; checked_how: CheckedHow } | null = null;
    if (d?.take === "suggested") {
      const f = flagged.get(`${r.question_id} ${r.label}`);
      const sug = f?.suggested?.trim();
      if (!sug) {
        problems.push(`${r.question_id} ${r.label}: take "suggested" but the flag has no suggestion`);
        continue;
      }
      pick =
        sug === "no_common_reason"
          ? { reason: null, no_common_reason: true, mistake_kind: null, checked_how: "settled_by_hand" }
          : { reason: sug, no_common_reason: false, mistake_kind: d.mistake_kind ?? w?.mistake_kind ?? "other", checked_how: "settled_by_hand" };
    } else if (d?.take === "own") {
      pick = {
        reason: d.reason ?? null,
        no_common_reason: !!d.no_common_reason,
        mistake_kind: d.mistake_kind ?? null,
        checked_how: d.checked_how ?? "settled_by_hand",
      };
    } else if (d?.take === "writer" || d?.take === "checker") {
      const src = d.take === "writer" ? w : c;
      if (src) pick = { reason: src.reason, no_common_reason: src.no_common_reason, mistake_kind: src.mistake_kind, checked_how: d.checked_how ?? "settled_by_hand" };
    } else if (r.verdict === "kind_differs" && (kindDiffers === "checker" || kindDiffers === "writer") && w && c) {
      const src = kindDiffers === "writer" ? w : c;
      pick = { reason: src.reason, no_common_reason: false, mistake_kind: src.mistake_kind, checked_how: "settled_by_hand" };
    } else if (flagged.has(`${r.question_id} ${r.label}`) && !d) {
      problems.push(`${r.question_id} ${r.label}: flagged ${flagged.get(`${r.question_id} ${r.label}`)!.flag}, no decision`);
      continue;
    } else if (r.verdict === "agree" && w && c) {
      const src = prefer === "writer" ? w : c;
      const recomputed = w.checked_how === "recomputed" || c.checked_how === "recomputed";
      pick = { reason: src.reason, no_common_reason: src.no_common_reason, mistake_kind: src.mistake_kind, checked_how: recomputed ? "recomputed" : mode === "verified" ? "verifier_passed" : "both_agreed" };
    }
    if (!pick) {
      problems.push(`${r.question_id} ${r.label}: ${r.verdict}, no decision`);
      continue;
    }
    entries.push({ question_id: q.question_id, label: r.label, content_hash: q.content_hash, ...pick });
  }
  const qProblems = validateQuestionEntries(entries, {
    id: q.question_id,
    contentHash: q.content_hash,
    options: q.options.map((o) => ({ label: o.label, isCorrect: o.is_key })),
  });
  problems.push(...qProblems);
  if (!qProblems.length) out.push(...entries);
}

if (problems.length) {
  for (const p of problems.slice(0, 40)) console.log(p);
  console.log(`${problems.length} problem(s): nothing written`);
  process.exitCode = 1;
} else {
  const batchFile = join("scripts", "option-reasons", "batches", `${batch}.json`);
  const existing = existsSync(batchFile) ? (JSON.parse(readFileSync(batchFile, "utf8")) as ReasonEntry[]) : [];
  const ids = new Set(slice.map((q) => q.question_id));
  const merged = [...existing.filter((e) => !ids.has(e.question_id)), ...out].sort(
    (a, b) => a.question_id.localeCompare(b.question_id) || a.label.localeCompare(b.label)
  );
  writeFileSync(batchFile, JSON.stringify(merged, null, 2) + "\n");
  const none = out.filter((e) => e.no_common_reason).length;
  console.log(`slice ${sliceNo}: ${out.length} rows (${none} no_common_reason), held out ${heldOut.length} for key fixes: ${heldOut.join(", ") || "none"}`);
  console.log(`batch file now ${merged.length} rows: ${batchFile}`);
}
