/**
 * Which question a URL means, and whether to serve, redirect or 404. Pure.
 * Spec: tests/question-pages.test.ts.
 *
 * The candidates are the questions whose id starts with the URL's prefix (one
 * primary-key range read). A question is served only at its canonical URL:
 * a stale slug or a chapter it has left gets a 308 there, so search engines
 * keep one address per question.
 */
import { idPrefix, parseQuestionSegment, questionSegment } from "./slug";

export type QuestionCandidate = {
  id: string;
  stem: string;
  /** Its chapter's landing page, or null when the chapter has none. */
  chapterHref: string | null;
  /** isPilotQuestion. */
  eligible: boolean;
};

export type QuestionResolution =
  | { kind: "ok"; id: string }
  | { kind: "redirect"; href: string }
  | { kind: "notfound" };

export function resolveQuestionRequest(input: {
  segment: string;
  chapterHref: string;
  candidates: readonly QuestionCandidate[];
}): QuestionResolution {
  const prefix = parseQuestionSegment(input.segment);
  if (!prefix) return { kind: "notfound" };

  const live = input.candidates
    .filter((c): c is QuestionCandidate & { chapterHref: string } => c.eligible && c.chapterHref !== null && idPrefix(c.id) === prefix)
    .sort((a, b) => a.id.localeCompare(b.id));
  if (live.length === 0) return { kind: "notfound" };

  const segment = input.segment.toLowerCase();
  const exact = live.find((c) => questionSegment(c.stem, c.id) === segment) ?? live[0];
  const canonical = `${exact.chapterHref}/${questionSegment(exact.stem, exact.id)}`;
  if (exact.chapterHref === input.chapterHref && questionSegment(exact.stem, exact.id) === segment) {
    return { kind: "ok", id: exact.id };
  }
  return { kind: "redirect", href: canonical };
}
