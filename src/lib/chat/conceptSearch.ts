/**
 * V explains a concept, a definition or a derivation (V_SPEC.md step 2,
 * 2026-10-22): the `explain_concept` tool.
 *
 * The knowledge ladder, in order:
 *   1. our question bank's model answers (a board paper often asks the very
 *      thing: "Derive an expression for electric potential due to a point
 *      charge" is an MH HSC 12 question word for word), searched through the
 *      full-text index by v_search_answers (migration 0177), the student's exam
 *      and the page's subject ranked first;
 *   2. the notes' concept cards (built from the published chapter summaries, lib/notes/chapterMetaSource.ts);
 *   3. only when both have nothing: a short general explanation from the
 *      model's own knowledge (owner, 2026-10-22). It opened with a fixed
 *      "General explanation (not from our question bank):" line until
 *      2026-10-23, when the owner dropped it: it told the student nothing.
 *      A FAILED search is not "nothing": V must not fall back to its own
 *      knowledge because the database was slow.
 *
 * A concept answer does not spend a free answer (owner, 2026-10-22): it
 * answers a topic, not the question on the student's screen.
 *
 * Pure: the bank search, the chapter list and the notes loader are passed in.
 * Spec: tests/chat-concept-search.test.ts.
 */
import type { VTool } from "./anthropic";
import { chapterPath, examsNamed, type ChapterSearchRow } from "./chapterSearch";


const MAX_WORDS = 6;
const QUESTION_CHARS = 300;
const ANSWER_CHARS = 1500;
const NOTES_CHARS = 900;
const MAX_NOTES = 2;

// What a student wraps a topic in. "point" stays ("point charge"); "points" goes ("imp points").
const FILLER = new Set(
  (
    "the and for with from into this that these those what which who why how does did can could would should " +
    "you your please pls plz tell give explain explanation define definition derive derivation expression formula " +
    "imp important points question questions answer answers notes short long mark marks about its are was were due " +
    "also any all some write state meaning mean means " +
    // 2026-11-21: "vectors types and their applications" kept "their", so an all-words search could not match.
    "their them they each like bro teach basics"
  ).split(" ")
);

// The close-match retry (2026-11-21): with 3+ words, leave each out once. Only answers from the student's own exam count.
const CLOSE_MIN_WORDS = 3;
const MAX_CLOSE = 2;

/** The topic's search words: lowercase, 3+ characters, no bare numbers, no filler, no repeats, at most 6. */
export function conceptWords(topic: string): string[] {
  const out: string[] = [];
  for (const w of topic.toLowerCase().match(/[a-z0-9]+/g) ?? []) {
    if (w.length < 3 || /^\d+$/.test(w) || FILLER.has(w) || out.includes(w)) continue;
    out.push(w);
    if (out.length === MAX_WORDS) break;
  }
  return out;
}

/** A to_tsquery string needing every word. The words are [a-z0-9] only, so nothing can break the syntax. */
export function allWordsQuery(words: readonly string[]): string {
  return words.join(" & ");
}

/** One concept card in the notes index (scripts/chat/gen-notes-data.ts). */
export type NotesConceptEntry = {
  /** "<subjectRoute>/<chapterSlug>": the notes data loader's key. */
  key: string;
  subtopic: string;
  concept: string;
  name: string;
  subtopicTitle: string;
  examName: string;
};

/**
 * The generated index's compact shape: per chapter its key and exam, then per
 * subtopic its slug and title, then each card's slug and name. Flat, the 5,361
 * cards of 2026-10-22 were 1.3 MB; this way the repeated names are written once.
 */
export type NotesConceptTree = readonly (readonly [
  key: string,
  examName: string,
  subtopics: readonly (readonly [subtopic: string, title: string, concepts: readonly (readonly [slug: string, name: string])[]])[],
])[];

export function expandNotesConcepts(tree: NotesConceptTree): NotesConceptEntry[] {
  return tree.flatMap(([key, examName, subs]) =>
    subs.flatMap(([subtopic, subtopicTitle, cards]) =>
      cards.map(([concept, name]) => ({ key, subtopic, concept, name, subtopicTitle, examName }))
    )
  );
}

