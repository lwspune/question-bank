/**
 * V remembers earlier chats (owner, 2026-12-26; V_SPEC.md section 0, step 2).
 * A few lines in V's student brief about the student's last chats with V, so
 * V can pick up where they left off ("Last time Vectors angles were
 * confusing. Want to try one now?").
 *
 * WHY THIS SHAPE. In the 28 days to 2026-12-26 a quarter of V's signed-in
 * students (317 of 1,256) came back on another day, and none wrote "last
 * time" or "you told me": memory is for V to carry on quietly, not to answer
 * "do you remember me". So it is built by code from what the student typed
 * (chat_interactions, read by v_my_recent_chats, migration 0383), never an
 * AI summary: nothing is invented and it costs no model call.
 *
 * Rules:
 * - Only earlier chats: the chat in progress is already in V's history.
 * - At most MEMORY_SESSIONS chats from the last MEMORY_DAYS days, newest first.
 * - Their own words are quoted (the first MEMORY_SAID typed messages, clipped);
 *   button messages ("Explain this question.") are counted by chapter instead.
 *   Emails and phone numbers were removed before the message was stored.
 * - "Clear chat" in V's window sets a cutoff (v_forget_my_chats): the RPC
 *   returns nothing from before it.
 *
 * Pure. Spec: tests/chat-memory.test.ts.
 */

export const MEMORY_SESSIONS = 3;
export const MEMORY_DAYS = 30;
export const MEMORY_SAID = 2;
export const MEMORY_SAID_CHARS = 120;

const DAY_MS = 86_400_000;
const IST_OFFSET_MS = 5.5 * 3_600_000;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** One message the student sent V, as v_my_recent_chats returns it. */
export type ChatMemoryRow = {
  conversationId: string | null;
  at: string;
  page: string | null;
  message: string;
  /** The message was sent about a question they tapped Ask V on. */
  asked: boolean;
  /** That question's chapter (PUBLIC questions only). */
  chapter: string | null;
  /** Their answer to "Did you understand?" under V's reply. */
  understood: boolean | null;
  /** Their thumbs on V's reply: 1, -1 or null. */
  feedback: number | null;
};

export type ChatMemorySession = {
  /** India day of the chat's first message, YYYY-MM-DD. */
  day: string;
  page: string | null;
  /** Their own typed words, first MEMORY_SAID, clipped. */
  said: string[];
  /** Questions they asked about, by chapter, most first. */
  askedChapters: { chapter: string; count: number }[];
  /** Questions asked about with no chapter (a notes question, a private one). */
  askedOther: number;
  notUnderstood: boolean;
};

const TEMPLATE_RE =
  /^(?:(?:I picked \([A-E]\)\. )?Explain this question\.|Give me a hint\.|Write it for the board\.|I didn't understand\..*)$/i;
const NOT_UNDERSTOOD_RE = /^I didn't understand\./i;

/** A message a V button sends; counted, never quoted. */
export function isTemplateMessage(message: string): boolean {
  return TEMPLATE_RE.test(message.trim());
}

function istDay(iso: string): string {
  return new Date(Date.parse(iso) + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function dateLabel(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

/** One clean line: no double quotes (they would end the quote), no dashes (V may not write them). */
function cleanQuote(s: string): string {
  return s
    .replace(/"/g, "'")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function clip(s: string, max: number): string {
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
}

/** The student's earlier chats with V, newest first, the one in progress left out. */
export function chatMemory(
  rows: readonly ChatMemoryRow[],
  opts: { currentConversationId: string | null; now: Date }
): ChatMemorySession[] {
  const oldest = opts.now.getTime() - MEMORY_DAYS * DAY_MS;
  const groups = new Map<string, ChatMemoryRow[]>();
  for (const r of rows) {
    const t = Date.parse(r.at);
    if (Number.isNaN(t) || t < oldest) continue;
    if (r.conversationId && r.conversationId === opts.currentConversationId) continue;
    const key = r.conversationId ?? `day:${istDay(r.at)}`;
    const list = groups.get(key);
    if (list) list.push(r);
    else groups.set(key, [r]);
  }

  const sessions: { last: number; session: ChatMemorySession }[] = [];
  for (const list of groups.values()) {
    const ordered = [...list].sort((a, b) => a.at.localeCompare(b.at));
    const said: string[] = [];
    const byChapter = new Map<string, number>();
    let askedOther = 0;
    let notUnderstood = false;
    for (const r of ordered) {
      const text = r.message.trim();
      if (text && !isTemplateMessage(text) && said.length < MEMORY_SAID) {
        said.push(clip(cleanQuote(text), MEMORY_SAID_CHARS));
      }
      if (r.asked) {
        if (r.chapter) byChapter.set(r.chapter, (byChapter.get(r.chapter) ?? 0) + 1);
        else askedOther += 1;
      }
      if (r.understood === false || r.feedback === -1 || NOT_UNDERSTOOD_RE.test(text)) notUnderstood = true;
    }
    const askedChapters = [...byChapter]
      .map(([chapter, count]) => ({ chapter, count }))
      .sort((a, b) => b.count - a.count);
    if (said.length === 0 && askedChapters.length === 0 && askedOther === 0) continue;
    sessions.push({
      last: Date.parse(ordered[ordered.length - 1].at),
      session: {
        day: istDay(ordered[0].at),
        page: ordered.find((r) => r.page)?.page ?? null,
        said,
        askedChapters,
        askedOther,
        notUnderstood,
      },
    });
  }

  return sessions
    .sort((a, b) => b.last - a.last)
    .slice(0, MEMORY_SESSIONS)
    .map((s) => s.session);
}

function andList(parts: readonly string[]): string {
  return parts.length <= 1 ? (parts[0] ?? "") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

/** One brief line for one earlier chat. */
export function chatMemoryLine(s: ChatMemorySession): string {
  const parts: string[] = [];
  if (s.said.length > 0) parts.push(`they wrote ${s.said.map((t) => `"${cleanQuote(t)}"`).join(", then ")}`);
  const asked = s.askedChapters.map((c) => `${c.count} ${c.chapter} ${c.count === 1 ? "question" : "questions"}`);
  const n = s.askedOther;
  if (n > 0) asked.push(`${n} ${asked.length > 0 ? "other " : ""}question${n === 1 ? "" : "s"}`);
  if (asked.length > 0) parts.push(`asked about ${andList(asked)}`);
  if (s.notUnderstood) parts.push("said they did not understand a reply");
  const where = s.page ? `, on ${s.page}` : "";
  return `Earlier chat, ${dateLabel(s.day)}${where}: ${parts.join("; ")}.`;
}
