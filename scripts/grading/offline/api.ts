/**
 * What grading:offline sends to Claude and reads back (OFFLINE.md). PURE: the
 * requests, the JSON shapes Claude must answer in, reading one line of a batch's
 * results, and the bill. The network calls are in batch.ts.
 *
 * Cost choices (owner, 2026-12-26: "reduce the cost without compromising
 * quality"):
 * - Everything goes through the Batch API: half price, answers within the day.
 * - The marking rules and the class's scheme are the system prompt, marked for
 *   the 1-hour cache: every sheet of a class shares them, so after the first
 *   they are read at a tenth of the price. Nothing per-sheet goes before them.
 * - A page that is almost pure white is not sent (isBlankPage).
 * - Pages go at the size pages.py prepares (long side at most 2000 px), within
 *   what the model reads without shrinking, so nothing is paid for and thrown away.
 * - The answer is the grade file and nothing else: no essay around it.
 * Model and effort are flags, defaulting to Opus 5.6 at high until a test on
 * already-graded sheets shows a cheaper setting marks the same.
 */
import { MARK_KINDS } from "@/lib/answerSheets/pageMarks";
import { CAUSES, OUTCOMES } from "@/lib/answerSheets/grade";
import type { Scheme } from "./scheme";
import { QUESTION_TYPES } from "./scheme";

export const DEFAULT_MODEL = "claude-opus-5-6";
export const DEFAULT_EFFORT = "high";
const MAX_TOKENS = 32000;

/** Ink below this share of the page (borders left out) = an empty scan. Ruled paper alone is above it. */
export const BLANK_INK = 0.001;
export const isBlankPage = (ink: number) => ink < BLANK_INK;

/** Visual tokens for an image the API does not shrink. */
export const imageTokens = (w: number, h: number) => Math.ceil(w / 28) * Math.ceil(h / 28);

