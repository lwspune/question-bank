/**
 * A timer per subject (SSC, from the 2026 exams; its notices, section 13.8):
 * each subject has its own time, opens when the one before it closes, and
 * cannot be opened early or gone back to. Unused time is not carried over, so
 * which subject is open depends only on how long is left on the attempt: the
 * server (saveAnswer) and the runner read it from here and cannot disagree,
 * and a reload needs nothing stored but the times. Pure and client-safe; which
 * papers have it is sectionTiming.ts. Spec: tests/mock-section-clock.test.ts.
 */

/**
 * How long after a subject closes the server still takes an answer given in
 * it: the last save on a slow network, or one the runner is sending again.
 */
export const SECTION_SAVE_GRACE_SECS = 120;

/** The open subject's index, and its own seconds left, from the attempt's seconds left. */
export function openSection(secs: readonly number[], remainingTotal: number): { index: number; secsLeft: number } {
  const total = secs.reduce((a, s) => a + s, 0);
  // A clock a little ahead can read more than the paper: that is the start.
  const elapsed = Math.max(0, total - Math.max(0, remainingTotal));
  let end = 0;
  for (let i = 0; i < secs.length; i++) {
    end += secs[i];
    if (elapsed < end) return { index: i, secsLeft: end - elapsed };
  }
  return { index: secs.length - 1, secsLeft: 0 };
}

/** Whether the server takes an answer in subject `index` now: it has opened, and has not closed for long. */
export function canSaveInSection(secs: readonly number[], remainingTotal: number, index: number): boolean {
  if (index < 0 || index >= secs.length) return false;
  if (index > openSection(secs, remainingTotal).index) return false;
  const leftWhenItCloses = secs.slice(index + 1).reduce((a, s) => a + s, 0);
  return leftWhenItCloses - remainingTotal <= SECTION_SAVE_GRACE_SECS;
}

/** "15 minutes for each subject", or each subject's own minutes. */
export function sectionTimeLine(secs: readonly number[], labels: readonly string[]): string {
  const mins = secs.map((s) => Math.round(s / 60));
  if (mins.every((m) => m === mins[0])) return `${mins[0]} minutes for each subject`;
  return mins.map((m, i) => `${labels[i] ?? `Subject ${i + 1}`} ${m}${i === 0 ? " minutes" : ""}`).join(", ");
}

/** For V: what a student meets on an SSC mock. */
export const SECTION_TIMING_V_FACT =
  "SSC mocks and the 2026 subject timer: SSC now gives each subject its own time (CGL and CHSL Tier I: 15 minutes each; CGL Tier II Paper 1: 30, 30, 40 and 20). The CGL 2026 Tier I mocks always run this way: a subject opens when the one before it closes, never early, and cannot be reopened. On older CGL and CHSL papers the student chooses before Start: one clock for the whole paper, as it was sat, or the 2026 timing.";
