/**
 * Step by step on the question card (owner 2026-12-23, migration 0374). A
 * question's stored solution written as 3 to 12 numbered steps; one to four of
 * them wait behind a quick check whose answer is what that step works out. The
 * card shows the steps one at a time and stores every pick, so we learn which
 * step of which chapter students get stuck on.
 *
 * Drafts are written by agents from the stored solution (scripts/steps/); this
 * pure core decides what is saved (buildStepSet), what the card reads back
 * (parseStoredSteps) and how a pick is graded (stepCheckResult). The check
 * option rules are V's own (lib/chat/checkLine), so the card and V never
 * disagree on what a fair check is.
 */
import {
  answerShown,
  CHECK_QUESTION_MAX,
  CHECK_SKIP,
  mathClosed,
  normCheckText,
  shuffledCheckOptions,
  type CheckOption,
} from "@/lib/chat/checkLine";

export const STEP_CHECK_KINDS = ["formula", "property", "definition", "fact", "calculation"] as const;
export type StepCheckKind = (typeof STEP_CHECK_KINDS)[number];

export const STEP_KIND_LABEL: Record<StepCheckKind, string> = {
  formula: "Formula",
  property: "Property",
  definition: "Definition",
  fact: "Fact",
  calculation: "Calculation",
};

export const STEPS_MIN = 3;
export const STEPS_MAX = 12;
export const CHECKS_MIN = 1;
export const CHECKS_MAX = 4;
export const STEP_TEXT_MAX = 900;
/** Mirrors the table's CHECK (pg_column_size), with room: Hindi is 3 bytes a character. */
export const STEP_SET_MAX_BYTES = 20000;

/** A check asked BEFORE its step is shown; its answer is what that step works out. */
export type StepCheck = {
  kind: StepCheckKind;
  /** "<subtopic_slug>/<concept_slug>" from the question's notes chapter, or null when the chapter has none. */
  concept: string | null;
  /** The concept card's title, saved with the set so the card needs no lookup. */
  conceptName: string | null;
  question: string;
  options: CheckOption[];
  right: number;
};
export type Step = { text: string; check: StepCheck | null };
export type StepSet = { steps: Step[] };

/** What an agent writes for one question (scripts/steps/BRIEF.md). */
export type StepDraft = {
  id: string;
  steps: {
    text: string;
    check?: {
      kind: string;
      concept: string | null;
      question: string;
      right: string;
      wrongs: { text: string; why: string }[];
    };
  }[];
};

export type StepSetContext = {
  stem: string;
  context: string | null;
  /** The keyed option of an MCQ; both null for a written question. */
  correctLabel: string | null;
  correctOptionText: string | null;
  /** "<subtopic>/<concept>" keys of the question's notes chapter, each with its concept card's title. */
  concepts: Map<string, string>;
  random?: () => number;
};

export type BuildResult = { ok: true; set: StepSet; checks: number } | { ok: false; error: string };

const fail = (error: string): BuildResult => ({ ok: false, error });
const isKind = (k: unknown): k is StepCheckKind => typeof k === "string" && (STEP_CHECK_KINDS as readonly string[]).includes(k);

/** An option label printed in brackets, "(B)", in the text. */
function namesLabel(text: string, label: string): boolean {
  return new RegExp(`\\(\\s*${label}\\s*\\)`, "i").test(text);
}

