/**
 * The buttons under an answered Learn question (2026-12-24). The owner got stuck after the
 * Mastered screen's "Keep practising": every answer after it offered only "Next question", so the
 * questions looped with no way on. Now, once a concept is mastered, every answer, right or wrong,
 * offers the next concept first, then the chapter, then more practice.
 *
 * `main` marks the one filled button; the rest are outlined. Pure. Spec:
 * tests/learn-answer-actions.test.ts.
 */
export type AnswerAction = { kind: "link"; href: string; label: string; main: boolean } | { kind: "more"; label: string; main: boolean };

export function answerActions({
  answered,
  mastered,
  inRefresher,
  refresherDone,
  reviewDone,
  routed,
  back,
  next,
}: {
  answered: boolean;
  /** The concept is mastered (now or before this visit). */
  mastered: boolean;
  /** This lesson is a refresher the student was sent to from another concept. */
  inRefresher: boolean;
  /** Enough refresher questions answered to offer the way back. */
  refresherDone: boolean;
  /** A spaced review of this concept has just finished. */
  reviewDone: boolean;
  /** The answer suggested a refresher for an earlier idea (shown in the feedback). */
  routed: boolean;
  /** The way back: the course chapter map, or in a refresher the concept it came from. */
  back: { href: string; label: string } | null;
  /** The next concept in the course chapter, with its address. */
  next: { href: string; title: string } | null;
}): AnswerAction[] {
  if (!answered) return [];
  const backLink = (main: boolean): AnswerAction[] => (back ? [{ kind: "link", href: back.href, label: back.label, main }] : []);

  if (inRefresher) {
    return refresherDone && back ? [...backLink(true), { kind: "more", label: "One more question", main: false }] : [{ kind: "more", label: "Next question", main: true }];
  }
  if (mastered && (next || back)) {
    const nextLink: AnswerAction[] = next ? [{ kind: "link", href: next.href, label: `Next concept: ${next.title}`, main: true }] : [];
    return [...nextLink, ...backLink(!next), { kind: "more", label: "Keep practising", main: false }];
  }
  if (reviewDone && back) return [...backLink(true), { kind: "more", label: "Keep practising", main: false }];
  return [{ kind: "more", label: routed ? "Keep trying here" : "Next question", main: !routed }];
}
