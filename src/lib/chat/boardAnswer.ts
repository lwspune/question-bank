/**
 * "Write it for the board" (owner, 2026-11-24, mockup approved): under V's
 * explanation of a written board question, the answer a student should write
 * in the exam, sized to the question's printed marks.
 *
 * Why: on 2026-11-24 a Maharashtra HSC student asked V "How to wrote answer
 * for board", then "Give the topper answer", before V wrote one; others asked
 * for answers "on the CBSE marking scheme". V's explanation teaches, so it runs
 * about half the solution's length, and our solutions carry teaching lines (a
 * check on a known case, why a method works) that nobody writes in an exam.
 *
 * Written ONCE per question from our stored solution and kept
 * (question_board_answers, migration 0286), so every later student gets the
 * same text with no AI call. It remembers the solution it was written from by
 * hash: once someone edits the solution, the next tap writes it afresh, so a
 * corrected solution never sits under an old answer. Nobody reviews an answer
 * before it is stored (owner, 2026-11-24); a thumbs down files a report.
 *
 * Scope (owner): past-paper written questions whose printed paper gives them
 * their own marks (board_paper_items), on boards whose students read English.
 * UP Board opens in Hindi, so it waits for a Hindi copy.
 *
 * Pure. Spec: tests/chat-board-answer.test.ts. Reads and the model call:
 * boardAnswerServer.ts.
 */
import { createHash } from "node:crypto";
import { examDefaultLang, getExamByName } from "@/lib/exam/examContext";
import type { PaperMark } from "./questionExtras";

/** chat_interactions.reply holds 4,000 characters; the stored answer stays under it. */
export const BOARD_ANSWER_MAX = 3800;
const BOARD_ANSWER_MIN = 20;

/**
 * Typed asks for the exam answer. The real ones (2026-11): "Give the topper
 * answer", "How to wrote answer for board", "CBSE marking scheme pr", "Kitna
 * answer likhna hai". A question about boards in general ("which board is
 * better") is not one: each pattern needs an answer or writing word with it.
 */
const ASKS: readonly RegExp[] = [
  /\btopper/i,
  /\bmarking scheme\b/i,
  /\bboard (answer|format|style|pattern)\b/i,
  /\b(write|wrote|writ\w*)\b.*\b(for|in) (the )?(board|exam)\b/i,
  /\banswer\b.*\b(for|in) (the )?board\b/i,
  /\blikh/i,
];

export function isBoardAnswerAsk(message: string): boolean {
  return ASKS.some((re) => re.test(message));
}

/**
 * The marks to size the answer to: the newest printed paper that gives the
 * question its own marks. A part has none (the paper puts them on the whole
 * question and does not split them), so it cannot size an answer.
 */
export function boardMarksOf(papers: readonly PaperMark[]): number | null {
  const own = papers.filter((p) => p.marks !== null && p.marks > 0).sort((a, b) => b.year - a.year);
  return own[0]?.marks ?? null;
}

/** What the answer is written from. */
export type BoardFacts = {
  id: string;
  text: string;
  context: string | null;
  solution: string | null;
  hasFigure: boolean;
  format: "mcq" | "subjective" | "numeric" | "msq";
  kind: "pyq" | "practice" | null;
  examName: string;
  subject: string;
  chapter: string;
  /** boardMarksOf the published papers that print it. */
  marks: number | null;
};

export function boardAnswerEligible(
  f: Pick<BoardFacts, "format" | "kind" | "marks" | "examName" | "solution">
): boolean {
  if (f.format !== "subjective" || f.kind !== "pyq" || f.marks === null) return false;
  if (!f.solution || !f.solution.trim()) return false;
  const lang = examDefaultLang(getExamByName(f.examName));
  return lang === null || lang === "en";
}

export function solutionHash(solution: string): string {
  return createHash("sha256").update(solution, "utf8").digest("hex");
}

export type StoredBoardAnswer = { answer: string; marks: number; solutionHash: string };

/** Written from the solution as it is now. */
export function isFresh(stored: Pick<StoredBoardAnswer, "solutionHash">, solution: string): boolean {
  return stored.solutionHash === solutionHash(solution);
}

