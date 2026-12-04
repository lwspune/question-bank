/**
 * Line up the writer and checker drafts of one slice (QUESTION_PAGES_SPEC.md
 * 8.5) and write the settle sheet the main session reads: every disagreement
 * with both passes' reasons and working, plus a sample of agreed rows to spot
 * check. Read-only; no database.
 *
 *   npx tsx scripts/option-reasons/compare-drafts.ts --batch=calibration-1 --slice=3 [--spot=8]
 *
 * Writes generated-papers/option-reasons/<batch>/settle-<slice>.md and prints
 * the counts.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { compareDrafts, type DraftRow } from "../../src/lib/optionReasons/compare";

function arg(name: string, fallback?: string): string {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  if (hit) return hit.slice(name.length + 3);
  if (fallback !== undefined) return fallback;
  throw new Error(`--${name}= is required`);
}

type Row = DraftRow & { working?: string; key_doubt?: string };
type SliceQuestion = {
  question_id: string;
  subject: string;
  stem: string;
  context: string | null;
  options: { label: string; text: string; is_key: boolean }[];
  students_per_wrong_option: Record<string, number>;
};

const batch = arg("batch");
const sliceNo = arg("slice");
const spot = Number(arg("spot", "8"));
const dir = join("generated-papers", "option-reasons", batch);
const slice = JSON.parse(readFileSync(join(dir, `slice-${sliceNo}.json`), "utf8")) as SliceQuestion[];
const writer = JSON.parse(readFileSync(join(dir, `writer-${sliceNo}.json`), "utf8")) as Row[];
const checker = JSON.parse(readFileSync(join(dir, `checker-${sliceNo}.json`), "utf8")) as Row[];

const { rows, agreement } = compareDrafts(writer, checker);
const qById = new Map(slice.map((q) => [q.question_id, q]));
const doubts = new Set([...writer, ...checker].filter((r) => r.key_doubt).map((r) => r.question_id));

const fmt = (r: Row | null) =>
  !r ? "_(no row)_" : r.no_common_reason ? "**no common reason**" : `**${r.mistake_kind}**: ${r.reason}\n  - working: ${r.working ?? ""}`;

const lines: string[] = [`# Settle sheet: ${batch} slice ${sliceNo}`, ""];
const counts = new Map<string, number>();
for (const r of rows) counts.set(r.verdict, (counts.get(r.verdict) ?? 0) + 1);
lines.push(`Agreement ${(agreement * 100).toFixed(0)}% · ${[...counts].map(([k, n]) => `${k} ${n}`).join(" · ")} · key doubts ${doubts.size}`, "");

const section = (title: string, list: typeof rows) => {
  lines.push(`## ${title} (${list.length})`, "");
  for (const r of list) {
    const q = qById.get(r.question_id);
    const opt = q?.options.find((o) => o.label === r.label);
    const key = q?.options.find((o) => o.is_key);
    lines.push(
      `### ${r.question_id.slice(0, 8)} ${r.label} · ${q?.subject ?? ""} · ${q?.students_per_wrong_option[r.label] ?? 0} students`,
      `Q: ${(q?.context ? `${q.context} ` : "") + (q?.stem ?? "")}`.slice(0, 600),
      `Key ${key?.label}: ${key?.text ?? ""} · This option ${r.label}: ${opt?.text ?? ""}`,
      `- writer: ${fmt(r.writer as Row | null)}`,
      `- checker: ${fmt(r.checker as Row | null)}`,
      ""
    );
  }
};

section("Key doubts", rows.filter((r) => doubts.has(r.question_id)));
section("Disagreements", rows.filter((r) => r.verdict !== "agree" && !doubts.has(r.question_id)));
const agreed = rows.filter((r) => r.verdict === "agree" && !doubts.has(r.question_id));
// A fixed spread through the slice, so a re-run reads the same sample.
const step = Math.max(1, Math.floor(agreed.length / Math.max(1, spot)));
section("Spot check (agreed)", agreed.filter((_, i) => i % step === 0).slice(0, spot));

writeFileSync(join(dir, `settle-${sliceNo}.md`), lines.join("\n") + "\n");
console.log(lines[2]);
console.log(`wrote ${join(dir, `settle-${sliceNo}.md`)}`);
