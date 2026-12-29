/**
 * Where the Notes tab goes with no saved exam (owner, 2026-12-30): the exam the
 * page is about, the rule the PYQs and Most Asked tabs use. From 23 to 29
 * December signed-out phone visitors tapped it 321 times on an exam's or a
 * section's page and got the list of 43 exams; 40% left for another part of
 * the site and 32% opened another exam's notes, mostly NDA's, which are first.
 * A chapter goes up to its exam, and the exam page to every exam, so the tab
 * always moves. Never saved. Pure. Spec: tests/notes-tab.test.ts.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import { examFromPath } from "@/lib/exam/examFromPath";

const NOTES_HUB = "/notes";

export function notesTabHref(input: {
  /** The tab's address from the saved exam (resolveExamNav). */
  notesHref: string;
  examSlug: string | null;
  /** The page the viewer is on; null until the saved exam has been read. */
  path: string | null;
  /** Exams with notes: any other keeps the full list, not a "coming soon" page. */
  notesSlugs: readonly string[];
}): string {
  const { notesHref, examSlug, path, notesSlugs } = input;
  if (examSlug || !path) return notesHref;
  const exam = examFromPath(path);
  if (!exam || !notesSlugs.includes(exam) || getExamBySlug(exam)?.site === "intl") return NOTES_HUB;
  const page = `${NOTES_HUB}/${exam}`;
  return path.replace(/\/+$/, "") === page ? NOTES_HUB : page;
}
