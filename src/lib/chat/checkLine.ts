/**
 * V checks as it goes (owner 2026-12-23, step 3 of the no-dollars tutor plan,
 * migration 0373, experiment v-check-as-it-goes).
 *
 * When V explains a question in 3 or more numbered steps it ends its one reply
 * with four hidden lines:
 *
 *   Check after 1: What is \(\int a^x dx\)?
 *   Right: \(\frac{a^x}{\log a} + C\)
 *   Wrong: \(a^x \log a + C\) | That is the derivative of \(a^x\), not its integral.
 *   Wrong: \(x a^{x-1} + C\) | The power rule needs a fixed power.
 *
 * The route takes them off (splitCheckLines, always, like the Slip line), checks
 * them against the reply's own steps (buildCheck), shuffles the options and
 * keeps the result on the reply's row. The window shows the steps up to the
 * check, asks it, and shows the rest after a tap; the tap is graded here
 * (checkPickResult), never by the AI. After "Give me a hint." the hint ends
 * with one such check, "Check after 0", on the step the hint leads to.
 *
 * A check that fails any rule is dropped and the reply shows as it always has:
 * a bad check never reaches a student.
 */

/** One option as the card shows it; `why` is the line under a wrong pick, null on the right one. */
import type { StepCheck } from "@/lib/steps/core";
import { splitSlipLine } from "./rememberSlip";
import { replyParts } from "./stepChips";

export type CheckOption = { text: string; why: string | null };

/** A check as stored on its reply (chat_interactions.reply_check) and sent to the window. */
export type ReplyCheck = {
  /** Steps shown before the check: 1+ on an explanation, 0 after a hint. */
  after: number;
  question: string;
  /** Three options, in the order shown. */
  options: CheckOption[];
  /** The right option's index in `options`. */
  right: number;
  /** The shared step check it is (lib/steps), when V named a stored one: a miss then reaches Back to basics (0398). */
  checkId?: string;
};

/**
 * The lines as V wrote them, before they are checked. `stored`: V wrote the one
 * line "Check after N: stored K", naming the K-th stored check of the question's
 * step set (lib/steps, owner 2026-12-23); resolveStoredCheck fills in the rest.
 */
export type RawCheck = { after: number; question: string; right: string; wrongs: { text: string; why: string }[]; stored?: number; checkId?: string };

/** The tap that means Skip, stored as check_pick -1. */
export const CHECK_SKIP = -1;

export const CHECK_QUESTION_MAX = 300;
export const CHECK_OPTION_MAX = 200;
export const CHECK_WHY_MAX = 240;
/** The row's CHECK on reply_check (0373): the whole check as stored, in bytes. */
export const CHECK_MAX_BYTES = 3000;

const LABEL = (word: string) => new RegExp(`^\\s*\\**\\s*${word}\\s*:\\s*\\**\\s*(.*)$`, "i");
const CHECK_RE = /^\s*\**\s*check\s+after\s+(\d+)\s*:\s*\**\s*(.*)$/i;
const RIGHT_RE = LABEL("right");
const WRONG_RE = LABEL("wrong");

/**
 * The reply without its check lines, and those lines read, or null when they
 * are missing a part. Lines are taken off from the first "Check after N:" on,
 * so an incomplete check never shows as text either. A "Right:" anywhere else
 * in the reply is the explanation's own text and stays.
 */
export function splitCheckLines(reply: string): { text: string; raw: RawCheck | null } {
  const lines = reply.split("\n");
  const start = lines.findIndex((l) => CHECK_RE.test(l));
  if (start === -1) return { text: reply, raw: null };

  const kept = lines.slice(0, start);
  const head = CHECK_RE.exec(lines[start])!;
  let right: string | null = null;
  const wrongs: { text: string; why: string | null }[] = [];
  for (const line of lines.slice(start + 1)) {
    const r = RIGHT_RE.exec(line);
    const w = WRONG_RE.exec(line);
    if (r) right = r[1].trim();
    else if (w) {
      const [text, ...why] = w[1].split(" | ");
      wrongs.push({ text: text.trim(), why: why.length ? why.join(" | ").trim() : null });
    } else if (line.trim() !== "") kept.push(line); // a line after the check that is not part of it
  }
  const text = kept.join("\n").replace(/\s+$/, "");
  const question = head[2].trim();
  const ref = /^stored\s+(\d+)\.?$/i.exec(question);
  if (ref) return { text, raw: { after: Number(head[1]), question: "", right: "", wrongs: [], stored: Number(ref[1]) } };
  const complete =
    question !== "" && right !== null && right !== "" && wrongs.length === 2 && wrongs.every((w) => w.text !== "" && !!w.why);
  if (!complete) return { text, raw: null };
  return {
    text,
    raw: { after: Number(head[1]), question, right: right!, wrongs: wrongs.map((w) => ({ text: w.text, why: w.why! })) },
  };
}

