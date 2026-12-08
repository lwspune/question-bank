/**
 * The pure core of the JEE Advanced lane. Spec: tests/jee-adv-lib.test.ts.
 *
 * A JEE Advanced paper is the UCEED shape (MCQ, MSQ and numerical answers on an IIT's final
 * key), so a paper is planned by the UCEED core (planPaper) with the organising institute as
 * the key's authority. This file adds what is JEE Advanced's own: the printed layout (three
 * subjects, each numbered from Q1, the same sections in each; JEE_ADV_LAYOUTS in
 * src/lib/mocks/blueprints.ts), reading a key cell as the solutions booklet prints it, and the
 * JEE Mains chapter catalog.
 *
 * A question's `n` is its paper-wide number (the first subject's Q1 is 1); its printed number
 * and subject follow from the layout (jeeAdvSlot), so they cannot disagree with the mock.
 */
import { JEE_ADV_LAYOUTS, jeeAdvSlot } from "../../src/lib/mocks/blueprints";
import { planPaper, type KeyEntry, type Plan, type UceedKey, type UceedPaper, type UceedQuestion } from "../uceed/lib";
import { CATALOG, ORGANISER } from "./config";

export type JadvQuestion = UceedQuestion;
type Kind = "mcq" | "msq" | "numeric" | "match";
type Cell = KeyEntry extends infer K ? (K extends KeyEntry ? Omit<K, "n"> : never) : never;

const LETTERS = /^[A-D]$/;
const NUM = String.raw`-?\d+(?:\.\d+)?`;
const RANGE = new RegExp(String.raw`^\[?\s*(${NUM})\s+to\s+(${NUM})\s*\]?$`, "i");
const VALUE = new RegExp(String.raw`^\[?\s*(${NUM})\s*\]?$`);

function letterSet(cell: string): string[] {
  const letters = cell.replace(/[,\s]/g, "").split("");
  if (!letters.length || letters.some((l) => !LETTERS.test(l)) || new Set(letters).size !== letters.length) {
    throw new Error(`"${cell}" is not a set of A-D`);
  }
  return letters.sort();
}

function natPart(cell: string): { value: number } | { range: [number, number] } {
  const r = RANGE.exec(cell.trim());
  if (r) {
    const [lo, hi] = [Number(r[1]), Number(r[2])];
    if (lo > hi) throw new Error(`range "${cell}" runs the wrong way`);
    return lo === hi ? { value: lo } : { range: [lo, hi] };
  }
  const v = VALUE.exec(cell.trim());
  if (v) return { value: Number(v[1]) };
  throw new Error(`"${cell}" is not a number or a range`);
}

/** One answer cell of the solutions booklet ("A or B", "BD or D", "[3.9 TO 4.1]") as a key entry. */
/** The notice on a question the organiser's final key gives marks to all for. */
const MARKS_TO_ALL = "The official final key gives full marks to every candidate for this question.";

export function parseAnswerCell(kind: Kind, cell: string): Cell {
  if (/^marks to all$/i.test(cell.trim())) {
    if (kind === "msq") return { type: "MSQ", cancelled: MARKS_TO_ALL };
    if (kind === "mcq" || kind === "match") return { type: "MCQ", cancelled: MARKS_TO_ALL };
    throw new Error(`a numerical answer keyed "${cell}" has no cancelled form in the bank`);
  }
  const parts = cell.trim().split(/\s+or\s+/i);
  if (kind === "mcq" || kind === "match") {
    if (parts.some((p) => !LETTERS.test(p.trim()))) throw new Error(`MCQ key "${cell}" is not A-D`);
    const [value, ...also] = parts.map((p) => p.trim());
    return also.length ? { type: "MCQ", value, also } : { type: "MCQ", value };
  }
  if (kind === "msq") return { type: "MSQ", sets: parts.map(letterSet) };
  const nats = parts.map(natPart);
  const [first, ...rest] = nats;
  if (!rest.length) return { type: "NAT", ...first };
  // A second exact value rides as `also`; a second RANGE cannot, so the cell is kept as printed
  // and planJadvPaper writes the notice from it.
  if (rest.every((r) => "value" in r)) return { type: "NAT", ...first, also: rest.map((r) => (r as { value: number }).value) };
  return { type: "NAT", ...first, printed: cell.trim() };
}

export type JadvSitting = {
  paper: string;
  year: number;
  paperNo: 1 | 2;
  organiser: string;
  /** The card's credit line: "Paper 1 · IIT Roorkee". */
  pyqNote: string;
  sourceFile: string;
  mockSlug: string;
  mockTitle: string;
};

