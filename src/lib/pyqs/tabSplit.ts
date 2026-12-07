/**
 * The PYQs tab split (owner, 2026-12-04). Half of signed-in students keep the
 * old tab, the filtered bank (/browse), so the new tab (the exam's PYQs page,
 * or the chapter they were last on) is judged against a control group rather
 * than against the fortnight before it.
 *
 * First run `pyqs-tab` ended on 2026-12-05 after about 50 minutes (7 student
 * taps reached the new pages), when the owner found problems with the pages.
 * Run again as `pyqs-tab-2` (owner, 2026-12-07) once they were fixed, with the
 * same halves: so few taps crossed over that nobody's history is skewed.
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

/**
 * The half the header uses. While a signed-in student's session is still
 * loading the tab stays old, so a quick tap cannot cross over; a signed-out
 * visitor (done loading, no session) has the new tab, as they are not measured.
 */
export function viewerTabArm(input: { loading: boolean; arm: PyqsTabArm | null }): PyqsTabArm {
  if (input.arm) return input.arm;
  return input.loading ? "old" : "new";
}

/** Where a tap on the tab went, for its event. */
export function pyqsTabDestination(href: string, examSlug: string | null): "browse" | "exam" | "chapter" | "index" {
  const path = href.split("?")[0];
  if (path === "/questions") return "index";
  if (examSlug && path === `/questions/${examSlug}`) return "exam";
  if (path.startsWith("/questions/")) return "chapter";
  return "browse";
}
