"use client";

import { createContext, type ReactNode } from "react";
import type { QuestionLang } from "./bilingual";

/**
 * The language this page's questions open in before the reader chooses one:
 * the exam's `defaultLang` (registry), passed down by a page that knows its
 * exam. Null (no provider) leaves the language rule in `defaultLangFor`.
 *
 * A context rather than a prop because the question components sit many
 * levels below the page (/browse cards, the /board reader, the mock runner and
 * review), and only the page knows the exam. It is a SERVER-known value, so
 * the server renders the same default the client starts from: no cookie, and
 * the page stays cacheable.
 */
export const QuestionLangDefaultContext = createContext<QuestionLang | null>(null);

export function QuestionLangDefaultProvider({ value, children }: { value: QuestionLang | null; children: ReactNode }) {
  return <QuestionLangDefaultContext.Provider value={value}>{children}</QuestionLangDefaultContext.Provider>;
}

/**
 * A page that IS one language (a paper's `/en` or `/mr` URL, 2026-12-06): the
 * questions, options and solutions show that language whatever the reader
 * stored, because the URL is the choice and Google indexes it as such. Only
 * the READING follows the pin (useReadingLang); a download dialog on the same
 * page keeps its own language buttons. Null leaves the stored choice in charge.
 */
export const QuestionLangPinContext = createContext<QuestionLang | null>(null);

export function QuestionLangPinProvider({ value, children }: { value: QuestionLang | null; children: ReactNode }) {
  return <QuestionLangPinContext.Provider value={value}>{children}</QuestionLangPinContext.Provider>;
}
