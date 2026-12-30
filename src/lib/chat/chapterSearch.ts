/**
 * V's find_chapters tool (2026-10-15). Students type "atoms cbse pyq" or
 * "11th physics all chapters"; the model turns that into a search here and
 * links the chapter pages that come back. It searches the cached /questions
 * landing list (lib/questions/landing.ts), so a search costs no database read.
 *
 * Pure. Spec: tests/chat-chapter-search.test.ts.
 */

import { bookFor, bookNumberOf, chaptersAt, chapterNumberIn } from "./bookChapters";
import { formulaPathFor } from "./formulaPages";

export type ChapterSearchRow = {
  examSlug: string;
  examName: string;
  subjectSlug: string;
  subjectName: string;
  chapterSlug: string;
  chapterName: string;
  questionCount: number;
  practiceOnly: boolean;
  /** The chapter's id, where the list carries it (the landing list does): pasted questions are matched within it. */
  chapterId?: string;
  /** The chapter's subtopic names (lib/chat/subtopicIndex.ts), so "budget" finds the chapter holding "Union Budget". */
  subtopicNames?: readonly string[];
  /**
   * False for a chapter under the landing threshold (lib/questions/shortChapters.ts, 2026-11-24): it has no
   * /questions page, so chapterPath links /go/chapter/..., which opens it on /browse. Absent = a landing page.
   */
  hasLanding?: boolean;
};

/** A found chapter, with the subtopics that matched when its own name did not. */
export type ChapterHit = ChapterSearchRow & { matchedSubtopics?: string[] };

export type ChapterSearchInput = {
  /** Chapter or subject words, e.g. "laws of motion" or "science 2". Chapter numbers are ignored. */
  query: string;
  /** Exam name or slug, e.g. "cbse 12" or "neet". Ignored when it matches no exam. */
  exam?: string;
  /** The subject of the page the student asked from: breaks a tie between equally good chapters. */
  subject?: string;
  /** The book's chapter number the student gave ("chapter 4"); read from the query when absent (lib/chat/bookChapters.ts). */
  chapterNumber?: number;
};

/** What a chapter number found: `found` = the book's chapter n is first; `unknownBooks` = subjects whose numbering we do not know. */
export type ByNumber = { n: number; found: boolean; unknownBooks: string[] };

// A whole subject fits, so V can pick "chapter 1" from the list by name.
const MAX_HITS = 20;
// A chapter's own name outranks a subtopic inside it, which outranks the subject.
const CHAPTER_SCORE = 3;
const SUBTOPIC_SCORE = 2;
const SUBJECT_SCORE = 1;
// A chapter whose whole name was asked ("thermodynamics" is Physics' Thermodynamics, not Chemical Thermodynamics).
const WHOLE_NAME_BONUS = 2;
// Subtopics named on a hit's line: enough to show why it matched.
const MAX_MATCHED_SUBTOPICS = 2;
// Words a name is made of that say nothing about the topic.
const NAME_STOPWORDS = new Set(["and", "of", "the", "in", "to", "a", "an", "for", "with", "on", "by", "part"]);

// Science and Technology II, Part I: students type the number.
const ROMAN: Record<string, string> = { i: "1", ii: "2", iii: "3", iv: "4" };
// Short forms the word-start rule cannot reach ("maths" is not the start of "mathematics"), and
// spellings that differ ("Mediaeval history" found nothing in CDS, 2026-12-21). Both sides are read this way.
// Maths is read as the WHOLE word, so it does not also match the start of "Mathematical Operations".
const ALIASES: Record<string, string> = {
  maths: "mathematics",
  optical: "optic",
  sst: "social",
  mediaeval: "medieval",
  colour: "color",
  colourful: "colorful",
  behaviour: "behavior",
  bhasha: "language",
  vyakaran: "grammar",
  centre: "center",
  fibre: "fiber",
};
// Subjects that ARE maths under another name (2026-11-07): "ssc maths" found nothing.
// School science is one subject (2026-12-21): "physics" in CBSE Class 10 found nothing.
const SUBJECT_ALSO: Record<string, readonly string[]> = {
  "quantitative aptitude": ["mathematics"],
  "numerical ability": ["mathematics"],
  science: ["physics", "chemistry", "biology"],
  "science and technology": ["physics", "chemistry", "biology"],
  "science and technology i": ["physics", "chemistry"],
  "science and technology ii": ["biology"],
};
/**
 * Other names for a chapter (2026-12-21). Tried only when the words themselves find nothing, so a
 * chapter actually named "Modern Physics" (NDA) still wins; each alternative is searched alone.
 */
