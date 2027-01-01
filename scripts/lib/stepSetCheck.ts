/**
 * Does a step set written by hand keep the rules the drafted ones were built
 * under (lib/steps buildStepSet, scripts/steps/assemble.ts)? Used when a
 * question is corrected and its set is rewritten with it. Pure; the set is
 * checked as it is, never reshuffled. Spec: tests/step-set-check.test.ts.
 */
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { buildStepSet, isSharedRef, parseStoredSteps, type StepSetContext, type StoredStepSet } from "../../src/lib/steps/core";
import { solutionProblems } from "./solutionText";

export function stepSetProblems(raw: StoredStepSet, ctx: StepSetContext): string[] {
  const set = parseStoredSteps(raw);
  if (!set) return ["not a stored step set"];
  const out: string[] = [];
  const built = buildStepSet(
    {
      id: "",
      steps: set.steps.map((s) => {
        if (!s.check) return { text: s.text };
        if (isSharedRef(s.check)) return { text: s.text, check: s.check };
        const { kind, concept, question, options, right } = s.check;
        return { text: s.text, check: { kind, concept, question, right: options[right].text, wrongs: options.flatMap((o, i) => (i === right ? [] : [{ text: o.text, why: o.why ?? "" }])) } };
      }),
    },
    ctx,
  );
  if (!built.ok) out.push(built.error);
  set.steps.forEach((s, i) => {
    const own = s.check && !isSharedRef(s.check) ? s.check : null;
    if (own?.concept && ctx.concepts.get(own.concept) !== own.conceptName) out.push(`step ${i + 1}: its concept title is not the notes' one`);
    for (const t of [s.text, ...(own ? [own.question, ...own.options.flatMap((o) => [o.text, o.why ?? ""])] : [])]) {
      if (t) for (const why of solutionProblems(t)) out.push(`step ${i + 1}: ${why}`);
    }
    if (hasMethodNote(s.text)) out.push(`step ${i + 1}: a method note`);
  });
  return [...new Set(out)];
}
