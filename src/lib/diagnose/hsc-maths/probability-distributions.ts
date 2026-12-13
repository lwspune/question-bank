/**
 * HSC Mathematics Probability Distributions: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to Definite Integration and the Class 11 basics.
 * Shape: ../pilot.ts.
 *
 * NDA Maths already links random variables to the probability of an event; only new links are
 * here. Binomial Distribution builds on expected value and variance, which NDA links already.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { PROBABILITY_COUNTING, VARIANCE_RAW } from "./basics";
import { FUNDAMENTAL } from "./definite-integration";

const pd = learnChapter("probability-distributions");
const RANDOM_VARIABLE = pd("C01", "Random variables");
const PMF = pd("C02", "Probability mass function");
const WRITING = pd("C03", "Writing a probability distribution");
const EXPECTATION = pd("C04", "Expected value and variance");
const PDF = pd("C05", "Probability density function");
const CDF = pd("C06", "Cumulative distribution function");
const CONTINUOUS_EXPECTATION = pd("C07", "Expected value of a continuous random variable");

const SKILLS: ChapterMap["skills"] = {
  "hscmpd-variable": [RANDOM_VARIABLE],
  "hscmpd-types": [RANDOM_VARIABLE],
  "hscmpd-conditions": [PMF],
  "hscmpd-constant": [PMF],
  "hscmpd-construct": [WRITING],
  "hscmpd-mean": [EXPECTATION],
  "hscmpd-variance": [EXPECTATION],
  "hscmpd-integral-mean": [CONTINUOUS_EXPECTATION],
  "hscmpd-density": [PDF],
  "hscmpd-interval": [PDF],
  "hscmpd-uniform": [PDF],
  "hscmpd-step": [CDF],
  "hscmpd-integral-cdf": [CDF],
  "hscmpd-from-cdf": [CDF],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: WRITING, needs: PROBABILITY_COUNTING },
  { skill: EXPECTATION, needs: VARIANCE_RAW }, // Var(X) = E(X²) − [E(X)]², as for raw data
  { skill: PDF, needs: FUNDAMENTAL }, // every probability is a definite integral of f
];

export const PROBABILITY_DISTRIBUTIONS: ChapterMap = {
  bankChapter: "Probability Distributions",
  notes: "probability-distributions",
  skills: SKILLS,
  cross: CROSS,
};
