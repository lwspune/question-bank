/**
 * The PYQs index (/questions, 2026-12-04): the "Start with" line under each
 * exam's card. The chapter worth the most marks a paper (Home's Start next
 * rule, lib/me/startNext pickStartNext, nothing started), among the chapters
 * the exam page lists; with no published paper to weigh by, the biggest
 * chapter.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { pickStartNext, type ChapterWeight } from "@/lib/me/startNext";

export type IndexChapter = { chapterId: string; name: string; href: string; count: number };

export function startWith(
  chapters: readonly IndexChapter[],
  weights: readonly ChapterWeight[]
): { name: string; href: string; byMarks: boolean } | null {
  const byId = new Map(chapters.map((c) => [c.chapterId, c]));
  const top = pickStartNext(
    weights.filter((w) => byId.has(w.chapterId)),
    new Set(),
    1
  )[0];
  if (top) {
    const c = byId.get(top.chapterId)!;
    return { name: c.name, href: c.href, byMarks: true };
  }
  const biggest = [...chapters].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))[0];
  return biggest ? { name: biggest.name, href: biggest.href, byMarks: false } : null;
}

export type ExamIndexCard = { slug: string; name: string; questions: number; chapters: number; practiceOnly: boolean };

/** One card per exam: its questions and chapters, in the order the exams first appear (the registry's). */
export function examIndexCards(
  rows: readonly { examSlug: string; examName: string; chapterId: string; questionCount: number; practiceOnly: boolean }[]
): ExamIndexCard[] {
  const cards = new Map<string, ExamIndexCard>();
  for (const r of rows) {
    const card = cards.get(r.examSlug) ?? { slug: r.examSlug, name: r.examName, questions: 0, chapters: 0, practiceOnly: r.practiceOnly };
    card.questions += r.questionCount;
    card.chapters += 1;
    cards.set(r.examSlug, card);
  }
  return [...cards.values()];
}

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The picker's search box: any part of the name or slug, names that start with it first. */
export function searchExams<T extends { slug: string; name: string }>(exams: readonly T[], query: string): T[] {
  const q = squash(query);
  if (!q) return [];
  const hits = exams.filter((e) => squash(e.name).includes(q) || squash(e.slug).includes(q));
  const starts = (e: T) => squash(e.name).startsWith(q) || squash(e.slug).startsWith(q);
  return [...hits.filter(starts), ...hits.filter((e) => !starts(e))];
}
