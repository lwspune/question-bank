/**
 * Pure rules for auditing a /notes chapter `intro` (and the subtopic prose
 * around it). Shared by the prod-contract gate (tests/notes-intro-counts
 * .test.ts) and the triage probe (scripts/notes-intro-audit.ts) so the two
 * cannot answer the same question differently.
 *
 * Spec: tests/notes-intro-audit.test.ts.
 */

/**
 * "165 past-year questions", "40 PYQs", and the HYPHENATED attributive form
 * "a steady 63-PYQ chapter", which a whitespace-only separator misses — that
 * gap was real: Differential Equations sat at a stale 63 through a whole
 * backfill pass because of it.
 *
 * TWO DIGITS MINIMUM, deliberately. "roughly one to two questions on every
 * shift" has no digits at all, and a single digit in this prose is almost
 * always a count of TECHNIQUES ("4 recognitions cover them"), not of bank
 * rows. Requiring two digits costs a real claim only for chapters under ten
 * questions, which are too thin to have notes at all.
 */
const COUNT_CLAIM = /(\d{1,3}(?:,\d{3})+|\d{2,4})[\s-]+(?:past-year[\s-]+)?(?:PYQs?|questions)/gi;

/**
 * Numbers from here to YEAR_LIKE_MAX read as years ("The 2025 questions were mostly
 * on decay"), not counts. Safe because no chapter comes near: the largest held
 * 1,036 PUBLIC questions on 2026-11-05, and tests/notes-intro-counts.test.ts fails
 * if a live chapter ever reaches YEAR_LIKE_MIN, so this can never hide a real count.
 */
export const YEAR_LIKE_MIN = 1990;
export const YEAR_LIKE_MAX = 2099;

/** Every bank-size claim stated in `text`, in the order they appear. */
export function extractCountClaims(text: string): number[] {
  return [...text.matchAll(COUNT_CLAIM)]
    .map((m) => Number(m[1].replace(/,/g, "")))
    .filter((n) => n < YEAR_LIKE_MIN || n > YEAR_LIKE_MAX);
}

/**
 * "22 of them HARD" / "3 of them are HARD": a count of HARD questions stated
 * beside a bank count (2026-11-17, SUGGESTIONS 2026-09-14: the plain count claim
 * above cannot see a number that names no unit, so these drifted unguarded).
 * Checked against the chapter's or one subtopic's live HARD count.
 */
const HARD_CLAIM = /(\d{1,4}) of them (?:are |were )?(?:marked )?HARD\b/g;

export function extractHardClaims(text: string): number[] {
  return [...text.matchAll(HARD_CLAIM)].map((m) => Number(m[1]));
}

/**
 * Every other "N of them" claim (2026-11-17, SUGGESTIONS 2026-09-14), classed by
 * what follows it so the gate can check it against the matching live count:
 * a difficulty ("820 of them EASY"), the numeric-answer format ("60 of them ask
 * for a number") or MCQ ("169 of them are multiple choice"). `other` is a claim
 * about content ("71 of them are linear equations") that no count can check;
 * the gate requires it to be on a hand-checked list, so a new one cannot slip in.
 * "N of them HARD" is extractHardClaims' and is skipped here.
 */
export type OfThemClass = "EASY" | "MODERATE" | "MODERATE_OR_HARD" | "numeric" | "mcq" | "other";

const OF_THEM = /(\d[\d,]*) of (?:them|these|those)\b([^.;:]{0,60})/g;

export function extractOfThemClaims(text: string): { n: number; cls: OfThemClass }[] {
  const out: { n: number; cls: OfThemClass }[] = [];
  for (const m of text.matchAll(OF_THEM)) {
    const rest = m[2].replace(/^,?\s*(?:are|were)?\s*/, "");
    let cls: OfThemClass;
    if (/^(?:marked )?HARD\b/.test(rest)) continue;
    else if (/^MODERATE or HARD\b/.test(rest)) cls = "MODERATE_OR_HARD";
    else if (/^MODERATE\b/.test(rest)) cls = "MODERATE";
    else if (/^EASY\b/.test(rest)) cls = "EASY";
    else if (/^(?:ask for a (?:number|numerical answer)|have a numerical answer|numerical answer)\b/.test(rest)) cls = "numeric";
    else if (/^multiple choice\b/.test(rest)) cls = "mcq";
    else cls = "other";
    out.push({ n: Number(m[1].replace(/,/g, "")), cls });
  }
  return out;
}

/**
 * The counts a chapter's prose may legitimately state: its own total, any one
 * subtopic's count, or the sum of TWO subtopics.
 *
 * The pair sum is not a loophole — it is how these intros actually talk.
 * Mathematical Logic says "drill Negation and Finding Truth Values first — 30
 * questions" (14 + 16), and Indefinite Integration refers to "the chapter's 47
 * trig integrals" (12 + 35). Without it, a backfill would "correct" a right
 * number into a wrong one. A subtopic is never paired with itself.
 *
 * `yearCounts` are the chapter's and each subtopic's count for one PYQ year
 * ("Thirty-two of their 53 questions" about the 2025 shifts). They are accepted
 * singly and never summed: no intro adds two years' counts.
 */
