/**
 * NDA Maths Functions (2026-12-12): Learn's "functions" chapter (C07, the log rules, belongs to
 * Logarithms). A function is a kind of relation, so it sits on Sets & Relations; modulus on
 * Class 9 absolute value; counting functions on the counting principle. Shape: pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const fn = learnChapter("functions");

const WHAT_IS = fn("C01", "What makes a relation a function");
const VALUES = fn("C02", "Values of a function");
const DOMAIN_RANGE = fn("C03", "Domain and range");
const ONE_ONE_ONTO = fn("C04", "One-one, onto and how many functions");
const MODULUS = fn("C05", "Modulus and signum");
const FLOOR = fn("C06", "Greatest integer and fractional part");
const PIECEWISE = fn("C08", "Piecewise defined functions");
const ALGEBRA = fn("C09", "Algebra of functions");
const COMPOSITION = fn("C10", "Composition of functions");
const INVERSE = fn("C11", "Inverse functions");
const FUNCTIONAL_EQ = fn("C12", "Functional equations");

const RELATIONS = learnChapter("sets-and-relations")("C13", "Relations: domain, co-domain and range");
const ABSOLUTE_9 = learnChapter("real-numbers-9")("C12", "Absolute value");
const CHOICES = learnChapter("permutations-and-combinations")("C01", "Adding or multiplying choices");
const SIGN_EXTREME = learnChapter("quadratic-equations")("C08", "Sign and extreme value of a quadratic");
const RANGE_PERIOD = learnChapter("trigonometric-functions")("C09", "Range and period");

const SKILLS: Record<string, SkillRef[]> = {
  // What a function is
  "funcs-mapping-terms": [DOMAIN_RANGE, RELATIONS],
  "funcs-is-it-a-function": [WHAT_IS],
  "funcs-one-one-onto-bijective": [ONE_ONE_ONTO],
  "funcs-counting-functions": [ONE_ONE_ONTO, CHOICES],
  // Domain, range, standard properties
  "funcs-domain-range-from-graph": [DOMAIN_RANGE],
  "funcs-finding-domain": [DOMAIN_RANGE],
  "funcs-finding-range": [DOMAIN_RANGE, SIGN_EXTREME],
  "funcs-even-and-odd": [VALUES],
  "funcs-periodicity": [RANGE_PERIOD],
  "funcs-modulus-function": [MODULUS],
  "funcs-standard-functions-graphs": [PIECEWISE, MODULUS],
  // Composition and inverse
  "funcs-evaluating-functions": [VALUES, ALGEBRA],
  "funcs-composition": [COMPOSITION],
  "funcs-commuting-linear": [COMPOSITION],
  "funcs-inverse": [INVERSE],
  // Greatest integer
  "funcs-floor-graph": [FLOOR],
  "funcs-fractional-part": [FLOOR],
  "funcs-floor-equations": [FLOOR],
  // Functional equations
  "funcs-fe-substitution": [FUNCTIONAL_EQ],
  "funcs-fe-multiplicative-additive": [FUNCTIONAL_EQ],
  "funcs-fe-argument-shift": [FUNCTIONAL_EQ, COMPOSITION],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: WHAT_IS, needs: RELATIONS },
  { skill: MODULUS, needs: ABSOLUTE_9 },
  { skill: ONE_ONE_ONTO, needs: CHOICES },
];

export const FUNCTIONS: ChapterMap = {
  bankChapter: "Functions",
  notes: "functions",
  skills: SKILLS,
  cross: CROSS,
};
