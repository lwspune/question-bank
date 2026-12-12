/**
 * NDA Maths Probability (2026-12-12): Learn's Class 11 "probability", on top of Class 10
 * probability (sample space, probability of an event, coins and dice), counting (nCr,
 * arrangements with conditions), sets (events as sets) and two-set counting under the addition
 * theorem. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const pr = learnChapter("probability");
const p10 = learnChapter("probability-10");
const pc = learnChapter("permutations-and-combinations");
const sr = learnChapter("sets-and-relations");

const SAMPLE_SPACE = pr("C01", "Sample space and events");
const PROBABILITY = pr("C02", "Probability of an event");
const BY_COUNTING = pr("C03", "Probability by counting");
const COMPLEMENT = pr("C04", "Complement and odds");
const ADDITION = pr("C05", "The addition theorem");
const ADDITION_THREE = pr("C06", "Addition for three events");
const CONDITIONAL = pr("C07", "Conditional probability");
const MULTIPLICATION = pr("C08", "The multiplication theorem");
const INDEPENDENT = pr("C09", "Independent events");
const BAYES = pr("C10", "Total probability and Bayes' theorem");
const BOUNDS = pr("C11", "Bounds on probabilities");

const SAMPLE_SPACE_10 = p10("C01", "Sample space");
const PROBABILITY_10 = p10("C03", "Probability of an event");
const COINS_DICE_10 = p10("C04", "Two coins, two dice");
const ARRANGEMENTS_WITH_CONDITIONS = pc("C05", "Arrangements with conditions");
const NCR = pc("C09", "Combinations: nCr");
const UNION = sr("C03", "Union and intersection");
const TWO_SETS = sr("C06", "Counting with two sets");

const SKILLS: Record<string, SkillRef[]> = {
  // Classical probability and counting
  "what-is-probability": [SAMPLE_SPACE],
  "classical-probability": [PROBABILITY],
  "geometric-probability": [PROBABILITY], // no Learn skill for length/area ratios; nearest
  "complement-and-axioms": [COMPLEMENT],
  "counting-with-combinations": [BY_COUNTING, NCR],
  "probability-with-dice": [BY_COUNTING, COINS_DICE_10],
  "probability-with-coins": [BY_COUNTING, COINS_DICE_10],
  "probability-with-arrangements": [BY_COUNTING, ARRANGEMENTS_WITH_CONDITIONS],
  "selecting-numbers": [BY_COUNTING],
  // Event algebra and the addition rule
  "set-operations-on-events": [SAMPLE_SPACE, UNION],
  "addition-rule": [ADDITION, ADDITION_THREE],
  "neither-and-complement-of-union": [ADDITION, COMPLEMENT],
  "mutually-exclusive-events": [ADDITION],
  "exhaustive-events": [ADDITION],
  // Independent events and the multiplication rule
  "independence-and-multiplication-rule": [INDEPENDENT],
  "at-least-one-via-complement": [INDEPENDENT, COMPLEMENT],
  "solving-a-problem-independently": [INDEPENDENT, COMPLEMENT],
  "finding-unknowns-with-independence": [INDEPENDENT, ADDITION],
  // Conditional probability, total probability and Bayes'
  "conditional-probability": [CONDITIONAL],
  "multiplication-rule-and-restricted-sample-space": [MULTIPLICATION],
  "total-probability": [BAYES],
  "bayes-theorem": [BAYES],
  // Bounds
  "frechet-and-boole-bounds": [BOUNDS],
  "min-max-of-combined-probabilities": [BOUNDS],
  "probability-identity-statements": [ADDITION, BOUNDS],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: SAMPLE_SPACE, needs: SAMPLE_SPACE_10 },
  { skill: PROBABILITY, needs: PROBABILITY_10 },
  { skill: BY_COUNTING, needs: NCR },
  { skill: ADDITION, needs: TWO_SETS }, // P(A ∪ B) is n(A ∪ B) over n(S)
];

export const PROBABILITY_MAP: ChapterMap = {
  bankChapter: "Probability",
  notes: "probability",
  skills: SKILLS,
  cross: CROSS,
};