/**
 * V's check with a stored reference filled in from the question's stored
 * checks (in step order), ready for checkForReply's usual rules; V's own
 * check passes through; a reference to no stored check is dropped.
 */
export function resolveStoredCheck(raw: RawCheck | null, stored: readonly StepCheck[] | null): RawCheck | null {
  if (!raw || raw.stored === undefined) return raw;
  const c = stored?.[raw.stored - 1];
  if (!c) return null;
  const wrongs = c.options.filter((_, i) => i !== c.right).map((o) => ({ text: o.text, why: o.why ?? "" }));
  // A shared check keeps its id, so a miss can be put in Back to basics (lib/basics, 0398).
  return { after: raw.after, question: c.question, right: c.options[c.right].text, wrongs, ...(c.checkId ? { checkId: c.checkId } : {}) };
}

/**
 * Both hidden parts of a reply taken off: the check block, then the Slip line
 * (lib/chat/rememberSlip.ts), so the Slip line is found whether V wrote it
 * before the check or after it.
 */
export function splitHiddenLines(reply: string): { text: string; slip: string | null; rawCheck: RawCheck | null } {
  const checked = splitCheckLines(reply);
  const { text, slip } = splitSlipLine(checked.text);
  return { text, slip, rawCheck: checked.raw };
}

export const normCheckText = (s: string) => s.toLowerCase().replace(/\s+/g, "");
const norm = normCheckText;

/** Every \( has its \) and every \[ its \]: an open one breaks KaTeX on the card. */
export function mathClosed(s: string): boolean {
  const count = (re: RegExp) => (s.match(re) ?? []).length;
  // A brace written \{ or \} is a printed brace; the rest must pair, or KaTeX fails (v:eval: \dfrac{1}{52\}).
  const braces = s.replace(/\\[{}]/g, "");
  return (
    count(/\\\(/g) === count(/\\\)/g) &&
    count(/\\\[/g) === count(/\\\]/g) &&
    (braces.match(/\{/g) ?? []).length === (braces.match(/\}/g) ?? []).length
  );
}

/** Text as compared for "already on screen": no maths delimiters, \dfrac as \frac, no spaces, lower case. */
function onScreenKey(s: string): string {
  return s
    .replace(/\\[()[\]]/g, "")
    .replace(/\\dfrac/g, "\\frac")
    .replace(/\s+/g, "")
    .toLowerCase();
}

/** An answer this long or longer is looked for in what the student already sees; a shorter one would match anywhere. */
const ON_SCREEN_MIN = 5;

/** The check's right answer is already written in the text shown above it. */
export function answerShown(right: string, shownText: string): boolean {
  const key = onScreenKey(right);
  return key.length >= ON_SCREEN_MIN && onScreenKey(shownText).includes(key);
}

/** The why line reads as a sentence under "Not quite.": a lowercase first letter is raised; maths and capitals stay. */
export function sentenceCase(s: string): string {
  return /^[a-z]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s;
}

/**
 * The right answer and two wrong ones, each short with its maths closed and all
 * three different, in a shuffled order; null when any rule fails. Shared by V's
 * check and the question card's step checks (lib/steps). `random` is for tests.
 */
