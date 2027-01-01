/**
 * V knows what is on the student's screen (owner, 2026-12-31).
 *
 * V was told the page's address and never the question on it, so "Why did I
 * get it wrong?" typed right after an answer got "which question?". The tab
 * now remembers the last question answered (or opened), and the question a
 * single-question page is about. Three uses, in V's window:
 *
 * - justAnswered: a small button when V opens within three minutes of an
 *   answer. An offer, never an assumption: most opens are about something else.
 * - screenPlan: a typed message about their mistake or "this question" is sent
 *   with that question; an unclear one ("I don't understand") first asks "Is
 *   this what you are trying to look for?"; anything else is left alone.
 * - screenQuestion: with every other message V is told the question quietly,
 *   to use only if the message turns out to be about it (facts.ts screenLine).
 *
 * Kept in the tab (sessionStorage), signed-in only, and it costs no request
 * and no free answer. Switch: chat_settings.knows_screen (migration 0400).
 *
 * Pure but for the small store at the end. Spec: tests/chat-on-screen.test.ts.
 */

export type LastAnswer = {
  id: string;
  /** The option picked; null when the solution was opened without an answer. */
  chose: string | null;
  /** The page it happened on. */
  path: string;
  at: number;
};

/** How long after an answer V's button offers it, and an unclear message may be about it. */
export const JUST_ANSWERED_MS = 3 * 60_000;
/** How long "why did I get it wrong?" still means the last answer. */
export const ON_SCREEN_MS = 30 * 60_000;

export const SCREEN_COPY = {
  button: "Ask about the question I just answered",
  /** The owner's own words. */
  ask: "Is this what you are trying to look for?",
  yes: "Yes, explain it",
  different: "A different question",
  other: "Something else",
  notThis: "Not this question",
  which: "Which one do you mean?",
  none: "None of these, I will type it",
  typeIt: "Okay. Type the question here and I'll look for it.",
  tellMe: "Okay. Tell me what you need help with.",
} as const;

/** V is told what the window does, so a student who asks gets a true answer. */
export const SCREEN_V_FACT = `Opened within a few minutes of an answer, this window shows "${SCREEN_COPY.button}". After an unclear message it may show that question and ask "${SCREEN_COPY.ask}", and "${SCREEN_COPY.different}" lists their last few questions to pick from.`;

const MAX_WORDS = 12;