export function compactNotesConcepts(entries: readonly NotesConceptEntry[]): NotesConceptTree {
  const tree: [string, string, [string, string, [string, string][]][]][] = [];
  for (const e of entries) {
    let ch = tree[tree.length - 1];
    if (!ch || ch[0] !== e.key) tree.push((ch = [e.key, e.examName, []]));
    let sub = ch[2][ch[2].length - 1];
    if (!sub || sub[0] !== e.subtopic) ch[2].push((sub = [e.subtopic, e.subtopicTitle, []]));
    sub[2].push([e.concept, e.name]);
  }
  return tree;
}

/** The concept index of the notes registry, chapter by chapter (the generator writes it; a test pins it). */
export function notesConceptIndex(
  chapters: readonly {
    subjectRoute: string;
    chapterSlug: string;
    examName: string;
    notes: Record<string, { title: string; concepts: readonly { slug: string; name: string }[] }>;
  }[]
): NotesConceptEntry[] {
  const out: NotesConceptEntry[] = [];
  const seen = new Set<string>();
  for (const ch of chapters) {
    const key = `${ch.subjectRoute}/${ch.chapterSlug}`;
    if (seen.has(key)) continue;
    seen.add(key);
    for (const [subtopic, note] of Object.entries(ch.notes)) {
      for (const c of note.concepts) {
        out.push({ key, subtopic, concept: c.slug, name: c.name, subtopicTitle: note.title, examName: ch.examName });
      }
    }
  }
  return out;
}

function nameWords(s: string): string[] {
  return s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

/** A search word lands on a name word: equal, or (4+ letters) sharing a root of up to 6, so "diamagnetic" finds "Diamagnetism". */
function sameRoot(w: string, nw: string): boolean {
  if (w === nw) return true;
  if (w.length < 4 || nw.length < 4) return false;
  return nw.startsWith(w.slice(0, 6)) || w.startsWith(nw.slice(0, 6));
}

/** Every search word lands on a word of the text. */
export function holdsWords(words: readonly string[], text: string): boolean {
  const ws = nameWords(text);
  return words.every((w) => ws.some((nw) => sameRoot(w, nw)));
}

/**
 * Concept cards whose name or subtopic title holds every word, or, with 3+ words, all but one (2026-11-08:
 * "percentage error product quotient powers" missed "Percentage Errors Through Products and Powers" on the
 * page the student was reading). Full matches first; within each, the notes chapter the student is reading
 * (`pageKey`, "subjectRoute/chapterSlug"), then the student's exams. At most 2.
 */
export function rankNotesConcepts(
  words: readonly string[],
  index: readonly NotesConceptEntry[],
  examNames: readonly string[] = [],
  pageKey: string | null = null
): NotesConceptEntry[] {
  if (words.length === 0) return [];
  const need = words.length >= 3 ? words.length - 1 : words.length;
  const scored = index.flatMap((e) => {
    const ws = [...nameWords(e.name), ...nameWords(e.subtopicTitle)];
    const hit = words.filter((w) => ws.some((nw) => sameRoot(w, nw))).length;
    return hit >= need ? [{ e, hit }] : [];
  });
  const rank = (s: { e: NotesConceptEntry; hit: number }) =>
    (s.hit === words.length ? 0 : 4) + (s.e.key === pageKey ? 0 : 2) + (examNames.includes(s.e.examName) ? 0 : 1);
  return scored
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, MAX_NOTES)
    .map((s) => s.e);
}

/** A model answer from v_search_answers. */
export type BankAnswer = {
  examName: string;
  chapterName: string;
  chapterId: string | null;
  format: string;
  text: string;
  solution: string;
  /** v_search_answers' rank, used to order close matches. */
  rank?: number;
};

/**
 * The searches to try when every word together found nothing: each word left out once.
 * Measured 2026-11-21 on the month's misses: this found the right model answer for solid state,
 * odd/even integrals, lattice enthalpy and protists, and junk for "vectors types applications"
 * (a satellite question) and "radian full circle" (a UCEED puzzle). Both junk hits came from
 * another exam, so a close match must come from the student's exam (see conceptTool).
 */
