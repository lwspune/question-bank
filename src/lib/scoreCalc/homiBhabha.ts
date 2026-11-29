/**
 * The Homi Bhabha score calculator's marking (pure; client and server).
 *
 * There is no response sheet to read: MSTA marks a paper OMR sheet, so the
 * student taps the 100 answers they marked in their question booklet. Those
 * travel as one 100-letter string ("A".."D", "-" for blank), the form the
 * browser keeps on the phone and the route accepts.
 *
 * The key is the published 2026 mock's (homiBhabhaServer.ts reads it): until
 * MSTA posts its own, that is PYQ Vault's key, two blind solves ruled by hand.
 * Its four questions with no right answer as printed (Q36, Q62, Q71, Q89) are
 * GRACE there, and here too: a mark for everyone, whatever they marked (owner,
 * 2026-11-29), and never listed as a mistake.
 *
 * REFUSE RATHER THAN GUESS, as in score.ts: a key that does not cover every
 * question once, or misses an answer, is an error, never a partial score.
 */
import { SITE_URL } from "@/lib/brand";
import { computeScore, type Score, type SheetItem } from "./score";
import { HB_QUESTION_COUNT, HB_SECTIONS, HOMI_BHABHA_CALC_PAPER } from "./homiBhabhaPaper";

export { HB_QUESTION_COUNT, HB_SECTIONS, HOMI_BHABHA_CALC_PAPER } from "./homiBhabhaPaper";

export type HbLabel = "A" | "B" | "C" | "D";
export type KeyBy = "pyqvault" | "msta";

/**
 * The sitting the calculator marks. `keyBy` flips to "msta" in the commit that
 * applies MSTA's key to the bank (scripts/homi-bhabha/README.md, hb-9-2026).
 */
export const HB_SITTING = {
  sitting: "hb-9-2026",
  mockSlug: "hb-9-2026",
  examDate: "2026-11-28",
  title: "Homi Bhabha 2026 Std IX",
  keyBy: "pyqvault" as KeyBy,
} as const;

/** One question of the key. `label` null only on a grace question. */
export type KeySlot = { number: number; label: HbLabel | null; grace: boolean };

const ANSWERS_RE = /^[ABCD-]{100}$/;

export type ParsedAnswers = { ok: true; answers: (HbLabel | null)[] } | { ok: false; error: string };

export function parseAnswers(raw: string): ParsedAnswers {
  if (!ANSWERS_RE.test(raw)) return { ok: false, error: "Send all 100 answers as A, B, C, D or blank." };
  return { ok: true, answers: [...raw].map((c) => (c === "-" ? null : (c as HbLabel))) };
}

export function encodeAnswers(answers: readonly (HbLabel | null)[]): string {
  return answers.map((a) => a ?? "-").join("");
}

function sectionOf(n: number): string {
  return HB_SECTIONS.find((s) => n >= s.from && n <= s.to)!.key;
}

export type HbMarked =
  | {
      ok: true;
      score: Score;
      /** Question numbers answered wrong (grace excluded), in paper order. */
      wrong: number[];
      /** Question numbers left blank (grace excluded). */
      blank: number[];
      /** Grace question numbers: a mark for everyone. */
      grace: number[];
    }
  | { ok: false; error: string };

export function markAnswers(key: readonly KeySlot[], answers: readonly (HbLabel | null)[]): HbMarked {
  if (answers.length !== HB_QUESTION_COUNT) return { ok: false, error: `Expected ${HB_QUESTION_COUNT} answers.` };
  const byNumber = new Map<number, KeySlot>();
  for (const k of key) {
    if (byNumber.has(k.number)) return { ok: false, error: `The key has question ${k.number} twice.` };
    byNumber.set(k.number, k);
  }

  const items: SheetItem[] = [];
  const wrong: number[] = [];
  const blank: number[] = [];
  const grace: number[] = [];
  for (let n = 1; n <= HB_QUESTION_COUNT; n++) {
    const k = byNumber.get(n);
    if (!k) return { ok: false, error: `The key has no question ${n}.` };
    const section = sectionOf(n);
    const given = answers[n - 1];
    if (k.grace) {
      grace.push(n);
      items.push({ section, outcome: "bonus" });
    } else if (!k.label) {
      return { ok: false, error: `The key has no answer for question ${n}.` };
    } else if (given === null) {
      blank.push(n);
      items.push({ section, outcome: "blank" });
    } else if (given === k.label) {
      items.push({ section, outcome: "right" });
    } else {
      wrong.push(n);
      items.push({ section, outcome: "wrong" });
    }
  }
  if (byNumber.size !== HB_QUESTION_COUNT) return { ok: false, error: "The key has questions outside 1 to 100." };

  const scored = computeScore(HOMI_BHABHA_CALC_PAPER, items);
  if (!scored.ok) return scored;
  return { ok: true, score: scored.score, wrong, blank, grace };
}

/**
 * The score with the grace marks taken out, for "What this means" only. Three
 * of the four 2026 grace questions are in Biology, so with them in, free marks
 * would decide which section "carried your score". The shown score keeps them.
 */
export function insightScore(score: Score): Score {
  return {
    ...score,
    total: score.total - score.bonus,
    max: score.max - score.bonus,
    bonus: 0,
    sections: score.sections.map((s) => ({ ...s, marks: s.marks - s.bonus, max: s.max - s.bonus, bonus: 0 })),
  };
}

export function keyName(keyBy: KeyBy): string {
  return keyBy === "msta" ? "MSTA's answer key" : "PYQ Vault's answer key";
}

export function hbShareText(p: { total: number; max: number; keyBy: KeyBy }): string {
  const url = `${SITE_URL}/score-calculator/homi-bhabha?utm_source=share&utm_medium=score&utm_campaign=score-calc`;
  return `I scored ${p.total}/${p.max} in ${HB_SITTING.title} on ${keyName(p.keyBy)}. Check yours in 2 minutes: ${url}`;
}