const TOPIC_ALSO: readonly { re: RegExp; alternatives: readonly string[] }[] = [
  { re: /\bgoc\b/, alternatives: ["basic principles organic chemistry"] },
  { re: /\b(para\s*)?jumble[sd]?\b/, alternatives: ["sentence rearrangement"] },
  { re: /\bmodern physics\b/, alternatives: ["atoms", "dual nature", "nuclei"] },
];
// Words about what the student wants rather than which chapter, dropped so they cannot fail a search.
const FILLER = new Set([
  "imp", "important", "question", "questions", "pyq", "pyqs", "mcq", "mcqs",
  "notes", "previous", "year", "all", "std", "standard", "diagram", "diagrams",
  // "science part 2" means the subject Science and Technology II; its number still counts (2026-10-18).
  "part",
]);
// "chapter 7": the number is read apart (chapterNumberIn) and looked up in the checked books, never searched as a word.
const CHAPTER_WORDS = new Set(["chapter", "chapters", "ch", "chap", "lesson", "lessons", "unit"]);

// A subject the student typed in Marathi or Hindi script, read as the English name the bank files it under (2026-12-30).
const SCRIPT_ALIASES: Record<string, string> = {
  "मराठी": "marathi",
  "इंग्रजी": "english",
  "हिंदी": "hindi",
  "हिन्दी": "hindi",
  "भाषा": "language",
  "व्याकरण": "grammar",
  "गणित": "mathematics",
  "विज्ञान": "science",
  "इतिहास": "history",
  "भूगोल": "geography",
  "अर्थशास्त्र": "economics",
};
// "Marathi language" and "Marathi grammar" mean the Marathi subject. Dropped only beside a language's name,
// and only when no chapter has every word, so "Language Comprehension" is still found by its name.
const LANGUAGE_NAMES = new Set(["marathi", "english", "hindi", "sanskrit", "bengali", "telugu", "malayalam"]);
const LANGUAGE_NOISE = new Set(["language", "grammar"]);

/** The Marathi or Hindi script words of a name or query: "समास (Compounds)" gives "समास". */
function scriptWords(s: string): string[] {
  return s.match(/[\u0900-\u0963\u0970-\u097f]+/g) ?? [];
}