export function leaveOneOutQueries(words: readonly string[]): string[] {
  if (words.length < CLOSE_MIN_WORDS) return [];
  return words.map((_, i) => allWordsQuery(words.filter((__, j) => j !== i)));
}

function trimTo(s: string, n: number): string {
  const one = s.replace(/\s+/g, " ").trim();
  return one.length > n ? `${one.slice(0, n)}...` : one;
}

export const NOTHING_FOUND =
  `Nothing in our question bank or notes matches this. If it is a concept, definition or derivation from the syllabus, ` +
  `give a short general explanation from what you know. ` +
  // 2026-11-21: V told a student "Our notes did not match this exact request" with the chapter's notes live.
  `Do not tell the student that nothing was found or that our notes do not have it: just explain. ` +
  `A numeric problem the student typed: work it out in full, with the final answer (rule 7b). ` +
  `Never give an answer to a question from a paper this way, and never use it for PYQ Vault, prices or exam dates. ` +
  `If the student sent their own working or answer, you may still check it step by step and say whether it is right (rule 7b).`;

const SEARCH_FAILED =
  "Could not search the question bank just now. Do not explain from your own knowledge: tell the student to ask again in a minute.";

export function formatConceptResult(found: {
  bank: (BankAnswer & { path: string | null })[];
  notes: { name: string; path: string; text: string }[];
  /** Answers that matched all but one word, from the student's exam. */
  close?: (BankAnswer & { path: string | null })[];
}): string {
  const close = found.close ?? [];
  if (found.bank.length === 0 && found.notes.length === 0) {
    if (close.length === 0) return NOTHING_FOUND;
    const lines = [
      "Close matches from our question bank (not every word matched). Use them only if they answer what the student asked: " +
        "then explain from them in your own short words and link the chapter page. If they do not, give a short general explanation " +
        "of the syllabus concept from what you know, without saying that nothing was found.",
    ];
    close.forEach((a, i) => {
      lines.push(`${i + 1}. ${a.examName}, ${a.chapterName}${a.path ? ` (${a.path})` : ""}`);
      lines.push(`Question: ${trimTo(a.text, QUESTION_CHARS)}`);
      lines.push(`Model answer: ${trimTo(a.solution, ANSWER_CHARS)}`);
    });
    return lines.join("\n");
  }
  const lines: string[] = [];
  if (found.bank.length > 0) {
    lines.push(
      "Model answers from our question bank. Explain from these in your own short words, in the student's language, and link the chapter page. Do not mention the other questions."
    );
    found.bank.forEach((a, i) => {
      lines.push(`${i + 1}. ${a.examName}, ${a.chapterName}${a.path ? ` (${a.path})` : ""}`);
      lines.push(`Question: ${trimTo(a.text, QUESTION_CHARS)}`);
      lines.push(`Model answer: ${trimTo(a.solution, ANSWER_CHARS)}`);
    });
  }
  if (found.notes.length > 0) {
    lines.push("From our notes. Explain from these and link the notes page:");
    for (const n of found.notes) lines.push(`${n.name} (${n.path}): ${trimTo(n.text, NOTES_CHARS)}`);
  }
  return lines.join("\n");
}

export type ConceptToolDeps = {
  /** v_search_answers: a to_tsquery string, the exam names to rank first, the subject to rank first. */
  searchBank: (query: string, examNames: string[], subjectName: string | null) => Promise<BankAnswer[]>;
  loadChapters: () => Promise<readonly ChapterSearchRow[]>;
  /** The notes concept index, loaded on the first concept question (it is large). */
  loadNotesIndex: () => Promise<readonly NotesConceptEntry[]>;
  /** The concept card's teaching text, read from its chapter alone; null when it cannot be read. */
  loadNotesConcept: (entry: NotesConceptEntry) => Promise<string | null>;
  /** The exam and subject of the page the student asked from. */
  page: { examName: string; subjectName?: string } | null;
  /** The notes chapter the student is reading ("subjectRoute/chapterSlug"), ranked first; null off /notes. */
  pageNotesKey?: string | null;
  onPaths: (paths: string[]) => void;
};