/** The draft as the card will show it, or the first rule it breaks. */
export function buildStepSet(draft: StepDraft, ctx: StepSetContext): BuildResult {
  const raw = Array.isArray(draft.steps) ? draft.steps : [];
  if (raw.length < STEPS_MIN || raw.length > STEPS_MAX) return fail(`${raw.length} steps, need ${STEPS_MIN}-${STEPS_MAX}`);
  for (const [i, s] of raw.entries()) {
    if (typeof s?.text !== "string" || s.text.trim() === "") return fail(`step ${i + 1} is empty`);
    if (s.text.length > STEP_TEXT_MAX) return fail(`step ${i + 1} is too long`);
    if (!mathClosed(s.text)) return fail(`step ${i + 1} has broken maths`);
  }
  const checks = raw.filter((s) => s.check).length;
  if (checks < CHECKS_MIN || checks > CHECKS_MAX) return fail(`${checks} checks, need ${CHECKS_MIN}-${CHECKS_MAX}`);

  if (ctx.correctLabel && !namesLabel(raw[raw.length - 1].text, ctx.correctLabel)) {
    return fail(`the last step does not give option (${ctx.correctLabel})`);
  }

  const random = ctx.random ?? Math.random;
  const steps: Step[] = [];
  for (const [i, s] of raw.entries()) {
    if (!s.check) {
      steps.push({ text: s.text, check: null });
      continue;
    }
    const c = s.check;
    const at = `step ${i + 1}'s check`;
    if (!isKind(c.kind)) return fail(`${at} has kind "${String(c.kind)}"`);
    if (c.concept === null || c.concept === undefined) {
      if (ctx.concepts.size > 0) return fail(`${at} names no concept`);
    } else if (typeof c.concept !== "string" || !ctx.concepts.has(c.concept)) {
      return fail(`${at} names a concept outside the chapter: ${String(c.concept)}`);
    }
    if (typeof c.question !== "string" || c.question.trim() === "" || c.question.length > CHECK_QUESTION_MAX || !mathClosed(c.question)) {
      return fail(`${at} has a bad question`);
    }
    if (typeof c.right !== "string" || !Array.isArray(c.wrongs)) return fail(`${at} has bad options`);
    const shown = [ctx.stem, ctx.context ?? "", ...raw.slice(0, i).map((p) => p.text)].join("\n");
    if (answerShown(c.right, shown)) return fail(`${at}: its answer is already on screen`);
    if (ctx.correctOptionText && normCheckText(c.right) === normCheckText(ctx.correctOptionText)) {
      return fail(`${at} only asks the question's answer`);
    }
    const shuffled = shuffledCheckOptions(c.right, c.wrongs, random);
    if (!shuffled) return fail(`${at} has bad options`);
    steps.push({
      text: s.text,
      check: {
        kind: c.kind,
        concept: c.concept ?? null,
        conceptName: c.concept ? (ctx.concepts.get(c.concept) ?? null) : null,
        question: c.question,
        ...shuffled,
      },
    });
  }
  const set: StepSet = { steps };
  if (new TextEncoder().encode(JSON.stringify(set)).length > STEP_SET_MAX_BYTES) return fail("the set is too big");
  return { ok: true, set, checks };
}

function parseCheck(v: unknown): StepCheck | null {
  if (!v || typeof v !== "object") return null;
  const { kind, concept, conceptName, question, options, right } = v as Record<string, unknown>;
  if (!isKind(kind) || typeof question !== "string") return null;
  if (concept !== null && typeof concept !== "string") return null;
  if (conceptName !== null && typeof conceptName !== "string") return null;
  if (!Array.isArray(options) || options.length !== 3) return null;
  const opts: CheckOption[] = [];
  for (const o of options) {
    if (!o || typeof o !== "object") return null;
    const { text, why } = o as Record<string, unknown>;
    if (typeof text !== "string" || (why !== null && typeof why !== "string")) return null;
    opts.push({ text, why: why as string | null });
  }
  if (typeof right !== "number" || !Number.isInteger(right) || right < 0 || right > 2) return null;
  return { kind, concept: concept as string | null, conceptName: conceptName as string | null, question, options: opts, right };
}