/** The parts of GRADING.md that say how to mark; the online routine, rejections and privacy stay out. */
export function gradingRules(md: string): string {
  // Headings only at the start of a line: GRADING.md's intro names them in passing.
  const at = (heading: string) => md.search(new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m"));
  const start = at("## grade.json");
  const end = at("## Rejecting a sheet");
  const ledger = at("## Ledger");
  if (start < 0 || end < 0 || ledger < 0 || end < start) {
    throw new Error("GRADING.md no longer has the headings grading:offline cuts it by (## grade.json, ## Rejecting a sheet, ## Ledger).");
  }
  return `${md.slice(start, end).trim()}\n\n${md.slice(ledger).trim()}\n`;
}

const str = { type: "string" } as const;
const num = { type: "number" } as const;
const obj = (properties: Record<string, unknown>) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

export const GRADE_SCHEMA = obj({
  wentWell: str,
  nextSteps: str,
  grades: {
    type: "array",
    items: obj({
      number: str,
      outcome: { type: "string", enum: [...OUTCOMES] },
      awarded: { type: ["number", "null"] },
      earned: str,
      missing: str,
      cause: { type: "string", enum: [...CAUSES, ""] },
      topic: str,
    }),
  },
  marks: {
    type: "array",
    items: obj({
      page: { type: "integer" },
      number: str,
      kind: { type: "string", enum: [...MARK_KINDS] },
      x: num,
      y: num,
      w: { type: ["number", "null"] },
      h: { type: ["number", "null"] },
      text: { type: ["string", "null"] },
      to: { anyOf: [obj({ x: num, y: num }), { type: "null" }] },
    }),
  },
  checkThese: { type: "array", items: obj({ number: str, why: str }) },
});

export const SCHEME_SCHEMA = obj({
  title: str,
  totalMarks: num,
  questions: {
    type: "array",
    items: obj({
      number: str,
      section: str,
      marks: num,
      type: { type: "string", enum: [...QUESTION_TYPES] },
      question: str,
      answer: str,
      steps: { type: "array", items: obj({ marks: num, point: str }) },
    }),
  },
  choices: { type: "array", items: obj({ section: str, attempt: { type: "integer" }, numbers: { type: "array", items: str } }) },
  judgmentCalls: { type: "array", items: str },
});

const OFFLINE_GRADE_NOTES = `
## This run (offline school test, graded by batch)

You are marking one student's handwritten answer sheet for a school unit test,
against the marking scheme below. Everything above applies, with these changes:

- Name each question by its printed \`number\` from the scheme wherever the rules
  above say \`position\`. Leave out \`max\`: the scheme's marks are used.
- Grade EVERY question in the scheme exactly once. Use \`not_attempted\` for one
  with nothing written. For an "attempt any N" choice in the scheme, score the
  first N answered in the order written; the rest are \`not_counted\`.
- Each page image comes after a line "Page N". Use that N as the mark's \`page\`.
  The pages carry a light blue 0-100 grid: read \`x\` and \`y\` off it. A page not
  shown was blank: put no mark on it.
- In marks, \`w\` and \`h\` are numbers only for a circle (null otherwise), \`text\`
  only for a note, \`to\` only for a note that points at a spot.
- \`checkThese\`: list any reading you are unsure of (a digit that could be
  another, an answer you cannot match to a question, a page hard to read), with
  why, in a few words. A person will look at those. Leave it empty if none.
- Work out each answer yourself before marking; the scheme's model answer can
  be wrong. If you believe it is, mark by the correct answer and add a line to
  \`checkThese\` saying so.
- The sheet may already carry a teacher's red marks. Ignore them: mark afresh.
- Answer with the JSON only.
`;

const SCHEME_NOTES = `
## This run: draft the marking scheme

From the question paper's pages, write the marking scheme every student's sheet
will be marked against. A person checks it before any sheet is marked.

- One entry per question that carries marks, in the paper's order, numbered as
  printed ("1.1", "2 (iii)"). \`section\` is the main question it sits under.
- \`answer\`: the correct answer, worked out yourself, with the working a full-
  marks answer shows. Plain text and symbols, no LaTeX.
- \`steps\`: how the marks split, in halves, adding up to the question's marks,
  following the marking rules above (rule 2's splits; a 1-mark question or an MCQ
  is one step). For a descriptive answer, one step per point that earns marks.
- \`choices\`: every "attempt any N" instruction, with the numbers it covers.
- \`totalMarks\`: the total the paper prints.
- \`judgmentCalls\`: anything a teacher should confirm: two options both correct,
  a misprint, an answer that depends on the textbook's wording, a question you
  could not read. Empty if none.
- Answer with the JSON only.
`;

type TextBlock = { type: "text"; text: string; cache_control?: { type: "ephemeral"; ttl: "1h" } };
type ImageBlock = { type: "image"; source: { type: "base64"; media_type: "image/jpeg"; data: string } };
export type BatchParams = {
  model: string;
  max_tokens: number;
  thinking: { type: "adaptive" };
  output_config: { effort: string; format: { type: "json_schema"; schema: object } };
  system: TextBlock[];
  messages: { role: "user"; content: (TextBlock | ImageBlock)[] }[];
};

export type PageImage = { page: number; base64: string };

function pageBlocks(pages: PageImage[]): (TextBlock | ImageBlock)[] {
  return pages.flatMap((p) => [
    { type: "text" as const, text: `Page ${p.page}` },
    { type: "image" as const, source: { type: "base64" as const, media_type: "image/jpeg" as const, data: p.base64 } },
  ]);
}

export function gradeRequest(input: {
  rules: string;
  scheme: Scheme;
  pages: PageImage[];
  model: string;
  effort: string;
  retry?: { previous: string; errors: string[] };
}): BatchParams {
  const ask = input.retry
    ? `Mark this sheet. An earlier attempt gave the answer below, and our checker found these problems in it:\n${input.retry.errors
        .map((e) => `- ${e}`)
        .join("\n")}\n\nEarlier answer:\n${input.retry.previous}\n\nMark the sheet again and return corrected JSON.`
    : "Mark this sheet against the scheme and return the JSON.";
  return {
    model: input.model,
    max_tokens: MAX_TOKENS,
    thinking: { type: "adaptive" },
    output_config: { effort: input.effort, format: { type: "json_schema", schema: GRADE_SCHEMA } },
    system: [
      { type: "text", text: `${input.rules}\n${OFFLINE_GRADE_NOTES}` },
      {
        type: "text",
        text: `## The marking scheme\n\n${JSON.stringify(input.scheme, null, 2)}\n`,
        cache_control: { type: "ephemeral", ttl: "1h" },
      },
    ],
    messages: [{ role: "user", content: [...pageBlocks(input.pages), { type: "text", text: ask }] }],
  };
}

export function schemeRequest(input: { rules: string; pages: PageImage[]; model: string; effort: string }): BatchParams {
  return {
    model: input.model,
    max_tokens: MAX_TOKENS,
    thinking: { type: "adaptive" },
    output_config: { effort: input.effort, format: { type: "json_schema", schema: SCHEME_SCHEMA } },
    system: [{ type: "text", text: `${input.rules}\n${SCHEME_NOTES}` }],
    messages: [{ role: "user", content: [...pageBlocks(input.pages), { type: "text", text: "Draft the marking scheme for this paper." }] }],
  };
}

export type Usage = {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
  cache_creation?: { ephemeral_5m_input_tokens?: number; ephemeral_1h_input_tokens?: number };
};

export type LineResult =
  | { id: string; ok: true; json: unknown; text: string; usage: Usage }
  | { id: string; ok: false; error: string; usage: Usage | null };

type ResultLine = {
  custom_id: string;
  result: {
    type: string;
    message?: { stop_reason?: string; content?: { type: string; text?: string }[]; usage: Usage };
    error?: { error?: { type?: string; message?: string } };
  };
};

const STOPS: Record<string, string> = {
  refusal: "Claude declined to answer",
  max_tokens: "the answer was cut off at the length limit",
  schema_enforcement_failed: "the answer did not match the required JSON shape",
};

/** One line of a batch's results file. */
export function readBatchLine(line: string): LineResult {
  const r = JSON.parse(line) as ResultLine;
  const id = r.custom_id;
  if (r.result.type === "errored") {
    const e = r.result.error?.error;
    return { id, ok: false, error: `API error: ${e?.type ?? "unknown"}: ${e?.message ?? ""}`.trim(), usage: null };
  }
  if (r.result.type !== "succeeded" || !r.result.message) return { id, ok: false, error: r.result.type, usage: null };
  const m = r.result.message;
  if (m.stop_reason && m.stop_reason !== "end_turn") {
    return { id, ok: false, error: STOPS[m.stop_reason] ?? `stopped: ${m.stop_reason}`, usage: m.usage };
  }
  const texts = (m.content ?? []).filter((b) => b.type === "text" && typeof b.text === "string");
  const text = (texts.at(-1)?.text ?? "").trim();
  try {
    return { id, ok: true, json: JSON.parse(text), text, usage: m.usage };
  } catch {
    return { id, ok: false, error: "the answer was not valid JSON", usage: m.usage };
  }
}

/** Dollars per million tokens, standard (non-batch) price. */
const PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-6": { input: 4, output: 20 },
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
};

/** What one batched request cost, in dollars: half the standard price on every token. */
export function batchCost(u: Usage, model: string): number {
  const p = PRICES[model];
  if (!p) throw new Error(`No price for ${model}: add it to PRICES in scripts/grading/offline/api.ts.`);
  const written = u.cache_creation_input_tokens ?? 0;
  const write1h = u.cache_creation?.ephemeral_1h_input_tokens ?? (u.cache_creation ? 0 : written);
  const write5m = written - write1h;
  const inputUnits = u.input_tokens + write1h * 2 + write5m * 1.25 + (u.cache_read_input_tokens ?? 0) * 0.1;
  return ((inputUnits * p.input + u.output_tokens * p.output) / 1_000_000) * 0.5;
}

export const usd = (d: number) => `$${d.toFixed(2)}`;
