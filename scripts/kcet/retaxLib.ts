/**
 * Pure core of scripts/kcet/retax.ts: regroup the subtopics of one KCET chapter for its notes
 * pages, in the bank AND in the paper's source JSON (a source file left on the old name would put
 * the row back on the next rebuild). Spec: tests/kcet-retax.test.ts. The SQL is KEAM's.
 */
export { buildRecutSql, type RecutChange } from "../keam/retaxLib";

/** "KCET 2022 Mathematics (version A3)" -> "2022-mathematics"; 2026 names no version. */
export function paperOfSource(sourceFile: string): string | null {
  const m = /^KCET (\d{4}) (Mathematics|Physics|Chemistry)(?: \(version \w+\))?$/.exec(sourceFile);
  return m ? `${m[1]}-${m[2].toLowerCase()}` : null;
}

/** Set one question's subtopic inside the file's text. Everything else keeps its bytes. 2023 is indented by 3, the rest by 6. */
export function patchSubtopic(raw: string, n: number, chapter: string, subtopic: string): string {
  const starts = [...raw.matchAll(/^(?: {3}| {6})"n": (\d+),\r?$/gm)];
  const at = starts.findIndex((m) => Number(m[1]) === n);
  if (at < 0) throw new Error(`no entry for question ${n}`);
  const from = starts[at].index!;
  const to = starts[at + 1]?.index ?? raw.length;
  const entry = raw.slice(from, to);
  const has = /^(?: {3}| {6})"chapter": (".*?"),\r?$/m.exec(entry);
  if (!has || JSON.parse(has[1]) !== chapter) throw new Error(`question ${n} is filed under chapter ${has?.[1]}, not ${chapter}`);
  const line = /^((?: {3}| {6})"subtopic": )"(?:[^"\\]|\\.)*"/m;
  if (!line.test(entry)) throw new Error(`question ${n} has no subtopic line`);
  return raw.slice(0, from) + entry.replace(line, (_, head) => head + JSON.stringify(subtopic)) + raw.slice(to);
}
