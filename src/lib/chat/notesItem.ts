/**
 * Ask V on a practice question written into the notes (2026-10-20, owner:
 * "add to notes as well"). On 2026-10-19 a student pasted a Halogen
 * Derivatives practice rep into V; V searched the bank, found nothing, and
 * pointed them to an Ask V button the notes did not have.
 *
 * Notes questions are not bank rows. The window sends WHICH item was tapped
 * (concept slug, self-check or practice rep number) and the page it is on;
 * the server reads the item from the notes (notesItemServer.ts), so V never
 * explains text a browser made up. V explains from the stored steps and
 * answer and from what the notes teach for that concept, never its own
 * working: the same scope as a bank question (facts.ts rule 7).
 *
 * Pure. Spec: tests/chat-notes-item.test.ts.
 */
import type { SubtopicNote } from "@/app/notes/_types";
import type { NotesAltLang } from "@/lib/notes/translation";
import type { CardQuestion } from "./questionCard";

export type NotesItemRef = { concept: string; item: "self" } | { concept: string; item: "practice"; index: number };

const SLUG_RE = /^[a-z0-9-]{1,100}$/;
const MAX_PRACTICE = 50;
const BRIEF_MAX = 4000;

export function parseNotesItemRef(raw: unknown): NotesItemRef | null {
  if (!raw || typeof raw !== "object") return null;
  const { concept, item, index } = raw as { concept?: unknown; item?: unknown; index?: unknown };
  if (typeof concept !== "string" || !SLUG_RE.test(concept)) return null;
  if (item === "self") return { concept, item };
  if (item === "practice" && typeof index === "number" && Number.isInteger(index) && index >= 0 && index < MAX_PRACTICE) {
    return { concept, item, index };
  }
  return null;
}

/**
 * The stored form of a notes question (migration 0181, 2026-10-23): "concept#3"
 * for practice question 3, "concept#self" for the self-check. With the row's
 * page it names the question, as asked_question_id names a bank one.
 */
export function notesRefKey(ref: NotesItemRef): string {
  return `${ref.concept}#${ref.item === "practice" ? ref.index : "self"}`;
}

const REF_KEY_RE = /^([a-z0-9-]{1,100})#(self|\d{1,2})$/;

export function parseNotesRefKey(key: string | null | undefined): NotesItemRef | null {
  const m = key ? REF_KEY_RE.exec(key) : null;
  if (!m) return null;
  return parseNotesItemRef(m[2] === "self" ? { concept: m[1], item: "self" } : { concept: m[1], item: "practice", index: Number(m[2]) });
}

