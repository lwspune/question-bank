/**
 * "How did you get it?" (owner, 2026-12-15; V_LEARNING_LOOP.md step 6, the
 * second step of the human-tutor plan): an Ask V tap on a question the student
 * got wrong gets one question before the explanation, the way a tutor asks to
 * see the working. The student types a line of how they did it; V names the
 * first step where that parts from the solution, then explains from there.
 * I guessed and Just explain are one tap away.
 *
 * The question is the window's own: no request, so it uses none of the
 * student's hourly messages. The typed working goes with the tapped question
 * and `working: true` (workingRequest), which the server pins to that question
 * (questionToolSet tappedFrom) and explains for V (facts.ts tapTurnNote). I
 * guessed sends GUESSED_MESSAGE, pinned the same way. Just explain sends the
 * tap's own message, so a repeat tap still reopens that explanation.
 *
 * Switch: chat_settings.ask_first (migration 0354), off until the owner turns
 * it on at /dashboard/chat. Spec: tests/chat-ask-first.test.ts.
 */
import { featureEntry } from "@/lib/featurePreview/catalog";
import { questionForRequest, type AskVDetail } from "./askVEvent";
import { ASK_BOX_COPY, ASK_BOX_REASONS } from "@/lib/questions/askBox";

export function askFirstLine(chose: string): string {
  return `You picked (${chose}). How did you get it? Tell me in a line and I'll find the step that went wrong.`;
}

export const ASK_FIRST_BUTTONS = {
  guessed: "I guessed",
  explain: "Just explain",
} as const;

/** What "I guessed" sends. A fixed text, so the server can tell it from a typed message. */
export const GUESSED_MESSAGE = "I guessed.";

export function isGuessedMessage(text: string): boolean {
  return text === GUESSED_MESSAGE;
}

/** V is told what the window asks, so a student who asks gets a true answer. */
export const ASK_FIRST_V_FACT = `When a student taps Ask V on a question they got wrong, the window may first ask "How did you get it?" with two buttons, ${ASK_FIRST_BUTTONS.guessed} and ${ASK_FIRST_BUTTONS.explain}. Their next message is then how they worked it out, and the message "${GUESSED_MESSAGE}" comes from the first button. The question card also asks it itself under a wrong answer on a bank question, before the solution opens: three buttons (${ASK_BOX_REASONS.map((r) => r.label).join(", ")}) open the solution with a line for that reason and use no message, and a box sends the student's line to you with ${ASK_BOX_COPY.send}. Your reply shows on the card, and ${ASK_BOX_COPY.more} opens this window with that exchange. The first time a student meets that box, a short moving preview under it shows the box in use, once per account; ${featureEntry("ask_box").button} puts the cursor in the box.`;

/** Whether a pick is wrong: a pick of an option that is not the key. With no key there is nothing to judge by. */
export function pickIsWrong(pick: string | null, options: readonly { label: string; isCorrect: boolean }[]): boolean {
  if (!pick || !options.some((o) => o.isCorrect)) return false;
  const picked = options.find((o) => o.label === pick);
  return !!picked && !picked.isCorrect;
}

/** The question is asked once a session per question, remembered apart from Try it first's offer. */

export function askFirstKey(d: AskVDetail): string | null {
  return d.notes ? null : `ask:${d.questionId}`;
}

/**
 * Whether this tap gets the question: a bank question with a wrong pick, not a follow-up card's
 * "where I went wrong", and not one asked before in this session. A mock review counts (explainNow
 * only skips Try it first, which is for questions not yet answered).
 */
export function offersAskFirst(d: AskVDetail, on: boolean, asked: ReadonlySet<string>): boolean {
  if (!on || d.notes) return false;
  if (!d.chose || !d.wrong || d.after) return false;
  const key = askFirstKey(d);
  return key !== null && !asked.has(key);
}

/** The `question` field that goes with the typed working: the tapped question and its pick, marked as working. */
export function workingRequest(d: AskVDetail & { notes?: undefined }): { id: string; chose: string | null; working: true } {
  const q = questionForRequest(d) as { id: string; chose: string | null };
  return { id: q.id, chose: q.chose, working: true };
}
