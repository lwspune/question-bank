/**
 * One sheet's answer from Claude, turned into a grade.json and checked by the
 * SAME checker the online lane uses (checkSheet), plus the two things only an
 * offline test can check (OFFLINE.md): the scheme's attempt-any choices, and
 * that no mark sits on a page that was skipped as blank. PURE.
 *
 * Claude names questions by their printed number; the scheme turns that into
 * a position and supplies each question's maximum, so a grade can never carry
 * a maximum the scheme does not.
 */
import { checkSheet, type SheetCheck } from "@/lib/answerSheets/marking";
import type { GradeEntry, GradeOutcome } from "@/lib/answerSheets/grade";
import type { MarkKind } from "@/lib/answerSheets/pageMarks";
import { schemeItems, type Scheme } from "./scheme";

export type ModelGrade = {
  wentWell: string;
  nextSteps: string;
  grades: {
    number: string;
    outcome: GradeOutcome;
    awarded: number | null;
    earned: string;
    missing: string;
    cause: string;
    topic: string;
  }[];
  marks: {
    page: number;
    number: string;
    kind: MarkKind;
    x: number;
    y: number;
    w: number | null;
    h: number | null;
    text: string | null;
    to: { x: number; y: number } | null;
  }[];
  /** Readings Claude is unsure of: the owner looks at these. */
  checkThese: { number: string; why: string }[];
};

export type SheetResult =
  | { ok: true; check: Extract<SheetCheck, { ok: true }>; gradeFile: Record<string, unknown>; checkThese: string[] }
  | { ok: false; errors: string[] };

function choiceErrors(scheme: Scheme, outcomes: Map<string, GradeOutcome>): string[] {
  const errors: string[] = [];
  for (const c of scheme.choices) {
    const scored = c.numbers.filter((n) => outcomes.get(n) === "scored");
    if (scored.length > c.attempt) {
      errors.push(
        `${c.section}: ${scored.length} answers are scored but the paper says attempt any ${c.attempt}. Score the first ${c.attempt} written and mark the rest not_counted.`,
      );
      continue;
    }
    for (const n of c.numbers.filter((m) => outcomes.get(m) === "not_counted")) {
      if (scored.length < c.attempt) {
        errors.push(
          `${c.section}: Q.${n} is not_counted, but only ${scored.length} of the ${c.attempt} answers allowed is scored. Score it instead.`,
        );
      }
    }
  }
  return errors;
}

export function gradeSheet(input: { scheme: Scheme; output: ModelGrade; pageCount: number; sentPages: number[] }): SheetResult {
  const { scheme, output, pageCount } = input;
  const items = schemeItems(scheme);
  const byNumber = new Map(items.map((it) => [it.printedNumber, it]));
  const sent = new Set(input.sentPages);
  const errors: string[] = [];

  const grades: GradeEntry[] = [];
  const outcomes = new Map<string, GradeOutcome>();
  for (const g of output.grades ?? []) {
    const it = byNumber.get(g.number);
    if (!it) {
      errors.push(`Grade for Q.${g.number}: that number is not in the scheme.`);
      continue;
    }
    outcomes.set(g.number, g.outcome);
    grades.push({
      position: it.position,
      max: it.marks as number,
      outcome: g.outcome,
      awarded: g.awarded,
      earned: g.earned ?? "",
      missing: g.missing ?? "",
      cause: g.cause ?? "",
      topic: g.topic ?? "",
    });
  }

  const marks: Record<string, unknown>[] = [];
  (output.marks ?? []).forEach((m, i) => {
    const it = byNumber.get(m.number);
    if (!it) {
      errors.push(`Mark ${i + 1}: Q.${m.number} is not in the scheme.`);
      return;
    }
    if (!sent.has(m.page)) errors.push(`Mark ${i + 1} is on page ${m.page}, which was not sent (it was blank).`);
    // The shared checker reads a present w/h/to as "given": leave out what is null.
    const mark: Record<string, unknown> = { page: m.page, position: it.position, kind: m.kind, x: m.x, y: m.y };
    if (m.w !== null && m.w !== undefined) mark.w = m.w;
    if (m.h !== null && m.h !== undefined) mark.h = m.h;
    if (m.text) mark.text = m.text;
    if (m.to) mark.to = m.to;
    marks.push(mark);
  });

  errors.push(...choiceErrors(scheme, outcomes));

  const gradeFile = { wentWell: output.wentWell, nextSteps: output.nextSteps, grades, marks };
  const check = checkSheet({ items, totalMarks: scheme.totalMarks, file: gradeFile, pageCount });
  if (!check.ok) errors.push(...check.errors);
  if (errors.length > 0 || !check.ok) return { ok: false, errors };

  const checkThese = (output.checkThese ?? []).map((c) => `Q.${c.number}: ${c.why}`);
  return { ok: true, check, gradeFile, checkThese };
}
