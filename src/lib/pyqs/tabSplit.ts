/**
 * The PYQs tab split (owner, 2026-12-04; experiment `pyqs-tab` in
 * lib/growth/registry.ts). It ENDED on 2026-12-05: the tab is /browse for
 * everyone but the superadmin (lib/pyqs/tabHref). The half is still stamped on
 * each tab-tap event, so the day the split ran can be read back.
 *
 * The half comes from the LAST character of the account id. The practice-first
 * split used the first, so the two never line up; the readout recomputes it in
 * SQL from user_id alone. Pure. Spec: tests/pyqs-split.test.ts.
 */
export type PyqsTabArm = "new" | "old";

/** Even last hex character: the old tab. Odd, or unreadable: the new one. */
export function pyqsTabArm(userId: string): PyqsTabArm {
  const digit = parseInt(userId.charAt(userId.length - 1), 16);
  return !Number.isNaN(digit) && digit % 2 === 0 ? "old" : "new";
}

/** Where a tap on the tab went, for its event. */
export function pyqsTabDestination(href: string, examSlug: string | null): "browse" | "exam" | "chapter" | "index" {
  const path = href.split("?")[0];
  if (path === "/questions") return "index";
  if (examSlug && path === `/questions/${examSlug}`) return "exam";
  if (path.startsWith("/questions/")) return "chapter";
  return "browse";
}
