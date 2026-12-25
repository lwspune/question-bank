/**
 * Keeps V's question card in view while it loads (2026-12-25). The card mounts
 * as a short placeholder and grows once its question arrives, after the chat's
 * last scroll, so "tap the card to confirm" could point at nothing on screen.
 *
 * Pure. Spec: tests/chat-card-in-view.test.ts. Used by components/chat/ChatWidget.
 */

/** Close enough to the end to count as there (px). */
const END_SLACK = 24;
/** Room left above a card lined up with the top of the chat (px). */
const TOP_GAP = 8;

/** Where to scroll: the chat's end, or the card's top when the card is taller than the chat. `cardTop` is from the top of the scrolled content. */
export function cardScrollTop(p: { scrollHeight: number; clientHeight: number; cardTop: number }): number {
  return Math.max(0, Math.min(p.scrollHeight - p.clientHeight, p.cardTop - TOP_GAP));
}

/** Is the chat still following its end after this scroll event? Only a scroll UP by the student stops it: new content growing below does not. */
export function followsEnd(
  was: boolean,
  p: { scrollTop: number; lastTop: number; scrollHeight: number; clientHeight: number }
): boolean {
  if (p.scrollHeight - p.clientHeight - p.scrollTop <= END_SLACK) return true;
  if (p.scrollTop < p.lastTop) return false;
  return was;
}
