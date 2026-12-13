/**
 * MHT-CET Maths Binomial Distribution: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts. Complements and counting come from Probability, nCr from
 * Permutations and Combinations.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { NCR, NCR_PROPERTIES } from "./permutations-combinations";

const bd = learnChapter("binomial-distribution");
const BERNOULLI = bd("C01", "Bernoulli trials");
const BINOMIAL_P = bd("C02", "The binomial probability");
const AT_LEAST = bd("C03", "At least, at most and word problems");
const MEAN_VARIANCE = bd("C04", "Mean and variance of a binomial distribution");

const pr = learnChapter("probability");
const BY_COUNTING = pr("C03", "Probability by counting");
const COMPLEMENT = pr("C04", "Complement and odds");

export const BINOMIAL_DISTRIBUTION: ChapterMap = {
  bankChapter: "Binomial Distribution",
  notes: "binomial-distribution",
  skills: {
    "cetbd-binomial-setting": [BERNOULLI],
    "cetbd-single-pmf-term": [BINOMIAL_P],
    "cetbd-distribution-table": [BINOMIAL_P],
    "cetbd-summing-terms": [BINOMIAL_P],
    "cetbd-at-least-at-most": [AT_LEAST],
    "cetbd-at-least-one": [AT_LEAST, COMPLEMENT],
    "cetbd-ranges-complements": [AT_LEAST, COMPLEMENT],
    "cetbd-special-counting": [AT_LEAST, BINOMIAL_P],
    "cetbd-finding-p": [BY_COUNTING, BINOMIAL_P],
    "cetbd-mean-np": [MEAN_VARIANCE],
    "cetbd-variance-npq": [MEAN_VARIANCE],
    "cetbd-recover-n-p": [MEAN_VARIANCE],
    "cetbd-sum-mean-variance": [MEAN_VARIANCE],
    "cetbd-binomial-recall": [BINOMIAL_P, MEAN_VARIANCE],
    "cetbd-successive-term-ratio": [BINOMIAL_P, NCR_PROPERTIES],
    "cetbd-find-p-from-condition": [BINOMIAL_P, NCR],
    "cetbd-p-from-given-probabilities": [BINOMIAL_P],
    "cetbd-combination-identity": [NCR_PROPERTIES, BINOMIAL_P],
    "cetbd-most-probable-value": [BINOMIAL_P],
  },
  cross: [],
};