/** A set read back from the table or the route; null on anything else. */
export function parseStoredSteps(v: unknown): StepSet | null {
  if (!v || typeof v !== "object" || !Array.isArray((v as { steps?: unknown }).steps)) return null;
  const raw = (v as { steps: unknown[] }).steps;
  if (raw.length < STEPS_MIN || raw.length > STEPS_MAX) return null;
  const steps: Step[] = [];
  for (const s of raw) {
    if (!s || typeof s !== "object") return null;
    const { text, check } = s as Record<string, unknown>;
    if (typeof text !== "string") return null;
    if (check === null || check === undefined) {
      steps.push({ text, check: null });
      continue;
    }
    const parsed = parseCheck(check);
    if (!parsed) return null;
    steps.push({ text, check: parsed });
  }
  return { steps };
}

/** A pick on the check before step `step`: right, wrong, skip, or null when there is no such check or pick. */
export function stepCheckResult(set: StepSet, step: number, pick: number): "right" | "wrong" | "skip" | null {
  const check = Number.isInteger(step) ? set.steps[step]?.check : null;
  if (!check || !Number.isInteger(pick)) return null;
  if (pick === CHECK_SKIP) return "skip";
  if (pick < 0 || pick > 2) return null;
  return pick === check.right ? "right" : "wrong";
}

/** Who an answer belongs to, for one kept answer per person a day: the account, else the device. */
export function stepAnswerWho(userId: string | null, deviceId: string | null): string | null {
  if (userId) return `u:${userId}`;
  if (deviceId) return `d:${deviceId}`;
  return null;
}

/** A set's checks in step order: the numbering V's "Check after N: stored K" uses. */
export function storedChecks(set: StepSet): StepCheck[] {
  return set.steps.flatMap((s) => (s.check ? [s.check] : []));
}

/**
 * What explain_question adds while checks are on and the question has a fresh
 * set (owner 2026-12-23, #3): the steps as V's source, and the stored checks V
 * names instead of writing its own (so the card and V ask the same checks).
 */
export function storedStepsNote(set: StepSet): string {
  const steps = set.steps.map((s, i) => `${i + 1}. ${s.text}`).join("\n");
  let k = 0;
  const checks = set.steps
    .map((s, i) => (s.check ? `[${++k}] before step ${i + 1}: "${s.check.question}" (answer: ${s.check.options[s.check.right].text})` : null))
    .filter(Boolean)
    .join("\n");
  return (
    `\n\nStored steps for this question, written from its solution: explain in these steps, in this order and with these results (you may join or shorten them).\n${steps}` +
    `\nStored checks:\n${checks}\nWhen you add the check of rule 7, write the one line "Check after N: stored K" instead of its four lines, K being the stored check whose answer your step N+1 works out. Write your own four lines only when no stored check fits.`
  );
}

/** What V is told while chat_settings.step_by_step is on (owner rule: V knows everything a student sees). */
export const STEPS_V_FACT =
  "On Maharashtra HSC Class 12 and CBSE Class 12 Physics, Chemistry and Mathematics questions (Browse, the PYQs chapter pages, the board book reader and past papers), " +
  "the solution can open as Step by step: the worked solution one step at a time, with a quick check before some steps (a formula, property, definition, fact or calculation) and three answers or Skip. " +
  "The next step shows once the check is answered. Still and Animated are beside it, and the card remembers the student's choice. It works signed in or out and uses none of the free answers. " +
  "A wrong first answer puts the question on a signed-in student's Review list as You missed a step check. Not every question has steps yet.";

/** The exams and subjects with step sets (owner 2026-12-23: HSC 12 and CBSE 12 PCM). */
export const STEP_BY_STEP_SUBJECTS: Record<string, readonly string[]> = {
  "Maharashtra HSC Class 12": ["Physics", "Chemistry", "Mathematics"],
  "CBSE Class 12": ["Physics", "Chemistry", "Mathematics"],
};

/** The card asks for steps only here, so no other solution waits on a request. */
export function stepsEligible(examName: string | null | undefined, subjectName: string | null | undefined): boolean {
  if (!examName || !subjectName) return false;
  return STEP_BY_STEP_SUBJECTS[examName]?.includes(subjectName) ?? false;
}
