/**
 * The "pulse" — due drill count + this week's sittings — as the header shows it.
 *
 * Pure rules for the client-side cache. The header is on every page and the
 * honest due count costs the drill's whole read (every answer event plus a
 * taxonomy lookup), so the number is fetched once per page load and held in
 * sessionStorage for PULSE_TTL_MS. The two moments it changes — a drill
 * answer, a mock result — invalidate it explicitly (see usePulse.ts).
 *
 * No I/O. Spec: tests/pulse-cache.test.ts.
 */

import { isPathExam, type PathPulse } from "@/lib/path/model";
import type { PassCta } from "@/lib/billing/plans";
import { parseGift, type VGift } from "@/lib/chat/gift";
import { parseComeBack, type ComeBack } from "@/lib/chat/comeBack";

export type PulseExam = {
  label: string;
  daysLeft: number;
  official: boolean;
};

export type Pulse = {
  /** Drillable questions due right now — the number /drill will serve from. */
  due: number;
  week: { done: number; goal: number | null };
  /** Days to the primary exam (ENGAGEMENT_SPEC.md C3), or null when unknown.
   *  Optional so an entry cached before this field existed still parses. */
  exam?: PulseExam | null;
  /** Answered · Right · Fixed, across every surface (2026-10-04). Optional for
   *  the same reason as `exam`. */
  totals?: PulseTotals | null;
  /** Up to three chapters where most due mistakes sit, for /me's Weak spots
   *  (2026-11-06). Optional for the same reason as `exam`. */
  weak?: PulseWeak[];
  /** Due questions per chapter ID, for the chapter pages' "Fix N mistakes in
   *  this chapter" line (2026-11-07, lib/drill/chapterFix). Optional for the
   *  same reason as `exam`: an older entry shows no line until it expires. */
  chapterDue?: Record<string, number>;
  /** The board path (MENTOR_SPEC.md Phase 2): "on" or "offer" with the board,
   *  for V's "My plan for today" and the /board line. Optional for the same
   *  reason as `exam`. */
  path?: PathPulse;
  /** Unread replies to the student's feedback (migration 0243), for the
   *  avatar menu's "reply to your feedback" line. Optional for the same reason
   *  as `exam`: an older entry shows no line until it expires. */
  replies?: number;
  /** A pass checkout opened on an earlier day and left unpaid, for the
   *  "Your checkout didn't complete" bar (2026-11-12, lib/billing/leftCheckout).
   *  Optional for the same reason as `exam`. */
  leftCheckout?: PassCta | null;
  /** A gift V may tell the student about (2026-11-21, lib/chat/gift): the
   *  7-day pass or a Vault Points milestone they have earned. Optional for the
   *  same reason as `exam`. */
  gift?: VGift | null;
  /** V comes back (2026-12-26, lib/chat/comeBack, 0385): today's offer to try
   *  a question like one they asked V about. Optional for the same reason as `exam`. */
  comeBack?: ComeBack | null;
};

export type PulseWeak = { chapterId: string; name: string; place: string; due: number };

export type PulseTotals = {
  /** Graded answers: mocks, bank, board, question of the day, drill. */
  answered: number;
  right: number;
  /** Questions answered right since their last miss (the drill's `retired`). */
  fixed: number;
};

export type PulseEntry = Pulse & {
  /** Epoch ms when it was fetched. */
  at: number;
};

export const PULSE_TTL_MS = 10 * 60 * 1000;

export const PULSE_STORAGE_KEY = "qb:pulse:v1";

export function isPulseFresh(entry: PulseEntry, nowMs: number): boolean {
  const age = nowMs - entry.at;
  // A negative age means the clock moved backwards or the entry came from a
  // future-stamped write; either way it is not evidence of freshness.
  return age >= 0 && age < PULSE_TTL_MS;
}

/** A chapter id is a uuid (36); anything far longer is not one. */
const MAX_CHAPTER_ID = 64;

function isCount(v: unknown): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= 0;
}

/** Parse a stored entry, refusing anything that is not exactly the shape —
 *  a malformed cache must never render a number. */
