/**
 * Which question page answers for free (owner, 2026-12-24: "landing page
 * free, rest count"). The page a visitor arrived on from outside, from ChatGPT,
 * a search or a typed link, always shows its answer: that one answer is what
 * they came for, and a wall in front of it only makes them leave. Every other
 * question page uses the free answers like a bank card (5 a day signed out),
 * so a run of Next question ends at a sign-in moment.
 *
 * "Arrived from outside" = the page the browser loaded is this page (a click
 * inside the site changes the page without a reload, so the loaded page stays
 * the first one) and the referrer is not our own site (a link opened in a new
 * tab from our site reloads, but names us). The browser's own records, no
 * storage. When the browser cannot say which page it loaded, the page counts:
 * the free one is a gift, and the limit is the default.
 *
 * Pure. Spec: tests/question-page-free-landing.test.ts.
 */

export function isFreeLanding(input: {
  /** The path of the page the browser loaded (performance navigation entry), or null. */
  loadedPath: string | null;
  currentPath: string;
  referrer: string;
  /** This site's host. */
  host: string;
}): boolean {
  if (input.loadedPath === null) return false;
  if (input.loadedPath.split(/[?#]/)[0] !== input.currentPath) return false;
  if (!input.referrer) return true;
  try {
    return new URL(input.referrer).host !== input.host;
  } catch {
    return true;
  }
}
