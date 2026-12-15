/**
 * V remembers the slip (owner, 2026-12-15; V_LEARNING_LOOP.md, step 4 of the
 * human-tutor plan). After "How did you get it?" (lib/chat/askFirst.ts) V names
 * the step a student's working went wrong at, and ends that answer with one
 * hidden line, `Slip: you ...`. The server takes the line off (splitSlipLine)
 * and keeps it against the question's topic (public.v_slips, migration 0355).
 *
 * On a later wrong pick in the same topic, an Ask V tap opens with a line the
 * window builds from the saved slip, with no AI call (slipLine): on 11-11 V
 * ignored history it was given, so the reminder is never left to V. Yes, same
 * gets one answer that goes straight to that step; No, something else goes on
 * to "How did you get it?"; Just explain explains; Forget this deletes it.
 *
 * A slip stops showing once the student answers any question in that topic
 * right after it was saved (practice, the board, V's cards or a mock), and
 * after 30 days: public.v_live_slip decides, in one read.
 *
 * Switch: chat_settings.remember_slip (0355). Spec: tests/chat-remember-slip.test.ts.
 */
import type { AskVDetail } from "./askVEvent";
import { askFirstKey } from "./askFirst";

/** The longest slip kept; the table's CHECK says the same. */
export const SLIP_MAX = 160;

export const SLIP_BUTTONS = {
  same: "Yes, same",
  other: "No, something else",
  explain: "Just explain",
  forget: "Forget this",
} as const;

/** What Yes, same sends. A fixed text, so the server can tell it from a typed message. */
export const SAME_SLIP_MESSAGE = "Yes, same.";

export function isSameSlipMessage(text: string): boolean {
  return text === SAME_SLIP_MESSAGE;
}

/** Under the answer to Yes, same. */
export const SLIP_RETIRE_LINE = "Get the next one right and V stops bringing this up.";

/** V is told what the window says, so a student who asks gets a true answer. */
export const SLIP_V_FACT = `After you name the step a student's working went wrong at, the window may remember it for that topic. On a later wrong answer in the same topic it then reminds them of it ("Is it the same thing here?") with ${SLIP_BUTTONS.same}, ${SLIP_BUTTONS.other}, ${SLIP_BUTTONS.explain} and a ${SLIP_BUTTONS.forget} link; the message "${SAME_SLIP_MESSAGE}" comes from the first button. It stops once they answer a question in that topic right, or after 30 days.`;

const SLIP_LINE = /^\s*\*{0,2}slip:\*{0,2}\s*(.*)$/i;

/**
 * The reply without its last line when that line is `Slip: ...`, and the slip
 * when it is one worth keeping: about the student ("you ..."), short, not "none".
 * Only the last line is read, so a "Slip:" inside the explanation stays.
 */
export function splitSlipLine(reply: string): { text: string; slip: string | null } {
  const lines = reply.replace(/\s+$/, "").split("\n");
  const match = SLIP_LINE.exec(lines[lines.length - 1] ?? "");
  if (!match) return { text: reply, slip: null };
  const text = lines.slice(0, -1).join("\n").replace(/\s+$/, "");
  const raw = match[1].replace(/\*+/g, "").trim().replace(/[.\s]+$/, "");
  const slip = raw.charAt(0).toLowerCase() + raw.slice(1);
  const keep = /^you\s/.test(slip) && slip.length <= SLIP_MAX;
  return { text, slip: keep ? slip : null };
}

const IST_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** When the slip was saved, by IST calendar day. */
export function slipWhen(savedAt: Date, now: Date): string {
  const saved = new Date(savedAt.getTime() + IST_MS);
  const days = Math.floor((now.getTime() + IST_MS) / DAY_MS) - Math.floor(saved.getTime() / DAY_MS);
  if (days <= 0) return "Earlier today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `On ${WEEKDAYS[saved.getUTCDay()]}`;
  if (days < 14) return "Last week";
  return `On ${saved.getUTCDate()} ${MONTHS[saved.getUTCMonth()]}`;
}

/** The window's opening line on a tap in the slip's topic. */
export function slipLine(input: { slip: string; subtopic: string; savedAt: Date; now: Date }): string {
  return `${slipWhen(input.savedAt, input.now)}, in ${input.subtopic}, ${input.slip}. Is it the same thing here?`;
}

/**
 * Whether a tap looks for a saved slip: the same taps as "How did you get it?" (a bank question
 * picked wrong, not a follow-up card, not asked before in this session), with this switch on.
 * It shares that question's once-a-session key: the slip line takes its place.
 */
export function offersSlip(d: AskVDetail, on: boolean, asked: ReadonlySet<string>): boolean {
  if (!on || d.notes) return false;
  if (!d.chose || !d.wrong || d.after) return false;
  const key = askFirstKey(d);
  return key !== null && !asked.has(key);
}

/** The `question` field Yes, same sends: the tapped question and its pick. The server reads the slip itself. */
export function slipRequest(d: AskVDetail & { notes?: undefined }): { id: string; chose: string | null; sameSlip: true } {
  return { id: d.questionId, chose: d.chose, sameSlip: true };
}

/** What GET /api/chat/slip returns for a tap: the saved slip, or nothing. */
export type SavedSlip = { slip: string; subtopic: string; savedAt: string };

export function parseSavedSlip(raw: unknown): SavedSlip | null {
  if (!raw || typeof raw !== "object") return null;
  const { slip, subtopic, savedAt } = raw as Record<string, unknown>;
  if (typeof slip !== "string" || typeof subtopic !== "string" || typeof savedAt !== "string") return null;
  if (!slip || !subtopic || Number.isNaN(Date.parse(savedAt))) return null;
  return { slip, subtopic, savedAt };
}
