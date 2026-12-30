/**
 * Build the solution work file from LOCAL files, before the paper is committed.
 *
 *   npx tsx scripts/cbse-12-pyq/draft-topaper.ts 2025-430-1-2
 *
 * One agent transcribes a series and drafts its solutions in one run, and agents
 * never read the database, so `dump-solutions.ts` cannot serve them. This writes
 * the same `data/<id>.topaper.json` with every row that no earlier paper prints:
 * the earlier sets of its own series, and the Standard papers a Basic paper shares
 * questions with. The maintainer re-dumps from the database after the commit.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { contentHash, subjectiveContentHash } from "../../src/lib/upload/hash";
import { DATA } from "./config";

type Q = {
  ref: string; questionNumber: string; marks: number; format: "mcq" | "subjective";
  chapter: string; subtopic: string; stem: string; context?: string;
  options?: { label: string; text: string }[]; answer?: string; _noCorrectOption?: boolean; _figure?: string;
};
type Paper = { paper: string; year: number; questions: Q[] };

const read = (id: string) => JSON.parse(readFileSync(join(DATA, `${id}.questions.json`), "utf8")) as Paper;
const hashOf = (q: Q) => q.format === "subjective"
  ? subjectiveContentHash(q.stem, q.context ?? null)
  : contentHash(q.stem, (q.options ?? []).map((o) => o.text), q.answer ?? "");

const id = process.argv[2];
const m = /^(\d{4})-(\d+)-(\d+)-(\d+)$/.exec(id ?? "");
if (!m) throw new Error("usage: draft-topaper.ts <paperId>");
const [, year, code, series, set] = m;

const earlier = readdirSync(DATA)
  .map((f) => /^(.+)\.questions\.json$/.exec(f)?.[1])
  .filter((x): x is string => !!x && x !== id)
  .filter((x) => (code === "430" && /^\d{4}-30-/.test(x)) || (x.startsWith(`${year}-${code}-${series}-`) && Number(x.split("-").pop()) < Number(set)));
const seen = new Map<string, string>();
for (const p of earlier) for (const q of read(p).questions) if (!seen.has(hashOf(q))) seen.set(hashOf(q), `${p} ${q.ref}`);

const paper = read(id);
const rows = paper.questions.filter((q) => !seen.has(hashOf(q))).map((q) => ({
  hash: hashOf(q), ref: q.ref, questionNumber: q.questionNumber, marks: q.marks, format: q.format,
  chapter: q.chapter, subtopic: q.subtopic, stem: q.stem,
  ...(q.context ? { context: q.context } : {}),
  ...(q.options ? { options: q.options } : {}),
  ...(q.answer ? { answer: q.answer } : {}),
  ...(q._noCorrectOption ? { noCorrectOption: true } : {}),
  ...(q._figure ? { figureNote: q._figure, imageAttached: false } : {}),
  solution: "",
}));
const path = join(DATA, `${id}.topaper.json`);
if (existsSync(path) && (JSON.parse(readFileSync(path, "utf8")) as { rows: { solution: string }[] }).rows.some((r) => r.solution)) {
  throw new Error(`${path} already holds solutions; not overwriting it`);
}
writeFileSync(path, JSON.stringify({ paper: paper.paper, year: paper.year, paperId: id, rows }, null, 1));
console.log(`${id}: ${paper.questions.length} rows | ${rows.length} need a solution | ${paper.questions.length - rows.length} already in an earlier paper`);
console.log(`  refs: ${rows.map((r) => r.ref).join(" ")}`);