const SYSTEM = `You turn a worked solution into the answer a student should write in their board exam for this question, the answer that earns full marks.

Use only the working in the solution: never add a step, a fact or a number it does not have, and never change its final answer. You may shorten its wording and leave lines out.

Size it to the marks. Theory (define, explain, state, give reasons, distinguish): about one point a mark, each a short sentence. A derivation, proof or numerical: every step of working on its own line, nothing skipped, however few the marks.

Layout:
- A numerical, derivation or proof starts with "Given:" and then "To find:" (or "To prove:" for a proof), then a line "Solution" (or "Proof"), then the working, one step a line, numbered 1., 2., 3. End a numerical with the final answer and its unit on its own line, starting "Answer:". End a proof with "Hence proved."
- A theory answer is numbered points, 1., 2., 3., one a line. To distinguish two things, write matching numbered points, never a table.
- A question in parts keeps its parts as headings, "(a)", "(b)" or "Part 1: ...", each on its own line.
- If the examiner expects a diagram, end with one line starting "Figure:" saying what to draw and label.

Leave out everything a student would not write in the exam: checks on a known case, remarks, tips, why a method was chosen, other methods, and anything about a textbook or an answer key.

Plain text only: no markdown, no **, no #, no tables. Write all maths inside \\( \\). Keep the whole answer under 3,000 characters. Reply with the answer alone: no opening line and no closing line.`;

/** The model's instructions and the question with our solution. */
export function boardAnswerPrompt(f: BoardFacts): { system: string; user: string } {
  const lines = [
    `Question (${f.marks} marks, ${f.examName}, ${f.subject}, ${f.chapter}):`,
    ...(f.context ? [`Passage: ${f.context}`] : []),
    f.text,
    ...(f.hasFigure ? ["The question has a figure you cannot see: work only from the text and the solution."] : []),
    "",
    "Worked solution:",
    f.solution ?? "",
  ];
  return { system: SYSTEM, user: lines.join("\n") };
}

// An opening line a student would copy into their exam ("Here is the board answer:").
const PREAMBLE = /^(here('s| is)|below is|this is)\b[^\n]*:\s*\n+/i;

/** The model's text as stored and shown, or null when it is not usable. */
export function cleanBoardAnswer(raw: string): string | null {
  const text = raw
    .trim()
    .replace(PREAMBLE, "")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .trim();
  if (text.length < BOARD_ANSWER_MIN || text.length > BOARD_ANSWER_MAX) return null;
  return text;
}

// The card's line splitter runs in the browser, so it lives apart from this file's node:crypto.
export { BOARD_ANSWER_MESSAGE, boardAnswerLines, type BoardLine } from "./boardAnswerLines";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type BoardAnswerRequest = { questionId: string; conversationId: unknown; pagePath: unknown };

/** The button's request; the conversation and page are checked where they are used. */
export function parseBoardAnswerRequest(body: unknown): BoardAnswerRequest | null {
  if (!body || typeof body !== "object") return null;
  const { questionId, conversationId, pagePath } = body as Record<string, unknown>;
  if (typeof questionId !== "string" || !UUID_RE.test(questionId)) return null;
  return { questionId, conversationId, pagePath };
}

export type GenerateResult =
  | { ok: true; text: string; model: string; tokensIn: number; tokensOut: number }
  | { ok: false; error: string };

export type SaveRow = {
  questionId: string;
  answer: string;
  marks: number;
  solutionHash: string;
  model: string;
  tokensIn: number;
  tokensOut: number;
};

export type ServeDeps = {
  loadFacts: (id: string) => Promise<BoardFacts | null>;
  readStored: (id: string) => Promise<StoredBoardAnswer | null>;
  /** AI switched on and the day's cap not reached: may a new answer be written now? */
  canGenerate: () => Promise<boolean>;
  generate: (f: BoardFacts) => Promise<GenerateResult>;
  save: (row: SaveRow) => Promise<void>;
};

export type ServeResult =
  | { kind: "ok"; answer: string; marks: number; generated: boolean }
  | { kind: "not_found" }
  | { kind: "not_board" }
  | { kind: "unavailable" };

/** The stored answer while its solution is unchanged; else a new one, written and kept. */
export async function serveBoardAnswer(questionId: string, d: ServeDeps): Promise<ServeResult> {
  const f = await d.loadFacts(questionId);
  if (!f) return { kind: "not_found" };
  if (!boardAnswerEligible(f)) return { kind: "not_board" };
  const solution = f.solution!;
  const marks = f.marks!;

  const stored = await d.readStored(f.id);
  if (stored && isFresh(stored, solution)) return { kind: "ok", answer: stored.answer, marks: stored.marks, generated: false };

  if (!(await d.canGenerate())) return { kind: "unavailable" };
  const gen = await d.generate(f);
  if (!gen.ok) {
    console.error("V board answer: generation failed", gen.error);
    return { kind: "unavailable" };
  }
  const answer = cleanBoardAnswer(gen.text);
  if (!answer) {
    console.error("V board answer: unusable text", gen.text.length);
    return { kind: "unavailable" };
  }
  try {
    await d.save({
      questionId: f.id,
      answer,
      marks,
      solutionHash: solutionHash(solution),
      model: gen.model,
      tokensIn: gen.tokensIn,
      tokensOut: gen.tokensOut,
    });
  } catch (err) {
    // The student still gets it; the next tap writes it again.
    console.error("V board answer: save failed", err);
  }
  return { kind: "ok", answer, marks, generated: true };
}