export function conceptTool(d: ConceptToolDeps): VTool {
  return {
    name: "explain_concept",
    logResult: true,
    description:
      "Explain a concept, definition, law, formula or derivation the student asks about (not a whole question with options: use find_question for that). " +
      "Give the topic in 1 to 5 key words (topic) and the exam if known (exam). Returns model answers from our question bank or our notes, " +
      "or says nothing was found.",
    input_schema: {
      type: "object",
      properties: {
        topic: { type: "string", description: "The topic in key words, e.g. 'electric potential point charge' or 'radius of gyration'." },
        exam: { type: "string", description: "The student's exam if known, e.g. 'MH HSC 12', 'CBSE Class 12', 'NEET'." },
      },
      required: ["topic"],
    },
    run: async (input) => {
      const i = (input ?? {}) as { topic?: unknown; exam?: unknown };
      const words = conceptWords(typeof i.topic === "string" ? i.topic : "");
      if (words.length === 0) return "No topic words given. Ask the student which concept they want explained.";

      const rows = await d.loadChapters().catch(() => [] as ChapterSearchRow[]);
      const named = typeof i.exam === "string" && i.exam.trim() ? examsNamed(rows, i.exam) : [];
      const examNames = (named.length > 0 ? named : d.page ? examsNamed(rows, d.page.examName) : []).map((e) => e.name);
      const subjectName = d.page?.subjectName ?? null;

      let bank: BankAnswer[];
      try {
        bank = await d.searchBank(allWordsQuery(words), examNames, subjectName);
      } catch (err) {
        console.error("V: explain_concept search failed", err);
        return SEARCH_FAILED;
      }
      const pathOf = new Map(rows.filter((r) => r.chapterId).map((r) => [r.chapterId!, chapterPath(r)]));
      const withPaths = bank.map((a) => ({ ...a, path: a.chapterId ? (pathOf.get(a.chapterId) ?? null) : null }));

      const notes: { name: string; path: string; text: string }[] = [];
      if (withPaths.length === 0) {
        const index = await d.loadNotesIndex().catch((err) => {
          console.error("V: notes concept index unavailable", err);
          return [] as NotesConceptEntry[];
        });
        for (const e of rankNotesConcepts(words, index, examNames, d.pageNotesKey ?? null)) {
          const text = await d.loadNotesConcept(e);
          if (text) notes.push({ name: e.name, path: `/notes/${e.key}/${e.subtopic}`, text });
        }
      }

      // Last before "nothing": all but one word, from the student's own exam only (leaveOneOutQueries says why).
      let close: (BankAnswer & { path: string | null })[] = [];
      if (withPaths.length === 0 && notes.length === 0 && examNames.length > 0) {
        const retries = await Promise.all(
          leaveOneOutQueries(words).map((q) =>
            d.searchBank(q, examNames, subjectName).catch((err) => {
              // The full search already answered; a failed retry only means no close match.
              console.error("V: explain_concept close-match search failed", err);
              return [] as BankAnswer[];
            })
          )
        );
        const seen = new Set<string>();
        close = retries
          .flat()
          .filter((a) => examNames.includes(a.examName))
          .sort((a, b) => (b.rank ?? 0) - (a.rank ?? 0))
          .filter((a) => (seen.has(a.text) ? false : (seen.add(a.text), true)))
          .slice(0, MAX_CLOSE)
          .map((a) => ({ ...a, path: a.chapterId ? (pathOf.get(a.chapterId) ?? null) : null }));
      }

      d.onPaths([
        ...withPaths.flatMap((a) => (a.path ? [a.path] : [])),
        ...notes.map((n) => n.path),
        ...close.flatMap((a) => (a.path ? [a.path] : [])),
      ]);
      return formatConceptResult({ bank: withPaths, notes, close });
    },
  };
}
