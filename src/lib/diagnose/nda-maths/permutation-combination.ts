/**
 * NDA Maths Permutation & Combination (2026-12-12): all of it is Learn's
 * "permutations-and-combinations" chapter, whose in-chapter links already run from the counting
 * principle and factorials up to nPr and nCr. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const pc = learnChapter("permutations-and-combinations");

const CHOICES = pc("C01", "Adding or multiplying choices");
const FACTORIALS = pc("C02", "Factorial notation");
const WITH_REPETITION = pc("C03", "Arrangements with repetition");
const NPR = pc("C04", "Permutations: nPr");
const CONDITIONS = pc("C05", "Arrangements with conditions");
const IDENTICAL = pc("C06", "Arranging identical objects");
const CIRCULAR = pc("C07", "Circular arrangements");
const NCR = pc("C09", "Combinations: nCr");
const NCR_RULES = pc("C10", "Properties of nCr");
const SELECTIONS = pc("C11", "Selections with conditions");
const GEOMETRY = pc("C12", "Lines, triangles and diagonals");
const GROUPS = pc("C13", "Dividing into groups");
const ANY_NUMBER = pc("C14", "Choosing any number of things");
const DIVISORS = pc("C16", "Divisors and factorials");

const SKILLS: Record<string, SkillRef[]> = {
  // Factorials and binomial coefficients
  "pc-fundamental-counting": [CHOICES],
  "pc-factorial-properties": [FACTORIALS, DIVISORS],
  "pc-binomial-coefficient-identities": [NCR_RULES, NCR],
  // Permutations
  "pc-permutations-basics": [NPR, IDENTICAL, WITH_REPETITION],
  "pc-restricted-arrangements": [CONDITIONS, CIRCULAR],
  // Combinations
  "pc-combinations-basics": [NCR, ANY_NUMBER],
  "pc-selection-constraints": [SELECTIONS, GROUPS],
  // Forming numbers
  "pc-forming-numbers": [CONDITIONS, WITH_REPETITION],
  "pc-number-divisibility": [CONDITIONS],
  "pc-sum-of-numbers": [NPR],
  // Geometric counting
  "pc-points-and-polygons": [GEOMETRY],
};

const CROSS: CrossLink[] = [];

export const PERMUTATION_COMBINATION: ChapterMap = {
  bankChapter: "Permutation & Combination",
  notes: "permutation-combination",
  skills: SKILLS,
  cross: CROSS,
};
