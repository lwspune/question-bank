/**
 * V's find_paper tool (owner, 2026-12-07). In 60 days 19 messages asked V for a
 * whole paper ("HSC 2026 maths paper", "UP board class 10 2026 set 1", "give
 * paper 2026 March") and V linked that paper zero times: it said "look on
 * /question-papers", and once "I couldn't find a 2026 Maths paper" while four
 * were live. This searches every published board paper and every whole
 * past-paper mock and hands V each paper's own page to link.
 *
 * The link still leaves the chat: a whole paper does not fit in the chat panel.
 * Words are compared the way find_chapters compares them (chapterSearch.ts).
 *
 * Pure. Spec: tests/chat-paper-search.test.ts. Reads: paperSearchServer.ts.
 */
import type { VTool } from "./anthropic";
import { hasSearchWord, searchWords } from "./chapterSearch";
import { slugify } from "@/lib/slug";

/** Papers named in one answer; the rest are counted, so V can ask which year. */
export const MAX_PAPER_HITS = 8;

/** A registry exam, for its page address and the name students know it by. */
export type PaperExamInfo = { slug: string; displayName: string };

/** One published board paper (one set of a CBSE group), as the paper list carries it. */
export type BoardPaperRow = {
  examName: string;
  subjectName: string;
  year: number;
  groupSlug: string;
  sitting: string | null;
  setNumber: number | null;
  paperCode: string | null;
};

/** One published mock, as the slim mock list carries it. */
export type MockPaperRow = {
  examName: string;
  slug: string;
  title: string;
  pyqYear: number | null;
  pyqMonth: string | null;
  scope: string;
  source: string;
};

/** One page a student can open: a board paper (with answers) or a past paper as a timed mock. */
export type PaperEntry = {
  kind: "board" | "mock";
  /** The exam as students know it (the registry's display name). */
  examName: string;
  /** The exam's words to match: its name, slug and display name. */
  examText: string;
  /** A board paper's subject; a mock carries its subject in its title. */
  subjectName: string | null;
  /** The words a subject is matched against. */
  subjectText: string;
  title: string;
  year: number;
  /** "February", "June" for a board sitting; "Apr" for a mock. */
  sitting: string | null;
  /** A CBSE group's set numbers (tabs on one page); empty where the board prints none. */
  sets: number[];
  path: string;
};

export type PaperQuery = { exam?: string; subject?: string; year?: number; month?: string; set?: number };

export type PaperSearchResult =
  | { kind: "found"; papers: PaperEntry[]; more: number; note: string | null }
  | { kind: "needExam" }
  | { kind: "noExam"; asked: string; exams: string[] }
  | { kind: "askExam"; exams: string[] }
  | { kind: "noSubject"; examName: string; asked: string; subjects: string[] };

// Words about the paper rather than which exam or subject, dropped so they cannot fail a match.
const EXAM_FILLER = new Set(["board", "std", "standard", "exam", "exams", "paper", "papers", "pyq", "pyqs", "question", "questions", "the", "of"]);
const SUBJECT_FILLER = new Set([
  "paper", "papers", "question", "questions", "pyq", "pyqs", "previous", "year", "years", "board", "part", "subject", "and", "the", "of",
]);
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function monthIndex(s: string | null | undefined): number {
  return s ? MONTHS.indexOf(s.trim().slice(0, 3).toLowerCase()) : -1;
}

function capitalise(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s;
}

/** A dash in a stored title is shown to the student: a comma reads the same. */
function plainTitle(title: string): string {
  return title.replace(/\s+[—–]\s+/g, ", ").replace(/\s{2,}/g, " ").trim();
}

function examTextOf(examName: string, info: PaperExamInfo): string {
  return `${examName} ${info.slug} ${info.displayName}`;
}

/**
 * One entry per paper PAGE: a CBSE group's sets are tabs on one page, so they
 * are one entry with its set numbers. A paper whose exam is not in the registry
 * has no page and is left out.
 */
export function boardPaperEntries(rows: readonly BoardPaperRow[], examOf: (examName: string) => PaperExamInfo | null): PaperEntry[] {
  const groups = new Map<string, { row: BoardPaperRow; info: PaperExamInfo; sets: number[] }>();
  for (const r of rows) {
    const info = examOf(r.examName);
    if (!info) continue;
    const key = `${r.examName}|${r.subjectName}|${r.groupSlug}`;
    const g = groups.get(key) ?? { row: r, info, sets: [] };
    if (r.setNumber !== null && !g.sets.includes(r.setNumber)) g.sets.push(r.setNumber);
    groups.set(key, g);
  }
  return [...groups.values()].map(({ row, info, sets }) => {
    sets.sort((a, b) => a - b);
    const head = `${info.displayName} ${row.subjectName}`;
    let title: string;
    if (sets.length > 0 && row.paperCode) title = `${head} ${row.year} (${row.paperCode.split("/").slice(0, -1).join("/")})`;
    else if (row.sitting) title = `${head}, ${row.sitting} ${row.year}`;
    else title = row.paperCode ? `${head} ${row.year} (${row.paperCode.replace(/[()]/g, "").trim()})` : `${head} ${row.year}`;
    return {
      kind: "board" as const,
      examName: info.displayName,
      examText: examTextOf(row.examName, info),
      subjectName: row.subjectName,
      subjectText: row.subjectName,
      title,
      year: row.year,
      sitting: row.sitting,
      sets,
      path: `/question-papers/${info.slug}/${slugify(row.subjectName)}/${row.groupSlug}`,
    };
  });
}

