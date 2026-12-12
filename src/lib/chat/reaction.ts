/**
 * V reacts to "thanks" and "ok" (owner, 2026-12-12; migration 0350). A message
 * that is only a thank-you gets V's 🙏 on the student's own bubble; one that is
 * only an "ok" gets a 👍. No text reply and no AI call: in Oct-Dec 2026 such
 * messages (about 14 a month) each cost a full AI answer, and the first one the
 * owner looked at thanked V's "Your day" card, which the model had never seen,
 * so its reply guessed.
 *
 * Rules, each from a real message:
 * - The whole message must be an acknowledgement. "thanks, one more doubt" is
 *   a question; "No thanks" is a refusal.
 * - An "ok" right after V asked something is an answer ("Do you mean one of
 *   those?" "Ok"), so V replies. A thanks is a thanks whatever came before.
 * - "done" is never one: "Ok done" came after V asked a student to sign in, and
 *   V rightly answered with the solution.
 * - "yes", "haan", "no" always get a reply: they answer V's questions.
 *
 * The emoji are the circles' own (lib/rooms/reactions.ts). Pure.
 * Spec: tests/chat-reaction.test.ts.
 */
import { reactionOf } from "@/lib/rooms/reactions";

export type VReaction = "thanks" | "like";

export function isVReaction(v: unknown): v is VReaction {
  return v === "thanks" || v === "like";
}

/** The emoji drawn on the bubble and the words a screen reader says. */
export function vReactionView(r: VReaction): { emoji: string; label: string } {
  const { emoji, label } = reactionOf(r);
  return { emoji, label };
}

/** What V is told about its reactions (lib/chat/facts.ts): it never sees them in its memory of the chat. */
export const V_REACTION_FACT =
  'Reactions in this chat: when a student\'s message is only a thank-you, V puts a 🙏 on it instead of a text reply, and when it is only an "ok" (and V had not just asked something), a 👍. Any other message gets a normal reply. If a student asks why V did not answer their "ok", tell them to type what they want and V will answer it.';

/** Longer than this is never only an acknowledgement. */
const MAX_LENGTH = 40;
/** How far from the end of V's reply a question mark still counts as V asking. */
const QUESTION_TAIL = 250;

const THANKS = String.raw`(?:thanks+|thank\s*yo+u+|thank\s*u+|thanx|thnx|thnks|thnk\s*u|thx|ty|tysm|dhanya[vw]aa?d|shukriya)`;
const THANKS_TAIL = String.raw`(?:\s+(?:v|sir|mam|maam|ma'am|bro|dear|so\s+much|a\s+lot|very\s+much|again))*`;
const OK = String.raw`(?:ok+|okay+|okey|oky|okie|k+|got\s+it|understood|noted|alright|all\s+right)`;
const OK_TAIL = String.raw`(?:\s+(?:v|sir|mam|maam|bro|dear))?`;

const THANKS_RE = new RegExp(String.raw`^(?:(?:ok+|okay+|oky|o|k+)\s+)?${THANKS}${THANKS_TAIL}$`);
const OK_RE = new RegExp(String.raw`^${OK}${OK_TAIL}$`);

const PICTOGRAPH = /\p{Extended_Pictographic}/gu;
// Skin tones, the emoji variation selector and the joiner: parts of an emoji, never words.
const EMOJI_PARTS = /[\u{1F3FB}-\u{1F3FF}️‍]/gu;

/** True when V's reply asks the student something near its end. */
export function asksQuestion(reply: string): boolean {
  return reply.trimEnd().slice(-QUESTION_TAIL).includes("?");
}

/**
 * V's reaction to `message`, or null when V should reply as usual.
 * `lastVReply`: V's last reply in this session, null when there is none.
 */
export function reactionFor(message: string, lastVReply: string | null): VReaction | null {
  const raw = message.normalize("NFKC").trim();
  if (raw.length === 0 || raw.length > MAX_LENGTH) return null;

  const emoji: string[] = raw.match(PICTOGRAPH) ?? [];
  const words = raw
    .replace(PICTOGRAPH, " ")
    .replace(EMOJI_PARTS, "")
    .toLowerCase()
    .replace(/[.,!~]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const praying = emoji.includes("🙏");
  const okEmojiOnly = emoji.length > 0 && emoji.every((e) => e === "👍" || e === "👌");

  let kind: VReaction | null = null;
  if (words === "") {
    if (praying) kind = "thanks";
    else if (okEmojiOnly) kind = "like";
  } else if (THANKS_RE.test(words)) {
    kind = "thanks";
  } else if (OK_RE.test(words)) {
    kind = praying ? "thanks" : "like";
  }

  if (kind === "like" && lastVReply !== null && asksQuestion(lastVReply)) return null;
  return kind;
}