function rawWords(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

/** One word as both sides compare it: "II" and "2" are the same, so are "12th" and "12". */
function normalise(w: string): string {
  const ordinal = /^(\d+)(st|nd|rd|th)$/.exec(w);
  if (ordinal) return ordinal[1];
  return ROMAN[w] ?? ALIASES[w] ?? w;
}

function words(s: string): string[] {
  return rawWords(s).map(normalise);
}

/** A name's words as every V search compares them ("II" is "2", "12th" is "12", "maths" is "mathematics"). find_paper shares it. */
export const searchWords = words;

/** A chapter, subtopic or subject name's words in both scripts. */
function nameWordsOf(s: string): string[] {
  return [...words(s), ...scriptWords(s)];
}

/** The search words of a query, with chapter numbers and filler dropped. */
function queryWordsOf(s: string): string[] {
  const raw = rawWords(s);
  const out: string[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const w = raw[i];
    if (CHAPTER_WORDS.has(w)) {
      if (i + 1 < raw.length && /^\d+$/.test(raw[i + 1])) i += 1;
      continue;
    }
    if (FILLER.has(w)) continue;
    out.push(normalise(w));
  }
  // Only the student's words are read as English: a topic "मराठी भाषा दिन" must not answer "Marathi language".
  return [...out, ...scriptWords(s).map((w) => SCRIPT_ALIASES[w] ?? w)];
}

/** A script word that names nothing here ("धडा", "द्या") is dropped, so it cannot fail a search the other words win. */
function dropUnknownScript(pool: readonly ChapterSearchRow[], queryWords: readonly string[]): string[] {
  const isScript = (w: string) => /[\u0900-\u097f]/.test(w);
  if (!queryWords.some(isScript)) return [...queryWords];
  const known = pool.flatMap((r) => [r.chapterName, r.subjectName, ...(r.subtopicNames ?? [])].flatMap(scriptWords));
  return queryWords.filter((q) => !isScript(q) || hasWord(known, q));
}

/** "marathi language" without "language", when it is a language's name plus such words; null otherwise. */
function withoutLanguageNoise(queryWords: readonly string[]): string[] | null {
  if (!queryWords.some((w) => LANGUAGE_NAMES.has(w))) return null;
  const rest = queryWords.filter((w) => !LANGUAGE_NOISE.has(w));
  return rest.length < queryWords.length ? rest : null;
}

/** A plural of the row word: "lines" is "line", "classes" is "class". */
function isPluralOf(q: string, w: string): boolean {
  return w.length >= 3 && (q === `${w}s` || q === `${w}es`);
}

/** A query word counts when a row word equals it, starts with it (3+ letters), or it is the row word's plural. */
function hasWord(rowWords: readonly string[], q: string): boolean {
  return rowWords.some((w) => w === q || (q.length >= 3 && w.startsWith(q)) || isPluralOf(q, w));
}

/** The same word test, for find_paper. */
export const hasSearchWord = hasWord;

function examWordsOf(row: ChapterSearchRow): string[] {
  return words(`${row.examName} ${row.examSlug}`);
}

function matchesExam(row: ChapterSearchRow, examWords: readonly string[]): boolean {
  const examText = examWordsOf(row);
  return examWords.every((w) => hasWord(examText, w));
}

/** The subtopics holding the most query words, best first. */
function bestSubtopics(subtopics: readonly { name: string; words: string[] }[], queryWords: readonly string[]): string[] {
  return subtopics
    .map((st) => ({ name: st.name, n: queryWords.filter((q) => hasWord(st.words, q)).length }))
    .filter((st) => st.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, MAX_MATCHED_SUBTOPICS)
    .map((st) => st.name);
}

/** The rows to search, and whether they are one exam's (closest matches run only inside an exam). */
function poolFor(rows: readonly ChapterSearchRow[], exam: string | undefined): { pool: readonly ChapterSearchRow[]; inExam: boolean } {
  const examWords = words(exam ?? "");
  if (examWords.length === 0) return { pool: rows, inExam: false };
  const inExam = rows.filter((r) => matchesExam(r, examWords));
  return inExam.length > 0 ? { pool: inExam, inExam: true } : { pool: rows, inExam: false };
}

type Scored = { hit: ChapterHit; score: number };

/** Best score first; a tie goes to the page's subject, then to the bigger chapter. */
function sortScored(scored: Scored[], subject: string | undefined): Scored[] {
  const hint = words(subject ?? "");
  const onPage = (h: ChapterHit) => (hint.length > 0 && hint.every((w) => hasWord(words(h.subjectName), w)) ? 1 : 0);
  return scored.sort(
    (a, b) => b.score - a.score || onPage(b.hit) - onPage(a.hit) || b.hit.questionCount - a.hit.questionCount
  );
}

function rank(scored: Scored[], subject?: string): ChapterHit[] {
  return sortScored(scored, subject)
    .slice(0, MAX_HITS)
    .map((s) => s.hit);
}

/** Every topic word of the chapter's name was asked, so the student named this chapter. */
function wholeNameAsked(chapterName: string, queryWords: readonly string[]): boolean {
  const own = topicWords(chapterName);
  return own.length > 0 && own.every((w) => queryWords.some((q) => q === w || isPluralOf(q, w)));
}

/** Every query word must land in the chapter, a subtopic, the subject or the exam. */
function strictSearch(pool: readonly ChapterSearchRow[], queryWords: readonly string[], subject?: string): ChapterHit[] {
  const scored: Scored[] = [];
  for (const row of pool) {
    const chapterWords = nameWordsOf(row.chapterName);
    const subjectWords = [...nameWordsOf(row.subjectName), ...(SUBJECT_ALSO[row.subjectName.toLowerCase()] ?? [])];
    const examText = examWordsOf(row);
    const subtopics = (row.subtopicNames ?? []).map((name) => ({ name, words: nameWordsOf(name) }));
    let score = 0;
    let matched = 0;
    const viaSubtopic: string[] = [];
    for (const q of queryWords) {
      if (hasWord(chapterWords, q)) {
        score += CHAPTER_SCORE;
        matched += 1;
      } else if (subtopics.some((st) => hasWord(st.words, q))) {
        score += SUBTOPIC_SCORE;
        matched += 1;
        viaSubtopic.push(q);
      } else if (hasWord(subjectWords, q)) {
        score += SUBJECT_SCORE;
        matched += 1;
      } else if (hasWord(examText, q)) {
        // "class 12 physics": the exam's words may ride in the query, but find nothing alone.
        matched += 1;
      }
    }
    // Every query word must land somewhere, or "atoms" would drag in all of Physics.
    if (matched !== queryWords.length || score === 0) continue;
    if (wholeNameAsked(row.chapterName, queryWords)) score += WHOLE_NAME_BONUS;
    const hit: ChapterHit = { ...row };
    // Words like "and" land in the chapter name too, so name the subtopics only for a real topic word.
    if (viaSubtopic.some((q) => !NAME_STOPWORDS.has(q))) hit.matchedSubtopics = bestSubtopics(subtopics, viaSubtopic);
    scored.push({ hit, score });
  }
  return rank(scored, subject);
}

/** The chapters an other name points at ("GOC", "para jumbles", "modern physics"), best first. */
function otherNameSearch(pool: readonly ChapterSearchRow[], query: string, subject?: string): ChapterHit[] {
  const lower = query.toLowerCase();
  const entry = TOPIC_ALSO.find((t) => t.re.test(lower));
  if (!entry) return [];
  const seen = new Set<string>();
  const out: ChapterHit[] = [];
  for (const alt of entry.alternatives) {
    for (const h of strictSearch(pool, queryWordsOf(alt), subject)) {
      const key = `${h.examSlug}/${h.subjectSlug}/${h.chapterSlug}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push(h);
      }
    }
  }
  return out.slice(0, MAX_HITS);
}

/**
 * When no chapter of the named exam has every word (2026-12-21): "formation of continents and rocks
 * geography" found nothing in NDA. The chapters holding the most words win, if that is at least half
 * the words and one of them is in the chapter's own name and is not the subject's word. Replayed on 14
 * days of searches, a word in a topic alone was too weak ("water resources" found Acids, Bases and
 * Salts) and so was "chemistry" in "Green Chemistry". `tied` = the top two are equally good.
 */
function closestSearch(
  pool: readonly ChapterSearchRow[],
  queryWords: readonly string[],
  subject?: string
): { hits: ChapterHit[]; tied: boolean } {
  const topic = queryWords.filter((w) => !NAME_STOPWORDS.has(w));
  if (topic.length < 2) return { hits: [], tied: false };
  const need = Math.ceil(topic.length / 2);
  const found: (Scored & { landed: number })[] = [];
  for (const row of pool) {
    const chapterWords = nameWordsOf(row.chapterName);
    const subjectWords = [...nameWordsOf(row.subjectName), ...(SUBJECT_ALSO[row.subjectName.toLowerCase()] ?? [])];
    const examText = examWordsOf(row);
    const subtopics = (row.subtopicNames ?? []).map((name) => ({ name, words: nameWordsOf(name) }));
    let score = 0;
    let landed = 0;
    let core = false;
    const viaSubtopic: string[] = [];
    for (const q of topic) {
      if (hasWord(chapterWords, q)) {
        score += CHAPTER_SCORE;
        landed += 1;
        if (!hasWord(subjectWords, q)) core = true;
      } else if (subtopics.some((st) => hasWord(st.words, q))) {
        score += SUBTOPIC_SCORE;
        landed += 1;
        viaSubtopic.push(q);
      } else if (hasWord(subjectWords, q)) {
        score += SUBJECT_SCORE;
        landed += 1;
      } else if (hasWord(examText, q)) {
        landed += 1;
      }
    }
    if (!core || landed < need) continue;
    const hit: ChapterHit = { ...row };
    if (viaSubtopic.length > 0) hit.matchedSubtopics = bestSubtopics(subtopics, viaSubtopic);
    found.push({ hit, score, landed });
  }
  if (found.length === 0) return { hits: [], tied: false };
  const most = Math.max(...found.map((f) => f.landed));
  const best = sortScored(
    found.filter((f) => f.landed === most),
    subject
  );
  return { hits: best.slice(0, MAX_HITS).map((s) => s.hit), tied: best.length > 1 && best[0].score === best[1].score };
}

function topicWords(name: string): string[] {
  return words(name).filter((w) => !NAME_STOPWORDS.has(w));
}

/**
 * A sentence ("my 1st semester exam related to chapter 7 introduction to
 * microbiology") never has every word in one chapter. When the strict search
 * finds nothing, a chapter or subtopic whose whole name is in the sentence is
 * the answer, longest name first.
 */
function nameInSentenceSearch(pool: readonly ChapterSearchRow[], queryWords: readonly string[], subject?: string): ChapterHit[] {
  const inQuery = new Set(queryWords);
  const covered = (name: string) => {
    const t = topicWords(name);
    return t.length > 0 && t.every((w) => inQuery.has(w)) ? t.length : 0;
  };
  const scored: Scored[] = [];
  for (const row of pool) {
    const own = covered(row.chapterName);
    if (own > 0) {
      scored.push({ hit: { ...row }, score: own * CHAPTER_SCORE });
      continue;
    }
    const subs = (row.subtopicNames ?? []).map((name) => ({ name, n: covered(name) })).filter((s) => s.n > 0);
    if (subs.length === 0) continue;
    subs.sort((a, b) => b.n - a.n);
    scored.push({
      hit: { ...row, matchedSubtopics: subs.slice(0, MAX_MATCHED_SUBTOPICS).map((s) => s.name) },
      score: subs[0].n * SUBTOPIC_SCORE,
    });
  }
  return rank(scored, subject);
}

/**
 * "Marathi" alone means the Marathi subject: a news topic that mentions Marathi must not come first.
 * Only inside one exam: across all exams it would pick one exam's subject for no reason (replayed 2026-12-30).
 * Empty when the words are not one language's name, or the exam has no such subject.
 */
function languageSubjectSearch(pool: readonly ChapterSearchRow[], queryWords: readonly string[], subject?: string): ChapterHit[] {
  if (queryWords.length !== 1 || !LANGUAGE_NAMES.has(queryWords[0])) return [];
  return strictSearch(pool.filter((r) => words(r.subjectName).includes(queryWords[0])), queryWords, subject);
}

type SearchResult = { hits: ChapterHit[]; closest?: true; tied?: true };

/** Every word first, then another name for the chapter, then a chapter named in a sentence, then the closest (inside an exam). */
function searchDetailed(rows: readonly ChapterSearchRow[], input: ChapterSearchInput): SearchResult {
  const { pool, inExam } = poolFor(rows, input.exam);
  const queryWords = dropUnknownScript(pool, queryWordsOf(input.query));
  if (queryWords.length === 0) return { hits: [] };
  const named = inExam ? languageSubjectSearch(pool, queryWords, input.subject) : [];
  if (named.length > 0) return { hits: named };
  const strict = strictSearch(pool, queryWords, input.subject);
  if (strict.length > 0) return { hits: strict };
  const language = withoutLanguageNoise(queryWords);
  if (language) {
    const own = inExam ? languageSubjectSearch(pool, language, input.subject) : [];
    const hits = own.length > 0 ? own : strictSearch(pool, language, input.subject);
    if (hits.length > 0) return { hits };
  }
  const other = otherNameSearch(pool, input.query, input.subject);
  if (other.length > 0) return { hits: other };
  const sentence = nameInSentenceSearch(pool, queryWords, input.subject);
  if (sentence.length > 0 || !inExam) return { hits: sentence };
  const near = closestSearch(pool, queryWords, input.subject);
  if (near.hits.length === 0) return { hits: [] };
  return near.tied ? { hits: near.hits, closest: true, tied: true } : { hits: near.hits, closest: true };
}

export function searchChapters(rows: readonly ChapterSearchRow[], input: ChapterSearchInput): ChapterHit[] {
  return searchDetailed(rows, input).hits;
}

/**
 * The search V's tool runs. When V names an exam that has no such chapter, the
 * search looks in every exam and says so (`missedExam`), so V can ask the
 * student which exam they mean instead of saying "not found". On 2026-10-18 V
 * guessed CBSE for "class 12th physics rotational dynamics" and the chapter,
 * in Maharashtra HSC 12, was never seen.
 */
export function findChapters(
  rows: readonly ChapterSearchRow[],
  input: ChapterSearchInput
): { hits: ChapterHit[]; missedExam: string | null; closest?: true; tied?: true; byNumber?: ByNumber } {
  const found = findByWords(rows, input);
  const n = input.chapterNumber ?? chapterNumberIn(input.query);
  return n ? withChapterNumber(rows, found, n) : found;
}

function findByWords(
  rows: readonly ChapterSearchRow[],
  input: ChapterSearchInput
): { hits: ChapterHit[]; missedExam: string | null; closest?: true; tied?: true } {
  const found = searchDetailed(rows, input);
  const exam = input.exam?.trim();
  if (found.hits.length > 0 || !exam) return { ...found, missedExam: null };
  const examWords = words(exam);
  // A name matching no exam was already ignored by searchChapters: nothing was missed.
  if (!rows.some((r) => matchesExam(r, examWords))) return { hits: found.hits, missedExam: null };
  const elsewhere = searchChapters(rows, { query: input.query, subject: input.subject });
  return { hits: elsewhere, missedExam: elsewhere.length > 0 ? exam : null };
}

/**
 * "biology chapter 6" (2026-12-21): the book's chapter n of each subject the search found goes first,
 * where we know that book's numbering. A chapter the student also named stays in the list, so a wrong
 * number ("evolution chapter 5": Evolution is 6) shows both.
 */
function withChapterNumber<T extends { hits: ChapterHit[] }>(rows: readonly ChapterSearchRow[], found: T, n: number): T & { byNumber: ByNumber } {
  const subjects = new Map<string, ChapterHit>();
  for (const h of found.hits) {
    const key = `${h.examSlug}|${h.subjectName}`;
    if (!subjects.has(key)) subjects.set(key, h);
  }
  const numbered: ChapterHit[] = [];
  const unknownBooks: string[] = [];
  for (const h of subjects.values()) {
    if (!bookFor(h.examSlug, h.subjectName)) {
      unknownBooks.push(`${h.examName} ${h.subjectName}`);
      continue;
    }
    for (const { chapter } of chaptersAt(h.examSlug, h.subjectName, n)) {
      const r = rows.find((x) => x.examSlug === h.examSlug && x.subjectName === h.subjectName && x.chapterName === chapter);
      if (r) numbered.push({ ...r });
    }
  }
  const key = (h: ChapterHit) => `${h.examSlug}/${h.subjectSlug}/${h.chapterSlug}`;
  const first = new Set(numbered.map(key));
  const hits = [...numbered, ...found.hits.filter((h) => !first.has(key(h)))].slice(0, MAX_HITS);
  const ok = numbered.length > 0;
  return { ...found, hits, byNumber: { n, found: ok, unknownBooks: ok ? [] : unknownBooks } };
}

/**
 * The exams a name the student typed points at, for exam_strategy (2026-10-19).
 * An exam named exactly wins over a longer one holding the same words, so
 * "SSC CGL" is Tier I, not also Tier II; a class alone ("class 12") fits
 * several and returns them all, so V asks.
 */
export function examsNamed(rows: readonly ChapterSearchRow[], exam: string): { slug: string; name: string }[] {
  const examWords = words(exam);
  if (examWords.length === 0) return [];
  const found = new Map<string, string>();
  for (const r of rows) if (!found.has(r.examSlug) && matchesExam(r, examWords)) found.set(r.examSlug, r.examName);
  const all = [...found].map(([slug, name]) => ({ slug, name }));
  const exact = all.filter((e) => words(e.name).every((w) => examWords.includes(w)));
  return exact.length > 0 ? exact : all;
}

/**
 * Every query word lands in the name: a word equal to it or starting with it,
 * or (4+ letters) a name word it starts with, so "mathematics" finds "Maths".
 */
export function nameHasWords(name: string, query: string): boolean {
  const nameWords = words(name);
  const queryWords = words(query);
  return (
    queryWords.length > 0 &&
    queryWords.every((q) => hasWord(nameWords, q) || nameWords.some((w) => w.length >= 4 && q.startsWith(w)))
  );
}

export function chapterPath(row: ChapterSearchRow): string {
  const at = `${row.examSlug}/${row.subjectSlug}/${row.chapterSlug}`;
  return row.hasLanding === false ? `/go/chapter/${at}` : `/questions/${at}`;
}

function byNumberLine(b: ByNumber): string {
  if (b.found) return `Chapter ${b.n} in the book is listed first.`;
  if (b.unknownBooks.length > 0)
    return `We do not know the book's chapter numbers for ${b.unknownBooks.join(", ")}: list these chapter names and ask which one they mean. Do not guess which is chapter ${b.n}.`;
  return `The book has no chapter ${b.n}: list these chapter names and ask which one they mean.`;
}

/**
 * What the model reads back: a header per exam and subject, then one line per
 * chapter with its page to link. The model pays for every token it reads, so
 * the exam and subject are named once, not on each of up to 20 lines. Groups
 * keep the ranking: they appear in the order of their best chapter.
 */
export function formatChapterHits(
  hits: readonly ChapterHit[],
  opts: { missedExam?: string | null; closest?: boolean; byNumber?: ByNumber } = {}
): string {
  if (hits.length === 0) return "No chapter matched. Suggest /browse to search, or ask which exam they mean.";
  const groups = new Map<string, string[]>();
  for (const h of hits) {
    const header = `${h.examName} | ${h.subjectName}`;
    const lines = groups.get(header) ?? [];
    const count = `${h.questionCount} q${h.practiceOnly ? ", textbook practice" : ""}`;
    const has = h.matchedSubtopics?.length ? ` [has: ${h.matchedSubtopics.join(", ")}]` : "";
    const num = bookNumberOf(h.examSlug, h.subjectName, h.chapterName);
    const book = num ? `book: ${num.part ? `${num.part}, ` : ""}chapter ${num.n}; ` : "";
    const formula = formulaPathFor(h);
    lines.push(`- ${h.chapterName} (${book}${count}) ${chapterPath(h)}${formula ? ` formulas: ${formula}` : ""}${has}`);
    groups.set(header, lines);
  }
  const list = [...groups.entries()].flatMap(([header, lines]) => [header, ...lines]);
  if (opts.missedExam) list.unshift(`Nothing matched in ${opts.missedExam}. It is in these other exams:`);
  else if (opts.closest) list.unshift("No chapter has all those words. Closest matches:");
  const byNumber = opts.byNumber;
  if (byNumber) list.unshift(byNumberLine(byNumber));
  return list.join("\n");
}
