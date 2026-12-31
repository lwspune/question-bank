/**
 * Where the Most Asked tab goes with no saved exam (owner, 2026-12-29): the
 * exam the page is about, the PYQs tab's rule (lib/pyqs/tabHref). From 24 to
 * 29 December signed-out phone visitors tapped it 226 times on an exam's or a
 * section's page and got the list of 72 exams; half then left for another part
 * of the site. A plan goes up to its exam, and the exam page to every exam, so
 * the tab always moves. Never saved. Pure. Spec: tests/most-asked-tab.test.ts.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import { examFromPath } from "@/lib/exam/examFromPath";
import { examHomeworkPageHref, HOMEWORK_HUB } from "./links";

/**
 * Exams with no published plan: the tab keeps the full list there, not a
 * "coming soon" page. The daily prod check (tests/homework-plan-coverage.test.ts)
 * fails when an exam gains its first plan or a new exam arrives without one.
 */
export const NO_PLAN_EXAMS: ReadonlySet<string> = new Set([
  "bpsc-aedo",
  "cbse-11",
  "cbse-6",
  "cbse-7",
  "cbse-8",
  "cbse-9",
  "foundation-course",
  "gate-cs",
  "homi-bhabha-6",
  "icse-10",
  "ipmat-rohtak",
  "isc-12",
  "mh-sb-9",
  "mh-sb-11",
  "mh-scholarship-4",
  "mh-scholarship-5",
  "mh-scholarship-7",
  "mh-scholarship-8",
  "worksheets-11-12",
]);

export function homeworkTabHref(input: {
  /** The tab's address from the saved exam (resolveExamNav). */
  homeworkHref: string;
  examSlug: string | null;
  /** The page the viewer is on; null until the saved exam has been read. */
  path: string | null;
}): string {
  const { homeworkHref, examSlug, path } = input;
  if (examSlug || !path) return homeworkHref;
  const exam = examFromPath(path);
  if (!exam || NO_PLAN_EXAMS.has(exam) || getExamBySlug(exam)?.site === "intl") return HOMEWORK_HUB;
  const page = examHomeworkPageHref(exam);
  return path.replace(/\/+$/, "") === page ? HOMEWORK_HUB : page;
}
