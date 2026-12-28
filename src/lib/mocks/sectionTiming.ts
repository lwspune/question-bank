/**
 * Which papers run a timer per subject (see sectionClock.ts), read from the
 * blueprint's `sectionTiming`. A paper from the year the exam brought it in is
 * always timed so; an older one offers it as a choice on the start page, since
 * its own candidates had one clock. A chapter test or practice test never is.
 */
import { getBlueprint } from "./blueprints";
import type { MockScope, MockSource } from "./query";

export type SectionTiming = {
  /** Seconds per section, in the paper's section order. */
  secs: readonly number[];
  /** True: the only way to sit it. False: the student chooses. */
  fixed: boolean;
  /** The exam year the timer began. */
  fromYear: number;
};

export function sectionTimingFor(p: {
  examSlug: string | null;
  paperCode: string;
  pyqYear: number | null;
  source: MockSource;
  scope: MockScope;
  sectionCount: number;
}): SectionTiming | null {
  if (!p.examSlug || p.source !== "pyq" || p.scope !== "full" || p.pyqYear === null) return null;
  const t = getBlueprint(p.examSlug, p.paperCode)?.sectionTiming;
  if (!t || t.secs.length !== p.sectionCount) return null;
  return { secs: t.secs, fixed: p.pyqYear >= t.fromYear, fromYear: t.fromYear };
}

/** What a new attempt stores in `section_secs`: the times, or null for one clock. */
export function secsForAttempt(timing: SectionTiming | null, asked: boolean): number[] | null {
  return timing && (timing.fixed || asked) ? [...timing.secs] : null;
}
