/**
 * The CLAT 2027 score calculator's marking (pure; client and server).
 *
 * The Consortium marks a paper OMR sheet and posts no response sheet, so the
 * student picks their booklet's set and taps the 120 answers they marked.
 * Those travel as one 120-letter string ("A".."D", "-" for blank) in THEIR
 * set's numbering, plus the set; toSetO turns them into Set O numbers, the
 * numbering of the bank and the key.
 *
 * The key is the published clat-2027 mock's (clatServer.ts reads it): until the
 * Consortium posts its provisional key (9 Dec 2026), that is PYQ Vault's key,
 * two blind solves that agreed on all 120. CLAT_ARGUED names the questions
 * that can be read two ways; the page shows how far a student's score could
 * rise if the Consortium takes the other reading. Empty it once its key is in.
 *
 * REFUSE RATHER THAN GUESS, as in score.ts: a key that does not cover every
 * question once, or misses an answer, is an error, never a partial score.
 */
import { SITE_URL } from "@/lib/brand";
import { computeScore, type Score, type SheetItem } from "./score";
import { CLAT_CALC_PAPER, CLAT_CALC_SECTIONS, CLAT_QUESTION_COUNT } from "./clatPaper";
import { CLAT_SET_ORDER } from "./clatSets";

export { CLAT_CALC_PAPER, CLAT_CALC_SECTIONS, CLAT_QUESTION_COUNT } from "./clatPaper";

export type ClatLabel = "A" | "B" | "C" | "D";
export type ClatSet = keyof typeof CLAT_SET_ORDER;
export type KeyBy = "pyqvault" | "consortium";

export const CLAT_SETS: readonly ClatSet[] = ["O", "*", "^", "#"];

/**
 * The sitting the calculator marks. `keyBy` flips to "consortium" in the commit
 * that applies the Consortium's key to the bank (scripts/clat/README.md).
 */
export const CLAT_SITTING = {
  sitting: "clat-2027",
  mockSlug: "clat-2027",
  examDate: "2026-12-06",
  title: "CLAT 2027",
  keyBy: "pyqvault" as KeyBy,
} as const;

/**
 * Questions with a second defensible reading, in Set O numbers: `alt` = the
 * other answer the Consortium might accept, `drop` = it might withdraw it.
 * The same six as the answer-key post (blog clat-2027-answer-key).
 */
export const CLAT_ARGUED: Readonly<Record<number, { alt: ClatLabel[] } | { drop: true }>> = {
  38: { drop: true },
  83: { alt: ["D"] },
  84: { alt: ["A"] },
  101: { alt: ["C"] },
  104: { alt: ["A"] },
  112: { alt: ["C"] },
};

/** One question of the key, in Set O numbers. `label` null only on a grace question. */
export type KeySlot = { number: number; label: ClatLabel | null; grace: boolean };

const ANSWERS_RE = /^[ABCD-]{120}$/;

export type ParsedAnswers = { ok: true; answers: (ClatLabel | null)[] } | { ok: false; error: string };

export function parseAnswers(raw: string): ParsedAnswers {
  if (!ANSWERS_RE.test(raw)) return { ok: false, error: "Send all 120 answers as A, B, C, D or blank." };
  return { ok: true, answers: [...raw].map((c) => (c === "-" ? null : (c as ClatLabel))) };
}

export function encodeAnswers(answers: readonly (ClatLabel | null)[]): string {
  return answers.map((a) => a ?? "-").join("");
}

export function parseSet(raw: unknown): ClatSet | null {
  return CLAT_SETS.includes(raw as ClatSet) ? (raw as ClatSet) : null;
}

/** A student's answers in their set's numbering, as Set O numbers. */
export function toSetO(set: ClatSet, answers: readonly (ClatLabel | null)[]): (ClatLabel | null)[] {
  const out: (ClatLabel | null)[] = Array.from({ length: CLAT_QUESTION_COUNT }, () => null);
  CLAT_SET_ORDER[set].forEach((o, i) => {
    out[o - 1] = answers[i] ?? null;
  });
  return out;
}

/** The number a Set O question carries in another set's booklet. */
export function setNumber(set: ClatSet, oNumber: number): number {
  return (CLAT_SET_ORDER[set] as readonly number[]).indexOf(oNumber) + 1;
}

function sectionOf(n: number): string {
  return CLAT_CALC_SECTIONS.find((s) => n >= s.from && n <= s.to)!.key;
}

export type ClatMarked =
  | {
      ok: true;
      score: Score;
      /** Set O numbers answered wrong (grace excluded), in paper order. */
      wrong: number[];
      /** Set O numbers left blank (grace excluded). */
      blank: number[];
      /** Grace questions: a mark for everyone. */
      grace: number[];
      /** Argued questions where the other reading would add marks, with how many. */
      argued: { number: number; gain: number }[];
      /** The score if every argued question went the student's way. */
      upTo: number;
    }
  | { ok: false; error: string };

export function markAnswers(key: readonly KeySlot[], answers: readonly (ClatLabel | null)[]): ClatMarked {
  if (answers.length !== CLAT_QUESTION_COUNT) return { ok: false, error: `Expected ${CLAT_QUESTION_COUNT} answers.` };
  const byNumber = new Map<number, KeySlot>();
  for (const k of key) {
    if (byNumber.has(k.number)) return { ok: false, error: `The key has question ${k.number} twice.` };
    byNumber.set(k.number, k);
  }
  const { correct, wrong: wrongMark } = CLAT_CALC_PAPER.marking;

  const items: SheetItem[] = [];
  const wrong: number[] = [];
  const blank: number[] = [];
  const grace: number[] = [];
  const argued: { number: number; gain: number }[] = [];
  for (let n = 1; n <= CLAT_QUESTION_COUNT; n++) {
    const k = byNumber.get(n);
    if (!k) return { ok: false, error: `The key has no question ${n}.` };
    const section = sectionOf(n);
    const given = answers[n - 1];
    if (k.grace) {
      grace.push(n);
      items.push({ section, outcome: "bonus" });
      continue;
    }
    if (!k.label) return { ok: false, error: `The key has no answer for question ${n}.` };
    const outcome = given === null ? "blank" : given === k.label ? "right" : "wrong";
    if (outcome === "blank") blank.push(n);
    if (outcome === "wrong") wrong.push(n);
    items.push({ section, outcome });

    const other = CLAT_ARGUED[n];
    if (other && outcome !== "right") {
      const lost = outcome === "wrong" ? correct - wrongMark : correct;
      if ("drop" in other) argued.push({ number: n, gain: lost });
      else if (given !== null && other.alt.includes(given)) argued.push({ number: n, gain: lost });
    }
  }
  if (byNumber.size !== CLAT_QUESTION_COUNT) return { ok: false, error: "The key has questions outside 1 to 120." };

  const scored = computeScore(CLAT_CALC_PAPER, items);
  if (!scored.ok) return scored;
  const upTo = scored.score.total + argued.reduce((a, x) => a + x.gain, 0);
  return { ok: true, score: scored.score, wrong, blank, grace, argued, upTo };
}

export function keyName(keyBy: KeyBy): string {
  return keyBy === "consortium" ? "the Consortium's answer key" : "PYQ Vault's answer key";
}

export function clatShareText(p: { total: number; max: number; keyBy: KeyBy }): string {
  const url = `${SITE_URL}/score-calculator/clat?utm_source=share&utm_medium=score&utm_campaign=score-calc`;
  return `I scored ${p.total}/${p.max} in ${CLAT_SITTING.title} on ${keyName(p.keyBy)}. Check yours in 2 minutes: ${url}`;
}
