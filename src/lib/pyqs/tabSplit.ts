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

/**
 * The switch (migration 0341, owner 2026-12-10): which tab signed-in students
 * get. "split" is the trial above; "new" and "old" put everyone on one tab, so
 * the trial's end, and a way back, need no deploy. Edited at /dashboard/pricing.
 */
export type PyqsTabMode = "split" | "new" | "old";
export const PYQS_TAB_MODES: readonly PyqsTabMode[] = ["split", "new", "old"];

/** A stored or posted position; anything unreadable is the split, today's behaviour. */
export function parsePyqsTabMode(v: unknown): PyqsTabMode {
  return v === "new" || v === "old" || v === "split" ? v : "split";
}

/**
 * The tab a signed-in viewer gets, decided on the server. In the split a
 * superadmin gets the new tab whichever half their id is in (owner, 2026-12-04:
 * the owner sees what students see); "/browse for everyone" reaches the owner
 * too, so a way back is a way back for them as well.
 */
export function pyqsTabArmFor(input: { mode: PyqsTabMode; userId: string; isSuperadmin: boolean }): PyqsTabArm {
  if (input.mode === "new" || input.mode === "old") return input.mode;
  return input.isSuperadmin ? "new" : pyqsTabArm(input.userId);
}

/**
 * V's sentence about the tab in each position (lib/chat/context), so V never
 * tells a student about a trial that is over. Null when everyone has the new
 * tab: the /questions/<exam> page fact already says where the tab goes.
 */
export function pyqsTabVFact(mode: PyqsTabMode): string | null {
  const link =
    "any student can still open the PYQs pages (/questions/<exam>) by their address, so give the link rather than telling a student their tab is wrong.";
  if (mode === "new") return null;
  if (mode === "old")
    return `For now the PYQs tab in the header opens /browse for every signed-in student, not the exam's PYQs page; ${link}`;
  return `Until about 22 December 2026 half of signed-in students are in a trial where the PYQs tab still opens /browse; ${link}`;
}

/** Where a tap on the tab went, for its event. */
export function pyqsTabDestination(href: string, examSlug: string | null): "browse" | "exam" | "chapter" | "index" {
  const path = href.split("?")[0];
  if (path === "/questions") return "index";
  if (examSlug && path === `/questions/${examSlug}`) return "exam";
  if (path.startsWith("/questions/")) return "chapter";
  return "browse";
}
