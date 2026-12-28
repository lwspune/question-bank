/**
 * The marking scheme of one class's test (grading:offline, OFFLINE.md): drafted
 * by Claude from the question paper, checked by the owner, then the fixed key
 * every sheet of that class is marked against. PURE.
 *
 * The check is the owner's safety net before money is spent on grading: steps
 * that add up to each question's marks, in halves (GRADING.md rule 2), and a
 * printed total that matches the questions once "attempt any N" is counted. A
 * scheme that fails is never used, and the owner fixes scheme.json by hand.
 */
import type { PaperItemRow } from "@/lib/questionPapers/listing";

export const QUESTION_TYPES = ["mcq", "one_value", "calculation", "proof", "descriptive", "diagram", "other"] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

export type SchemeQuestion = {
  /** As printed: "1.1", "Q3 (ii)". */
  number: string;
  section: string;
  marks: number;
  type: QuestionType;
  question: string;
  answer: string;
  steps: { marks: number; point: string }[];
};

/** "Attempt any `attempt` of these" (Maharashtra papers). */
export type SchemeChoice = { section: string; attempt: number; numbers: string[] };

export type Scheme = {
  title: string;
  totalMarks: number;
  questions: SchemeQuestion[];
  choices: SchemeChoice[];
  /** Readings of the paper the owner should confirm: two right options, a misprint. */
  judgmentCalls: string[];
};

const halves = (n: number) => Number.isFinite(n) && Math.round(n * 2) === n * 2;
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function validateScheme(input: unknown): { ok: boolean; errors: string[] } {
  if (
    !isObject(input) ||
    typeof input.title !== "string" ||
    typeof input.totalMarks !== "number" ||
    !Array.isArray(input.questions) ||
    !Array.isArray(input.choices) ||
    !Array.isArray(input.judgmentCalls)
  ) {
    return { ok: false, errors: ["The scheme needs `title`, `totalMarks`, `questions`, `choices` and `judgmentCalls`."] };
  }
  const s = input as unknown as Scheme;
  const errors: string[] = [];
  if (!s.title.trim()) errors.push("The scheme's title is empty.");
  if (s.questions.length === 0) errors.push("The scheme has no questions.");

  const byNumber = new Map<string, SchemeQuestion>();
  for (const q of s.questions) {
    const label = `Q.${q.number}`;
    if (!String(q.number ?? "").trim()) {
      errors.push("A question has no number.");
      continue;
    }
    if (byNumber.has(q.number)) errors.push(`${label} is listed twice.`);
    byNumber.set(q.number, q);
    if (!(q.marks > 0) || !halves(q.marks)) errors.push(`${label}: its marks must be above 0, in halves (${q.marks}).`);
    if (!QUESTION_TYPES.includes(q.type)) errors.push(`${label}: type must be one of ${QUESTION_TYPES.join(", ")}.`);
    if (!String(q.answer ?? "").trim()) errors.push(`${label}: the model answer is empty.`);
    if (!Array.isArray(q.steps) || q.steps.length === 0) {
      errors.push(`${label}: it has no marking steps.`);
      continue;
    }
    for (const st of q.steps) {
      if (!(st.marks > 0) || !halves(st.marks)) errors.push(`${label}: step marks go in halves (${st.marks}).`);
      if (!String(st.point ?? "").trim()) errors.push(`${label}: a step has no description.`);
    }
    const sum = q.steps.reduce((t, st) => t + st.marks, 0);
    if (Math.abs(sum - q.marks) > 1e-9) errors.push(`${label}: the steps add up to ${sum}, not its ${q.marks} marks.`);
  }

  const chosen = new Set<string>();
  let counted = s.questions.reduce((t, q) => t + (q.marks > 0 ? q.marks : 0), 0);
  for (const c of s.choices) {
    const known = c.numbers.filter((n) => byNumber.has(n));
    for (const n of c.numbers) {
      if (!byNumber.has(n)) errors.push(`The ${c.section} choice names Q.${n}, which is not in the scheme.`);
      else if (chosen.has(n)) errors.push(`Q.${n} is in more than one attempt-any choice.`);
      chosen.add(n);
    }
    if (!Number.isInteger(c.attempt) || c.attempt < 1) errors.push(`The ${c.section} choice needs a whole attempt count of at least 1.`);
    else if (c.attempt > c.numbers.length) errors.push(`The ${c.section} choice says attempt ${c.attempt} but lists only ${c.numbers.length} questions.`);
    // Only the best `attempt` of the choice count towards the paper's total.
    const marks = known.map((n) => byNumber.get(n)!.marks).sort((a, b) => b - a);
    counted -= marks.slice(Math.max(0, c.attempt)).reduce((t, m) => t + m, 0);
  }

  if (errors.length === 0 && Math.abs(counted - s.totalMarks) > 1e-9) {
    errors.push(
      `The questions add up to ${counted} (counting only the attempt-any choices that count), but the paper's total is ${s.totalMarks}.`,
    );
  }
  return { ok: errors.length === 0, errors };
}

/**
 * --auto-approve (nda-tracker written tests, owner 2026-12-27: the scheme comes
 * off the paper with no person approving it): a drafted scheme is approved only
 * when it passes its own check AND adds up to the marks the teacher said the
 * test is out of. Anything else waits for a person, as without the flag.
 */
/**
 * A class's scheme state once its scheme.json is on disk. A file put there by
 * hand (a draft that failed twice, or a scheme restored for an nda-tracker
 * test's late round) counts as a draft: the run waits for --approve rather
 * than drafting a new one over it.
 */
export function schemeStateWithFile(state: "none" | "drafted" | "approved"): "drafted" | "approved" {
  return state === "approved" ? "approved" : "drafted";
}

export function autoApproval(s: Scheme, total: number): { ok: true } | { ok: false; reason: string } {
  const check = validateScheme(s);
  if (!check.ok) return { ok: false, reason: check.errors.join(" ") };
  if (Math.abs(s.totalMarks - total) > 1e-9) return { ok: false, reason: `it adds up to ${s.totalMarks} but the test is out of ${total}` };
  return { ok: true };
}

/** The scheme as the shared grade checker reads a paper: positions 1..n in scheme order. */
export function schemeItems(s: Scheme): PaperItemRow[] {
  return s.questions.map((q, i) => ({
    position: i + 1,
    printedNumber: q.number,
    section: q.section,
    marks: q.marks,
    alternativeTo: null,
    partOf: null,
    caseKey: null,
    questionId: `offline:${q.number}`,
  }));
}

const cell = (v: string) => v.replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ").trim();

/** scheme.md: what the owner reads before approving. */
export function schemeMarkdown(s: Scheme): string {
  const lines = [
    `# ${s.title} (total ${s.totalMarks})`,
    "",
    "| Q | Marks | Model answer | Steps |",
    "|---|---|---|---|",
    ...s.questions.map(
      (q) => `| ${cell(q.number)} | ${q.marks} | ${cell(q.answer)} | ${q.steps.map((st) => `${cell(st.point)} (${st.marks})`).join(" · ")} |`,
    ),
    "",
    "## Attempt-any choices",
    "",
    ...(s.choices.length ? s.choices.map((c) => `- ${c.section}: attempt any ${c.attempt} of ${c.numbers.join(", ")}`) : ["- None: every question counts."]),
    "",
    "## Judgment calls to confirm",
    "",
    ...(s.judgmentCalls.length ? s.judgmentCalls.map((j) => `- ${j}`) : ["- None."]),
    "",
  ];
  return lines.join("\n");
}
