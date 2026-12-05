/**
 * The teacher chat's tools (TEACHER_SITE_SPEC.md Phase 3), run by V's tool
 * loop (lib/chat/anthropic askV):
 *   find_chapters    finds chapters by name and gives each a short C number;
 *   add_questions    asks for N questions from C-numbered chapters with filters,
 *                    and the SERVER picks them (core pickQuestions);
 *   remove_questions drops questions by their position in the paper.
 * The model never sees or passes a question id, so it cannot invent one. The
 * paper lives in this closure for one message; `result()` is what the route
 * sends back to the browser. Loaders are injected (server.ts), so this file
 * is tested without a database: tests/teacher-chat-tools.test.ts.
 */
import type { VTool } from "@/lib/chat/anthropic";
import { findChapters, nameHasWords, type ChapterHit, type ChapterSearchRow } from "@/lib/chat/chapterSearch";
import type { Difficulty } from "@/lib/questions/filters";
import {
  PAPER_LIMIT,
  applyRemove,
  describePaper,
  parseAddInput,
  parseRemoveInput,
  pickQuestions,
  summariseAdded,
  type AddInput,
  type Candidate,
  type PaperRow,
} from "./core";

export type LoadedRow = PaperRow & { snippet: string };

export type CandidateFilter = {
  chapterIds: string[];
  subtopicIds: string[];
  difficulties: Difficulty[];
  yearFrom: number | null;
  yearTo: number | null;
  kind: AddInput["kind"];
  format: AddInput["format"];
};

export type ChatLoaders = {
  loadChapters: () => Promise<ChapterSearchRow[]>;
  /** Subtopics of these chapters whose names match any of `names`. */
  resolveTopics: (chapterIds: string[], names: string[]) => Promise<{ id: string; name: string }[]>;
  loadCandidates: (filter: CandidateFilter) => Promise<Candidate[]>;
  /** The rows for these ids that the reader may see, in any order. */
  loadRows: (ids: string[]) => Promise<LoadedRow[]>;
};

export type ChatResult = {
  paper: string[];
  /** Questions added by this message, in paper order. */
  added: LoadedRow[];
  removed: number;
};

const MAX_TOPICS_SHOWN = 8;
/** A whole subject fits: NDA Mathematics has 31 chapters. */
const MAX_CHAPTERS_SHOWN = 40;

/** Long words cut short, so "trigonometry" also finds "Trigonometric Identities". */
function stemmed(query: string): string {
  return query
    .split(/\s+/)
    .map((w) => (w.length >= 7 ? w.slice(0, -2) : w))
    .join(" ");
}

/**
 * V's chapter search (lib/chat/chapterSearch, unchanged) plus two widenings a
 * teacher needs: the query with long words cut short, and every chapter of a
 * subject named whole (the search alone stops at 20).
 */
export function searchTeacherChapters(
  rows: readonly ChapterSearchRow[],
  query: string,
  exam: string | undefined
): { hits: ChapterHit[]; missedExam: string | null } {
  const first = findChapters(rows, { query, exam });
  const short = stemmed(query);
  const second = short !== query ? findChapters(rows, { query: short, exam }) : { hits: [], missedExam: null };
  const out = new Map<string, ChapterHit>();
  for (const h of [...first.hits, ...second.hits]) if (h.chapterId && !out.has(h.chapterId)) out.set(h.chapterId, h);
  const subjects = new Set(
    [...out.values()].filter((h) => nameHasWords(h.subjectName, query)).map((h) => `${h.examSlug}/${h.subjectSlug}`)
  );
  for (const r of rows) {
    if (r.chapterId && !out.has(r.chapterId) && subjects.has(`${r.examSlug}/${r.subjectSlug}`)) out.set(r.chapterId, r);
  }
  return {
    hits: [...out.values()].slice(0, MAX_CHAPTERS_SHOWN),
    missedExam: first.hits.length > 0 ? first.missedExam : second.missedExam ?? first.missedExam,
  };
}

function chapterLine(ref: string, row: ChapterSearchRow, matched: readonly string[] | undefined): string {
  const topics = (matched && matched.length > 0 ? matched : row.subtopicNames ?? []).slice(0, MAX_TOPICS_SHOWN);
  const topicPart = topics.length > 0 ? `; topics: ${topics.join(", ")}` : "";
  return `${ref}: ${row.examName}, ${row.subjectName}, ${row.chapterName} (${row.questionCount} questions${topicPart})`;
}