/** "2026-p1" -> its year, paper and organising institute. Only papers with a layout exist. */
export function jadvSitting(paper: string): JadvSitting {
  const m = /^(\d{4})-p([12])$/.exec(paper);
  const organiser = m ? ORGANISER[Number(m[1])] : undefined;
  if (!m || !organiser || !JEE_ADV_LAYOUTS[paper]) throw new Error(`unknown JEE Advanced paper "${paper}" (expected e.g. 2026-p1)`);
  const [year, paperNo] = [Number(m[1]), Number(m[2]) as 1 | 2];
  return {
    paper,
    year,
    paperNo,
    organiser,
    pyqNote: `Paper ${paperNo} · ${organiser}`,
    sourceFile: `JEE Advanced ${year} Paper ${paperNo} (${organiser})`,
    mockSlug: `jee-advanced-${year}-paper-${paperNo}`,
    mockTitle: `JEE Advanced ${year} Paper ${paperNo}`,
  };
}

const TYPE_OF: Record<Kind, UceedQuestion["type"]> = { mcq: "MCQ", match: "MCQ", msq: "MSQ", numeric: "NAT" };

/**
 * planPaper (the UCEED core) plus JEE Advanced's own rules: each question's subject and type
 * match the printed slot, its chapter is a JEE Mains chapter of that subject, and (complete,
 * the default) every slot of the paper is transcribed.
 */
export function planJadvPaper(paper: string, transcription: UceedPaper, key: UceedKey, opts: { complete?: boolean } = {}): Plan {
  const sitting = jadvSitting(paper);
  const extra: string[] = [];
  // A key accepting two RANGES cannot ride as `also`: its notice is written here.
  const byN = new Map(key.answers.map((a) => [a.n, a]));
  const questions = transcription.questions.map((q) => {
    const k = byN.get(q.n);
    if (!k?.printed || q.defect) return q;
    const ranges = k.printed.split(/\s+or\s+/i).map((p) => p.replace(/[[\]]/g, "").trim());
    const marked = ranges[0];
    return { ...q, defect: `${sitting.organiser}'s final key accepts both ${ranges[0]} and ${ranges[1]}, so either earns full marks. The answer marked here is ${marked}.` };
  });
  for (const q of questions) {
    const slot = jeeAdvSlot(paper, q.n);
    if (!slot) {
      extra.push(`Q${q.n}: the paper has no question ${q.n}`);
      continue;
    }
    const at = `Q${q.n} (${slot.subject} Q${slot.printed})`;
    if (q.subject && q.subject !== slot.subject) {
      extra.push(`${at}: subject is ${q.subject}, the paper prints ${slot.subject} there`);
      continue;
    }
    if (TYPE_OF[slot.kind] !== q.type) extra.push(`${at}: the paper prints ${slot.kind} there, the transcription says ${q.type}`);
    const chapters = CATALOG[slot.subject as keyof typeof CATALOG] as readonly string[];
    if (q.chapter && !chapters.includes(q.chapter)) extra.push(`${at}: chapter "${q.chapter}" is not a JEE Mains ${slot.subject} chapter`);
  }
  if (opts.complete ?? true) {
    const layout = JEE_ADV_LAYOUTS[paper];
    const total = layout.sections.reduce((s, x) => s + x.count, 0) * layout.subjects.length;
    if (questions.length !== total) extra.push(`the paper has ${total} questions, the transcription ${questions.length}`);
  }
  const plan = planPaper({ ...transcription, questions }, key, sitting.organiser);
  if (!extra.length) return plan;
  const bad = new Set(extra.map((e) => /^Q(\d+)/.exec(e)?.[1]).filter(Boolean).map(Number));
  return { ...plan, rows: plan.rows.filter((r) => !bad.has(r.n)), issues: [...plan.issues, ...extra] };
}

/**
 * The solution's closing `**Answer: ...**` against the key: null when they agree, else the issue.
 * The key cells are read in text-stream order, which can swap two answers on one page (2025 P2
 * Chemistry Q13/Q14 did), so every blind-derived solution is held to the key before a commit.
 */
export function solutionKeyIssue(solution: string, key: KeyEntry): string | null {
  if ("cancelled" in key) return null;
  const m = [...solution.matchAll(/\*\*Answer:\s*([^*]+)\*\*/g)].pop();
  if (!m) return `Q${key.n}: the solution has no **Answer: ...** line`;
  const said = m[1].trim();
  let ok: boolean;
  if (key.type === "MCQ") ok = [key.value, ...(key.also ?? [])].includes(said.replace(/[()\s]/g, ""));
  else if (key.type === "MSQ") {
    const got = (said.match(/[A-D]/g) ?? []).sort().join("");
    ok = key.sets.some((s) => [...s].sort().join("") === got);
  } else {
    const v = Number(said);
    const within = (lo: number, hi: number) => v >= lo - 1e-9 && v <= hi + 1e-9;
    ok = Number.isFinite(v) && (("range" in key ? within(...key.range) : within(key.value, key.value)) || (key.also ?? []).some((a) => within(a, a)));
  }
  return ok ? null : `Q${key.n}: the solution says ${said}, the key says ${JSON.stringify(key)}`;
}
