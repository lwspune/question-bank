/**
 * HSC Mathematics Binomial Distribution: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 *
 * NDA Maths already links Bernoulli trials, the binomial probability and its mean and variance
 * downwards; only new links are here.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { COMPLEMENT } from "./basics";

const bd = learnChapter("binomial-distribution");
const BERNOULLI = bd("C01", "Bernoulli trials");
const BINOMIAL_PROBABILITY = bd("C02", "The binomial probability");
const AT_LEAST_AT_MOST = bd("C03", "At least, at most and word problems");
const MEAN_VARIANCE = bd("C04", "Mean and variance of a binomial distribution");

const SKILLS: ChapterMap["skills"] = {
  "hscmbd-success": [BERNOULLI],
  "hscmbd-trials": [BERNOULLI],
  "hscmbd-pmf": [BINOMIAL_PROBABILITY],
  "hscmbd-cumulative": [AT_LEAST_AT_MOST],
  "hscmbd-atleastone": [AT_LEAST_AT_MOST],
  "hscmbd-findp": [BINOMIAL_PROBABILITY],
  "hscmbd-meanvar": [MEAN_VARIANCE],
  "hscmbd-oneunknown": [MEAN_VARIANCE],
  "hscmbd-both": [MEAN_VARIANCE],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: AT_LEAST_AT_MOST, needs: COMPLEMENT }, // P(at least one) = 1 − P(none)
];

export const BINOMIAL_DISTRIBUTION: ChapterMap = {
  bankChapter: "Binomial Distribution",
  notes: "binomial-distribution",
  skills: SKILLS,
  cross: CROSS,
};
