/**
 * "How did you get it?" on the question card (owner, 2026-12-26; replaces the 2026-12-23 line, experiment
 * ask-box-card). After a wrong pick on a bank MCQ, a signed-in student sees three one-tap reasons and a box
 * for a line of their working, with the solution held one tap away (Show solution).
 *
 * WHY. The line it replaces asked AFTER the solution had opened by itself, then sent the student to V's
 * window, which asked the same question again: in its first 2.5 days it was shown 1,169 times, 4.5% tapped
 * Tell V how, 43% of those left at V's second ask, and 8 of 22 typed messages were questions about the
 * solution they had already read. So the card asks first, before the answer is explained, and the working
 * goes to V from the card itself; V's reply shows on the card (no window, no second ask).
 *
 * THE REASONS (owner's three) cost no V message: a tap records the reason (surface ask_box) and opens the
 * solution with a line that fits it. Only a typed line goes to V.
 *
 * THE CARD DECIDES, NOT THE SERVER. The one line's moments arrive on the practice route's batched reply,
 * 1.5 s or more after the tap, by which time the solution would have opened; so whether to hold it is
 * decided here, from what the card already knows.
 *
 * Pure. Spec: tests/ask-box.test.ts.
 */
import type { ChatSettings } from "@/lib/chat/settings";
import { CHAT_MESSAGE_MAX } from "@/lib/chat/validate";
import type { HistoryTurn } from "@/lib/chat/conversation";

/** The card's switch: chat_settings.ask_how_card (0371), with the AI and explanations it sends to. */
export function askBoxOn(s: Pick<ChatSettings, "aiEnabled" | "explainEnabled" | "askHowCard">): boolean {
  return s.aiEnabled && s.explainEnabled && s.askHowCard;
}

/** Whether a wrong pick asks instead of opening the solution. Every other card keeps the solution opening by itself. */
export function holdSolutionForAsk(input: {
  surface: string;
  signedIn: boolean;
  switchOn: boolean;
  mcq: boolean;
  /** The page's reading of the key; null when it cannot be graded. */
  correct: boolean | null;
  cancelled: boolean;
  teacherSite: boolean;
  paperEditor: boolean;
}): boolean {
  return (
    input.surface === "bank" &&
    input.signedIn &&
    input.switchOn &&
    input.mcq &&
    input.correct === false &&
    !input.cancelled &&
    !input.teacherSite &&
    !input.paperEditor
  );
}

export const ASK_BOX_REASONS = [
  { id: "calc", label: "Calculation error", line: "Check each step below against your working to find where it went off." },
  { id: "guessed", label: "Guessed", line: "Here is how to work it out." },
  { id: "unknown", label: "Didn't know", line: "Here is how it works. Read it once, then try the next one." },
] as const;

export type AskBoxReason = (typeof ASK_BOX_REASONS)[number]["id"];

const REASON_IDS: ReadonlySet<string> = new Set(ASK_BOX_REASONS.map((r) => r.id));

export function isAskBoxReason(v: unknown): v is AskBoxReason {
  return typeof v === "string" && REASON_IDS.has(v);
}

export function reasonLine(id: AskBoxReason): string {
  return ASK_BOX_REASONS.find((r) => r.id === id)!.line;
}

export const ASK_BOX_COPY = {
  label: "How you got your answer",
  placeholder: "e.g. I used the formula … and got …",
  send: "Send to V",
  solution: "Show solution",
  relink: "Still stuck? Tell V how you did it",
  more: "Ask V more about this",
  helped: "Did that help?",
  yes: "Yes",
  notYet: "Not yet",
  noted: "Noted.",
} as const;

export function askBoxLead(chose: string): string {
  return `You picked (${chose}). How did you get it?`;
}

export type AskBoxBody = {
  message: string;
  conversationId: string;
  pagePath: string | null;
  question: { id: string; chose: string; working: true; onCard: true };
};

/** What Send to V posts to /api/chat/typed: the working, pinned to this question and pick, marked as sent from the card. */
export function askBoxRequest(input: {
  questionId: string;
  chose: string;
  text: string;
  conversationId: string;
  pagePath: string | null;
}): { ok: true; body: AskBoxBody } | { ok: false } {
  const message = input.text.trim();
  if (!message || message.length > CHAT_MESSAGE_MAX) return { ok: false };
  return {
    ok: true,
    body: {
      message,
      conversationId: input.conversationId,
      pagePath: input.pagePath,
      question: { id: input.questionId, chose: input.chose, working: true, onCard: true },
    },
  };
}

/** The card's exchange as V's window keeps it, for Ask V more (lib/chat/localChat adoptCarried). */
export function cardExchangeTurns(input: {
  questionId: string;
  chose: string;
  text: string;
  reply: { id: string; text: string; links: string[]; explained: boolean };
  understood?: boolean | null;
}): HistoryTurn[] {
  return [
    { role: "user", text: input.text, asked: { questionId: input.questionId, chose: input.chose } },
    {
      role: "assistant",
      text: input.reply.text,
      id: input.reply.id,
      links: input.reply.links,
      source: "ai",
      explained: input.reply.explained,
      understood: input.understood ?? null,
    },
  ];
}
