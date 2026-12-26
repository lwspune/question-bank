/**
 * What grading:offline asks a model and how it reads the answer (OFFLINE.md),
 * in no provider's format. PURE: the jobs (one sheet to mark, or one paper to
 * draft a scheme for), the JSON shapes the answer must take, the check that an
 * answer has that shape, prices and the bill. Each provider's request format and
 * network calls are in providers/ (owner, 2026-12-26: "make this API
 * independent").
 *
 * Cost choices (owner, 2026-12-26: "reduce the cost without compromising
 * quality"):
 * - A provider with a batch service gets everything as one batch: half price,
 *   answers within the day.
 * - The marking rules, then the class's scheme, start every request: every sheet
 *   of a class shares them, so a provider that caches a shared start reads them
 *   cheaply after the first. Nothing per-sheet goes before them.
 * - A page that is almost pure white is not sent (isBlankPage).
 * - Pages go at the size pages.py prepares (long side at most 2000 px), within
 *   what Claude reads without shrinking, so nothing is paid for and thrown away.
 * - The answer is the grade file and nothing else: no essay around it.
 * Provider, model and effort are flags; the default stays Claude Opus 5.6 at high
 * until a test on already-graded sheets shows a cheaper setting marks the same.
 */
import { MARK_KINDS } from "@/lib/answerSheets/pageMarks";
import { CAUSES, OUTCOMES } from "@/lib/answerSheets/grade";
import type { Scheme } from "./scheme";
import { QUESTION_TYPES } from "./scheme";

/** Ink below this share of the page (borders left out) = an empty scan. Ruled paper alone is above it. */
export const BLANK_INK = 0.001;
export const isBlankPage = (ink: number) => ink < BLANK_INK;

/** Visual tokens for an image Claude's API does not shrink. Other providers count differently; --dry uses it as a rough guide for them. */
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

export type PageImage = { page: number; base64: string };

/** One request, in no provider's format. */
export type Job = {
  /** Numbered, never a name: s-<class> or g-<class>-<student>-<attempt>. */
  id: string;
  kind: "scheme" | "grade";
  /** The marking rules and this run's notes: the same for every request of a kind. */
  instructions: string;
  /** The class's marking scheme: the same for every sheet of a class. Null for a scheme draft. */
  shared: string | null;
  /** Each page after a "Page N" line, N its own number, so a left-out blank page keeps the numbering. */
  pages: PageImage[];
  ask: string;
  schema: object;
};

export function gradeJob(input: { id: string; rules: string; scheme: Scheme; pages: PageImage[]; retry?: { previous: string; errors: string[] } }): Job {
  const ask = input.retry
    ? `Mark this sheet. An earlier attempt gave the answer below, and our checker found these problems in it:\n${input.retry.errors
        .map((e) => `- ${e}`)
        .join("\n")}\n\nEarlier answer:\n${input.retry.previous}\n\nMark the sheet again and return corrected JSON.`
    : "Mark this sheet against the scheme and return the JSON.";
  return {
    id: input.id,
    kind: "grade",
    instructions: `${input.rules}\n${OFFLINE_GRADE_NOTES}`,
    shared: `## The marking scheme\n\n${JSON.stringify(input.scheme, null, 2)}\n`,
    pages: input.pages,
    ask,
    schema: GRADE_SCHEMA,
  };
}

export function schemeJob(input: { id: string; rules: string; pages: PageImage[] }): Job {
  return {
    id: input.id,
    kind: "scheme",
    instructions: `${input.rules}\n${SCHEME_NOTES}`,
    shared: null,
    pages: input.pages,
    ask: "Draft the marking scheme for this paper.",
    schema: SCHEME_SCHEMA,
  };
}

/** Tokens of one request, in no provider's terms. `input` is the fresh input, not counting cached tokens. */
export type Usage = { input: number; output: number; cacheRead: number; cacheWrite1h: number; cacheWrite5m: number };

/** A provider's answer before it is read as JSON. */
export type Raw = { id: string; ok: true; text: string; usage: Usage } | { id: string; ok: false; error: string; usage: Usage | null };
export type Result = { id: string; ok: true; json: unknown; text: string; usage: Usage } | { id: string; ok: false; error: string; usage: Usage | null };

type Schema = {
  type?: string | string[];
  enum?: unknown[];
  properties?: Record<string, Schema>;
  required?: string[];
  additionalProperties?: boolean;
  items?: Schema;
  anyOf?: Schema[];
};

