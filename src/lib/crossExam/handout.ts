/**
 * The student handout "<chapter>: the book questions NDA has asked": one board
 * chapter, every book question with a settled exam twin (migration 0220), and
 * the entrance papers that asked it. The format is the owner's edit of
 * 2026-12-03; the Word layout is scripts/cross-exam/handout.ts, this is the
 * pure model so order, labels and counts are pinned by
 * tests/cross-exam-handout.test.ts.
 */
import type { TwinKind } from "./summary";

export type HandoutBoardQuestion = {
  id: string;
  question_number: string;
  /** Book SECTION number (migration 0043): orders sections, not questions. */
  section_seq: number | null;
  subtopic: string;
  context: string | null;
  text: string;
};
export type HandoutTarget = {
  id: string;
  pyq_year: number;
  pyq_note: string;
  question_number: string;
  exam: string;
  subject: string;
};
export type HandoutTwin = { source: string; target: string; kind: TwinKind };

export type HandoutPaper = { kind: TwinKind; label: string; strong: boolean; paper: string };
export type HandoutRow = { id: string; label: string; statement: string; papers: HandoutPaper[] };
export type HandoutSection = { subtopic: string; total: number; rows: HandoutRow[] };
export type HandoutModel = {
  exam: string;
  subjects: string[];
  years: { first: number; last: number };
  counts: { total: number; matched: number; strong: number };
  sections: HandoutSection[];
};

const KIND_LABEL: Record<TwinKind, string> = { exact: "Exact", numbers: "New numbers", similar: "Same method" };
const KIND_RANK: Record<TwinKind, number> = { exact: 0, numbers: 1, similar: 2 };
const ROMAN: Record<string, number> = { i: 1, v: 5, x: 10, l: 50 };

export function romanToInt(s: string): number {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const v = ROMAN[s[i]] ?? 0;
    const next = ROMAN[s[i + 1]] ?? 0;
    n += v < next ? -v : v;
  }
  return n;
}

/** "3.1 SolvedEx.6" -> "Sec 3.1, Solved Example 6"; "Misc I Q8" -> "Miscellaneous Exercise 3 (I), Q8". */
export function bookLabel(questionNumber: string, chapterNo: string): string {
  let m = questionNumber.match(/^(\d+(?:\.\d+)*) SolvedEx\.(.+)$/);
  if (m) return `Sec ${m[1]}, Solved Example ${m[2]}`;
  m = questionNumber.match(/^Ex (\d+(?:\.\d+)*) Q(.+)$/);
  if (m) return `Exercise ${m[1]}, Q${m[2]}`;
  m = questionNumber.match(/^Misc (I{1,3}) Q(.+)$/);
  if (m) return `Miscellaneous Exercise ${chapterNo} (${m[1]}), Q${m[2]}`;
  return questionNumber;
}

function numberKey(questionNumber: string): number[] {
  const nums = [...questionNumber.matchAll(/(?:Q|SolvedEx\.)(\d+)/g)].map((m) => Number(m[1]));
  const sub = questionNumber.match(/\(([ivxl]+)\)$/);
  return [...nums, sub ? romanToInt(sub[1]) : 0];
}

/** Book order: section, then question number, then roman sub-part. No section sorts last. */
export function compareBookOrder(
  a: Pick<HandoutBoardQuestion, "section_seq" | "question_number">,
  b: Pick<HandoutBoardQuestion, "section_seq" | "question_number">
): number {
  const s = (a.section_seq ?? Number.MAX_SAFE_INTEGER) - (b.section_seq ?? Number.MAX_SAFE_INTEGER);
  if (s) return s;
  const ka = numberKey(a.question_number);
  const kb = numberKey(b.question_number);
  for (let i = 0; i < Math.max(ka.length, kb.length); i++) {
    const d = (ka[i] ?? 0) - (kb[i] ?? 0);
    if (d) return d;
  }
  return a.question_number.localeCompare(b.question_number);
}

