/**
 * Opening a page on one subject from the shared menu: `#subject=<key>`. A hash,
 * not a query string, so the page stays one cached copy and one address for
 * search engines. Tapping a subject of the page you are already on changes no
 * page (and Next fires no hashchange), so the menu also announces the pick.
 *
 * Pure but for the event. Spec: tests/shared-exam-menu.test.ts.
 */
const PREFIX = "#subject=";

export const SUBJECT_PICK_EVENT = "qb:subject-pick";

export const subjectHash = (key: string) => `${PREFIX}${encodeURIComponent(key)}`;

export function parseSubjectHash(hash: string): string | null {
  if (!hash.startsWith(PREFIX)) return null;
  try {
    return decodeURIComponent(hash.slice(PREFIX.length)) || null;
  } catch {
    return null;
  }
}

/** Tell the page on screen that `href`'s subject was picked in the menu. */
export function announceSubjectPick(href: string): void {
  const at = href.indexOf("#");
  if (at < 0 || href.slice(0, at) !== window.location.pathname) return;
  const key = parseSubjectHash(href.slice(at));
  if (key) window.dispatchEvent(new CustomEvent(SUBJECT_PICK_EVENT, { detail: key }));
}
