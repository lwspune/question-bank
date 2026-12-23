/**
 * Pass A input: one folder per chapter for drafting its bank of shared checks
 * (migration 0374 step_checks). Reads only the batch's questions-NNN.json (run
 * export.ts first); no database. Run from the MAIN checkout:
 *
 *   npx tsx --tsconfig ../qb-steps/tsconfig.json ../qb-steps/scripts/steps/bank-export.ts --batch=pcm12 [--slices=217,005]
 *
 * Writes generated-papers/steps/<batch>/bank/<chapter key>/input.json: the
 * chapter's exam, subject and name, its notes concept cards (every card any of
 * its questions' tags reach), and up to 80 of its solutions spread across the
 * chapter (enough to see which ideas recur), plus bank/chapters.json: chapter
 * key -> the slices it spans. --slices limits it to the chapters those slices
 * touch. An existing input.json is kept (the bank may already be drafted).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chapterKey, sampleEvenly } from "./lib";

type ExportQ = {
  id: string;
  exam: string;
  subject: string | null;
  chapter: string | null;
  text: string;
  context: string | null;
  solution: string;
  concepts: { key: string; name: string }[];
};

const SAMPLES = 80;
const clip = (t: string | null, n: number) => (t && t.length > n ? `${t.slice(0, n)} ...` : t);

function main() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const only = get("slices")?.split(",").map((s) => s.trim().padStart(3, "0"));
  const dir = join(process.cwd(), "generated-papers", "steps", batch);

  const chapters = new Map<string, { exam: string; subject: string; chapter: string; slices: Set<string>; qs: ExportQ[] }>();
  for (const f of readdirSync(dir).filter((n) => /^questions-\d{3}\.json$/.test(n)).sort()) {
    const slice = f.slice(10, 13);
    for (const q of JSON.parse(readFileSync(join(dir, f), "utf8")) as ExportQ[]) {
      const key = chapterKey(q.exam, q.subject ?? "", q.chapter ?? "");
      let c = chapters.get(key);
      if (!c) chapters.set(key, (c = { exam: q.exam, subject: q.subject ?? "", chapter: q.chapter ?? "", slices: new Set(), qs: [] }));
      c.slices.add(slice);
      c.qs.push(q);
    }
  }
  const wanted = [...chapters.entries()].filter(([, c]) => !only || [...c.slices].some((s) => only.includes(s)));
  mkdirSync(join(dir, "bank"), { recursive: true });

  let written = 0;
  for (const [key, c] of wanted) {
    const folder = join(dir, "bank", key);
    mkdirSync(folder, { recursive: true });
    if (existsSync(join(folder, "input.json"))) continue;
    const concepts = new Map<string, string>();
    for (const q of c.qs) for (const k of q.concepts) concepts.set(k.key, k.name);
    const samples = sampleEvenly(c.qs, SAMPLES).map((q) => ({ text: clip(q.text, 600), context: clip(q.context, 400), solution: clip(q.solution, 1500) }));
    writeFileSync(
      join(folder, "input.json"),
      JSON.stringify({ key, exam: c.exam, subject: c.subject, chapter: c.chapter, questions: c.qs.length, concepts: [...concepts].map(([k, name]) => ({ key: k, name })), samples }, null, 2)
    );
    written++;
  }
  const index = Object.fromEntries([...chapters.entries()].map(([k, c]) => [k, { slices: [...c.slices], questions: c.qs.length }]));
  writeFileSync(join(dir, "bank", "chapters.json"), JSON.stringify(index, null, 2));
  console.log(`${wanted.length} chapter(s), ${written} new input file(s) -> ${join(dir, "bank")}`);
  for (const [key, c] of wanted) console.log(`  ${key}: ${c.qs.length} questions, slices ${[...c.slices].join(",")}`);
}

main();
