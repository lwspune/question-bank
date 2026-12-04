/**
 * The PYQs exam page's "For you" cards and each chapter row's chip
 * (2026-12-04, owner: "thats the most viewed tab. it needs personalisation").
 *
 *  - Continue: the chapter the student answered in most recently, on ANY
 *    device (get_my_pyq_progress, migration 0312), unless this device was on
 *    a chapter more recently (lib/pyqs/lastChapter).
 *  - Mistakes waiting: the drill's due questions in this exam's chapters (the
 *    pulse's chapterDue, the same count ChapterFixLine shows).
 *  - Start next: the not-started chapter worth the most marks a paper (Home's
 *    rule, lib/me/startNext pickStartNext).
 *  - Weak spot: a chapter with WEAK_MIN_GRADED+ answers that had a pick, under
 *    WEAK_MAX_SHARE right, the one losing the most marks a paper. GRADED, not
 *    answered (migration 0313): a written or numeric reveal, or an MCQ opened
 *    without a pick, has no right or wrong, and was a third of all answers in
 *    the 30 days to 2026-12-04.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { pickStartNext, type ChapterWeight } from "@/lib/me/startNext";

/** One chapter the exam page lists (lib/pyqs/examChapters ExamChapter). */
export type ForYouChapter = {
  chapterId: string;
  name: string;
  subjectName: string;
  href: string;
  /** PUBLIC questions of the page's corpus. */
  count: number;
  weight: ChapterWeight | null;
};

/** One row of get_my_pyq_progress. */
export type ChapterProgress = {
  chapterId: string;
  answered: number;
  /** Answered by picking an option: the only answers with a right or wrong. */
  graded: number;
  right: number;
  /** ISO time of the latest answer. */
  lastAt: string;
};

export const WEAK_MIN_GRADED = 10;
export const WEAK_MAX_SHARE = 0.6;

export type ForYou = {
  continueAt: { chapter: ForYouChapter; answered: number } | null;
  /** `top`: the chapter with the most waiting, which the card opens in Review. */
  mistakes: { count: number; chapters: number; top: ForYouChapter } | null;
  startNext: ForYouChapter | null;
  weakSpot: { chapter: ForYouChapter; graded: number; right: number } | null;
};

export function buildForYou(input: {
  chapters: readonly ForYouChapter[];
  progress: readonly ChapterProgress[];
  /** The pulse's due questions per chapter id; null before it arrives (or signed out). */
  chapterDue: Readonly<Record<string, number>> | null;
  /** The chapter this device last opened in this exam, and when (epoch ms). */
  local: { href: string; at: number } | null;
}): ForYou {
  const byId = new Map(input.chapters.map((c) => [c.chapterId, c]));
  const byHref = new Map(input.chapters.map((c) => [c.href, c]));
  const mine = input.progress.filter((p) => byId.has(p.chapterId));
  const progressOf = new Map(mine.map((p) => [p.chapterId, p]));

  // Continue.
  let continueAt: ForYou["continueAt"] = null;
  let latest: { chapter: ForYouChapter; at: number } | null = null;
  for (const p of mine) {
    const at = Date.parse(p.lastAt);
    if (!Number.isNaN(at) && (!latest || at > latest.at)) latest = { chapter: byId.get(p.chapterId)!, at };
  }
  const local = input.local ? byHref.get(input.local.href) ?? null : null;
  if (local && (!latest || input.local!.at > latest.at)) latest = { chapter: local, at: input.local!.at };
  if (latest) continueAt = { chapter: latest.chapter, answered: progressOf.get(latest.chapter.chapterId)?.answered ?? 0 };

  // Mistakes waiting.
  let mistakes: ForYou["mistakes"] = null;
  if (input.chapterDue) {
    let count = 0;
    let chapters = 0;
    let top: { chapter: ForYouChapter; n: number } | null = null;
    for (const [id, n] of Object.entries(input.chapterDue)) {
      const chapter = byId.get(id);
      if (n > 0 && chapter) {
        count += n;
        chapters++;
        if (!top || n > top.n) top = { chapter, n };
      }
    }
    if (top) mistakes = { count, chapters, top: top.chapter };
  }

  // Start next.
  const started = new Set(mine.filter((p) => p.answered > 0).map((p) => p.chapterId));
  if (continueAt) started.add(continueAt.chapter.chapterId);
  const weights = input.chapters.flatMap((c) => (c.weight ? [{ ...c.weight, chapterId: c.chapterId }] : []));
  const next = pickStartNext(weights, started, 1)[0];
  const startNext = next ? byId.get(next.chapterId) ?? null : null;

  // Weak spot.
  const weak = mine
    .filter((p) => p.chapterId !== continueAt?.chapter.chapterId)
    .filter((p) => p.graded >= WEAK_MIN_GRADED && p.right / p.graded < WEAK_MAX_SHARE)
    .map((p) => {
      const share = p.right / p.graded;
      const marks = byId.get(p.chapterId)!.weight?.marksPerPaper ?? 0;
      return { p, share, lost: marks * (1 - share) };
    })
    .sort((a, b) => b.lost - a.lost || a.share - b.share || b.p.graded - a.p.graded || a.p.chapterId.localeCompare(b.p.chapterId))[0];
  const weakSpot = weak ? { chapter: byId.get(weak.p.chapterId)!, graded: weak.p.graded, right: weak.p.right } : null;

  return { continueAt, mistakes, startNext, weakSpot };
}

export type ChipTone = "none" | "progress" | "weak" | "done";

/** A chapter row's chip: "Not started", "34/120 done", "34/120 · 70% right". */
export function chapterChip(p: ChapterProgress | undefined, count: number): { label: string; tone: ChipTone } {
  if (!p || p.answered <= 0) return { label: "Not started", tone: "none" };
  const done = Math.min(p.answered, count);
  const share = p.graded > 0 ? p.right / p.graded : null;
  const label = share === null ? `${done}/${count} done` : `${done}/${count} · ${Math.round(100 * share)}% right`;
  if (p.answered >= count) return { label, tone: "done" };
  if (share !== null && p.graded >= WEAK_MIN_GRADED && share < WEAK_MAX_SHARE) return { label, tone: "weak" };
  return { label, tone: "progress" };
}
