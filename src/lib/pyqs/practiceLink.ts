/**
 * A PYQs chapter page's "Practice questions (N)" link (2026-12-04): the
 * chapter's practice bank beside its past-year questions. A board exam's are
 * its textbook exercises, read in book order on /board; any other exam's open
 * in the bank, practice only. Nothing on a practice-only exam (the page is
 * its practice bank) or a chapter without practice questions.
 *
 * Pure. Spec: tests/pyqs-chapter.test.ts.
 */
import { slugify } from "@/lib/slug";

export function practiceLink(
  landing: {
    examSlug: string;
    examId: string;
    subjectId: string;
    chapterId: string;
    subjectName: string;
    chapterName: string;
    practiceOnly: boolean;
    practiceCount?: number;
  },
  exam: { boardExam: boolean }
): { href: string; count: number } | null {
  const count = landing.practiceCount ?? 0;
  if (landing.practiceOnly || count <= 0) return null;
  if (exam.boardExam) {
    // The board reader's own address (lib/board/query: slugify of the names).
    return { href: `/board/${landing.examSlug}/${slugify(landing.subjectName)}/${slugify(landing.chapterName)}`, count };
  }
  const sp = new URLSearchParams({
    examId: landing.examId,
    subjectId: landing.subjectId,
    chapterIds: landing.chapterId,
    kind: "practice",
  });
  return { href: `/browse?${sp.toString()}`, count };
}
