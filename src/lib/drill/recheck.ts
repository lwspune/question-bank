/**
 * Check-backs (2026-12-03): a mistake fixed once comes back ONCE, two weeks or
 * more later, to see whether the fix held.
 *
 * WHY. Measured before building (bank + mock answers, staff left out): a
 * question got wrong and then right the same day was right again 82% of the
 * time when it came back within a week, and 59% when it came back after a week
 * or more. Reading the answer to a wrong question feels like learning it; for
 * about 4 in 10 it does not last.
 *
 * WHAT DOES NOT CHANGE. One right answer still fixes a question (owner,
 * 2026-10-05: a list students can clear beats a list that only grows). A
 * check-back is a RETIRED question, so it is never counted as waiting, never
 * in the badge, and it fills only the places in a drill that waiting mistakes
 * leave empty (fill.ts). A wrong answer puts it back on the list, which was
 * already the rule.
 *
 * NO NEW TABLE. Like the rest of the drill this is a fold over the event log:
 * "held" is a right answer 14+ days after the fix, from any surface.
 *
 * Pure: no DB, `now` injected. Spec: tests/drill-recheck.test.ts.
 */
import type { DrillEvent } from "./select";

/** How long after a fix it comes back. The 7-30 day window is where the fade
 *  showed (58-60% right); two weeks sits inside it. */
export const CHECK_AFTER_DAYS = 14;

/** At most this many check-backs in one five-question drill, so a drill is
 *  still mostly new practice or waiting mistakes. */
export const MAX_CHECKS_IN_FILL = 2;

const DAY_MS = 86_400_000;

/** What V says about check-backs, in its /drill line (lib/chat/facts.ts). */
export const CHECK_BACKS_V_FACT =
  "A mistake fixed there comes back once, two weeks or more later, as a Check-back, to see whether the fix held: right means it held, wrong puts it back on the list. Check-backs only fill free places in a drill and never count as waiting; /drill?scope=checks serves them alone.";

function chronological(events: readonly DrillEvent[]): DrillEvent[] {
  return [...events].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
}

function byQuestion(events: readonly DrillEvent[]): Map<string, DrillEvent[]> {
  const out = new Map<string, DrillEvent[]>();
  for (const e of events) {
    const list = out.get(e.questionId);
    if (list) list.push(e);
    else out.set(e.questionId, [e]);
  }
  return out;
}

/** One question's history, read once: where it stands, and its fix. */
type Walk = {
  /** The first right answer after the last miss; null while waiting or never missed. */
  fixedAt: string | null;
  /** A right answer CHECK_AFTER_DAYS or more after that fix. */
  held: boolean;
  /** It was fixed at some point and is waiting again now. */
  slipped: boolean;
};

function walk(events: readonly DrillEvent[]): Walk {
  let fixedAt: string | null = null;
  let held = false;
  let everFixed = false;
  let missed = false;
  for (const e of chronological(events)) {
    if (!e.correct) {
      missed = true;
      fixedAt = null;
      held = false;
      continue;
    }
    if (!missed) continue;
    if (fixedAt === null) {
      fixedAt = e.at;
      everFixed = true;
    } else if (Date.parse(e.at) - Date.parse(fixedAt) >= CHECK_AFTER_DAYS * DAY_MS) {
      held = true;
    }
  }
  return { fixedAt, held, slipped: everFixed && missed && fixedAt === null };
}

/** When this question was fixed (the first right answer after its last miss),
 *  or null if it is waiting or was never missed. */
export function fixedAtOf(events: readonly DrillEvent[]): string | null {
  return walk(events).fixedAt;
}

export type CheckBack = { questionId: string; fixedAt: string };

/**
 * Fixed questions due a check: fixed CHECK_AFTER_DAYS or more ago, and not
 * answered right since then at that distance (which would mean it already
 * held). Oldest fix first, ties by id, so the same history gives the same drill.
 */
export function checkBacksDue(events: readonly DrillEvent[], now: Date): CheckBack[] {
  const out: CheckBack[] = [];
  for (const [questionId, list] of byQuestion(events)) {
    const w = walk(list);
    if (w.fixedAt === null || w.held) continue;
    if (now.getTime() - Date.parse(w.fixedAt) < CHECK_AFTER_DAYS * DAY_MS) continue;
    out.push({ questionId, fixedAt: w.fixedAt });
  }
  return out.sort((a, b) =>
    a.fixedAt !== b.fixedAt ? (a.fixedAt < b.fixedAt ? -1 : 1) : a.questionId < b.questionId ? -1 : a.questionId > b.questionId ? 1 : 0
  );
}

export type FixesSummary = {
  /** Every question fixed at some point: held + slipped + notChecked. */
  fixed: number;
  /** Fixed, and right again 14+ days later. */
  held: number;
  /** Fixed, then wrong again: back on the list. */
  slipped: number;
  /** Fixed, with no check yet. */
  notChecked: number;
  /** Of notChecked, the ones old enough to check now. */
  dueNow: number;
};

/** The "Your fixes" card: each question counted once, by where it stands now. */
export function fixesSummary(events: readonly DrillEvent[], now: Date): FixesSummary {
  const s: FixesSummary = { fixed: 0, held: 0, slipped: 0, notChecked: 0, dueNow: 0 };
  for (const list of byQuestion(events).values()) {
    const w = walk(list);
    if (w.slipped) {
      s.slipped += 1;
    } else if (w.fixedAt !== null && w.held) {
      s.held += 1;
    } else if (w.fixedAt !== null) {
      s.notChecked += 1;
      if (now.getTime() - Date.parse(w.fixedAt) >= CHECK_AFTER_DAYS * DAY_MS) s.dueNow += 1;
    } else {
      continue;
    }
    s.fixed += 1;
  }
  return s;
}

/** "3 weeks", "2 months": how long ago a fix was, in the words a student uses. */
export function ageText(sinceIso: string, now: Date): string {
  const days = Math.floor((now.getTime() - Date.parse(sinceIso)) / DAY_MS);
  if (days < 7) return "a few days";
  if (days < 60) {
    const weeks = Math.floor(days / 7);
    return weeks === 1 ? "1 week" : `${weeks} weeks`;
  }
  return `${Math.floor(days / 30)} months`;
}
