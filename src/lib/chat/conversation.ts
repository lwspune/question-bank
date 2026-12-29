/**
 * V's conversations (migration 0159). One conversation = the chat_interactions
 * rows sharing a conversation_id. This turns them into:
 *   currentSession  the exchanges since the last hour with no messages (2026-10-21)
 *   modelHistory  V's memory: the last exchanges, sent with a new question, each
 *                 marked with the question it was about (migration 0174)
 *   findReplyTarget / replyContext / quoteSnippet  a reply to an earlier message (0174)
 *   historyTurns  the chat window, rebuilt for a signed-in student's device
 *   groupConversations / conversationJsonl  the dashboard and the export
 *   unreadFollowups  late answers (0160) the student has not opened yet
 *   lastVReply  V's last words in a session, for its reactions (0350)
 *   toolCallsForStorage  what V searched, fitted to its column (0167)
 *
 * Pure. Spec: tests/chat-conversation.test.ts.
 */
import { PREDEFINED_QUESTIONS } from "./faq";
import { ABUSE_REPLY } from "./abuse";
import type { ToolCallLog } from "./anthropic";
import { chosenIn, isAskVMessage, type AskedCard } from "./askVEvent";
import { isHintMessage } from "./tryFirst";
import { isGuessedMessage } from "./askFirst";
import { isSameSlipMessage } from "./rememberSlip";
import { parseNotesRefKey } from "./notesItem";
import { explainedQuestionId } from "./solutionFigure";
import { shownDiagram, shownFigure, type ShownPicture } from "./showDiagram";
import { isExplanation, notUnderstoodQuestionId } from "./understood";
import { replyParts, replyStepContext } from "./stepChips";
import { isVReaction, type VReaction } from "./reaction";
import { checkHistoryNote, type ReplyCheck } from "./checkLine";
import type { VLesson } from "./lesson";

export type ConversationRow = {
  id: string;
  eventType: "launcher_open" | "faq_click" | "typed_question" | "builder_step" | "v_followup";
  questionId: string | null;
  createdAt: string;
  message: string | null;
  reply: string | null;
  /** 'board' (0286): a stored board answer the student asked for (lib/chat/boardAnswer.ts). */
  replySource: "ai" | "fallback" | "template" | "followup" | "board" | null;
  replyLinks: string[] | null;
  feedback: number | null;
  conversationId: string | null;
  pagePath: string | null;
  signedIn: boolean;
  /** The account that wrote the row; null when signed out. Dashboard only. */
  userId?: string | null;
  /** A late answer's first opening (0160); null = unread. */
  seenAt?: string | null;
  /** What V searched for this reply (0167); null when it made no call. */
  toolCalls?: ToolCallLog[] | null;
  /** The question the student had tapped Ask V on when they sent it (0174). */
  askedQuestionId?: string | null;
  /** The notes question tapped instead, as lib/chat/notesItem notesRefKey; the row's page says where (0181). */
  askedNotesItem?: string | null;
  /** The student's answer to "Did you understand?" under this reply; null = not answered (0182). */
  understood?: boolean | null;
  /** The earlier message this one replies to (0174). */
  replyToId?: string | null;
  /** The step of that message's explanation it replies to, 1-based (step chips, 0259). */
  replyToStep?: number | null;
  /** V's emoji on this message instead of a reply (0350, lib/chat/reaction.ts); the row then has no reply. */
  vReaction?: VReaction | null;
  /** The check V asked inside this reply (0373, lib/chat/checkLine.ts); its lines are not in `reply`. */
  check?: ReplyCheck | null;
  /** The student's answer to it (0 to 2, -1 = skipped); null = not answered. */
  checkPick?: number | null;
};

const PAGE_PATH_RE = /^\/[A-Za-z0-9/_.~-]*$/;
const PAGE_PATH_MAX = 300;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Exchanges V remembers of the current session (owner, 2026-12-15, step 3 of the human-tutor plan,
 * V_LEARNING_LOOP.md step 6): up to 8, so V keeps the start of a long session. Was 2 from 2026-10-15:
 * 341 of 2,234 AI answers in the 14 days to 12-15 came with 3+ earlier exchanges, and V had
 * forgotten them. A session still ends after an hour with no messages (SESSION_IDLE_MS).
 */
