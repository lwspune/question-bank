/**
 * Where the Mocks tab goes with no saved exam (owner, 2026-12-30): the exam the
 * page is about, the rule the PYQs, Most Asked and Notes tabs use. From 23 to
 * 29 December signed-out phone visitors tapped it 208 times on a page about one
 * exam and got the list of every exam; 58% left for another part of the site
 * and 14% opened their own exam's mocks. A list of tests goes up to its exam,
 * and the exam page to every exam, so the tab always moves. Never saved. Pure.
 * Spec: tests/mocks-tab.test.ts.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import { examFromPath } from "@/lib/exam/examFromPath";
import { mockCatalogueHref } from "@/lib/exam/examLinks";

const MOCKS_HUB = "/mock";

export function mocksTabHref(input: {
  /** The tab's address from the saved exam (resolveExamNav). */
  mockHref: string;
  examSlug: string | null;
  /** The page the viewer is on; null until the saved exam has been read. */
  path: string | null;
}): string {
  const { mockHref, examSlug, path } = input;
  if (examSlug || !path) return mockHref;
  const exam = examFromPath(path);
  if (!exam || getExamBySlug(exam)?.site === "intl") return MOCKS_HUB;
  const page = mockCatalogueHref(exam);
  return path.replace(/\/+$/, "") === page ? MOCKS_HUB : page;
}