const typeOf = (v: unknown) =>
  v === null ? "null" : Array.isArray(v) ? "array" : typeof v === "number" ? (Number.isInteger(v) ? "integer" : "number") : typeof v;

/**
 * Where an answer departs from the schema (the subset GRADE_SCHEMA and
 * SCHEME_SCHEMA use). A provider with strict JSON never departs; one with only
 * a JSON mode (DeepSeek) can send any JSON at all.
 */
export function checkShape(value: unknown, schema: object, path = "answer"): string[] {
  const s = schema as Schema;
  if (s.anyOf) return s.anyOf.some((alt) => checkShape(value, alt, path).length === 0) ? [] : [`${path} matches none of the allowed shapes`];
  const types = Array.isArray(s.type) ? s.type : s.type ? [s.type] : [];
  const t = typeOf(value);
  if (types.length && !types.includes(t) && !(t === "integer" && types.includes("number"))) return [`${path} should be ${types.join(" or ")}, not ${t}`];
  if (s.enum && !s.enum.includes(value)) return [`${path} is ${JSON.stringify(value)}, not one of ${s.enum.map((e) => JSON.stringify(e)).join(", ")}`];
  const errors: string[] = [];
  if (t === "object" && s.properties) {
    const o = value as Record<string, unknown>;
    for (const k of s.required ?? []) if (!(k in o)) errors.push(`${path}.${k} is missing`);
    if (s.additionalProperties === false) for (const k of Object.keys(o)) if (!(k in s.properties)) errors.push(`${path}.${k} is not asked for`);
    for (const [k, sub] of Object.entries(s.properties)) if (k in o) errors.push(...checkShape(o[k], sub, `${path}.${k}`));
  }
  if (t === "array" && s.items) (value as unknown[]).forEach((v, i) => errors.push(...checkShape(v, s.items!, `${path}[${i}]`)));
  return errors;
}

/** Read a provider's answer as JSON and check its shape. */
export function finish(raw: Raw, schema: object): Result {
  if (!raw.ok) return raw;
  const text = raw.text.trim();
  const body = text.replace(/^```(?:json)?\s*\n([\s\S]*?)\n?```$/, "$1").trim();
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return { id: raw.id, ok: false, error: "the answer was not valid JSON", usage: raw.usage };
  }
  const bad = checkShape(json, schema);
  if (bad.length) return { id: raw.id, ok: false, error: `the answer did not match the required JSON shape: ${bad.slice(0, 3).join("; ")}${bad.length > 3 ? ` (+${bad.length - 3} more)` : ""}`, usage: raw.usage };
  return { id: raw.id, ok: true, json, text, usage: raw.usage };
}

/** Dollars per million tokens at the standard (not batch) price. No cachedInput = cached tokens billed at the full input price. */
export type Price = { input: number; output: number; cachedInput?: number };

/** Claude's prices (the claude-api skill's table, 2026-12-10). Other providers' prices move too often to keep here: --price. */
const CLAUDE_PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-6": { input: 4, output: 20 },
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
};

/** --price=IN,OUT[,CACHED]: dollars per million tokens. */
export function parsePrice(flag: string): Price {
  const parts = flag.split(",").map((s) => Number(s.trim()));
  if ((parts.length !== 2 && parts.length !== 3) || parts.some((n) => !Number.isFinite(n) || n < 0)) {
    throw new Error(`--price=${flag}: write dollars per million tokens as IN,OUT or IN,OUT,CACHED (e.g. --price=2,8 or --price=2,8,0.5).`);
  }
  const [input, output, cachedInput] = parts;
  return cachedInput === undefined ? { input, output } : { input, output, cachedInput };
}

/** The price to bill at: --price first, else Claude's table, else none (the run refuses to spend without one). */
export function priceFor(provider: string, model: string, flag: string | null): Price | null {
  if (flag) return parsePrice(flag);
  const p = provider === "anthropic" ? CLAUDE_PRICES[model] : undefined;
  return p ? { ...p, cachedInput: p.input / 10 } : null;
}

/** Dollars for one request. A batch is half price on every token; a cache write costs 2x (1 hour) or 1.25x (5 minutes). */
export function cost(u: Usage, p: Price, batch: boolean): number {
  const inputUnits = u.input + u.cacheWrite1h * 2 + u.cacheWrite5m * 1.25;
  const dollars = (inputUnits * p.input + u.cacheRead * (p.cachedInput ?? p.input) + u.output * p.output) / 1_000_000;
  return batch ? dollars / 2 : dollars;
}

export const usd = (d: number) => `$${d.toFixed(2)}`;
