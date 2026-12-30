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
  /** A shared check's id (step_checks), set when the set is resolved; absent on a question's own check. */
  checkId?: string;
};
export type Step = { text: string; check: StepCheck | null };
/** A set as the card, the answer route and V read it: every check filled in (resolveStepSet). */
export type StepSet = { steps: Step[] };

/**
 * A chapter's shared check (step_checks, owner 2026-12-23): a formula, property,
 * definition or fact check drafted once, checked blind once, and used by every
 * question of the chapter whose step needs it. Calculation checks are never shared.
 */
export type SharedCheck = Omit<StepCheck, "checkId"> & { id: string };
/** How a stored step names a shared check. */
export type SharedRef = { use: string };
export type StoredStep = { text: string; check: StepCheck | SharedRef | null };
/** A set as question_steps stores it: a step's check is its own, or a reference into the chapter's bank. */
export type StoredStepSet = { steps: StoredStep[] };

export const isSharedRef = (c: unknown): c is SharedRef =>
  !!c && typeof c === "object" && typeof (c as SharedRef).use === "string";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SHARED_KINDS: readonly StepCheckKind[] = ["formula", "property", "definition", "fact"];

/** What an agent writes for one check: its own, in full. */
export type CheckDraft = {
  kind: string;
  concept: string | null;
  question: string;
  right: string;
  wrongs: { text: string; why: string }[];
};

/** What an agent writes for one question (scripts/steps/BRIEF.md). */
export type StepDraft = {
  id: string;
  steps: { text: string; check?: CheckDraft | SharedRef }[];
};

export type StepSetContext = {
  stem: string;
  context: string | null;
  /** The keyed option of an MCQ; both null for a written question. */
  correctLabel: string | null;
  correctOptionText: string | null;
  /** A numeric question's keyed value, and the top of its range when it has one; null otherwise. */
  numericAnswer?: number | null;
  numericAnswerMax?: number | null;
  /** "<subtopic>/<concept>" keys of the question's notes chapter, each with its concept card's title. */
  concepts: Map<string, string>;
  /** The chapter's shared checks by id; a step may use one of these and no other. */
  bank?: Map<string, SharedCheck>;
  random?: () => number;
};

export type BuildResult = { ok: true; set: StoredStepSet; checks: number } | { ok: false; error: string };

const fail = (error: string): BuildResult => ({ ok: false, error });
const isKind = (k: unknown): k is StepCheckKind => typeof k === "string" && (STEP_CHECK_KINDS as readonly string[]).includes(k);

/** An option label printed in brackets, "(B)", in the text. */
function namesLabel(text: string, label: string): boolean {
  return new RegExp(`\\(\\s*${label}\\s*\\)`, "i").test(text);
}

/** The plain numbers written in a text: LaTeX spacing and thousands braces removed, exponents and indices kept apart. */
function numbersIn(text: string): number[] {
  const flat = text
    .replace(/\\[,;:!]|\\ /g, "")
    .replace(/\{,\}/g, "")
    .replace(/[\^_]\{[^}]*\}|[\^_]-?\d/g, " ");
  return (flat.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
}

/** A numeric key matched within rounding, or anywhere in its keyed range. */
function hitsAnswer(n: number, lo: number, hi: number | null): boolean {
  const top = hi ?? lo;
  const eps = 1e-6 * Math.max(1, Math.abs(lo), Math.abs(top));
  return n >= Math.min(lo, top) - eps && n <= Math.max(lo, top) + eps;
}

/**
 * The single value a check's answer gives: the one number after its last "=", or the one number in it.
 * An equation whose left side is a sum ("A^2 - 5A + 6I = 0") is an identity, not a value.
 */
