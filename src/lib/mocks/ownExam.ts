/**
 * An exam's id from its name, through the cached slug -> id map
 * (lib/exam/examIdMap), so a page that knows only the exam's name can read its
 * own exam's mocks rather than every published mock (2026-12-04). Pure.
 * Spec: tests/paper-facts-own-exam.test.ts.
 */
import { getExamByName } from "@/lib/exam/examContext";
import type { ExamIdMap } from "@/lib/exam/examNav";

export function examIdForName(examName: string, idMap: ExamIdMap): string | null {
  const slug = getExamByName(examName)?.slug;
  return (slug && idMap[slug]) || null;
}