/** Whole past papers only: a chapter test, a practice paper or an undated mock is not a paper anyone sat. */
export function mockPaperEntries(rows: readonly MockPaperRow[], examOf: (examName: string) => PaperExamInfo | null): PaperEntry[] {
  const out: PaperEntry[] = [];
  for (const r of rows) {
    if (r.scope !== "full" || r.source !== "pyq" || r.pyqYear === null) continue;
    const info = examOf(r.examName);
    if (!info) continue;
    const title = plainTitle(r.title);
    out.push({
      kind: "mock",
      examName: info.displayName,
      examText: examTextOf(r.examName, info),
      subjectName: null,
      subjectText: `${title} ${r.slug}`,
      title,
      year: r.pyqYear,
      sitting: r.pyqMonth,
      sets: [],
      path: `/mock/${r.slug}`,
    });
  }
  return out;
}

function examWordsOf(exam: string): string[] {
  return searchWords(exam).filter((w) => !EXAM_FILLER.has(w));
}

function subjectWordsOf(subject: string): string[] {
  return searchWords(subject).filter((w) => !SUBJECT_FILLER.has(w) && !/^\d{4}$/.test(w));
}

const hasAll = (text: string, query: readonly string[]) => {
  const t = searchWords(text);
  return query.every((q) => hasSearchWord(t, q));
};

/** An exam named in full wins over a longer one with the same words ("SSC CGL" is not also its Tier II). */
function poolForExam(entries: readonly PaperEntry[], examWords: readonly string[]): PaperEntry[] {
  const matched = entries.filter((e) => hasAll(e.examText, examWords));
  const exact = matched.filter((e) => searchWords(e.examName).every((w) => examWords.includes(w)));
  return exact.length > 0 ? exact : matched;
}

const distinct = (xs: readonly string[]) => [...new Set(xs)];

function newestFirst(a: PaperEntry, b: PaperEntry): number {
  return b.year - a.year || monthIndex(b.sitting) - monthIndex(a.sitting);
}

/** "June 2026"; "2024 (55/2)" for a group with no sitting; "2026" otherwise. */
function sittingLabel(e: PaperEntry): string {
  if (e.sitting) return `${capitalise(e.sitting)} ${e.year}`;
  const code = /\(([^)]+)\)$/.exec(e.title)?.[1];
  return code ? `${e.year} (${code})` : String(e.year);
}

export function findPapers(entries: readonly PaperEntry[], q: PaperQuery, pageExam: string | null = null): PaperSearchResult {
  const examAsked = q.exam?.trim() || pageExam?.trim() || "";
  const examWords = examWordsOf(examAsked);
  if (examWords.length === 0) return { kind: "needExam" };
  let pool = poolForExam(entries, examWords);
  if (pool.length === 0) return { kind: "noExam", asked: examAsked, exams: distinct(entries.map((e) => e.examName)) };

  const subjectAsked = q.subject?.trim() ?? "";
  const subjectWords = subjectWordsOf(subjectAsked);
  if (subjectWords.length > 0) {
    const bySubject = pool.filter((e) => hasAll(e.subjectText, subjectWords));
    if (bySubject.length === 0) {
      const exams = distinct(pool.map((e) => e.examName));
      if (exams.length > 1) return { kind: "askExam", exams };
      return { kind: "noSubject", examName: exams[0], asked: subjectAsked, subjects: distinct(pool.flatMap((e) => (e.subjectName ? [e.subjectName] : []))) };
    }
    pool = bySubject;
  }

  const notes: string[] = [];
  if (q.year !== undefined) {
    const inYear = pool.filter((e) => e.year === q.year);
    if (inYear.length > 0) pool = inYear;
    else {
      const exams = distinct(pool.map((e) => e.examName));
      if (exams.length > 1) return { kind: "askExam", exams };
      // The nearest year's papers, both when two are equally near, so V can link one at once.
      const asked = q.year;
      const gap = Math.min(...pool.map((e) => Math.abs(e.year - asked)));
      const all = distinct([...pool].sort(newestFirst).map(sittingLabel));
      pool = pool.filter((e) => Math.abs(e.year - asked) === gap);
      notes.push(`There is no ${asked} paper; these are from the nearest year. Papers there are: ${all.join(", ")}.`);
    }
  }

  const month = monthIndex(q.month);
  if (month >= 0) {
    const inMonth = pool.filter((e) => monthIndex(e.sitting) === month);
    if (inMonth.length > 0) pool = inMonth;
    else {
      const name = capitalise(q.month?.trim() ?? "");
      notes.push(`There is no ${name} sitting${q.year ? ` in ${q.year}` : ""}; these are the papers there are.`);
    }
  }

  if (q.set !== undefined) {
    if (pool.some((e) => e.sets.length > 0)) {
      const withSet = pool.filter((e) => e.sets.includes(q.set as number));
      if (withSet.length > 0) pool = withSet;
      else notes.push(`No paper here has set ${q.set}; each line names its own sets.`);
    } else {
      notes.push("This board prints no set numbers: its papers differ by paper code, so ask which one if it matters.");
    }
  }

  const exams = distinct(pool.map((e) => e.examName));
  if (exams.length > 1) return { kind: "askExam", exams };
  const sorted = [...pool].sort(newestFirst);
  return {
    kind: "found",
    papers: sorted.slice(0, MAX_PAPER_HITS),
    more: Math.max(0, sorted.length - MAX_PAPER_HITS),
    note: notes.length > 0 ? notes.join(" ") : null,
  };
}

