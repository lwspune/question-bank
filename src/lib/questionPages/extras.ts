/**
 * The question page's remaining parts (QUESTION_PAGES_SPEC.md section 6, owner
 * 2026-12-01). Pure. Spec: tests/question-pages-extras.test.ts.
 *
 * Every part is backed by data or left off: "no wrong suggestions" applies to a
 * line as much as to a link.
 */
import { questionPageHref } from "./slug";

// ── "Most students who miss this pick B" ────────────────────────────────────

/** Wrong picks a question needs before the line can speak for "most students". */
export const WRONG_PICK_MIN = 5;

/**
 * The wrong option most students pick, or null. "Clearly the most": at least
 * half of all wrong picks, and at least 1.5 times the next option. A spread-out
 * set of wrong picks names no single mistake, so it names nothing.
 */
export function topWrongPick(picks: readonly { label: string; n: number }[], correctLabels: readonly string[]): string | null {
  const wrong = picks.filter((p) => !correctLabels.includes(p.label) && p.n > 0).sort((a, b) => b.n - a.n);
  const total = wrong.reduce((s, p) => s + p.n, 0);
  if (total < WRONG_PICK_MIN || wrong.length === 0) return null;
  const [top, second] = wrong;
  if (top.n * 2 < total) return null;
  if (second && top.n < second.n * 1.5) return null;
  return top.label;
}

export function wrongPickLine(label: string): string {
  return `Most students who miss this pick ${label}.`;
}

// ── Subtopic weight ─────────────────────────────────────────────────────────

/** Below this many questions a subtopic's share is noise: it is named and linked, not weighed (owner). */
export const SUBTOPIC_WEIGHT_MIN = 10;

/**
 * The subtopic's slice of its chapter's marks a paper: the chapter's weight in
 * the exam's own papers times the subtopic's share of the chapter's past-year
 * questions.
 */
export function subtopicWeightLine(input: {
  subtopicName: string;
  subtopicCount: number;
  chapterCount: number;
  chapterWeight: { marksPerPaper: number; paperMarks: number } | null;
}): string | null {
  const { subtopicCount, chapterCount, chapterWeight: w } = input;
  if (!w || subtopicCount < SUBTOPIC_WEIGHT_MIN || chapterCount <= 0) return null;
  const marks = (w.marksPerPaper * subtopicCount) / chapterCount;
  const pct = w.paperMarks > 0 ? (100 * marks) / w.paperMarks : 0;
  const marksText = marks < 1 ? "under 1 mark" : `about ${Math.round(marks)} ${Math.round(marks) === 1 ? "mark" : "marks"}`;
  const pctText = pct < 1 ? "under 1%" : `${Math.round(pct)}%`;
  return `${input.subtopicName}: ${marksText} a paper (${pctText})`;
}

// ── The paper it came from ──────────────────────────────────────────────────

/** "Q62 of the JEE Mains 28 Jan 2026 Shift 2 paper". */
export function paperLine(input: { questionNumber: string | null; examDisplay: string; sitting: string | null; year: number | null }): string {
  const sitting = input.sitting?.trim() || null;
  const when = sitting && input.year && !sitting.includes(String(input.year)) ? `${sitting} ${input.year}` : (sitting ?? (input.year ? String(input.year) : ""));
  const paper = `${input.examDisplay}${when ? ` ${when}` : ""} paper`;
  const n = input.questionNumber?.trim().replace(/^q\.?\s*/i, "");
  return n ? `Q${n} of the ${paper}` : `From the ${paper}`;
}

/** A mock paper can be read and sat; a board paper is read. */
export function paperLinks(paperHref: string | null): { read: string; mock: string | null } | null {
  if (!paperHref) return null;
  if (/^\/mock\/[^/]+$/.test(paperHref)) return { read: `${paperHref}/paper`, mock: paperHref };
  return { read: paperHref, mock: null };
}

// ── Common traps, the fallback ──────────────────────────────────────────────

export const TRAPS_MAX = 2;

export type PageTrap = { title: string; body: string; href: string };

/**
 * At most two traps from the question's tagged concepts (question_concept_tags
 * → its notes concept), one from each concept before a second from any, a title
 * never twice. `traps` is keyed `<subtopicSlug>/<conceptSlug>`.
 */
export function pickTraps(
  tags: readonly { subtopicSlug: string; conceptSlug: string }[],
  traps: ReadonlyMap<string, { href: string; traps: readonly { title: string; body: string }[] }>
): PageTrap[] {
  const lists = tags
    .map((t) => traps.get(`${t.subtopicSlug}/${t.conceptSlug}`))
    .filter((c): c is { href: string; traps: readonly { title: string; body: string }[] } => !!c && c.traps.length > 0);
  const out: PageTrap[] = [];
  const seen = new Set<string>();
  // Each concept's next unused trap, in turn: a concept whose first trap repeats a title gives its second.
  const next = lists.map(() => 0);
  let progressed = true;
  while (out.length < TRAPS_MAX && progressed) {
    progressed = false;
    lists.forEach((l, i) => {
      if (out.length >= TRAPS_MAX) return;
      while (next[i] < l.traps.length && seen.has(l.traps[next[i]].title)) next[i]++;
      const t = l.traps[next[i]];
      if (!t) return;
      next[i]++;
      seen.add(t.title);
      out.push({ title: t.title, body: t.body, href: l.href });
      progressed = true;
    });
  }
  return out;
}

// ── The chapter page's "more questions" list ────────────────────────────────

export type MoreQuestionRow = { id: string; stem: string; pyq_year: number | null; question_number: string | null };

/** The chapter's questions with a page that the chapter page does not show, newest paper first. */
export function moreQuestionLinks(
  pool: readonly MoreQuestionRow[],
  shownIds: ReadonlySet<string>,
  chapterHref: string
): { href: string; text: string }[] {
  const num = (r: MoreQuestionRow) => Number(/\d+/.exec(r.question_number ?? "")?.[0] ?? Infinity);
  return pool
    .filter((r) => !shownIds.has(r.id))
    .sort((a, b) => (b.pyq_year ?? 0) - (a.pyq_year ?? 0) || num(a) - num(b) || a.id.localeCompare(b.id))
    .map((r) => ({ href: questionPageHref(chapterHref, r.stem, r.id), text: r.stem }));
}
