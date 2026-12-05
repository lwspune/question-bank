/**
 * The teacher chat's pure core (TEACHER_SITE_SPEC.md Phase 3). The chat only
 * PICKS real questions: the model asks for "N questions from these chapters"
 * and `pickQuestions` chooses them from rows the database returned, so the
 * model never names an id it could invent. Everything here is pure; the
 * database reads are in server.ts. Spec: tests/teacher-chat-core.test.ts.
 */
import type { Difficulty, QuestionFormat } from "@/lib/questions/filters";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const PAPER_LIMIT = 200;
export const MESSAGE_LIMIT = 1000;
/** At most this many questions in one add, so one message cannot fill a paper by mistake. */
export const ADD_LIMIT = 50;

export type ChatRequest = {
  message: string;
  conversationId: string;
  paperIds: string[];
  examId: string | null;
};

export type Parsed<T> = { ok: true; value: T } | { ok: false; message: string };

export function isUuid(v: unknown): v is string {
  return typeof v === "string" && UUID_RE.test(v);
}

export function parseChatRequest(raw: unknown): Parsed<ChatRequest> {
  const r = (raw ?? {}) as Record<string, unknown>;
  const message = typeof r.message === "string" ? r.message.trim() : "";
  if (!message) return { ok: false, message: "Type what you need." };
  if (message.length > MESSAGE_LIMIT) return { ok: false, message: `Keep a message under ${MESSAGE_LIMIT} characters.` };
  if (!isUuid(r.conversationId)) return { ok: false, message: "Invalid request." };
  const list = Array.isArray(r.paperIds) ? r.paperIds : [];
  if (list.length > PAPER_LIMIT) return { ok: false, message: `A paper holds at most ${PAPER_LIMIT} questions.` };
  const paperIds = [...new Set(list.filter(isUuid))];
  return {
    ok: true,
    value: { message, conversationId: r.conversationId, paperIds, examId: isUuid(r.examId) ? r.examId : null },
  };
}

export type Candidate = { id: string; chapterId: string; year: number | null; difficulty: Difficulty };

