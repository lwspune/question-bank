/**
 * Where the Board tab goes (owner, 2026-12-30): the saved exam's class, then the
 * one board class the student chose, then the class the page is about. From 23
 * to 29 December, 83 students who had chosen one class landed on the full list
 * 333 times and 73% then opened that class; signed-out visitors coming from a
 * page about one class did so 47% of the time. Two chosen classes keep the
 * list, and so does a page with no board book. The class's own page goes up to
 * the list, so the tab always moves. A guess is never saved. Pure.
 * Spec: tests/board-tab.test.ts.
 */
import { getExamBySlug, isOnBoard, resolveBoardHref } from "@/lib/exam/examContext";
import { examFromPath } from "@/lib/exam/examFromPath";

const BOARD_HUB = "/board";

export function boardTabHref(input: {
  examSlug: string | null;
  /** The exams the student chose (their profile); empty for a signed-out visitor. */
  targetExams: readonly string[];
  /** The page the viewer is on; null until the saved exam has been read. */
  path: string | null;
}): string {
  const { examSlug, targetExams, path } = input;
  const saved = resolveBoardHref(examSlug);
  if (saved !== BOARD_HUB || !path) return saved;
  const chosen = targetExams.filter((slug) => isOnBoard(getExamBySlug(slug)));
  if (chosen.length > 1) return BOARD_HUB;
  const page = resolveBoardHref(chosen[0] ?? examFromPath(path));
  return path.replace(/\/+$/, "") === page ? BOARD_HUB : page;
}
