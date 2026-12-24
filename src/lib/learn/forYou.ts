/**
 * /learn's "For you" block (growth registry "learn-for-you", 2026-12-24): the chapters a student
 * can fix with a lesson, the lesson to continue, the reviews due and, when there is none of that,
 * where to start. Built from their exams (student_profiles), their open mistakes anywhere in PYQ
 * Vault (learn_my_misses, the same read as the course page's "From your mistakes") and their Learn
 * progress (learn_my_progress). Pure. Spec: tests/learn-for-you.test.ts.
 *
 * Lesson chapters (pools) are shared between courses: NEET and CBSE 12 Physics teach the same
 * lessons. So a concept is counted once, and continued in the first of the student's course
 * chapters that shows it, however many of their courses carry it.
 */
import { type BankMiss, missesByCourseChapter } from "./bankChapters";
import { type ChapterConcept, chapterView, courseSummary, type ConceptProgress, type Outline } from "./lessonState";
import { chapterHref, lessonHref } from "./links";
import { SUBJECT_NAMES } from "./subjects";

/** Chapters offered to fix: the first as the page's main action, the rest as rows. */
export const FIX_LIMIT = 3;
/** Exams the block covers: one exam's courses fill a phone screen already. */
export const EXAM_LIMIT = 2;

export type ForYouFix = { course: string; subject: string; chapter: string; title: string; misses: number; href: string };
export type ForYouNext = { course: string; subject: string; title: string; chapterTitle: string; mastered: number; total: number; href: string };
export type ForYouStart = { course: string; subject: string; title: string; chapterTitle: string; href: string };
export type ForYou = { fix: ForYouFix[]; next: ForYouNext | null; due: number; start: ForYouStart | null };

/**
 * The student's exams that have Learn courses: their focus exam first (when it is one they chose),
 * then the rest in the order they chose them. The exam cookie stands in only when none of their
 * chosen exams has a course.
 */
export function learnExamsFor(input: { targets: string[]; focus: string | null; cookie: string | null; learnExams: ReadonlySet<string> }): string[] {
  const { targets, focus, cookie, learnExams } = input;
  const ordered = focus && targets.includes(focus) ? [focus, ...targets.filter((t) => t !== focus)] : targets;
  const chosen = [...new Set(ordered)].filter((e) => learnExams.has(e));
  if (chosen.length > 0) return chosen.slice(0, EXAM_LIMIT);
  return cookie && learnExams.has(cookie) ? [cookie] : [];
}

const subjectName = (o: Outline) => SUBJECT_NAMES[o.subject] ?? o.subject;

/** The outlines in the block's order: exam by exam as given, each exam's courses as given. */
function inExamOrder(exams: string[], outlines: Outline[]): Outline[] {
  return exams.flatMap((exam) => outlines.filter((o) => o.exam === exam));
}

export function buildForYou(input: {
  exams: string[];
  outlines: Outline[];
  missesByExam: Record<string, BankMiss[]>;
  learner: Map<string, ConceptProgress>;
  now: number;
}): ForYou {
  const { exams, missesByExam, learner, now } = input;
  const outlines = inExamOrder(exams, input.outlines);

  // Fix: each course's chapters with open mistakes, read only against its own exam's misses.
  const fix = outlines
    .flatMap((o, order) =>
      missesByCourseChapter(o.slug, o.chapters, missesByExam[o.exam] ?? []).map((m) => ({
        order,
        course: o.slug,
        subject: subjectName(o),
        chapter: m.slug,
        title: m.title,
        misses: m.misses,
        href: chapterHref(o.slug, m.slug),
      })),
    )
    .sort((a, b) => b.misses - a.misses || a.order - b.order)
    .slice(0, FIX_LIMIT)
    .map(({ order: _order, ...f }) => f);

  // Every concept of every course chapter, once per concept: its first home in the block's order.
  type Seen = { outline: Outline; chapterTitle: string; mastered: number; total: number; concept: ChapterConcept };
  const seen = new Map<string, Seen>();
  for (const o of outlines) {
    for (const ch of o.chapters) {
      const view = chapterView(o, ch.slug, learner, true, now);
      if (!view) continue;
      const mastered = view.concepts.filter((c) => c.state === "mastered").length;
      for (const c of view.concepts) {
        const key = `${c.chapter}/${c.code}`;
        if (!seen.has(key)) seen.set(key, { outline: o, chapterTitle: ch.title, mastered, total: view.concepts.length, concept: c });
      }
    }
  }
  const concepts = [...seen.values()];

  // Continue: the concept in progress they touched last.
  const latest = concepts
    .filter((s) => s.concept.state === "learning")
    .sort((a, b) => (b.concept.updatedAt ?? "").localeCompare(a.concept.updatedAt ?? ""))[0];
  const next: ForYouNext | null = latest
    ? {
        course: latest.outline.slug,
        subject: subjectName(latest.outline),
        title: latest.concept.title,
        chapterTitle: latest.chapterTitle,
        mastered: latest.mastered,
        total: latest.total,
        href: lessonHref(latest.concept.chapter, latest.concept.slug, { course: latest.outline.slug }),
      }
    : null;

  const due = concepts.filter((s) => s.concept.due).length;

  // Start: only when the block has nothing else to offer, the first course's next lesson.
  let start: ForYouStart | null = null;
  if (fix.length === 0 && !next && due === 0 && outlines.length > 0) {
    const first = outlines[0];
    const up = courseSummary(first, learner, true, now).upNext;
    if (up) {
      start = {
        course: first.slug,
        subject: subjectName(first),
        title: up.title,
        chapterTitle: up.chapterTitle,
        href: lessonHref(up.chapter, up.slug, { course: first.slug }),
      };
    }
  }

  return { fix, next, due, start };
}