/** A small seeded random generator (mulberry32 over a string hash): the same seed gives the same pick. */
function rng(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Take from each list in turn until all are empty. */
function roundRobin<T>(lists: T[][]): T[] {
  const out: T[] = [];
  const queues = lists.map((l) => [...l]);
  while (queues.some((q) => q.length > 0)) {
    for (const q of queues) {
      const next = q.shift();
      if (next !== undefined) out.push(next);
    }
  }
  return out;
}

function groupBy<T>(items: readonly T[], key: (t: T) => string): T[][] {
  const groups = new Map<string, T[]>();
  for (const it of items) {
    const k = key(it);
    const g = groups.get(k);
    if (g) g.push(it);
    else groups.set(k, [it]);
  }
  return [...groups.values()];
}

/**
 * Choose `count` questions: evenly across chapters, and within a chapter
 * across years before any year repeats. Questions in `exclude` (already in
 * the paper) are never picked. Fewer come back when fewer match.
 */
export function pickQuestions(
  pool: readonly Candidate[],
  count: number,
  opts: { exclude: ReadonlySet<string>; seed: string }
): string[] {
  const rand = rng(opts.seed);
  const fresh = shuffle(
    pool.filter((c) => !opts.exclude.has(c.id)),
    rand
  );
  const seen = new Set<string>();
  const unique = fresh.filter((c) => (seen.has(c.id) ? false : (seen.add(c.id), true)));
  const perChapter = groupBy(unique, (c) => c.chapterId).map((chapter) =>
    roundRobin(groupBy(chapter, (c) => String(c.year ?? "none")))
  );
  return roundRobin(perChapter)
    .slice(0, Math.max(0, count))
    .map((c) => c.id);
}

export type AddInput = {
  chapters: string[];
  topics: string[];
  count: number;
  difficulties: Difficulty[];
  yearFrom: number | null;
  yearTo: number | null;
  kind: "pyq" | "practice" | "all";
  format: QuestionFormat | "all";
};

const DIFFICULTY: Record<string, Difficulty> = { easy: "EASY", moderate: "MODERATE", medium: "MODERATE", hard: "HARD" };
const FORMATS = new Set(["all", "mcq", "subjective", "numeric", "msq"]);

function year(v: unknown): number | null {
  return typeof v === "number" && Number.isInteger(v) && v >= 1950 && v <= 2100 ? v : null;
}

export function parseAddInput(raw: unknown, ctx: { refs: ReadonlySet<string>; room: number }): Parsed<AddInput> {
  const r = (raw ?? {}) as Record<string, unknown>;
  if (ctx.room <= 0) {
    return { ok: false, message: `The paper already has ${PAPER_LIMIT} questions, the most it can hold. Remove some first.` };
  }
  const chapters = [
    ...new Set(
      (Array.isArray(r.chapters) ? r.chapters : [])
        .filter((c): c is string => typeof c === "string")
        .map((c) => c.trim().toUpperCase())
        .filter((c) => ctx.refs.has(c))
    ),
  ];
  if (chapters.length === 0) {
    return {
      ok: false,
      message: "None of those chapters came from find_chapters in this conversation. Call find_chapters first and use its C numbers.",
    };
  }
  const topics = (Array.isArray(r.topics) ? r.topics : [])
    .filter((t): t is string => typeof t === "string")
    .map((t) => t.trim().slice(0, 80))
    .filter(Boolean)
    .slice(0, 10);
  const asked = typeof r.count === "number" && Number.isFinite(r.count) ? Math.floor(r.count) : 10;
  const count = Math.max(1, Math.min(asked, ADD_LIMIT, ctx.room));
  const difficulties = [
    ...new Set(
      (Array.isArray(r.difficulty) ? r.difficulty : [])
        .map((d) => (typeof d === "string" ? DIFFICULTY[d.trim().toLowerCase()] : undefined))
        .filter((d): d is Difficulty => Boolean(d))
    ),
  ];
  let yearFrom = year(r.year_from);
  let yearTo = year(r.year_to);
  if (yearFrom !== null && yearTo !== null && yearFrom > yearTo) [yearFrom, yearTo] = [yearTo, yearFrom];
  const kind = r.kind === "practice" || r.kind === "all" ? r.kind : "pyq";
  const format = typeof r.format === "string" && FORMATS.has(r.format) ? (r.format as AddInput["format"]) : "all";
  return { ok: true, value: { chapters, topics, count, difficulties, yearFrom, yearTo, kind, format } };
}

export type RemoveInput = { all: boolean; positions: number[] };

export function parseRemoveInput(raw: unknown, paperLength: number): Parsed<RemoveInput> {
  const r = (raw ?? {}) as Record<string, unknown>;
  if (r.all === true) return { ok: true, value: { all: true, positions: [] } };
  const positions = [
    ...new Set(
      (Array.isArray(r.positions) ? r.positions : []).filter(
        (p): p is number => typeof p === "number" && Number.isInteger(p) && p >= 1 && p <= paperLength
      )
    ),
  ].sort((a, b) => a - b);
  if (positions.length === 0) {
    return { ok: false, message: `No question at those positions. The paper has ${paperLength} questions, numbered from 1.` };
  }
  return { ok: true, value: { all: false, positions } };
}

export function applyRemove(paper: readonly string[], input: RemoveInput): string[] {
  if (input.all) return [];
  const drop = new Set(input.positions);
  return paper.filter((_, i) => !drop.has(i + 1));
}

export type PaperRow = { id: string; chapter: string; year: number | null; difficulty: Difficulty };

function lineOf(r: PaperRow): string {
  return [r.chapter, r.year ? String(r.year) : null, r.difficulty.toLowerCase()].filter(Boolean).join(", ");
}

/** The paper as the model reads it: numbered, so "question 4" means something. */
export function describePaper(rows: readonly PaperRow[]): string {
  if (rows.length === 0) return "The paper is empty.";
  return [`The paper now has ${rows.length} question${rows.length === 1 ? "" : "s"}:`, ...rows.map((r, i) => `${i + 1}. ${lineOf(r)}`)].join(
    "\n"
  );
}

/** What one add did, for the model to tell the teacher. */
export function summariseAdded(rows: readonly PaperRow[], ctx: { asked: number; paperSize: number }): string {
  const size = `The paper now has ${ctx.paperSize} question${ctx.paperSize === 1 ? "" : "s"}.`;
  if (rows.length === 0) return `No questions matched those filters. ${size}`;
  const byChapter = new Map<string, number>();
  for (const r of rows) byChapter.set(r.chapter, (byChapter.get(r.chapter) ?? 0) + 1);
  const chapters = [...byChapter.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, n]) => `${name} ${n}`)
    .join(", ");
  const years = rows.map((r) => r.year).filter((y): y is number => y !== null);
  const lo = Math.min(...years);
  const hi = Math.max(...years);
  const yearPart = years.length === 0 ? "" : lo === hi ? ` Year ${lo}.` : ` Years ${lo}-${hi}.`;
  const diff = (["HARD", "MODERATE", "EASY"] as const)
    .map((d) => [d, rows.filter((r) => r.difficulty === d).length] as const)
    .filter(([, n]) => n > 0)
    .map(([d, n]) => `${n} ${d.toLowerCase()}`)
    .join(", ");
  const head =
    rows.length < ctx.asked
      ? `Added ${rows.length} of the ${ctx.asked} asked for (only ${rows.length} matched)`
      : `Added ${rows.length}`;
  return `${head}: ${chapters}.${yearPart} ${diff}. ${size}`;
}

const SNIPPET_CHARS = 140;
// Inline and display math, in the bank's delimiters.
const MATH_ZONE = /\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g;

/**
 * A question's opening for the chat's "added" list: on one line, a table's
 * pipes as spaces, math kept (the list renders it), and cut at a word or
 * before a formula, never inside one.
 */
export function snippetOf(text: string): string {
  const flat = text
    .replace(/^\s*\|?\s*:?-{3,}.*$/gm, " ")
    .replace(/\*\*|__/g, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (flat.length <= SNIPPET_CHARS) return flat;
  // Pieces: plain words and whole formulas, so a cut can only fall between them.
  const pieces: string[] = [];
  let last = 0;
  for (const m of flat.matchAll(MATH_ZONE)) {
    if (m.index! > last) pieces.push(...flat.slice(last, m.index).split(/(?<= )/));
    pieces.push(m[0]);
    last = m.index! + m[0].length;
  }
  if (last < flat.length) pieces.push(...flat.slice(last).split(/(?<= )/));
  let out = "";
  for (const p of pieces) {
    if ((out + p).trimEnd().length > SNIPPET_CHARS) break;
    out += p;
  }
  // A question opening on one long formula: show its start as plain text rather than half a formula.
  const fallback = flat.slice(0, SNIPPET_CHARS).replace(/\\[()[\]]|\$/g, "").trim();
  return `${out.trim() || fallback}…`;
}