function checkValue(right: string): number | null {
  const parts = right.split(/=|\\approx/);
  const tail = parts.pop() ?? right;
  if (parts.length > 0 && /[+-]/.test(parts.join("").replace(/^\s*\\\(\s*-?/, ""))) return null;
  const nums = numbersIn(tail);
  return nums.length === 1 ? nums[0] : null;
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

  const num = typeof ctx.numericAnswer === "number" ? ctx.numericAnswer : null;
  const numMax = typeof ctx.numericAnswerMax === "number" ? ctx.numericAnswerMax : null;
  if (num !== null && !numbersIn(raw[raw.length - 1].text).some((n) => hitsAnswer(n, num, numMax))) {
    return fail(`the last step does not give the answer ${num}`);
  }
  /** Asking for the question's own value is no check: the card would give the answer away. */
  const isOwnValue = (right: string) => {
    if (num === null) return false;
    const v = checkValue(right);
    return v !== null && hitsAnswer(v, num, numMax);
  };

  const random = ctx.random ?? Math.random;
  const steps: StoredStep[] = [];
  for (const [i, s] of raw.entries()) {
    if (!s.check) {
      steps.push({ text: s.text, check: null });
      continue;
    }
    const at = `step ${i + 1}'s check`;
    const shown = [ctx.stem, ctx.context ?? "", ...raw.slice(0, i).map((p) => p.text)].join("\n");
    if (isSharedRef(s.check)) {
      const shared = ctx.bank?.get(s.check.use);
      if (!shared) return fail(`${at} names a check outside the chapter's bank: ${s.check.use}`);
      const right = shared.options[shared.right].text;
      if (answerShown(right, shown)) return fail(`${at}: its answer is already on screen`);
      if ((ctx.correctOptionText && normCheckText(right) === normCheckText(ctx.correctOptionText)) || isOwnValue(right)) {
        return fail(`${at} only asks the question's answer`);
      }
      steps.push({ text: s.text, check: { use: shared.id } });
      continue;
    }
    const c = s.check;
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
    if (answerShown(c.right, shown)) return fail(`${at}: its answer is already on screen`);
    if ((ctx.correctOptionText && normCheckText(c.right) === normCheckText(ctx.correctOptionText)) || isOwnValue(c.right)) {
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
  const set: StoredStepSet = { steps };
  if (new TextEncoder().encode(JSON.stringify(set)).length > STEP_SET_MAX_BYTES) return fail("the set is too big");
  return { ok: true, set, checks };
}

export function parseCheck(v: unknown): StepCheck | null {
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

/** A set read back from the table; null on anything else. */
export function parseStoredSteps(v: unknown): StoredStepSet | null {
  if (!v || typeof v !== "object" || !Array.isArray((v as { steps?: unknown }).steps)) return null;
  const raw = (v as { steps: unknown[] }).steps;
  if (raw.length < STEPS_MIN || raw.length > STEPS_MAX) return null;
  const steps: StoredStep[] = [];
  for (const s of raw) {
    if (!s || typeof s !== "object") return null;
    const { text, check } = s as Record<string, unknown>;
    if (typeof text !== "string") return null;
    if (check === null || check === undefined) {
      steps.push({ text, check: null });
      continue;
    }
    if (check && typeof check === "object" && "use" in check) {
      const use = (check as { use: unknown }).use;
      if (typeof use !== "string" || !UUID_RE.test(use)) return null;
      steps.push({ text, check: { use } });
      continue;
    }
    const parsed = parseCheck(check);
    if (!parsed) return null;
    steps.push({ text, check: parsed });
  }
  return { steps };
}

/** A resolved set as the card receives it (GET /api/steps): null if it still names a shared check. */
export function parseStepSet(v: unknown): StepSet | null {
  const set = parseStoredSteps(v);
  if (!set || set.steps.some((s) => isSharedRef(s.check))) return null;
  return set as StepSet;
}

/** The shared checks a stored set names, in step order. */
export function sharedIdsOf(set: StoredStepSet): string[] {
  return set.steps.flatMap((s) => (isSharedRef(s.check) ? [s.check.use] : []));
}

/** A fixed shuffle per seed (FNV-1a, then a small generator): the same question always shows the same order. */
function seeded(seed: string): () => number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 0x01000193);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The set the card shows: each reference filled in from the bank, its answers
 * in an order fixed for this question (so the right one is not in the same
 * place on every question that uses it); a reference the bank no longer holds
 * (retired) becomes a plain step. A question's own checks pass as they are.
 */
export function resolveStepSet(set: StoredStepSet, bank: ReadonlyMap<string, SharedCheck>, questionId: string): StepSet {
  return {
    steps: set.steps.map((s) => {
      if (!isSharedRef(s.check)) return { text: s.text, check: s.check };
      const c = bank.get(s.check.use);
      if (!c) return { text: s.text, check: null };
      const random = seeded(`${questionId}:${c.id}`);
      const order = [0, 1, 2];
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const { id, ...rest } = c;
      return { text: s.text, check: { ...rest, options: order.map((k) => c.options[k]), right: order.indexOf(c.right), checkId: id } };
    }),
  };
}

/** A shared check for the chapter's bank, or the first rule it breaks. Never a calculation; always a concept. */
export function buildBankCheck(
  id: string,
  c: CheckDraft,
  concepts: ReadonlyMap<string, string>,
  random: () => number = Math.random
): { ok: true; check: SharedCheck } | { ok: false; error: string } {
  const no = (error: string) => ({ ok: false as const, error });
  if (!UUID_RE.test(id)) return no("bad id");
  if (!isKind(c.kind) || !SHARED_KINDS.includes(c.kind)) return no(`kind "${String(c.kind)}" cannot be shared`);
  if (typeof c.concept !== "string" || !concepts.has(c.concept)) return no(`concept outside the chapter: ${String(c.concept)}`);
  if (typeof c.question !== "string" || c.question.trim() === "" || c.question.length > CHECK_QUESTION_MAX || !mathClosed(c.question)) {
    return no("bad question");
  }
  if (typeof c.right !== "string" || !Array.isArray(c.wrongs)) return no("bad options");
  const shuffled = shuffledCheckOptions(c.right, c.wrongs, random);
  if (!shuffled) return no("bad options");
  return { ok: true, check: { id, kind: c.kind, concept: c.concept, conceptName: concepts.get(c.concept) ?? null, question: c.question, ...shuffled } };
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

/**
 * The exams and subjects with step sets (owner 2026-12-23: HSC 12 and CBSE 12 PCM;
 * 2026-12-25: all of MHT-CET and NDA's four science and maths subjects; 2026-12-27: JEE Mains).
 * Subject names are the bank's own: MHT-CET and JEE Mains say "Maths".
 */
export const STEP_BY_STEP_SUBJECTS: Record<string, readonly string[]> = {
  "Maharashtra HSC Class 12": ["Physics", "Chemistry", "Mathematics"],
  "CBSE Class 12": ["Physics", "Chemistry", "Mathematics"],
  "MHT-CET": ["Physics", "Chemistry", "Maths", "Biology"],
  NDA: ["Mathematics", "Physics", "Chemistry", "Biology"],
  "JEE Mains": ["Maths", "Physics", "Chemistry"],
};

/** "A and B" / "A, B and C" */
function andList(xs: readonly string[]): string {
  return xs.length < 2 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}

/**
 * What V is told while chat_settings.step_by_step is on (owner rule: V knows everything a student sees).
 * Built from STEP_BY_STEP_SUBJECTS, so a newly covered exam reaches V with the cards (it once named only HSC 12 and CBSE 12).
 */
export const STEPS_V_FACT =
  `On ${andList(Object.entries(STEP_BY_STEP_SUBJECTS).map(([exam, subjects]) => `${exam} ${andList(subjects)}`))} questions (Browse, the PYQs chapter pages, the board book reader and past papers), ` +
  "the solution can open as Step by step: the worked solution one step at a time, with a quick check before some steps (a formula, property, definition, fact or calculation) and three answers or Skip. " +
  "The next step shows once the check is answered. Still and Animated are beside it, and the card remembers the student's choice. It works signed in or out and uses none of the free answers. " +
  "A wrong first answer puts the question on a signed-in student's Review list as You missed a step check. Not every question has steps yet.";

/** The card asks for steps only here, so no other solution waits on a request. */
export function stepsEligible(examName: string | null | undefined, subjectName: string | null | undefined): boolean {
  if (!examName || !subjectName) return false;
  return STEP_BY_STEP_SUBJECTS[examName]?.includes(subjectName) ?? false;
}
