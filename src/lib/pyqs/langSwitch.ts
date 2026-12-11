/**
 * The PYQs chapter page's language switch (owner, 2026-12-11). The new PYQs
 * tab showed bilingual exams' questions with no way to choose a language, and
 * ignored the exam's own default (UP Board opened in English there, Hindi on
 * /browse). Same rule as /browse: a switch only where a question on the page
 * carries a translation, opening in the exam's default, else the language rule.
 * Pure. Spec: tests/pyqs-lang-switch.test.ts.
 */
import { examDefaultLang, type ExamEntry } from "@/lib/exam/examContext";
import { altLangOfAny, defaultLangFor, type AltLang, type Bilingual, type QuestionLang } from "@/lib/i18n/bilingual";

export type ChapterLangSwitch = {
  /** The page's second language, the switch's middle button. */
  alt: AltLang;
  /** The exam's registry default, for QuestionLangDefaultProvider (null = the language rule). */
  defaultLang: QuestionLang | null;
  /** What a reader who never chose sees. */
  opensIn: QuestionLang;
};

export function chapterLangSwitch(input: {
  exam: ExamEntry | null | undefined;
  rows: Iterable<Pick<Bilingual, "translations">>;
}): ChapterLangSwitch | null {
  const alt = altLangOfAny(input.rows);
  if (!alt) return null;
  const defaultLang = examDefaultLang(input.exam);
  return { alt, defaultLang, opensIn: defaultLangFor(alt, defaultLang) };
}
