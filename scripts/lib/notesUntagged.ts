/**
 * Past-year questions in a /notes chapter that carry no concept tag: the pure core.
 *
 * Read by `npm run notes:untagged`, the untagged line of `npm run ingest:touchpoints`
 * and the daily baseline check (tests/notes-untagged-baseline.test.ts). Notes drills,
 * mastery checkpoints and Check my basics only see tagged questions, so an ingest that
 * skips tagging hides its new papers from all three. It happened twice: MHT-CET 2026
 * (Oct 2026, 3,887 questions) and SSC CGL 2026 Tier I (Dec 2026, 2,892), both after
 * their notes were written. PYQ_TOUCHPOINTS.md step 8 named the step; nothing checked it.
 *
 * An untagged row is not a defect by itself (a wrong tag is worse than none), which is
 * why the alarm compares with a recorded baseline rather than demanding zero.
 */

export type ChapterCount = { total: number; untagged: number };
export type Baseline = Record<string, number>;

type NotesChapterRef = {
  examName: string;
  subjectName: string;
  subjectRoute: string;
  chapterSlug: string;
  chapter: { chapterName: string };
};

/** Bank chapter id -> its notes route (`subjectRoute/chapterSlug`), matched by exam, subject and chapter NAME. */
export function notedChapterRoutes(
  taxonomy: {
    exams: readonly { id: string; name: string }[];
    subjects: readonly { id: string; name: string; exam_id: string }[];
    chapters: readonly { id: string; name: string; subject_id: string }[];
  },
  notes: readonly NotesChapterRef[],
): Map<string, string> {
  const examName = new Map(taxonomy.exams.map((e) => [e.id, e.name]));
  const subject = new Map(taxonomy.subjects.map((s) => [s.id, { name: s.name, exam: examName.get(s.exam_id) }]));
  const byKey = new Map(notes.map((n) => [`${n.examName}\u0000${n.subjectName}\u0000${n.chapter.chapterName}`, `${n.subjectRoute}/${n.chapterSlug}`]));
  const out = new Map<string, string>();
  for (const c of taxonomy.chapters) {
    const s = subject.get(c.subject_id);
    const route = s && byKey.get(`${s.exam}\u0000${s.name}\u0000${c.name}`);
    if (route) out.set(c.id, route);
  }
  return out;
}

/** Per notes route: PYQs in its chapter and how many of them carry no tag. Chapters without notes are skipped. */
export function countUntagged(
  rows: readonly { id: string; chapter_id: string }[],
  routes: ReadonlyMap<string, string>,
  tagged: ReadonlySet<string>,
): Map<string, ChapterCount> {
  const out = new Map<string, ChapterCount>();
  for (const r of rows) {
    const route = routes.get(r.chapter_id);
    if (!route) continue;
    const e = out.get(route) ?? { total: 0, untagged: 0 };
    e.total++;
    if (!tagged.has(r.id)) e.untagged++;
    out.set(route, e);
  }
  return out;
}

/** Chapters with more untagged PYQs than the recorded baseline (a route missing from it counts as 0). */
export function overBaseline(counts: ReadonlyMap<string, ChapterCount>, baseline: Baseline): { route: string; untagged: number; baseline: number }[] {
  const out: { route: string; untagged: number; baseline: number }[] = [];
  for (const [route, c] of counts) {
    const b = baseline[route] ?? 0;
    if (c.untagged > b) out.push({ route, untagged: c.untagged, baseline: b });
  }
  return out.sort((a, b) => b.untagged - b.baseline - (a.untagged - a.baseline) || a.route.localeCompare(b.route));
}

/** The baseline file's content: chapters with any untagged PYQ, sorted by route for a stable diff. */
export function toBaseline(counts: ReadonlyMap<string, ChapterCount>): Baseline {
  const out: Baseline = {};
  for (const route of [...counts.keys()].sort()) {
    const n = counts.get(route)!.untagged;
    if (n > 0) out[route] = n;
  }
  return out;
}
