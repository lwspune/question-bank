/**
 * Which feedback comments are worth reading as a possible "What students say"
 * quote (src/lib/testimonials/quotes.ts). Pure; the CLI is
 * scripts/testimonials/candidates.ts. A candidate is a question for the
 * owner, never a quote: the owner reads it in full first.
 */

export type FeedbackComment =
  | { kind: "score"; score: number; text: string }
  | { kind: "study"; rating: string; text: string }
  | { kind: "form"; text: string };

/** Fewer letters than this cannot stand alone ("W", "good 👍"). */
const MIN_LETTERS = 12;

function letterCount(s: string): number {
  return (s.match(/\p{L}/gu) ?? []).length;
}

export function isQuoteCandidate(c: FeedbackComment): boolean {
  if (letterCount(c.text) < MIN_LETTERS) return false;
  if (c.kind === "score") return c.score >= 9;
  if (c.kind === "study") return c.rating === "useful";
  return true; // a form message: praise often sits inside a request
}

function normalise(s: string): string {
  return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

/** The comment already holds one of the stored quotes. */
export function alreadyQuoted(comment: string, quotes: readonly { text: string }[]): boolean {
  const c = normalise(comment);
  return quotes.some((q) => {
    const t = normalise(q.text);
    return t.length > 0 && c.includes(t);
  });
}
