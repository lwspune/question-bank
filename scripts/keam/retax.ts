/**
 * Regroup KEAM Engineering or Pharmacy subtopics for the notes pages, from one or more re-cut plans.
 *
 *   npx tsx scripts/keam/retax.ts <plan.json> [<plan.json> ...]            # dry run
 *   npx tsx scripts/keam/retax.ts <plan.json> [...] --write                # source JSON + SQL files
 *
 * A plan is { dump, subject, chapter, pages: { "<subtopic>": "<8-hex ids>" } }, its dump the
 * _cdsk_<code>.json beside it. This never talks to the database: --write patches
 * scripts/keam/data/*.questions.json and leaves generated-papers/keam-recut.sql plus its undo,
 * keam-recut-undo.sql. Back the database up, then run the first with
 *   psql "$URL" -1 -v ON_ERROR_STOP=1 -f generated-papers/keam-recut.sql
 * The SQL raises (and changes nothing) if any row has moved since the dump. It leaves emptied
 * subtopics where they are. Pure core: retaxLib.ts.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { planToMoves, type RecutPlan } from "../neet/retaxLib";
import { buildRecutSql, paperOfSource, patchSubtopic, type RecutChange } from "./retaxLib";

const args = process.argv.slice(2);
const write = args.includes("--write");
const planPaths = args.filter((a) => !a.startsWith("--"));
if (!planPaths.length) throw new Error("usage: retax.ts <plan.json> [...] [--write]");

type DumpRow = { id: string; number: string; sourceFile: string; subtopic: string };
const files = new Map<string, { raw: string; was: string }>();
const forward: string[] = [];
const undo: string[] = [];

for (const path of planPaths) {
  const plan = JSON.parse(readFileSync(path, "utf8")) as RecutPlan & { dump: string; chapter: string };
  const dump = JSON.parse(readFileSync(join(dirname(path), plan.dump), "utf8")) as { chapter: string; chapterId: string; questions: DumpRow[] };
  const r = planToMoves(plan, dump.questions as never);
  if (r.errors.length) throw new Error(`${path}: ${r.errors.slice(0, 10).join("; ")}`);
  if (dump.chapter !== plan.chapter) throw new Error(`${path}: the dump is ${dump.chapter}, the plan ${plan.chapter}`);
  const rows = new Map(dump.questions.map((q) => [q.id, q]));
  const changes: RecutChange[] = [];
  for (const m of r.moves) {
    const row = rows.get(m.id)!;
    const paper = paperOfSource(row.sourceFile);
    if (!paper) throw new Error(`${m.id}: unknown source ${row.sourceFile}`);
    const file = join("scripts/keam/data", `${paper}.questions.json`);
    if (!files.has(file)) {
      const raw = readFileSync(file, "utf8");
      files.set(file, { raw, was: raw });
    }
    const f = files.get(file)!;
    f.raw = patchSubtopic(f.raw, Number(row.number), plan.chapter, m.subtopic);
    if (row.subtopic !== m.subtopic) changes.push({ id: m.id, from: row.subtopic, to: m.subtopic });
  }
  const kept = new Set(r.moves.map((m) => m.subtopic));
  const emptied = [...new Set(dump.questions.map((q) => q.subtopic))].filter((s) => !kept.has(s));
  console.log(`${plan.chapter}: ${r.moves.length} rows, ${changes.length} to move, ${kept.size} pages, ${emptied.length} subtopics left empty`);
  if (!changes.length) continue;
  forward.push(buildRecutSql({ chapterId: dump.chapterId, changes }));
  undo.push(buildRecutSql({ chapterId: dump.chapterId, changes: changes.map((c) => ({ id: c.id, from: c.to, to: c.from })) }));
}

const dirty = [...files].filter(([, f]) => f.raw !== f.was);
console.log(`source files to change: ${dirty.length}`);
if (!write) {
  console.log("dry run: nothing written (add --write)");
} else {
  for (const [path, f] of dirty) {
    JSON.parse(f.raw);
    writeFileSync(path, f.raw);
  }
  writeFileSync("generated-papers/keam-recut.sql", forward.join("\n"));
  writeFileSync("generated-papers/keam-recut-undo.sql", undo.join("\n"));
  console.log("wrote generated-papers/keam-recut.sql and keam-recut-undo.sql");
}
