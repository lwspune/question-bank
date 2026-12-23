/**
 * Is a hint fit to show? (migration 0370, the card's Hint button, 2026-12-23.)
 *
 * A hint comes BEFORE an answer, so its one job is to help without saying the
 * answer. The database CHECK (questions_hint_shape) holds the shape only, since
 * it cannot read the options or the key. This reads them: every write path
 * (scripts/hints/apply.ts) runs it and refuses a hint with any problem.
 *
 * What counts as giving the answer away:
 *   - an MCQ hint naming an option letter ("(B)", "option B"): pointing at a
 *     letter is the answer;
 *   - the correct option's text, LaTeX or plain, unless the stem prints it
 *     already (then the student has it anyway);
 *   - a numeric answer, as a whole number, unless the stem prints it;
 *   - a phrase that announces the answer ("the answer is", "the correct option").
 * A written (subjective) question has no option to leak: a "how to start" hint
 * is the point there, so only the shape and phrase rules apply.
 *
 * Pure. Spec: tests/hint-check.test.ts.
 */
import { hasMethodNote } from "./methodNotes";

export type HintQuestion = {
  format: "mcq" | "subjective" | "numeric";
  text: string;
  context: string | null;
  options: { label: string; text: string; isCorrect: boolean }[];
  numericAnswer: number | null;
};

export const HINT_MIN = 20;
export const HINT_MAX = 400;

/** Text with LaTeX and spacing flattened, so "\(2 \times 10^8\) m/s" and "2 x 10^8 m/s" compare equal. */
function flat(s: string): string {
  return s
    .replace(/\\[()[\]]/g, "")
    .replace(/\\times|×|\\cdot|·/g, "x")
    .replace(/\\(?:mathrm|text|textrm|mathbf|operatorname)\s*/g, "")
    .replace(/\\,|\\;|\\!|\\ /g, "")
    .replace(/[\\{}$\s]/g, "")
    .toLowerCase();
}

/** A short number ("6", "12", "0.5") matched as a whole number, never inside "16". */
function hasNumber(haystack: string, n: string): boolean {
  const esc = n.replace(/\./g, "\\.");
  return new RegExp(`(?<![\\d.])${esc}(?![\\d]|\\.\\d)`).test(haystack);
}

function formatNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(10)));
}

const SHORT_NUMBER = /^-?\d+(\.\d+)?$/;

export function hintProblems(hint: string, q: HintQuestion): string[] {
  const problems: string[] = [];
  const len = [...hint].length;
  if (len < HINT_MIN || len > HINT_MAX) problems.push(`length ${len} (must be ${HINT_MIN}-${HINT_MAX})`);
  if (/\r|\n/.test(hint)) problems.push("more than one paragraph");
  if (/\|\s*-{3}/.test(hint)) problems.push("holds a table");
  if (hasMethodNote(hint)) problems.push("method note");
  if (/[—–]| -- /.test(hint)) problems.push("dash (use a full stop, colon, comma or brackets)");
  const opens = (hint.match(/\\\(/g) ?? []).length + (hint.match(/\\\[/g) ?? []).length;
  const closes = (hint.match(/\\\)/g) ?? []).length + (hint.match(/\\\]/g) ?? []).length;
  if (opens !== closes) problems.push("unbalanced math delimiters");
  // "the stored answer" is the database's voice; "energy stored in a capacitor" is physics.
  if (/\bstored\s+(?:answer|key|option|solution|value)|\b(?:answer|key|option|solution|value)\s+stored\b/i.test(hint)) {
    problems.push("says stored");
  }
  if (/\b(the|your)\s+(correct\s+|right\s+)?answer\s+(is|will be|must be)\b|\b(correct|right)\s+(option|choice)\b|\bthe correct answer\b/i.test(hint)) {
    problems.push("announces the answer");
  }

  const stem = `${q.text}\n${q.context ?? ""}`;
  if (q.format === "mcq") {
    const letter =
      // Capitals only: options print as (A)-(D) on the site, and "(c)" is the speed of light.
      /(^|[^A-Za-z0-9\\])\(([A-E])\)/.exec(hint) && !/\b(Assertion|Reason)\s*\([AR]\)/.test(hint)
        ? true
        : /\boption\s*\(?[A-Ea-e]\b/i.test(hint);
    if (letter) problems.push("names an option letter");
    for (const o of q.options.filter((x) => x.isCorrect)) {
      const opt = flat(o.text);
      if (!opt) continue;
      if (SHORT_NUMBER.test(opt) && opt.length <= 3) {
        if (hasNumber(flat(hint), opt) && !hasNumber(flat(stem), opt)) problems.push("gives the correct option");
      } else if (opt.length >= 3 && flat(hint).includes(opt) && !flat(stem).includes(opt)) {
        problems.push("gives the correct option");
      }
    }
  }
  if (q.format === "numeric" && q.numericAnswer !== null) {
    const n = formatNumber(q.numericAnswer);
    if (hasNumber(flat(hint), n) && !hasNumber(flat(stem), n)) problems.push("gives the numeric answer");
  }
  return [...new Set(problems)];
}