export function parsePulseEntry(raw: string | null): PulseEntry | null {
  if (raw === null) return null;
  let v: unknown;
  try {
    v = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof v !== "object" || v === null) return null;
  const o = v as Record<string, unknown>;
  if (!isCount(o.at) || !isCount(o.due)) return null;
  const w = o.week;
  if (typeof w !== "object" || w === null) return null;
  const week = w as Record<string, unknown>;
  if (!isCount(week.done)) return null;
  if (week.goal !== null && !isCount(week.goal)) return null;
  let exam: PulseExam | null = null;
  if (o.exam !== undefined && o.exam !== null) {
    if (typeof o.exam !== "object") return null;
    const x = o.exam as Record<string, unknown>;
    if (typeof x.label !== "string" || typeof x.daysLeft !== "number" || typeof x.official !== "boolean") return null;
    exam = { label: x.label, daysLeft: x.daysLeft, official: x.official };
  }
  let totals: PulseTotals | null = null;
  if (o.totals !== undefined && o.totals !== null) {
    if (typeof o.totals !== "object") return null;
    const t = o.totals as Record<string, unknown>;
    if (!isCount(t.answered) || !isCount(t.right) || !isCount(t.fixed)) return null;
    if (t.right > t.answered) return null;
    totals = { answered: t.answered, right: t.right, fixed: t.fixed };
  }
  const weak: PulseWeak[] = [];
  if (o.weak !== undefined && o.weak !== null) {
    if (!Array.isArray(o.weak)) return null;
    for (const r of o.weak as unknown[]) {
      if (typeof r !== "object" || r === null) return null;
      const w = r as Record<string, unknown>;
      if (typeof w.chapterId !== "string" || typeof w.name !== "string" || typeof w.place !== "string") return null;
      if (!isCount(w.due) || w.due === 0) return null;
      weak.push({ chapterId: w.chapterId, name: w.name, place: w.place, due: w.due });
    }
  }
  const chapterDue: Record<string, number> = {};
  if (o.chapterDue !== undefined && o.chapterDue !== null) {
    if (typeof o.chapterDue !== "object" || Array.isArray(o.chapterDue)) return null;
    for (const [id, count] of Object.entries(o.chapterDue as Record<string, unknown>)) {
      if (id.length === 0 || id.length > MAX_CHAPTER_ID) return null;
      if (!isCount(count) || count === 0) return null;
      chapterDue[id] = count;
    }
  }
  let path: PathPulse = null;
  if (o.path !== undefined && o.path !== null) {
    if (typeof o.path !== "object") return null;
    const x = o.path as Record<string, unknown>;
    if ((x.state !== "on" && x.state !== "offer") || !isPathExam(x.exam)) return null;
    path = { state: x.state, exam: x.exam };
  }
  let replies = 0;
  if (o.replies !== undefined && o.replies !== null) {
    if (!isCount(o.replies)) return null;
    replies = o.replies;
  }
  let leftCheckout: PassCta | null = null;
  if (o.leftCheckout !== undefined && o.leftCheckout !== null) {
    leftCheckout = parsePassCta(o.leftCheckout);
    if (!leftCheckout) return null;
  }
  let gift: VGift | null = null;
  if (o.gift !== undefined && o.gift !== null) {
    gift = parseGift(o.gift);
    if (!gift) return null;
  }
  let comeBack: ComeBack | null = null;
  if (o.comeBack !== undefined && o.comeBack !== null) {
    comeBack = parseComeBack(o.comeBack);
    if (!comeBack) return null;
  }
  return {
    at: o.at,
    due: o.due,
    week: { done: week.done, goal: week.goal as number | null },
    exam,
    totals,
    weak,
    chapterDue,
    path,
    replies,
    leftCheckout,
    gift,
    comeBack,
  };
}

/**
 * The pulse a cached entry holds: every field but the timestamp. Until
 * 2026-11-21 the cached read listed six fields by hand and missed the three
 * added after it (path, replies, leftCheckout), so those vanished on any page
 * that read the cache; taking everything means a new field cannot be missed.
 */
export function pulseFromEntry(entry: PulseEntry): Pulse {
  const { at: _at, ...pulse } = entry;
  return pulse;
}

/** A pass offer exactly as passCta builds it, or null. */
function parsePassCta(v: unknown): PassCta | null {
  if (typeof v !== "object" || v === null) return null;
  const p = v as Record<string, unknown>;
  for (const k of ["planId", "label", "price", "length", "urlKey"] as const) {
    if (typeof p[k] !== "string" || (p[k] as string).length === 0) return null;
  }
  if (!Array.isArray(p.perks) || !p.perks.every((x) => typeof x === "string")) return null;
  if (typeof p.downloads !== "boolean") return null;
  if (p.parentLink !== undefined && typeof p.parentLink !== "boolean") return null;
  return {
    planId: p.planId as string,
    label: p.label as string,
    price: p.price as string,
    length: p.length as string,
    urlKey: p.urlKey as string,
    perks: [...(p.perks as string[])],
    downloads: p.downloads,
    ...(p.parentLink !== undefined ? { parentLink: p.parentLink as boolean } : {}),
  };
}


/** "Answered 1,240 · Right 780 · Fixed 23" — the three together, so a total is
 *  never shown as a bare count. Null before the first answer. */
export function totalsLine(t: PulseTotals): string | null {
  if (t.answered === 0) return null;
  const n = (v: number) => v.toLocaleString("en-IN");
  return `Answered ${n(t.answered)} \u00b7 Right ${n(t.right)} \u00b7 Fixed ${n(t.fixed)}`;
}