export async function buildTeacherChat(input: {
  paper: readonly string[];
  loaders: ChatLoaders;
  /** Makes the pick repeatable for one message (the message's row id). */
  seed: string;
}) {
  const { loaders } = input;
  const rows = new Map<string, LoadedRow>();
  for (const r of await loaders.loadRows([...input.paper])) rows.set(r.id, r);
  // A question the reader cannot load (gone, or not theirs to see) leaves the paper.
  let paper = input.paper.filter((id) => rows.has(id));
  const addedIds = new Set<string>();
  let removed = 0;
  const refs = new Map<string, ChapterSearchRow>();
  let chaptersCache: ChapterSearchRow[] | null = null;

  const paperText = () => describePaper(paper.map((id) => rows.get(id)!));

  // The model may send two changes in one step; they run one after the other,
  // so the second sees the first's questions and never picks them again.
  let queue: Promise<unknown> = Promise.resolve();
  const inTurn = <T>(fn: () => Promise<T>): Promise<T> => {
    const run = queue.then(fn);
    queue = run.catch(() => undefined);
    return run;
  };

  const findTool: VTool = {
    name: "find_chapters",
    logResult: true,
    description:
      "Find chapters in the question bank by name. Give the chapter, topic or subject in full words (query) and the exam if known (exam). Returns the matching chapters (a whole subject when the query is a subject name), each with a C number to pass to add_questions, its question count and its topics. C numbers last for this message only.",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Chapter, topic or subject in full words, e.g. 'trigonometry' or 'laws of motion'." },
        exam: { type: "string", description: "Exam name, e.g. 'NDA', 'JEE Mains', 'CBSE Class 10'." },
      },
      required: ["query"],
    },
    run: async (raw) => {
      const i = (raw ?? {}) as { query?: unknown; exam?: unknown };
      const query = typeof i.query === "string" ? i.query : "";
      const exam = typeof i.exam === "string" ? i.exam : undefined;
      chaptersCache ??= await loaders.loadChapters();
      const { hits, missedExam } = searchTeacherChapters(chaptersCache, query, exam);
      const usable = hits.filter((h) => h.chapterId);
      if (usable.length === 0) return `No chapter matched "${query}"${exam ? ` in ${exam}` : ""}. Try other words or the subject name.`;
      const lines = usable.map((h) => {
        const existing = [...refs.entries()].find(([, r]) => r.chapterId === h.chapterId)?.[0];
        const ref = existing ?? `C${refs.size + 1}`;
        refs.set(ref, h);
        return chapterLine(ref, h, h.matchedSubtopics);
      });
      const head = missedExam ? `Nothing matched in ${missedExam}; these are from other exams:` : "Chapters found:";
      return [head, ...lines].join("\n");
    },
  };

  const addTool: VTool = {
    name: "add_questions",
    logResult: true,
    description: `Add real past questions from the bank to the teacher's paper. The server picks them, spread across the chapters and years, never repeating one already in the paper. Give C numbers from find_chapters. Call it once per difficulty split (e.g. 5 hard, then 15 easy or moderate). At most 50 per call; a paper holds ${PAPER_LIMIT}.`,
    input_schema: {
      type: "object",
      properties: {
        chapters: { type: "array", items: { type: "string" }, description: "C numbers from find_chapters, e.g. ['C1','C3']." },
        count: { type: "integer", description: "How many questions to add (1-50)." },
        topics: { type: "array", items: { type: "string" }, description: "Only these topics within the chapters, by the names find_chapters listed." },
        difficulty: { type: "array", items: { type: "string", enum: ["easy", "moderate", "hard"] }, description: "Leave out for any difficulty." },
        year_from: { type: "integer", description: "Earliest exam year, e.g. 2018." },
        year_to: { type: "integer", description: "Latest exam year." },
        kind: {
          type: "string",
          enum: ["pyq", "practice", "all"],
          description: "pyq = past-year questions (the default); practice = the practice bank; all = both.",
        },
        format: {
          type: "string",
          enum: ["all", "mcq", "subjective", "numeric", "msq"],
          description: "Question type; leave out for any.",
        },
      },
      required: ["chapters", "count"],
    },
    run: (raw) => inTurn(async () => {
      const parsed = parseAddInput(raw, { refs: new Set(refs.keys()), room: PAPER_LIMIT - paper.length });
      if (!parsed.ok) return parsed.message;
      const a = parsed.value;
      const chapterRows = a.chapters.map((ref) => refs.get(ref)!);
      const chapterIds = chapterRows.map((r) => r.chapterId!);
      let subtopicIds: string[] = [];
      if (a.topics.length > 0) {
        const found = await loaders.resolveTopics(chapterIds, a.topics);
        if (found.length === 0) {
          const known = chapterRows.flatMap((r) => r.subtopicNames ?? []);
          return `No topic called ${a.topics.join(", ")} in those chapters. Their topics are: ${known.join(", ") || "none listed"}.`;
        }
        subtopicIds = found.map((t) => t.id);
      }
      const pool = await loaders.loadCandidates({
        chapterIds,
        subtopicIds,
        difficulties: a.difficulties,
        yearFrom: a.yearFrom,
        yearTo: a.yearTo,
        kind: a.kind,
        format: a.format,
      });
      const picked = pickQuestions(pool, a.count, { exclude: new Set(paper), seed: `${input.seed}:${addedIds.size}:${paper.length}` });
      const loaded = new Map((await loaders.loadRows(picked)).map((r) => [r.id, r]));
      const landed = picked.filter((id) => loaded.has(id));
      for (const id of landed) {
        rows.set(id, loaded.get(id)!);
        addedIds.add(id);
      }
      paper = [...paper, ...landed];
      return summariseAdded(
        landed.map((id) => rows.get(id)!),
        { asked: a.count, paperSize: paper.length }
      );
    }),
  };

  const removeTool: VTool = {
    name: "remove_questions",
    logResult: true,
    description:
      "Remove questions from the paper by their numbers in the paper list (1 = first), or all of them with all=true. Returns the paper as it now stands.",
    input_schema: {
      type: "object",
      properties: {
        positions: { type: "array", items: { type: "integer" }, description: "Question numbers in the paper, e.g. [2, 5]." },
        all: { type: "boolean", description: "true to empty the paper." },
      },
    },
    run: (raw) => inTurn(async () => {
      const parsed = parseRemoveInput(raw, paper.length);
      if (!parsed.ok) return parsed.message;
      const before = paper.length;
      const next = applyRemove(paper, parsed.value);
      const gone = new Set(paper.filter((id) => !next.includes(id)));
      for (const id of gone) addedIds.delete(id);
      paper = next;
      removed += before - paper.length;
      return `Removed ${before - paper.length}. ${paperText()}`;
    }),
  };

  return {
    tools: [findTool, addTool, removeTool] as VTool[],
    /** The paper as the model first reads it. */
    paperText: paperText(),
    result(): ChatResult {
      return {
        paper: [...paper],
        added: paper.filter((id) => addedIds.has(id)).map((id) => rows.get(id)!),
        removed,
      };
    },
  };
}