function paperLine(e: PaperEntry): string {
  const what = e.kind === "board" ? "the paper with answers" : "a timed test of the paper";
  const sets = e.sets.length > 1 ? `, sets ${e.sets.join(", ")} as tabs` : "";
  return `- ${e.title}: ${e.path} (${what}${sets})`;
}

/** What the model reads back. */
export function formatPaperResult(r: PaperSearchResult): string {
  switch (r.kind) {
    case "found":
      return [
        "Past papers found, newest first. Link the one the student asked for (or list them if they asked for several), using its path:",
        ...r.papers.map(paperLine),
        ...(r.more > 0 ? [`${r.more} more not listed: ask which subject, year or sitting they want.`] : []),
        ...(r.note ? [`Note: ${r.note}`] : []),
      ].join("\n");
    case "needExam":
      return "No exam given and the page has none. Ask which exam (and class or board) the paper is for.";
    case "noExam":
      return (
        `No exam with past papers matched "${r.asked}". Exams with papers: ${r.exams.join(", ")}. ` +
        "If they meant one of these, call find_paper again with it. If theirs is not there, say we do not have its papers yet and call send_feedback."
      );
    case "askExam":
      return `Papers like that are in several exams: ${r.exams.join(", ")}. Ask which one they mean.`;
    case "noSubject":
      return (
        `${r.examName} has past papers for: ${r.subjects.length > 0 ? r.subjects.join(", ") : "its whole papers only"}. None matched "${r.asked}". ` +
        "If they meant one of these, call find_paper again with it. If not, say we do not have that subject's papers and call send_feedback."
      );
  }
}

export type FindPaperDeps = {
  loadPapers: () => Promise<readonly PaperEntry[]>;
  /** The exam of the page the student is on, for "this paper's other years". */
  pageExam: string | null;
  /** Paths V may link in its reply. */
  onPaths: (paths: string[]) => void;
};

function intIn(v: unknown, lo: number, hi: number): number | undefined {
  const n = typeof v === "number" ? v : typeof v === "string" && /^\s*\d+\s*$/.test(v) ? Number(v) : NaN;
  return Number.isInteger(n) && n >= lo && n <= hi ? n : undefined;
}

const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

export function findPaperTool(d: FindPaperDeps): VTool {
  return {
    name: "find_paper",
    logResult: true,
    description:
      "Find a whole past paper's page: a board paper (with answers) or an exam's past paper (a timed test). Use when the student asks for " +
      "a question paper of a year, month, sitting or set ('HSC 2026 maths paper', 'UP board class 10 2026 set 1', 'NDA 2023 paper', " +
      "'SSC 10th science 1 March 2026 paper'). Give the exam, the subject in full English words, and the year, month and set only when they said them. " +
      "When they name no exam, give the exam on their profile (or leave exam out to use the page's); ask only when several exams fit. Call it before asking which subject: left out, it lists what that year or sitting has. " +
      "Returns each paper's page to link.",
    input_schema: {
      type: "object",
      properties: {
        exam: { type: "string", description: "The exam or board and class, e.g. 'MH HSC 12', 'CBSE Class 10', 'UP Board Class 10', 'NDA'." },
        subject: { type: "string", description: "The subject in full English words, e.g. 'mathematics', 'science and technology 1', 'geography'." },
        year: { type: "integer", description: "The year of the paper, e.g. 2026." },
        month: { type: "string", description: "The month or sitting they named, e.g. 'March', 'June'." },
        set: { type: "integer", description: "The set number they named, e.g. 1." },
      },
    },
    run: async (input) => {
      const i = (input ?? {}) as Record<string, unknown>;
      const query: PaperQuery = {
        exam: text(i.exam),
        subject: text(i.subject),
        year: intIn(i.year, 1990, 2100),
        month: text(i.month),
        set: intIn(i.set, 1, 99),
      };
      let entries: readonly PaperEntry[];
      try {
        entries = await d.loadPapers();
      } catch (err) {
        console.error("V: find_paper list unavailable", err);
        return "The paper list could not be read just now. Say so, and point to /question-papers for board papers or /mock for exam papers.";
      }
      const result = findPapers(entries, query, d.pageExam);
      if (result.kind === "found") d.onPaths(result.papers.map((p) => p.path));
      return formatPaperResult(result);
    },
  };
}
