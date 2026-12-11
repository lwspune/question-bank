/**
 * Where a circle's question card starts before the student picks a language
 * (2026-12-11): the exam's own default from the registry (UP Board opens in
 * Hindi), else null for the language rule in `defaultLangFor`. Server-side, so
 * the window (on every page) never loads the exam registry. Spec:
 * tests/rooms-view.test.ts.
 */
import { examDefaultLang, getExamBySlug } from "@/lib/exam/examContext";
import type { QuestionLang } from "@/lib/i18n/bilingual";

export function cardLangDefault(slug: string): QuestionLang | null {
  return examDefaultLang(getExamBySlug(slug));
}
