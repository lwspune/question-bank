/**
 * V comes back (V_SPEC.md "V knows the student" step 4, owner 2026-12-26).
 *
 * A signed-in student who asked V about a question on an earlier day gets one
 * offer a day to try a question like it: "Last time you asked me about a
 * Vectors question. Want to try one like it?" It shows as a bubble above V's
 * button, because of the 419 students who came back within 7 days of asking V
 * about a question (28 days to 2026-12-26), 217 never opened V again, and in
 * V's window in place of the "Your day" card. "Try one" puts a question from
 * the same topic in the chat (POST /api/chat/similar, as "Next question").
 *
 * Rules, all here:
 *   - the latest question asked on an earlier India day, within 7 days, whose
 *     topic they have not practised since, and never one offered before;
 *   - once a day: today's offer stays for the window until tapped or set aside,
 *     its bubble rises once (server row, and this device's mark between pulse reads);
 *   - stops after 3 offers in a row not taken, until the last is 14 days old;
 *   - never counts days away (ENGAGEMENT_SPEC.md: this cohort studies in bursts).
 *
 * Switch chat_settings.come_back (0385): off · split (experiment v-comes-back,
 * the sixth-to-last character of the account id) · on. No AI call.
 * Pure and browser-safe. Spec: tests/chat-come-back.test.ts.
 */

export type ComeBackMode = "off" | "split" | "on";

/** An earlier Ask V question, as v_my_comeback_facts() returns it (latest ask per question). */
export type ComeBackAsk = { questionId: string; chapter: string | null; askedAt: string; practisedSince: boolean };

/** An earlier offer (public.v_comebacks), one per India day. */
export type ComeBackRow = { day: string; questionId: string; chapter: string | null; tapped: boolean; dismissed: boolean };

/** The offer the pulse carries. `bubbleShown`: today's bubble already rose (on some device). */
export type ComeBack = { questionId: string; chapter: string | null; day: string; bubbleShown: boolean };

export type ComeBackAction = "shown" | "tap" | "dismiss";

/** What this device remembers of today's offer, between pulse reads (cached 10 minutes). */
export type ComeBackDeviceMark = { day: string; questionId: string; state: "shown" | "done" };

export const COMEBACK_WITHIN_DAYS = 7;
export const COMEBACK_STOP_AFTER = 3;
export const COMEBACK_STOP_DAYS = 14;
/** localStorage key for ComeBackDeviceMark. */
export const COMEBACK_DEVICE_KEY = "qb_v_comeback";
/** The student's line in the chat when they take it, and the words of that choice in the window. */
export const COMEBACK_TRY_LABEL = "Yes, give me one";
/** V's line after Not now in the window. */
export const COMEBACK_LATER_REPLY = "No problem. Ask me anything when you are ready.";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;
const IST_OFFSET_MS = 330 * 60 * 1000;

