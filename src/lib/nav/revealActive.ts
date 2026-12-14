/**
 * Where a scrolling side menu should scroll so the page's own link is in view
 * (2026-12-14). The PYQs Exams menu holds ~60 exams in a box that scrolls on
 * its own; once Class 11-12 listed School boards first, JEE Mains sat below
 * the box's edge on its own page. Positions are in the box's scroll space
 * (0 = the top of its content).
 *
 * Returns the new scrollTop, or null when the item is already fully in view,
 * so a student who scrolled the menu is never pulled back. The item lands a
 * third of the way down, leaving the exams above it in sight too.
 *
 * Pure. Spec: tests/side-nav-reveal.test.ts.
 */
export function revealScrollTop(
  view: { scrollTop: number; height: number },
  item: { top: number; height: number }
): number | null {
  const inView = item.top >= view.scrollTop && item.top + item.height <= view.scrollTop + view.height;
  if (inView) return null;
  return Math.max(0, Math.round(item.top - view.height / 3));
}