export const MEMORY_EXCHANGES = 8;
/**
 * An hour with no messages ends a session (owner, 2026-10-21): the window shows
 * only the current one and V remembers only it. The rows stay stored.
 */
export const SESSION_IDLE_MS = 60 * 60 * 1000;
/** Messages the chat window shows. */
export const HISTORY_MESSAGES = 30;

/** The page a question was asked on: a site path only, query and fragment dropped. */
export function cleanPagePath(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const path = v.split(/[?#]/)[0];
  if (path.length > PAGE_PATH_MAX || !PAGE_PATH_RE.test(path)) return null;
  return path;
}

export function isConversationId(v: unknown): v is string {
  return typeof v === "string" && UUID_RE.test(v);
}

const FAQ_LABELS = new Map<string, string>(PREDEFINED_QUESTIONS.map((q) => [q.id, q.label]));

/** What the student asked in this row: typed text, the button they tapped, or
 *  the questions a late answer (0160) answers. */
function questionOf(r: ConversationRow): string | null {
  if (r.eventType === "typed_question" || r.eventType === "v_followup") return r.message;
  if (r.eventType === "faq_click" && r.questionId) return FAQ_LABELS.get(r.questionId) ?? r.questionId;
  return null;
}

/** V reacted to this message with an emoji instead of replying (0350). */
function reactionOfRow(r: ConversationRow): VReaction | null {
  return !r.reply && isVReaction(r.vReaction) ? r.vReaction : null;
}

/**
 * Rows that are an exchange (a question and V's reply, or V's reaction to it, 0350), oldest first.
 * A reaction has no reply: anything that reads `reply` filters to `withReply` first.
 */
function exchanges<T extends ConversationRow>(rows: readonly T[]): T[] {
  return rows
    .filter((r) => questionOf(r) && (r.reply || reactionOfRow(r)))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

/** Exchanges V replied to in words: the only ones V remembers or a student can reply to. */
function withReply<T extends ConversationRow>(rows: readonly T[]): T[] {
  return exchanges(rows).filter((r) => r.reply);
}

/** V's last reply among these rows (its reactions skipped), null when it has said nothing yet. */
export function lastVReply(rows: readonly ConversationRow[]): string | null {
  return withReply(rows).at(-1)?.reply ?? null;
}

/**
 * The exchanges of the current session, oldest first: those after the last gap
 * of more than SESSION_IDLE_MS. With `now`, none when the newest is older than
 * that. A late answer (0160) is read without `now`: the student may open it days later.
 */
export function currentSession<T extends ConversationRow>(rows: readonly T[], now?: number): T[] {
  const ex = exchanges(rows);
  if (ex.length === 0) return [];
  const at = ex.map((r) => Date.parse(r.createdAt));
  if (now !== undefined && now - at[at.length - 1] > SESSION_IDLE_MS) return [];
  let start = at.length - 1;
  while (start > 0 && at[start] - at[start - 1] <= SESSION_IDLE_MS) start--;
  return ex.slice(start);
}

/**
 * One remembered turn. `links` (2026-12-10) are the tappable links a remembered
 * AI reply carried; each was a page V had been given (its facts or a search)
 * when it was sent. Never sent to the model as is: forModel strips it.
 */
export type ModelTurn = { role: "user" | "assistant"; content: string; links?: string[] };

/**
 * What a message was about: a bank question by id, a notes question by its page and key (0181, 2026-10-23:
 * two notes taps had sent the identical "Explain this question." with nothing to tell them apart).
 */
function aboutOf(r: ConversationRow): string | null {
  if (r.askedQuestionId) return `question ${r.askedQuestionId}`;
  if (r.askedNotesItem && r.pagePath) return `notes question ${r.pagePath}#${r.askedNotesItem}`;
  return null;
}

/** A message about a question starts with what it was about, so V can tell two questions' exchanges apart. */
function labelled(r: ConversationRow): string {
  const q = questionOf(r)!;
  const about = aboutOf(r);
  return about ? `[About ${about}]\n${q}` : q;
}

/**
 * The card above an Ask V tap, or above "Give me a hint." (try-first), "I guessed." (ask-first) or
 * "Yes, same." (the slip reminder, all 2026-12-15), which are sent in its place; only on these, never on
 * a follow-up about the same question.
 */
function askedCardOfRow(r: ConversationRow, text: string): AskedCard | null {
  if (!isAskVMessage(text) && !((isHintMessage(text) || isGuessedMessage(text) || isSameSlipMessage(text)) && r.askedQuestionId)) return null;
  if (r.askedQuestionId) return { questionId: r.askedQuestionId, chose: chosenIn(text) };
  const notes = parseNotesRefKey(r.askedNotesItem);
  return notes && r.pagePath ? { notes, page: r.pagePath } : null;
}

/** The reply as V remembers it: with how the student answered its check, when they did (0373). */
function remembered(r: ConversationRow): string {
  const note = checkHistoryNote(r.check ?? null, r.checkPick ?? null);
  return note ? `${r.reply!}\n\n${note}` : r.reply!;
}

export function modelHistory(rows: readonly ConversationRow[], keep = MEMORY_EXCHANGES): ModelTurn[] {
  // Abuse and V's calm line (lib/chat/abuse.ts) are never part of what V remembers, nor its reactions (0350).
  return withReply(rows)
    .filter((r) => r.reply !== ABUSE_REPLY)
    .slice(-keep)
    .flatMap((r): ModelTurn[] => [
      { role: "user", content: labelled(r) },
      // Only an AI reply's links were checked against the pages V was given (allowedReplyLinks);
      // a late answer's are every path its hand-written text holds (lib/chat/followups.ts).
      r.replySource === "ai" && r.replyLinks && r.replyLinks.length > 0
        ? { role: "assistant", content: remembered(r), links: [...r.replyLinks] }
        : { role: "assistant", content: remembered(r) },
    ]);
}

/**
 * The links V gave in the replies it remembers, oldest first, each once
 * (2026-12-10). V's memory was text only, so it could not tell the links a
 * search had returned from made-up ones: it took back four correct AISSEE links,
 * saying it had not checked them. V is told these, and may link them again.
 */
export function earlierLinks(history: readonly ModelTurn[]): string[] {
  const out: string[] = [];
  for (const t of history) for (const p of t.links ?? []) if (!out.includes(p)) out.push(p);
  return out;
}

/** The turns as the model takes them: role and content only (the API refuses a field it does not know). */
const ABOUT_QUESTION_RE = /^\[About question ([0-9a-f-]{36})\]/i;

/**
 * The bank question the chat was last about: the newest remembered student message labelled with one
 * (labelled above), or null. 2026-12-23: a typed message on a newly tapped question needs a note,
 * and one about the question the chat is already on does not (facts.ts tapTurnNote).
 */
export function lastQuestionAbout(history: readonly ModelTurn[]): string | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const t = history[i];
    if (t.role !== "user") continue;
    const m = ABOUT_QUESTION_RE.exec(t.content);
    if (m) return m[1];
  }
  return null;
}

export function forModel(history: readonly ModelTurn[]): { role: "user" | "assistant"; content: string }[] {
  return history.map(({ role, content }) => ({ role, content }));
}

/** The exchange a message replies to, if it is among `rows` (the caller passes this person's session). */
export function findReplyTarget<T extends ConversationRow>(rows: readonly T[], id: string | null | undefined): T | null {
  if (!id) return null;
  return withReply(rows).find((r) => r.id === id) ?? null;
}

const REPLY_QUESTION_MAX = 300;
const REPLY_ANSWER_MAX = 1200;

/**
 * What V is told before a message that replies to an earlier one. The stored
 * message stays as typed. A Reply on one step of a stepped explanation (step
 * chips, 2026-11-15) tells V that step alone.
 */
export function replyContext(target: ConversationRow, step?: number | null): string {
  const what = aboutOf(target);
  const about = what ? ` about ${what}` : "";
  const stepLine = step ? replyStepContext(target.reply!, step) : null;
  if (stepLine) return what ? `${stepLine}
[That explanation was about ${what}.]` : stepLine;
  return [
    `[The student is replying to an earlier exchange${about}.`,
    `They had asked: ${questionOf(target)!.slice(0, REPLY_QUESTION_MAX)}`,
    `You replied: ${target.reply!.slice(0, REPLY_ANSWER_MAX)}]`,
  ].join("\n");
}

const QUOTE_MAX = 140;

/** The quote above a reply: the step replied to (step chips), else the message's first line. */
function replyQuote(target: ConversationRow, step: number | null | undefined): string {
  const parts = step ? replyParts(target.reply!) : null;
  if (parts && step && step <= parts.steps.length) return quoteSnippet(`Step ${step}: ${parts.steps[step - 1]}`);
  return quoteSnippet(target.reply!);
}

/**
 * The question whose explanation this reply's steps belong to, so its steps can
 * be tapped (step chips, 2026-11-15): an explanation with numbered steps, of a
 * question V explained or, on a re-explanation, the one tapped. Else null.
 */
export function stepQuestionIdOf(r: { reply: string | null; toolCalls?: ToolCallLog[] | null; message: string | null; askedQuestionId?: string | null }): string | null {
  if (!r.reply || !isExplanation(r.toolCalls, r.message) || !replyParts(r.reply)) return null;
  return notUnderstoodQuestionId({ toolCalls: r.toolCalls, message: r.message, askedQuestionId: r.askedQuestionId });
}

/** The start of a message, for the quote above a reply: its first line, never cut inside maths. */
export function quoteSnippet(text: string): string {
  const line = text.split("\n").map((l) => l.trim()).find((l) => l.length > 0) ?? "";
  if (line.length <= QUOTE_MAX) return line;
  let cut = line.slice(0, QUOTE_MAX);
  const open = cut.lastIndexOf("\\(");
  if (open !== -1 && cut.indexOf("\\)", open) === -1) cut = cut.slice(0, open);
  return `${cut.trimEnd()}…`;
}

export type HistoryTurn =
  | {
      role: "user";
      text: string;
      /** The start of the message it replies to (0174). */
      quote?: string;
      /** The question an Ask V tap was about, shown as a card above it (2026-10-23). */
      asked?: AskedCard;
      /** V's emoji on this message instead of a reply (0350). */
      reaction?: VReaction;
      /** The thumbnail of the photo it was read from (photo questions, 0364): a small JPEG data URL. */
      photo?: string;
    }
  | {
      role: "assistant";
      text: string;
      id?: string;
      links?: string[];
      source?: "ai" | "fallback" | "template" | "followup" | "board";
      feedback?: number | null;
      /** An explanation: asks "Did you understand?" instead of the thumbs (2026-10-23). */
      explained?: boolean;
      understood?: boolean | null;
      /** The figure under the reply, as stored: the explained question's solution figure, or the one show_diagram found. */
      figure?: string;
      /** The notes picture show_diagram found (lib/chat/showDiagram.ts), checked by parseShownPicture before it is fetched. */
      picture?: ShownPicture;
      /** The figure V drew from numbers (lib/visuals/figure.ts), parsed again before it is drawn. */
      drawing?: unknown;
      /** The explained question's animated solution, already through usableVisual() (lib/visuals). */
      visual?: unknown;
      /** The question `visual` belongs to, to record use of it (lib/visuals/usage). */
      visualQuestionId?: string;
      /** The bank question an explanation explained: "One more like this" picks from its subtopic (2026-11-08). */
      explainedQuestionId?: string;
      /** A stepped explanation's question: its steps can be tapped for Explain and Reply (step chips, 2026-11-15). */
      stepQuestionId?: string;
      /** An explanation of a written board question: "Write it for the board" goes under it (0286). */
      boardQuestionId?: string;
      /** A board answer's marks, shown on its card when known (not kept on the row, so absent after a reload). */
      boardMarks?: number;
      /** A chapter's map card, rebuilt at load for the newest "teach me <chapter>" reply (lib/chat/lessonReplay.ts). */
      lesson?: VLesson;
    };

/**
 * `figures`: each explained question's stored solution figure; `visuals`: its
 * checked animated solution; `questionFigures`: the printed figures show_diagram
 * showed. All read by the caller (one query each).
 */
export function historyTurns(
  rows: readonly ConversationRow[],
  figures?: ReadonlyMap<string, string>,
  visuals?: ReadonlyMap<string, unknown>,
  questionFigures?: ReadonlyMap<string, string>,
): HistoryTurn[] {
  const turns: HistoryTurn[] = [];
  for (const r of exchanges(rows)) {
    const target = findReplyTarget(rows, r.replyToId);
    const text = questionOf(r)!;
    const asked = askedCardOfRow(r, text);
    const reaction = reactionOfRow(r);
    turns.push({
      role: "user",
      text,
      ...(target ? { quote: replyQuote(target, r.replyToStep) } : {}),
      ...(asked ? { asked } : {}),
      ...(reaction ? { reaction } : {}),
    });
    if (reaction) continue;
    if (r.replySource === "ai") {
      const explainedId = explainedQuestionId(r.toolCalls);
      const shown = shownDiagram(r.toolCalls);
      const figure = (explainedId ? figures?.get(explainedId) : undefined) ?? shownFigure(shown, figures, questionFigures);
      const visual = explainedId ? visuals?.get(explainedId) : undefined;
      const stepId = stepQuestionIdOf({ reply: r.reply, toolCalls: r.toolCalls, message: text, askedQuestionId: r.askedQuestionId });
      turns.push({
        role: "assistant",
        text: r.reply!,
        id: r.id,
        links: r.replyLinks ?? [],
        source: "ai",
        feedback: r.feedback,
        explained: isExplanation(r.toolCalls, text, r.askedNotesItem),
        understood: r.understood ?? null,
        ...(figure ? { figure } : {}),
        ...(shown?.kind === "picture" ? { picture: shown.picture } : {}),
        ...(shown?.kind === "drawn" ? { drawing: shown.figure } : {}),
        ...(visual ? { visual, visualQuestionId: explainedId! } : {}),
        ...(explainedId ? { explainedQuestionId: explainedId } : {}),
        ...(stepId ? { stepQuestionId: stepId } : {}),
      });
    } else if (r.replySource === "followup") {
      turns.push({ role: "assistant", text: r.reply!, links: r.replyLinks ?? [], source: "followup" });
    } else if (r.replySource === "board") {
      // A board answer keeps its thumbs after a reload (0286); it has no links and asks no "Did you understand?".
      turns.push({ role: "assistant", text: r.reply!, id: r.id, source: "board", feedback: r.feedback });
    } else {
      turns.push({ role: "assistant", text: r.reply! });
    }
  }
  return turns.slice(-HISTORY_MESSAGES);
}

export type ConversationTurn = {
  question: string;
  /** "" when V reacted instead (0350). */
  reply: string;
  /** V's emoji on the message instead of a reply (0350); null when V replied. */
  reaction: VReaction | null;
  source: "ai" | "fallback" | "template" | "followup" | "board" | null;
  feedback: number | null;
  page: string | null;
  at: string;
  toolCalls: ToolCallLog[] | null;
  /** What the student's window showed (2026-10-23), so /dashboard/chat draws it the same way. Not exported. */
  links: string[];
  asked: AskedCard | null;
  quote: string | null;
  /** The answer to "Did you understand?"; null when not asked or not answered (0182). */
  understood: boolean | null;
  /** The student saw this reply as a bubble per step, which they could tap (step chips, 2026-11-15). */
  stepped: boolean;
};

export type Conversation = {
  conversationId: string;
  startedAt: string;
  signedIn: boolean;
  /** The student's account, for the dashboard's name. Never exported. */
  userId: string | null;
  turns: ConversationTurn[];
};

/** Conversations with at least one exchange, newest first. Rows with no id are skipped. */
export function groupConversations(rows: readonly ConversationRow[]): Conversation[] {
  const byId = new Map<string, ConversationRow[]>();
  for (const r of rows) {
    if (!r.conversationId) continue;
    const list = byId.get(r.conversationId) ?? [];
    list.push(r);
    byId.set(r.conversationId, list);
  }
  const out: Conversation[] = [];
  for (const [conversationId, list] of byId) {
    const ex = exchanges(list);
    if (ex.length === 0) continue;
    out.push({
      conversationId,
      startedAt: ex[0].createdAt,
      signedIn: list.some((r) => r.signedIn),
      userId: list.find((r) => r.userId)?.userId ?? null,
      turns: ex.map((r) => {
        const question = questionOf(r)!;
        const target = findReplyTarget(list, r.replyToId);
        return {
          question,
          reply: r.reply ?? "",
          reaction: reactionOfRow(r),
          source: r.replySource,
          feedback: r.feedback,
          page: r.pagePath,
          at: r.createdAt,
          toolCalls: r.toolCalls ?? null,
          links: r.replyLinks ?? [],
          asked: askedCardOfRow(r, question),
          quote: target ? replyQuote(target, r.replyToStep) : null,
          understood: r.understood ?? null,
          stepped:
            r.signedIn && r.replySource === "ai" && stepQuestionIdOf({ reply: r.reply, toolCalls: r.toolCalls, message: question, askedQuestionId: r.askedQuestionId }) !== null,
        };
      }),
    });
  }
  const last = (c: Conversation) => c.turns[c.turns.length - 1].at;
  return out.sort((a, b) => last(b).localeCompare(last(a)));
}

/** One line of the export. Never carries the account id: signed in or not is enough. */
export function conversationJsonl(c: Conversation): string {
  return JSON.stringify({
    conversation_id: c.conversationId,
    signed_in: c.signedIn,
    started_at: c.startedAt,
    messages: c.turns.flatMap((t) => [
      {
        role: "user",
        content: t.question,
        at: t.at,
        ...(t.page ? { page: t.page } : {}),
        ...(t.reaction ? { v_reaction: t.reaction } : {}),
      },
      // A reaction (0350) has no assistant message: V said nothing.
      ...(t.reaction
        ? []
        : [
            {
              role: "assistant",
              content: t.reply,
              ...(t.source ? { source: t.source } : {}),
              ...(t.feedback ? { feedback: t.feedback } : {}),
              ...(t.toolCalls && t.toolCalls.length > 0 ? { tool_calls: t.toolCalls } : {}),
            },
          ]),
    ]),
  });
}

/** Late answers (0160) in these rows that the student has not opened yet. */
export function unreadFollowups(rows: readonly ConversationRow[]): number {
  return rows.filter((r) => r.eventType === "v_followup" && !r.seenAt).length;
}

// Under the column's 8,000-byte CHECK with room to spare: Postgres prints jsonb with a space after
// every colon and comma, so its text runs longer than JSON.stringify's.
const TOOL_CALLS_MAX_CALLS = 10;
const TOOL_CALLS_MAX_BYTES = 7000;

/**
 * The tool calls as stored (migration 0167). A value the CHECK refuses would
 * lose the whole row, question and all, so an oversized log drops the results
 * first and then itself.
 */
export function toolCallsForStorage(calls: readonly ToolCallLog[] | undefined): ToolCallLog[] | null {
  if (!calls || calls.length === 0) return null;
  const bytes = (v: unknown) => new TextEncoder().encode(JSON.stringify(v)).length;
  // The long result has its own column (0363): this one is read back on every message.
  const kept = calls.slice(0, TOOL_CALLS_MAX_CALLS).map(({ fullResult: _full, ...c }) => c);
  if (bytes(kept) <= TOOL_CALLS_MAX_BYTES) return kept;
  // A figure V drew lives only in its call: the tries that were refused go before it does.
  const shown = kept.map((c) => (c.name === "show_diagram" && !c.result?.startsWith("Drawn by V: ") ? { ...c, input: { ...(c.input as object), draw: undefined } } : c));
  if (bytes(shown) <= TOOL_CALLS_MAX_BYTES) return shown;
  const bare = kept.map(({ name, input }) => ({ name, input }));
  return bytes(bare) <= TOOL_CALLS_MAX_BYTES ? bare : null;
}

// Under tool_results' 32,000-byte CHECK (0363), with the same room for Postgres' wider jsonb text.
const TOOL_RESULTS_MAX_BYTES = 28000;
/** Below this a result says too little to audit: the column is left empty instead. */
const TOOL_RESULTS_MIN_CHARS = 200;

/**
 * The long tool results as stored (migration 0363, 2026-12-21): read only by audits, never by the
 * chat. An oversized value would lose the whole row, so every result is cut shorter until it fits.
 */
export function toolResultsForStorage(calls: readonly ToolCallLog[] | undefined): { name: string; result: string }[] | null {
  const kept = (calls ?? [])
    .filter((c) => typeof c.fullResult === "string")
    .slice(0, TOOL_CALLS_MAX_CALLS)
    .map((c) => ({ name: c.name, result: c.fullResult! }));
  if (kept.length === 0) return null;
  const bytes = (v: unknown) => new TextEncoder().encode(JSON.stringify(v)).length;
  let cap = Math.max(...kept.map((k) => k.result.length));
  let out = kept;
  while (bytes(out) > TOOL_RESULTS_MAX_BYTES) {
    cap = Math.floor(cap * 0.8);
    if (cap < TOOL_RESULTS_MIN_CHARS) return null;
    out = kept.map((k) => ({ name: k.name, result: k.result.slice(0, cap) }));
  }
  return out;
}