export function shuffledCheckOptions(
  right: string,
  wrongs: { text: string; why: string }[],
  random: () => number = Math.random
): { options: CheckOption[]; right: number } | null {
  if (wrongs.length !== 2) return null;
  const options: CheckOption[] = [{ text: right, why: null }, ...wrongs.map((w) => ({ text: w.text, why: sentenceCase(w.why) }))];
  if (options.some((o) => o.text.trim() === "" || o.text.length > CHECK_OPTION_MAX || !mathClosed(o.text))) return null;
  if (options.some((o) => o.why !== null && (o.why.trim() === "" || o.why.length > CHECK_WHY_MAX || !mathClosed(o.why)))) return null;
  if (new Set(options.map((o) => norm(o.text))).size !== 3) return null;
  const order = [0, 1, 2];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { options: order.map((k) => options[k]), right: order.indexOf(0) };
}

/**
 * The check the window shows, or null when it breaks a rule: an explanation
 * needs 3+ steps and the check after step 1 to the one before the last, so
 * something is held back; a hint's check comes after the whole hint. Three
 * different options, each short, with its maths closed. `random` is for tests.
 */
export function buildCheck(
  raw: RawCheck,
  opts: { steps: number; hint: boolean; random?: () => number }
): ReplyCheck | null {
  if (opts.hint ? raw.after !== 0 : opts.steps < 3 || raw.after < 1 || raw.after > opts.steps - 1) return null;
  if (raw.question.length > CHECK_QUESTION_MAX || !mathClosed(raw.question)) return null;
  const shuffled = shuffledCheckOptions(raw.right, raw.wrongs, opts.random);
  if (!shuffled) return null;
  const check = { after: raw.after, question: raw.question, ...shuffled, ...(raw.checkId ? { checkId: raw.checkId } : {}) };
  // Hindi is 3 bytes a character, so parts under their own limits can still pass the row's limit together.
  if (new TextEncoder().encode(JSON.stringify(check)).length > CHECK_MAX_BYTES) return null;
  return check;
}

/**
 * The check a reply shows, or null. An explanation (the window draws its
 * steps, conversation.ts stepQuestionIdOf) is checked against its own steps;
 * a hint from the try-first offer takes a check after the whole hint.
 */
export function checkForReply(input: {
  raw: RawCheck | null;
  reply: string;
  /** The reply is a stepped explanation (stepQuestionIdOf found its question). */
  stepped: boolean;
  /** The message was the try-first hint (lib/chat/tryFirst isHintMessage) on a tapped question. */
  hint: boolean;
  random?: () => number;
}): ReplyCheck | null {
  if (!input.raw) return null;
  // v:eval 2026-12-23: 2 of 4 checks asked for what the steps above them already said, which checks nothing.
  if (input.stepped) {
    const parts = replyParts(input.reply);
    if (!parts) return null;
    if (answerShown(input.raw.right, [parts.intro, ...parts.steps.slice(0, input.raw.after)].join("\n"))) return null;
    return buildCheck(input.raw, { steps: parts.steps.length, hint: false, random: input.random });
  }
  if (input.hint) {
    if (answerShown(input.raw.right, input.reply)) return null;
    return buildCheck(input.raw, { steps: 0, hint: true, random: input.random });
  }
  return null;
}

/** A check read back from the row or the request; null on anything else. */
export function parseStoredCheck(v: unknown): ReplyCheck | null {
  if (!v || typeof v !== "object") return null;
  const c = v as Record<string, unknown>;
  if (!Number.isInteger(c.after) || (c.after as number) < 0) return null;
  if (typeof c.question !== "string" || c.question === "") return null;
  if (!Array.isArray(c.options) || c.options.length !== 3) return null;
  if (!Number.isInteger(c.right) || (c.right as number) < 0 || (c.right as number) > 2) return null;
  const options: CheckOption[] = [];
  for (const o of c.options) {
    if (!o || typeof o !== "object") return null;
    const { text, why } = o as Record<string, unknown>;
    if (typeof text !== "string" || text === "") return null;
    if (why !== null && typeof why !== "string") return null;
    options.push({ text, why: why as string | null });
  }
  return {
    after: c.after as number,
    question: c.question,
    options,
    right: c.right as number,
    ...(typeof c.checkId === "string" && c.checkId ? { checkId: c.checkId } : {}),
  };
}

