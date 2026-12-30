/**
 * "Try it first" (owner, 2026-12-15; V_LEARNING_LOOP.md step 6): an Ask V tap
 * on a bank question the student has not answered gets an offer before any
 * explanation, the way a tutor asks "what have you tried?": Give me a hint,
 * Let me try first, Just explain. 905 of 1,089 taps in the 14 days to
 * 2026-12-15 came before any attempt, and V explained every one at once.
 *
 * The offer is the window's own: no request, so it uses none of the student's
 * hourly messages. Give me a hint sends HINT_MESSAGE, which the server pins to
 * the tapped question like the tap itself (questionToolSet tappedFrom) and
 * answers with get_question (facts.ts tapTurnNote). Just explain sends the
 * tap's own message, so a repeat tap still reopens that explanation.
 *
 * Switch: chat_settings.try_first (migration 0353), off until the owner turns
 * it on at /dashboard/chat. Spec: tests/chat-try-first.test.ts.
 */
import type { AskVDetail } from "./askVEvent";

export const TRY_FIRST_LINE = "Want to have a go first? A hint might be all you need.";

export const TRY_FIRST_BUTTONS = {
  hint: "Give me a hint",
  try: "Let me try first",
  explain: "Just explain",
} as const;

/** Under V's hint: go and answer it now (the chat closes), or have it explained after all. */
export const HINT_BUTTONS = { try: "I'll try it now", explain: TRY_FIRST_BUTTONS.explain } as const;

/** What "Give me a hint" sends. A fixed text, so the server can tell it from a typed message. */
export const HINT_MESSAGE = "Give me a hint.";

export function isHintMessage(text: string): boolean {
  return text === HINT_MESSAGE;
}

/** V is told what the buttons are, so a student who asks gets a true answer. */
export const TRY_FIRST_V_FACT = `When a student taps Ask V on a question they have not answered, the window may first offer three buttons before you explain: ${TRY_FIRST_BUTTONS.hint}, ${TRY_FIRST_BUTTONS.try} (it closes the chat so they can answer on the page) and ${TRY_FIRST_BUTTONS.explain}. The message "${HINT_MESSAGE}" comes from the first.`;

/** The offer is made once a session per question; this is what it is remembered by. Null: never offered. */
export function tryFirstKey(d: AskVDetail): string | null {
  return d.notes ? null : d.questionId;
}

/**
 * Whether this tap gets the offer. Only a bank question with nothing done to it: no pick, no number,
 * no skip, not a follow-up card's "where I went wrong", not a place where the student already asked
 * for the explanation itself (explainNow), and not one offered before in this session.
 */
export function offersTryFirst(d: AskVDetail, on: boolean, offered: ReadonlySet<string>): boolean {
  if (!on || d.notes) return false;
  if (d.chose || typeof d.entered === "number" || d.skipped || d.after || d.explainNow) return false;
  const key = tryFirstKey(d);
  return key !== null && !offered.has(key);
}