const MISTAKE: readonly RegExp[] = [
  /\bwhy\b.*\bi\b.*\b(wrong|incorrect)\b/,
  /\bwhy (is|was) (my|the|this) (answer|option|pick|choice)\b.*\b(wrong|incorrect|not (right|correct))\b/,
  /\bwhy (is )?(it|this|that) (is )?(wrong|incorrect)\b/,
  /\bwhy (is |was )?(option |answer )?\(?[a-e]\)? (is )?(wrong|incorrect|not (right|correct))\b/,
  /^why not (option )?\(?[a-e]\)?$/,
  /\bwhere (did|have) i (go|went|gone) wrong\b/,
  /\bwhat('?s| is| was) my (mistake|error)\b/,
  /\bwhat did i do wrong\b/,
  /\b(galat|galti)\b.*\b(kyu|kyun|kyon|kaise|kaha|kahan|kya)\b/,
  /\b(kyu|kyun|kyon|kaise|kaha|kahan|kya)\b.*\b(galat|galti)\b/,
  /(गलत|ग़लत|गलती).*(क्यों|क्यूं|कैसे|कहाँ|कहां|क्या)/,
  /(का|कसे|कुठे).*(चुक|चूक)|(चुक|चूक).*(का|कसे|कुठे)/,
];
/** "Wrong" about these is not about a question. */
const NOT_A_QUESTION = /\b(payment|pass|score|marks|mock|download|login|account|price|refund|app|site|website|page|chapter|topic|exam|paper)\b/;

const THING = "(this|that|it|the|last|above|previous|same)( (last|above|previous|same))?( (question|ques|que|q|one|problem|sum|mcq))?( (above|please|pls|plz))?";
const THIS: readonly RegExp[] = [
  new RegExp(`^(can you |could you |please |pls |plz )*(explain|solve|clarify|teach me|help( me)? with|tell me|show me)( me)?( ${THING})?( to me)?( please| pls| plz)?$`),
  new RegExp(`^(please |pls )?how (to|do i|do we|can i|did you|is) (solve|do|get|solved)?\\s*${THING}( solved| done)?$`),
  new RegExp(`^(the |give |give me |tell |show )*(solution|answer|explanation)( (to|of|for) ${THING})?$`),
  /^(this|the last|last|above|the above|previous) (question|ques|q|one|problem|sum|mcq)$/,
  /^(is|iss|ye|yeh|isko|ise|isse|yah)( (question|ques|sawal|prashn))?( ?ko| ka| ki)?( (samjhao|samjha do|samjhado|batao|bata do|solve karo|kaise( hoga| hua| kare| karein| solve)?|explain karo|answer|solution|hal))+( please| pls)?$/,
  /^(इस|इसे|इसको|यह|ये)\s?(प्रश्न|सवाल)?\s?(को|का)?\s?(समझाओ|समझाइए|समझाएं|बताओ|बताइए|हल करो|कैसे|उत्तर|हल).*$/,
  /^(हा|हे|ह्या|या)\s?(प्रश्न|प्रश्नाचे)?\s?(समजावून|समजवा|समजाव|सोडवा|उत्तर|कसा|कसे).*$/,
];

const UNCLEAR: readonly RegExp[] = [
  /^(i )?(really |still )?(do not|don'?t|dont|did not|didn'?t|didnt|can'?t|cant|cannot|not) (understand|understood|get|getting|got)( (it|this|that))?$/,
  /^(it('?s| is) )?not clear$/,
  /^(please |pls )?help( me)?( please| pls| plz)?$/,
  /^(i )?(have |got )?(a |one )?(doubt|doubts|confusion)$/,
  /^(i('?m| am) )?(so |very )?(confused|stuck)$/,
  /^(how|why|what|kaise|kyu|kyun|kyon|huh)$/,
  /^(mujhe |muje )?(kuch )?samajh (me |mein )?(nahi|nhi|nahin) (aaya|aya|aa raha|aata)$/,
  /^(समझ|समज) (में )?(नहीं|नही) (आया|आ रहा)$/,
  /^(समजले|समजलं|कळले|कळलं) नाही$/,
];

/** Lower case, one space between words, no closing punctuation. */
function plain(message: string): string {
  return message
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[?!.।,]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Whether a typed message is about their mistake, the question on screen, unclear, or something else. */
export function aboutScreen(message: string): "mistake" | "this" | "unclear" | "other" {
  const m = plain(message);
  if (!m || m.split(" ").length > MAX_WORDS) return "other";
  if (!NOT_A_QUESTION.test(m) && MISTAKE.some((r) => r.test(m))) return "mistake";
  if (THIS.some((r) => r.test(m))) return "this";
  if (UNCLEAR.some((r) => r.test(m))) return "unclear";
  return "other";
}

export function mistakeAbout(message: string): boolean {
  return aboutScreen(message) === "mistake";
}

export type ScreenState = {
  last: LastAnswer | null;
  /** The question a single-question page is about. */
  pageQuestion: string | null;
  /** The page shows something else just now (a lesson's quick question or idea): an earlier answer is not it. */
  noQuestionHere?: boolean;
  path: string;
  now: number;
  /** When anything was last said in this chat. */
  chatAt: number;
  /** When this chat was last about a question (a tap, an explanation, a card). */
  questionAt: number;
  /** Set aside with Not this question, A different question or Something else. */
  dismissed: ReadonlySet<string>;
};

/** The last answer, while the chat has not turned to another question since. */
function live(s: ScreenState, within: number): LastAnswer | null {
  const l = s.last;
  if (s.noQuestionHere) return null;
  if (!l || s.now - l.at > within || s.questionAt >= l.at || s.dismissed.has(l.id)) return null;
  return l;
}

/** The answer V's button offers when the window opens. */
export function justAnswered(s: ScreenState): LastAnswer | null {
  const l = live(s, JUST_ANSWERED_MS);
  return l?.chose ? l : null;
}

/** The question in front of them: the page's own, else the one last answered on this page. */
export function screenQuestion(s: ScreenState): { id: string; chose: string | null } | null {
  if (s.pageQuestion) {
    if (s.dismissed.has(s.pageQuestion)) return null;
    return { id: s.pageQuestion, chose: s.last?.id === s.pageQuestion ? s.last.chose : null };
  }
  const l = live(s, ON_SCREEN_MS);
  return l && l.path === s.path ? { id: l.id, chose: l.chose } : null;
}

export type ScreenPlan = { kind: "explain" | "ask"; questionId: string; chose: string | null };

/** What V's window does with a typed message; null: send it as it is. */
export function screenPlan(message: string, s: ScreenState): ScreenPlan | null {
  const about = aboutScreen(message);
  if (about === "mistake") {
    const l = live(s, ON_SCREEN_MS);
    return l ? { kind: "explain", questionId: l.id, chose: l.chose } : null;
  }
  if (about === "this") {
    const q = screenQuestion(s);
    return q ? { kind: "explain", questionId: q.id, chose: q.chose } : null;
  }
  if (about === "unclear") {
    const l = live(s, JUST_ANSWERED_MS);
    // A lesson moved on to its next question: that one is unclear, not the last.
    if (s.pageQuestion && l && l.id !== s.pageQuestion) return null;
    return l && l.path === s.path && s.chatAt < l.at ? { kind: "ask", questionId: l.id, chose: l.chose } : null;
  }
  return null;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseLastAnswer(raw: string | null): LastAnswer | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as Partial<LastAnswer> | null;
    if (!o || typeof o !== "object") return null;
    if (typeof o.id !== "string" || !UUID_RE.test(o.id)) return null;
    if (o.chose !== null && !(typeof o.chose === "string" && /^[A-E]$/.test(o.chose))) return null;
    if (typeof o.path !== "string" || typeof o.at !== "number") return null;
    return { id: o.id, chose: o.chose, path: o.path, at: o.at };
  } catch {
    return null;
  }
}

/**
 * What V is told of the question on screen, sent with a message that names none (facts.ts
 * buildSystemTail). A question beside them, not the subject: V uses it only when they ask.
 */
export function screenLine(q: { id: string; chose: string | null }): string {
  return `The question last on their screen is ${q.id}${q.chose ? ` (they picked ${q.chose})` : ""}. In place of recent_questions (rule 8b): if their message asks about the question in front of them or their answer to it, call explain_question with this id (or get_question for a hint or a quick fact) without asking which one. If their message is about anything else, answer that and never mention this question.`;
}

/** One line of "Which one do you mean?" (GET /api/chat/recent). */
export type RecentPick = { id: string; stem: string; outcome: "right" | "wrong" | "seen"; chose: string | null; at: string };

const OUTCOME_WORDS = { right: "Right", wrong: "Wrong", seen: "Solution opened" } as const;

export function parseRecentPicks(raw: unknown): RecentPick[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((r) => {
    const o = (r ?? {}) as Partial<RecentPick>;
    if (typeof o.id !== "string" || !UUID_RE.test(o.id) || typeof o.stem !== "string" || !o.stem || typeof o.at !== "string") return [];
    if (o.outcome !== "right" && o.outcome !== "wrong" && o.outcome !== "seen") return [];
    return [{ id: o.id, stem: o.stem, outcome: o.outcome, chose: typeof o.chose === "string" && /^[A-E]$/.test(o.chose) ? o.chose : null, at: o.at }];
  });
}

/** "Wrong · 4 min ago". */
export function recentPickLine(p: RecentPick, now: number): string {
  const min = Math.max(0, Math.round((now - new Date(p.at).getTime()) / 60_000));
  const ago = min < 1 ? "just now" : min < 60 ? `${min} min ago` : `${Math.round(min / 60)} h ago`;
  return `${OUTCOME_WORDS[p.outcome]} · ${ago}`;
}

// The tab's own memory. A question card writes it; V's window reads it.
const KEY = "qb_last_answer";
let pageQuestion: string | null = null;

/** A signed-in student answered this question, or opened its solution. */
export function noteAnswered(id: string, chose: string | null): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify({ id, chose, path: window.location.pathname, at: Date.now() } satisfies LastAnswer));
  } catch {
    // Storage blocked: V asks which question, as before.
  }
}

export function readLastAnswer(): LastAnswer | null {
  try {
    return parseLastAnswer(window.sessionStorage.getItem(KEY));
  } catch {
    return null;
  }
}

/** A single-question page says which question it shows, and clears it when it goes. */
export function notePageQuestion(id: string): () => void {
  pageQuestion = id;
  return () => {
    if (pageQuestion === id) pageQuestion = null;
  };
}

export function readPageQuestion(): string | null {
  return pageQuestion;
}