/** What a tap means; null for a value that is no tap. */
export function checkPickResult(check: ReplyCheck, pick: number): "right" | "wrong" | "skip" | null {
  if (pick === CHECK_SKIP) return "skip";
  if (!Number.isInteger(pick) || pick < 0 || pick >= check.options.length) return null;
  return pick === check.right ? "right" : "wrong";
}

/** The line V is told in its next turn, after its own reply; null when there was no check or no tap. */
export function checkHistoryNote(check: ReplyCheck | null, pick: number | null): string | null {
  if (!check || pick === null) return null;
  const result = checkPickResult(check, pick);
  if (!result) return null;
  const where = check.after === 0 ? "Your check after the hint" : `Your check after step ${check.after}`;
  const what =
    result === "skip"
      ? "the student skipped it"
      : result === "right"
        ? "the student picked the right answer"
        : `the student picked "${check.options[pick].text}", which is wrong`;
  return `[${where} ("${check.question}"): ${what}.]`;
}

/** Checks need the AI and explanations on as well as their own switch. */
export function checksOn(s: { aiEnabled: boolean; explainEnabled: boolean; checkAsItGoes: boolean }): boolean {
  return s.aiEnabled && s.explainEnabled && s.checkAsItGoes;
}

/**
 * Whether V is asked for a check in this reply: a signed-in student's, in V's window. A reply shown on the
 * question card (lib/questions/askBox, 2026-12-26) has nowhere to hold steps behind a check.
 */
export function replyChecksOn(
  s: { aiEnabled: boolean; explainEnabled: boolean; checkAsItGoes: boolean },
  where: { signedIn: boolean; onCard: boolean }
): boolean {
  return checksOn(s) && where.signedIn && !where.onCard;
}

/**
 * Where V hears about checks (2026-12-26). The rule rides in V's cached instructions whenever the switch is on,
 * so signed-in, signed-out and card replies share one cache; whether this reply gets a check is a line after the
 * cache mark. With the rule for signed-in students alone, signed-out answers kept a second cache that expired
 * between their sparse visits: 16 full rewrites in 2.4 days, where there had been 3 in the 9 days before.
 */
export function checkPromptParts(switchOn: boolean, thisReply: boolean): { rule: boolean; offNote: boolean } {
  return { rule: switchOn, offNote: switchOn && !thisReply };
}

/** The line after the cache mark when the switch is on but this reply gets no check (signed out, or on the card). */
export const CHECKS_OFF_NOTE = `Checks are off in this reply: add no check lines (rule 7's "Check after" lines) and do not mention a check.`;

/** Rule 7's lines while the switch is on: how V writes a check (lib/chat/facts EXPLAIN_RULE). */
export const CHECK_RULE = `- A check, when you explain a question with explain_question in 3 or more numbered steps: choose the step a student is most likely to get wrong, one that needs a formula, property, definition, fact or calculation. After your answer line, leave a blank line and add exactly these four lines, in the student's language, maths inside \\( \\):
Check after N: <a short question whose answer step N+1 works out>
Right: <the right answer, as in the solution>
Wrong: <a likely wrong answer> | <one short line on why it is wrong>
Wrong: <another likely wrong answer> | <one short line on why it is wrong>
N is how many steps come before the check: at least 1 and fewer than your steps. The student sees only your opening line and steps 1 to N when the check is asked, so its answer must not be written there: ask for the result of step N+1, never for something those steps already say. The three answers must differ, and each must be short. The window hides these four lines, shows steps 1 to N, asks the check with three buttons, then shows the rest. They do not count towards the length of your reply. Never mention the check anywhere else in the reply.`;

/** The hint's extra sentence while the switch is on (lib/chat/facts tapTurnNote). */
export const HINT_CHECK_NOTE = `After the hint, leave a blank line and add the four check lines of rule 7 with "Check after 0:", asking about the next thing the hint leads to (a formula, property, definition, fact or calculation). Never make the check the question's final answer, or something the hint already says.`;

/** What V is told about the card, so it can say what it is when asked. */
export const CHECK_V_FACT = `In a long explanation the chat may pause after a step with a quick check and three buttons, plus Skip. The student taps an answer, sees whether it was right (with a line on why when it was not), then the rest of the steps. A wrong check puts the question on their Review list.`;