/** A notes subtopic page (/notes/<subject>/<chapter>/<subtopic>, or the same in Marathi with /mr after it): its chapter key, subtopic slug and language. */
export function notesPageOf(pagePath: string | null): { key: string; subtopic: string; lang?: NotesAltLang } | null {
  if (!pagePath) return null;
  const parts = pagePath.split(/[?#]/)[0].split("/").filter(Boolean);
  const lang = parts.length === 5 && parts[4] === "mr" ? parts.pop() : undefined;
  if (parts.length !== 4 || parts[0] !== "notes" || !parts.slice(1).every((p) => SLUG_RE.test(p))) return null;
  return { key: `${parts[1]}/${parts[2]}`, subtopic: parts[3], ...(lang ? { lang: "mr" as const } : {}) };
}

/** The chapter keys the generated loader map must cover, in registry order. */
export function notesDataKeys(chapters: readonly { subjectRoute: string; chapterSlug: string }[]): string[] {
  return [...new Set(chapters.map((c) => `${c.subjectRoute}/${c.chapterSlug}`))];
}

/**
 * Whether a message typed on a notes page is about the page itself, so its text goes to V (0400,
 * 2026-12-31): "summarise this", "explain this topic", "isko samjhao". Without it V is told only the
 * topic and its concepts, which is all most messages need.
 */
export function asksAboutPage(message: string): boolean {
  const m = message.toLowerCase();
  if (/\b(summar\w*|short notes?|key points?|main points?|important points?|sum (it |this )?up|in short|recap|saransh|sankshep)\b|सारांश|संक्षेप|थोडक्यात/.test(m)) return true;
  if (/\b(this|the|above|is|iss|ye|yeh)\b[^.?!]{0,30}\b(page|topic|chapter|notes?|lesson|concept|formulas?|formulae|table|part)\b/.test(m)) return true;
  if (/(इस|यह|हा|हे|ह्या|या) ?(पेज|पान|विषय|टॉपिक|अध्याय|धडा|भाग)/.test(m)) return true;
  return /^\W*(please |pls |can you |could you )*(explain|teach|simplify|clarify|tell me|samjhao|isko|ise|ye|yeh)( me)?( (this|it|that|samjhao|samjha do|batao|kya hai))*( to me)?( (please|pls|simply|in simple (words|terms|language)|in (hindi|marathi|english|hinglish)))*\W*$/.test(m);
}

const PAGE_TEXT_MAX = 6000;

/** One concept as the page teaches it: the idea, the statement, and its formula or table. */
function conceptText(c: Concept): string {
  const lines = [`${plain(c.name)}: ${plain(c.intuition)}`, plain(c.definition)];
  if (c.kind === "formula" && c.formula) lines.push(`${plain(c.formula.label)}: \\(${c.formula.latex}\\)`);
  if (c.kind === "reference") lines.push([c.table.columns.join(" | "), ...c.table.rows.map((r) => r.cells.map(plain).join(" | "))].join("\n"));
  return lines.join("\n");
}

/** The notes topic on the student's page, for V: what it covers, and its text when they ask about it. */
export function notesPageBrief(note: SubtopicNote, where: { chapter: string | null; full: boolean }): string {
  const about = `Their page is the notes topic "${plain(note.title)}"${where.chapter ? ` in the chapter ${where.chapter}` : ""}. It teaches: ${note.concepts.map((c) => plain(c.name)).join("; ")}. "This", "this page" or "this topic" means it. Never say you cannot see their page.`;
  if (!where.full) return about;
  const body = note.concepts.map(conceptText).join("\n\n");
  return `${about} Answer from its text below, in short words, without copying it out.\nTHE PAGE\n${body.length > PAGE_TEXT_MAX ? `${body.slice(0, PAGE_TEXT_MAX)}... (the rest is on the page)` : body}`;
}

const plain = (s: string) => s.replace(/\*\*/g, "").trim();
const letter = (i: number) => String.fromCharCode(65 + i);

// 2026-10-24: V told a student "This is a notes item, so I can't use the solution steps" and pointed to
// Report unasked. The first two sentences keep that out of V's replies.
const RULES = `Just explain the question: do not tell the student where the question comes from or what it lacks (the notes, the question bank, steps). Mention Report only if they say the answer is wrong, and then tell them to use Report on the notes page. Explain only from the solution and what the notes teach above; when only the answer is given, explain the idea from the notes and how it leads to that answer. Never work out your own answer, and never say the answer is wrong. Explain it straight away, without asking whether they want a hint; give a hint (the first idea only, never the answer) only when they ask for one. Do not call similar_question: there is no similar question for this one.`;

/**
 * The card shown above an Ask V tap on a notes item (2026-10-23): the prompt
 * and, for a self-check written as an exam item, its options. NEVER its
 * answer, steps or method: the student has not revealed them.
 */
export function notesItemCard(note: SubtopicNote, ref: NotesItemRef, page: string): CardQuestion | null {
  const concept = note.concepts.find((c) => c.slug === ref.concept);
  if (!concept) return null;
  const id = `notes:${page}#${ref.concept}:${ref.item === "practice" ? ref.index : "self"}`;
  const where = `Notes · ${note.title}`;
  if (ref.item === "self") {
    const ex = concept.selfCheckExample;
    if (!ex) return null;
    const options = (ex.options ?? []).map((text, i) => ({ label: letter(i), text }));
    return { id, text: ex.prompt, context: null, imageUrl: null, where, options };
  }
  const rep = concept.practiceSet?.[ref.index];
  return rep ? { id, text: rep.prompt, context: null, imageUrl: null, where, options: [] } : null;
}

type Concept = SubtopicNote["concepts"][number];
/** A question written into the notes: a worked example, a self-check or a practice question. */
type NotesQuestion = { prompt: string; options?: string[]; answer: string; steps?: string[]; method?: string };

const NOT_IN_BANK = "It is not in the question bank: do not call get_question, explain_question, similar_question or find_question for it.";

/** The brief for one notes question: the question, its answer, its working, and what the notes teach for its concept. */
function briefOf(intro: string, concept: Concept, q: NotesQuestion): string {
  const lines: string[] = [intro, "QUESTION", plain(q.prompt)];
  if (q.options && q.options.length > 0) lines.push(q.options.map((o, i) => `(${letter(i)}) ${plain(o)}`).join("\n"));
  // The answer before the steps, so a cut for length (BRIEF_MAX) never loses it.
  lines.push(`ANSWER: ${plain(q.answer)}`);
  if (q.steps && q.steps.length > 0) lines.push("SOLUTION", q.steps.map((s, i) => `${i + 1}. ${plain(s)}`).join("\n"));
  if (q.method) lines.push(`METHOD: ${plain(q.method)}`);
  lines.push("WHAT THE NOTES TEACH FOR THIS CONCEPT", plain(concept.intuition), plain(concept.definition));
  const body = lines.join("\n");
  return `${body.length > BRIEF_MAX ? `${body.slice(0, BRIEF_MAX)}...` : body}\n${RULES}`;
}

/** What V is told about the tapped notes item, or null when it is not on that page. */
export function notesItemBrief(note: SubtopicNote, ref: NotesItemRef): string | null {
  const concept = note.concepts.find((c) => c.slug === ref.concept);
  if (!concept) return null;
  const q = ref.item === "self" ? concept.selfCheckExample : concept.practiceSet?.[ref.index];
  if (!q) return null;
  return briefOf(
    `The student tapped Ask V on a practice question in the notes ("${note.title}", concept: ${concept.name}). ${NOT_IN_BANK}`,
    concept,
    q
  );
}

/** A text's words, with maths markup dropped: "a \(\underline{\text{fair}}\) hearing" reads "a fair hearing". */
function wordsOf(s: string): Set<string> {
  const words = s
    .replace(/\\[()[\]]/g, " ")
    .replace(/\\[a-zA-Z]+/g, " ")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);
  return new Set(words);
}

const MIN_WORDS = 5;

/**
 * A question pasted from the notes page the student is on (2026-11-19): V searched
 * only the bank, so a worked example copied from /notes/cds-english/vocabulary got
 * "I couldn't find this question in our bank". Every question on the page is
 * compared word for word. A match needs most of the question's words in the paste
 * and little else, or nearly all of them amid a few of the student's own ("explain
 * this:"), so a shared instruction line ("Choose the word nearest in meaning")
 * never matches on its own. Null when no question on the page matches.
 */
export function notesPasteBrief(note: SubtopicNote, text: string): string | null {
  const pasted = wordsOf(text);
  if (pasted.size < MIN_WORDS) return null;
  let best: { score: number; concept: Concept; q: NotesQuestion } | null = null;
  for (const concept of note.concepts) {
    const worked = "authoredExample" in concept ? concept.authoredExample : undefined;
    const questions = [worked, concept.selfCheckExample, ...(concept.practiceSet ?? [])].filter((q): q is NotesQuestion => !!q);
    for (const q of questions) {
      const own = wordsOf([q.prompt, ...(q.options ?? [])].join(" "));
      if (own.size < MIN_WORDS) continue;
      let shared = 0;
      for (const w of own) if (pasted.has(w)) shared++;
      const coverage = shared / own.size;
      const precision = shared / pasted.size;
      const matches = (coverage >= 0.8 && precision >= 0.5) || (coverage >= 0.6 && precision >= 0.8);
      if (matches && (!best || coverage + precision > best.score)) best = { score: coverage + precision, concept, q };
    }
  }
  if (!best) return null;
  return briefOf(
    `The student pasted a question from the notes page they are on ("${note.title}", concept: ${best.concept.name}). ${NOT_IN_BANK} Explain this one.`,
    best.concept,
    best.q
  );
}
