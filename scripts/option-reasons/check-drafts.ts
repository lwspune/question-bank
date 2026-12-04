/**
 * Check a writer or checker draft against its slice (QUESTION_PAGES_SPEC.md
 * 8.5). Read-only, no database: agents run it on their own draft before they
 * hand it back. The rules are lib/optionReasons/validate.ts, the same ones the
 * batch commit will run.
 *
 *   npx tsx scripts/option-reasons/check-drafts.ts --batch=calibration-1 --slice=3 --file=writer-3.json
 *
 * Prints one line per problem (at most 40) and a total; exits 1 on any problem.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { validateQuestionEntries, type ReasonEntry } from "../../src/lib/optionReasons/validate";

function arg(name: string): string {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  if (!hit) throw new Error(`--${name}= is required`);
  return hit.slice(name.length + 3);
}

type SliceQuestion = { question_id: string; content_hash: string; options: { label: string; is_key: boolean }[] };
type DraftRow = Omit<ReasonEntry, "checked_how"> & { checked_how?: ReasonEntry["checked_how"]; working?: string; key_doubt?: string };

const dir = join("generated-papers", "option-reasons", arg("batch"));
const slice = JSON.parse(readFileSync(join(dir, `slice-${arg("slice")}.json`), "utf8")) as SliceQuestion[];
const draft = JSON.parse(readFileSync(join(dir, arg("file")), "utf8")) as DraftRow[];

const problems: string[] = [];
const byQ = new Map<string, DraftRow[]>();
for (const r of draft) byQ.set(r.question_id, [...(byQ.get(r.question_id) ?? []), r]);
for (const q of slice) {
  const rows = byQ.get(q.question_id) ?? [];
  byQ.delete(q.question_id);
  problems.push(
    ...validateQuestionEntries(
      rows.map((r) => ({ ...r, checked_how: r.checked_how ?? "both_agreed" })),
      { id: q.question_id, contentHash: q.content_hash, options: q.options.map((o) => ({ label: o.label, isCorrect: o.is_key })) }
    )
  );
}
for (const id of byQ.keys()) problems.push(`${id}: not in this slice`);

for (const p of problems.slice(0, 40)) console.log(p);
const doubts = draft.filter((r) => r.key_doubt).length;
console.log(`${draft.length} rows, ${slice.length} questions, ${problems.length} problem(s), ${doubts} key doubt(s)`);
process.exitCode = problems.length ? 1 : 0;