/** "Maharashtra State Board Class 11" -> "Maharashtra State Board, Class 11". */
export function boardLabel(examName: string): string {
  return examName.replace(/\s+Class\s+(\d+)$/, ", Class $1");
}

/** "Trigonometry - II" -> "trigonometry", for "a large part of NDA <topic>". */
export function topicWord(chapterName: string): string {
  return chapterName.replace(/\s*-\s*[IVX]+$/, "").toLowerCase();
}

/** Visible text carries no em dashes (owner, 2026-10-05). */
const noDash = (s: string) => s.replace(/\s*—\s*/g, ": ");

/**
 * A sub-part printed under its prompt: "<prompt>: <sub-part>". A prompt that
 * ends in a question keeps its "?" and is followed by a space; any trailing
 * ":", "," or "." is replaced by the one colon (prompts print "as," and
 * "that,:" before their sub-parts).
 */
function statementOf(q: HandoutBoardQuestion): string {
  const ctx = q.context?.trim().replace(/[\s:.,]+$/, "");
  if (!ctx) return q.text;
  return ctx.endsWith("?") ? `${ctx} ${q.text}` : `${ctx}: ${q.text}`;
}

export function buildHandoutModel(input: {
  board: HandoutBoardQuestion[];
  twins: HandoutTwin[];
  targets: HandoutTarget[];
  chapterNo: string;
}): HandoutModel {
  const { board, twins, targets, chapterNo } = input;
  if (!twins.length) throw new Error("no settled exam twins for this chapter: run the twin review first");
  const byId = new Map(targets.map((t) => [t.id, t]));
  const used = [...new Set(twins.map((t) => t.target))].map((id) => {
    const t = byId.get(id);
    if (!t) throw new Error(`twin target ${id} not loaded`);
    return t;
  });
  const exams = [...new Set(used.map((t) => t.exam))];
  if (exams.length !== 1) throw new Error(`twins point at several exams (${exams.join(", ")}): the handout names one`);

  const bySource = new Map<string, HandoutTwin[]>();
  for (const t of twins) bySource.set(t.source, [...(bySource.get(t.source) ?? []), t]);
  const paperOrder = (a: HandoutTarget, b: HandoutTarget) =>
    a.pyq_year - b.pyq_year || a.pyq_note.localeCompare(b.pyq_note) || Number(a.question_number) - Number(b.question_number);

  const ordered = [...board].sort(compareBookOrder);
  const subtopics: string[] = [];
  for (const q of ordered) if (!subtopics.includes(q.subtopic)) subtopics.push(q.subtopic);

  const matched = ordered.filter((q) => bySource.has(q.id));
  const strong = matched.filter((q) => bySource.get(q.id)!.some((t) => t.kind !== "similar"));

  const sections: HandoutSection[] = subtopics
    .map((sub) => ({
      subtopic: noDash(sub),
      total: board.filter((q) => q.subtopic === sub).length,
      rows: matched
        .filter((q) => q.subtopic === sub)
        .map((q) => ({
          id: q.id,
          label: bookLabel(q.question_number, chapterNo),
          statement: statementOf(q),
          papers: [...bySource.get(q.id)!]
            .sort((x, y) => KIND_RANK[x.kind] - KIND_RANK[y.kind] || paperOrder(byId.get(x.target)!, byId.get(y.target)!))
            .map((t) => {
              const p = byId.get(t.target)!;
              return { kind: t.kind, label: KIND_LABEL[t.kind], strong: t.kind !== "similar", paper: `${p.pyq_note}, ${p.pyq_year}, Q${p.question_number}` };
            }),
        })),
    }))
    .filter((s) => s.rows.length > 0);

  const years = used.map((t) => t.pyq_year);
  return {
    exam: exams[0],
    subjects: [...new Set(used.map((t) => t.subject))],
    years: { first: Math.min(...years), last: Math.max(...years) },
    counts: { total: board.length, matched: matched.length, strong: strong.length },
    sections,
  };
}
