/**
 * NDA Maths Binomial Distribution (2026-12-12): Learn's "binomial-distribution" chapter, on
 * independent events and nCr (the binomial probability), expectation and variance from
 * "probability-distributions", and change of origin for Y = n − X. Shape: pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const bd = learnChapter("binomial-distribution");

const BERNOULLI = bd("C01", "Bernoulli trials");
const BINOMIAL = bd("C02", "The binomial probability");
const AT_LEAST = bd("C03", "At least, at most and word problems");
const MEAN_VARIANCE = bd("C04", "Mean and variance of a binomial distribution");

const RANDOM_VARIABLES = learnChapter("probability-distributions")("C01", "Random variables");
const EXPECTATION = learnChapter("probability-distributions")("C04", "Expected value and variance");
const EVENT = learnChapter("probability")("C02", "Probability of an event");
const COMPLEMENT = learnChapter("probability")("C04", "Complement and odds");
const INDEPENDENT = learnChapter("probability")("C09", "Independent events");
const NCR = learnChapter("permutations-and-combinations")("C09", "Combinations: nCr");
const ORIGIN_SCALE = learnChapter("measures-of-dispersion")("C05", "Change of origin and scale");
const SOLVING_QUADRATIC = learnChapter("quadratic-equations")("C01", "Solving a quadratic equation");

const SKILLS: Record<string, SkillRef[]> = {
  // The binomial setting
  "bernoulli-trial": [BERNOULLI],
  "binomial-setting": [BERNOULLI, BINOMIAL],
  "reading-p-from-problem": [AT_LEAST, COMPLEMENT],
  "binomial-probability-formula": [BINOMIAL],
  "complement-at-least-one": [AT_LEAST, COMPLEMENT],
  "tail-probabilities": [AT_LEAST],
  "complementary-count-variable": [BINOMIAL],
  // Mean and variance
  "why-np-npq": [MEAN_VARIANCE, EXPECTATION],
  "mean-variance-sd": [MEAN_VARIANCE],
  "recovering-n-and-p": [MEAN_VARIANCE],
  "mean-variance-relation": [MEAN_VARIANCE],
  "parameter-from-probability-equation": [BINOMIAL, SOLVING_QUADRATIC],
  "variance-invariance-complement": [MEAN_VARIANCE, ORIGIN_SCALE],
  "mean-of-symmetric-binomial": [MEAN_VARIANCE],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: BERNOULLI, needs: INDEPENDENT },
  { skill: BINOMIAL, needs: NCR },
  { skill: MEAN_VARIANCE, needs: EXPECTATION },
  { skill: RANDOM_VARIABLES, needs: EVENT },
];

export const BINOMIAL_DISTRIBUTION: ChapterMap = {
  bankChapter: "Binomial Distribution",
  notes: "binomial-distribution",
  skills: SKILLS,
  cross: CROSS,
};