/** YYYY-MM-DD in India time. Here, not from dayCard: the pulse cache (every page's header) reads this file. */
function istDay(d: Date | string): string {
  const t = typeof d === "string" ? Date.parse(d) : d.getTime();
  return new Date(t + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** For V's prompt (CLAUDE.md: V is told about everything a student can see). */
export const COMEBACK_V_FACT =
  "A signed-in student who asked you about a question on an earlier day may see your bubble above your button, or your card when they open you: \"Last time you asked me about a <chapter> question. Want to try one like it?\" with a yes (a question from the same topic, to try in the chat) and Not now. It comes at most once a day and stops if it is not taken.";

export function parseComeBackMode(v: unknown): ComeBackMode {
  return v === "split" || v === "on" ? v : "off";
}

/**
 * The SIXTH-to-last character of the account id: odd gets the offer. The PYQs
 * tab reads the last, the PDF link the second-to-last, the first question the
 * third, the student brief the fourth and the feature previews the fifth, so
 * none line up. The readout recomputes it in SQL.
 */
export function comeBackArm(userId: string): "comeback" | "none" {
  const digit = parseInt(userId.charAt(userId.length - 6), 16);
  return Number.isFinite(digit) && digit % 2 === 1 ? "comeback" : "none";
}

/** Whether this student may get the offer. Never signed out. */
export function comeBackOn(mode: ComeBackMode, userId: string | null): boolean {
  if (!userId || mode === "off") return false;
  return mode === "on" || comeBackArm(userId) === "comeback";
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY_MS);
}

/** Today's offer, or null. */
export function pickComeBack(input: { asks: readonly ComeBackAsk[]; rows: readonly ComeBackRow[]; now: Date }): ComeBack | null {
  const today = istDay(input.now);
  const rows = [...input.rows].sort((a, b) => b.day.localeCompare(a.day));

  const todays = rows.find((r) => r.day === today);
  if (todays) {
    if (todays.tapped || todays.dismissed) return null;
    return { questionId: todays.questionId, chapter: todays.chapter, day: today, bubbleShown: true };
  }

  const lastFew = rows.slice(0, COMEBACK_STOP_AFTER);
  if (
    lastFew.length === COMEBACK_STOP_AFTER &&
    lastFew.every((r) => !r.tapped) &&
    daysBetween(lastFew[0].day, today) < COMEBACK_STOP_DAYS
  ) {
    return null;
  }

  const offered = new Set(rows.map((r) => r.questionId));
  const pick = [...input.asks]
    .sort((a, b) => Date.parse(b.askedAt) - Date.parse(a.askedAt))
    .find((a) => {
      const day = istDay(a.askedAt);
      const back = daysBetween(day, today);
      return back >= 1 && back <= COMEBACK_WITHIN_DAYS && !a.practisedSince && !offered.has(a.questionId);
    });
  return pick ? { questionId: pick.questionId, chapter: pick.chapter, day: today, bubbleShown: false } : null;
}

export function comeBackText(cb: Pick<ComeBack, "chapter">): string {
  const what = cb.chapter ? `a ${cb.chapter} question` : "a question";
  return `Last time you asked me about ${what}. Want to try one like it?`;
}

function sameOffer(cb: ComeBack, mark: ComeBackDeviceMark | null): boolean {
  return !!mark && mark.day === cb.day && mark.questionId === cb.questionId;
}

/** Whether the bubble rises now on this device. */
export function comeBackBubbleDue(s: {
  cb: ComeBack | null;
  mark: ComeBackDeviceMark | null;
  open: boolean;
  unread: number;
  previewThisVisit: boolean;
}): boolean {
  if (!s.cb || s.cb.bubbleShown || s.open || s.unread > 0 || s.previewThisVisit) return false;
  return !sameOffer(s.cb, s.mark);
}

/** Whether today's offer still waits in V's window. */
export function comeBackWaiting(cb: ComeBack | null, mark: ComeBackDeviceMark | null): boolean {
  if (!cb) return false;
  return !(sameOffer(cb, mark) && mark?.state === "done");
}

export function parseDeviceMark(raw: string | null): ComeBackDeviceMark | null {
  if (raw === null) return null;
  try {
    const o = JSON.parse(raw) as Record<string, unknown>;
    if (typeof o.day !== "string" || !DAY_RE.test(o.day)) return null;
    if (typeof o.questionId !== "string" || !UUID_RE.test(o.questionId)) return null;
    if (o.state !== "shown" && o.state !== "done") return null;
    return { day: o.day, questionId: o.questionId, state: o.state };
  } catch {
    return null;
  }
}

function parseAsk(v: unknown): ComeBackAsk | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  if (typeof o.questionId !== "string" || !UUID_RE.test(o.questionId)) return null;
  if (o.chapter !== null && typeof o.chapter !== "string") return null;
  if (typeof o.askedAt !== "string" || !Number.isFinite(Date.parse(o.askedAt))) return null;
  if (typeof o.practisedSince !== "boolean") return null;
  return { questionId: o.questionId, chapter: o.chapter, askedAt: o.askedAt, practisedSince: o.practisedSince };
}

function parseRow(v: unknown): ComeBackRow | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  if (typeof o.day !== "string" || !DAY_RE.test(o.day)) return null;
  if (typeof o.questionId !== "string" || !UUID_RE.test(o.questionId)) return null;
  if (o.chapter !== null && typeof o.chapter !== "string") return null;
  if (typeof o.tapped !== "boolean" || typeof o.dismissed !== "boolean") return null;
  return { day: o.day, questionId: o.questionId, chapter: o.chapter, tapped: o.tapped, dismissed: o.dismissed };
}

/** v_my_comeback_facts()'s jsonb (0385); a malformed entry is dropped, a malformed whole is null. */
export function parseComeBackFacts(v: unknown): { asks: ComeBackAsk[]; rows: ComeBackRow[] } | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  if (!Array.isArray(o.asks) || !Array.isArray(o.rows)) return null;
  return {
    asks: o.asks.map(parseAsk).filter((a): a is ComeBackAsk => a !== null),
    rows: o.rows.map(parseRow).filter((r): r is ComeBackRow => r !== null),
  };
}

/** The pulse's offer, read back from JSON (lib/pulse/cache). */
export function parseComeBack(v: unknown): ComeBack | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  if (typeof o.questionId !== "string" || !UUID_RE.test(o.questionId)) return null;
  if (o.chapter !== null && typeof o.chapter !== "string") return null;
  if (typeof o.day !== "string" || !DAY_RE.test(o.day)) return null;
  if (typeof o.bubbleShown !== "boolean") return null;
  return { questionId: o.questionId, chapter: o.chapter, day: o.day, bubbleShown: o.bubbleShown };
}

/** POST /api/chat/comeback's body. */
export function parseComeBackAction(body: unknown): { questionId: string; action: ComeBackAction } | null {
  if (!body || typeof body !== "object") return null;
  const o = body as Record<string, unknown>;
  if (typeof o.questionId !== "string" || !UUID_RE.test(o.questionId)) return null;
  if (o.action !== "shown" && o.action !== "tap" && o.action !== "dismiss") return null;
  return { questionId: o.questionId, action: o.action };
}