export function allowedCounts(
  chapterTotal: number,
  subtopicCounts: readonly number[],
  yearCounts: readonly number[] = []
): Set<number> {
  const allowed = new Set<number>([chapterTotal, ...subtopicCounts, ...yearCounts]);
  for (let i = 0; i < subtopicCounts.length; i++) {
    for (let j = i + 1; j < subtopicCounts.length; j++) {
      allowed.add(subtopicCounts[i] + subtopicCounts[j]);
    }
  }
  return allowed;
}

/**
 * How many items a `(1) … (2) … (3) …` prose list enumerates — the shape a
 * chapter intro takes when it lists its own subtopics.
 *
 * The run must START at (1) and ascend by one. That is what rules out the two
 * false positives in this corpus: "the linear-argument (1/a) rule" is not a
 * marker at all (no closing paren after the digits), and a back-reference like
 * "see (2) above" does not open a list.
 *
 * Why this is worth measuring: whatever the intro enumerates, the chapter
 * landing already renders directly beneath it as one card per subtopic, with a
 * one-line definition and a LIVE count. The prose copy is the same information
 * twice and is the copy that goes stale.
 */
export function enumeratedItems(text: string): number {
  const markers = [...text.matchAll(/\((\d+)\)/g)].map((m) => Number(m[1]));
  let n = 0;
  for (const marker of markers) {
    if (marker !== n + 1) break;
    n++;
  }
  return n;
}

/**
 * Words in the longest sentence of `text`.
 *
 * Splits at `.`/`!`/`?` (and the Hindi danda `।`) FOLLOWED BY WHITESPACE or the end, the same naive-but-safe rule
 * `firstSentence` uses in cardBlurb.ts — a decimal ("2.5 metres") is safe
 * because no space follows its point.
 *
 * A long sentence is the readable symptom of the enumeration: the six-movement
 * list reaches 156 words in one sentence, rendered as a single unbroken <p>.
 */
export function longestSentenceWords(text: string): number {
  return text
    .split(/[.!?।](?=\s|$)/)
    .map((s) => s.trim())
    .filter(Boolean)
    .reduce((max, s) => Math.max(max, s.split(/\s+/).length), 0);
}

/**
 * Does the intro's FIRST sentence state a fact about the bank?
 *
 * The hero collapses the intro behind "Read more", so the first sentence is
 * the one a phone shows and the one an AI search engine quotes. A bank fact
 * is a digit ("165 past-year questions across 2017–2026", "about a dozen PYQs
 * across 2017 to 2025"), a spelled-out count ("thirty-five past-year
 * questions") or a per-paper rate ("about three questions a paper") — all
 * three are how these intros talk, and any of them tells the reader what the
 * chapter IS before the prose tells them what it is about.
 *
 * Measured 2026-09-29: 137 of 151 shipped intros already did; the 14 that
 * opened on a definition ("A vector is a quantity with both magnitude AND
 * direction") were reordered the same day. Reported by `npm run notes:intro`
 * so a new chapter cannot quietly regress it.
 */
export function leadsWithBankFact(intro: string): boolean {
  const first = intro.split(/[.!?।](?=\s|$)/)[0] ?? "";
  return BANK_FACT.test(first);
}

const BANK_FACT =
  /\d|\b(?:dozen|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\b|questions? a paper/i;

/**
 * Numbers in a chapter's prose that are NOT bank counts, as
 * `<subjectRoute>/<chapterSlug>` → the exempt values.
 *
 * Declared rather than absorbed into a looser regex, so each one stays a human
 * decision visible in review — and declared HERE rather than in the gate, so
 * the gate and `npm run notes:intro` cannot disagree about what counts as a
 * claim. They did briefly: the probe reported a finding the gate exempted.
 */
export const NON_BANK_NUMBERS: Record<string, readonly number[]> = {
  // "100 questions in 120 minutes at plus one and minus one-third" — the shape
  // of the CDS paper, not a claim about our bank.
  "cds-maths/number-system": [100],
  // "60 minutes for 100 questions": the SSC CHSL Tier I paper.
  "ssc-chsl-english/spotting-errors": [100],
  "ssc-chsl-reasoning/series": [100],
  "ssc-chsl-reasoning/analogy": [100],
  "ssc-chsl-reasoning/arithmetic-reasoning": [100],
  "ssc-chsl-reasoning/mirror-images": [100],
  "ssc-chsl-reasoning/non-verbal": [100],
  "ssc-chsl-reasoning/syllogism": [100],
  "ssc-chsl-reasoning/calendar-clock": [100],
  "ssc-chsl-reasoning/embedded-figures": [100],
  "ssc-chsl-reasoning/direction-and-distance": [100],
  "ssc-chsl-reasoning/classification": [100],
  // "90 minutes for 100 questions": the RRB NTPC CBT 1 paper.
  "rrb-ntpc-maths/ratio": [100],
  "rrb-ntpc-undergraduate-reasoning/alphabet-number": [100],
  "rrb-ntpc-undergraduate-computer/computer-fundamentals": [100],
  "rrb-ntpc-undergraduate-maths/interest": [100],
  "rrb-ntpc-undergraduate-maths/mensuration-3d": [100],
  // "The paper's General Awareness section has 40 questions": CBT 1 again.
  "rrb-ntpc-undergraduate-history/modern-india": [40],
};

/** True when `n` is a declared non-bank number for that chapter route. */
export function isExemptCount(route: string, n: number): boolean {
  return (NON_BANK_NUMBERS[route] ?? []).includes(n);
}
