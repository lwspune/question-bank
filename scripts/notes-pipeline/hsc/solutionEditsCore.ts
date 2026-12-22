/**
 * The pure half of apply-solution-edits.ts: which text an edit targets, and the edits applied.
 *
 * A row's English solution lives on `questions`; a translation's (UP Board Hindi, SSC Marathi,
 * EAPCET Telugu ...) on `question_translations` (question_id, lang). An edit with `lang` targets
 * the translation, keyed `<id>#<lang>`, so an English and a Hindi edit of one row never share a
 * working copy.
 */
export type SolutionEdit = { id: string; lang?: string; why: string; find: string; replace: string };

export function editKey(e: Pick<SolutionEdit, "id" | "lang"> & Partial<SolutionEdit>): string {
  return e.lang ? `${e.id}#${e.lang}` : e.id;
}

export function parseEditKey(key: string): { id: string; lang: string | null } {
  const i = key.indexOf("#");
  return i === -1 ? { id: key, lang: null } : { id: key.slice(0, i), lang: key.slice(i + 1) };
}

export function countOccurrences(hay: string, needle: string): number {
  if (!needle) return 0;
  let n = 0;
  for (let i = hay.indexOf(needle); i !== -1; i = hay.indexOf(needle, i + needle.length)) n++;
  return n;
}

/**
 * Whether a text's source copies name ONE row, so rewriting them is safe: found, at most once in
 * any file, in at most 3 files (a row can sit in two or three files of one pipeline). A short
 * answer such as "True." is in dozens of files and names no row (2026-12-22, f0ec1be0).
 */
export function isSafeSourceMatch(where: { hits: number }[]): boolean {
  return where.length > 0 && where.length <= 3 && where.every((w) => w.hits === 1);
}

/**
 * Apply edits in order to the live texts (keyed by editKey). `find` must occur exactly once in
 * the text as it stands when that edit runs; anything else is a problem, never a near-miss edit.
 */
export function applySolutionEdits(
  edits: SolutionEdit[],
  live: ReadonlyMap<string, string>,
): { after: Map<string, string>; problems: string[] } {
  const after = new Map<string, string>();
  const problems: string[] = [];
  for (const e of edits) {
    const key = editKey(e);
    if (!e.why?.trim()) problems.push(`${key}: every edit needs a "why"`);
    if (e.find === e.replace) problems.push(`${key}: find === replace`);
    const cur = after.get(key) ?? live.get(key);
    if (cur === undefined) {
      if (!problems.includes(`${key}: no live solution`)) problems.push(`${key}: no live solution`);
      continue;
    }
    const n = countOccurrences(cur, e.find);
    if (n !== 1) {
      problems.push(`${key}: find occurs ${n} times (must be 1): ${JSON.stringify(e.find.slice(0, 60))}`);
      after.set(key, cur);
      continue;
    }
    after.set(key, cur.replace(e.find, () => e.replace));
  }
  return { after, problems };
}
