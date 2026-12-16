/**
 * Pure core for merging a subject's DB subtopics into a smaller set of pages
 * (one notes page per book section). Used by scripts/mh-ssc-10-text/merge-subtopics.ts.
 *
 * planSubtopicMerge: for each page, the live subtopic to KEEP (the one already named
 * as the target, else the one with most rows, so the fewest rows move), whether it is
 * renamed, and which subtopics are emptied into it and dropped. Idempotent: run after
 * the merge, every page is just its target and nothing moves.
 *
 * rewriteSubtopicLines: the same renames applied to a source-of-record JSON file,
 * line by line, so a re-commit cannot re-create a dropped name. Only the subtopic
 * VALUE on a `"subtopic": "..."` line changes; every other byte stays as it was.
 * The chapter is the nearest `"chapter": "..."` line above, or `fixedChapter` for
 * files that hold one chapter and carry no chapter field.
 */

export type MergeSpec = {
  subject: string;
  chapters: { chapter: string; pages: { target: string; from: string[] }[] }[];
};

export type LiveSubtopic = { id: string; chapter: string; name: string; rows: number };

export type PlannedPage = {
  chapter: string;
  target: string;
  orderIndex: number;
  keep: { id: string; name: string; rows: number };
  rename: boolean;
  drop: { id: string; name: string; rows: number }[];
  totalRows: number;
};

export function planSubtopicMerge(spec: MergeSpec, live: LiveSubtopic[]): { pages: PlannedPage[]; errors: string[] } {
  const pages: PlannedPage[] = [];
  const errors: string[] = [];

  for (const ch of spec.chapters) {
    const inChapter = live.filter((s) => s.chapter === ch.chapter);
    if (inChapter.length === 0) {
      errors.push(`chapter "${ch.chapter}" has no live subtopics`);
      continue;
    }
    const claimedBy = new Map<string, string>();
    const covered = new Set<string>();

    ch.pages.forEach((page, i) => {
      const names = new Set([page.target, ...page.from]);
      for (const n of names) {
        const prev = claimedBy.get(n);
        if (prev !== undefined && prev !== page.target) {
          errors.push(`${ch.chapter}: "${n}" is claimed by two pages ("${prev}", "${page.target}")`);
        }
        claimedBy.set(n, page.target);
      }
      const members = inChapter.filter((s) => names.has(s.name));
      members.forEach((m) => covered.add(m.id));
      if (members.length === 0) {
        errors.push(`${ch.chapter}: page "${page.target}" matches no live subtopic`);
        return;
      }
      const named = members.find((m) => m.name === page.target);
      const keep = named ?? [...members].sort((a, b) => b.rows - a.rows || a.name.localeCompare(b.name))[0];
      const drop = members.filter((m) => m.id !== keep.id);
      pages.push({
        chapter: ch.chapter,
        target: page.target,
        orderIndex: i + 1,
        keep: { id: keep.id, name: keep.name, rows: keep.rows },
        rename: keep.name !== page.target,
        drop: drop.map((d) => ({ id: d.id, name: d.name, rows: d.rows })),
        totalRows: members.reduce((n, m) => n + m.rows, 0),
      });
    });

    for (const s of inChapter) {
      if (!covered.has(s.id)) errors.push(`${ch.chapter}: live subtopic "${s.name}" is in no page`);
    }
  }
  return { pages, errors };
}

/** chapter -> (old subtopic name -> new name), from a plan. Only real renames. */
export function renamesFromPlan(pages: PlannedPage[], spec: MergeSpec): Map<string, Map<string, string>> {
  const out = new Map<string, Map<string, string>>();
  for (const ch of spec.chapters) {
    const m = new Map<string, string>();
    for (const p of ch.pages) for (const f of p.from) if (f !== p.target) m.set(f, p.target);
    if (m.size) out.set(ch.chapter, m);
  }
  void pages;
  return out;
}

const STR = String.raw`"((?:[^"\\]|\\.)*)"`;
const CHAPTER_FIELD = new RegExp(String.raw`"chapter":\s*` + STR);
const SUBTOPIC_FIELD = new RegExp(String.raw`("subtopic":\s*")((?:[^"\\]|\\.)*)(")`);

export function rewriteSubtopicLines(
  text: string,
  renames: Map<string, Map<string, string>>,
  fixedChapter?: string,
): { text: string; count: number } {
  // Split keeping each line's own terminator, so CRLF files stay CRLF.
  const parts = text.split(/(\r?\n)/);
  let chapter = fixedChapter;
  let count = 0;
  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i];
    const c = line.match(CHAPTER_FIELD);
    if (c && fixedChapter === undefined) chapter = c[1];
    const s = line.match(SUBTOPIC_FIELD);
    if (!s || chapter === undefined) continue;
    const next = renames.get(chapter)?.get(s[2]);
    if (next === undefined) continue;
    parts[i] = line.replace(SUBTOPIC_FIELD, (_m, a: string, _b: string, z: string) => a + next + z);
    count++;
  }
  return { text: parts.join(""), count };
}
