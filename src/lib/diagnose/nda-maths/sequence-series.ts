/**
 * NDA Maths Sequence & Series (2026-12-12): Learn's "sequences-and-series" chapter covers A.P.,
 * G.P., H.P., the means and the special sums. Recurring decimals sit on Class 9 real numbers;
 * continued fractions, Vieta conditions and the log bridge come from quadratics and logarithms.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const ss = learnChapter("sequences-and-series");

const GP_SPOT = ss("C01", "Spotting a G.P.");
const GP_TERM = ss("C02", "The nth term of a G.P.");
const GP_THREE = ss("C03", "Three or four numbers in G.P.");
const GP_SUM = ss("C04", "Sum of n terms of a G.P.");
const REPUNITS = ss("C05", "Sums like 5 + 55 + 555");
const TERM_FROM_SUM = ss("C06", "The nth term from the sum");
const INFINITY = ss("C07", "Sum to infinity");
const RECURRING = ss("C08", "Recurring decimals as fractions");
const HP = ss("C09", "Harmonic progression");
const MEANS = ss("C10", "A.M., G.M. and H.M.");
const INSERTING = ss("C11", "Inserting means");
const AGP = ss("C12", "Arithmetico-geometric series");
const POWER_SUMS = ss("C13", "Sums of r, r² and r³");
const SIGMA = ss("C14", "Summing a series with Σ");
const SEQUENCES = ss("C15", "Sequences and series");
const AP_TERM = ss("C16", "A.P. and its nth term");
const AP_SUM = ss("C17", "Sum of n terms of an A.P.");
const AP_THREE = ss("C18", "Three or four numbers in A.P.");
const IS_AP = ss("C19", "Is it an A.P.?");
const AP_COUNT = ss("C20", "Counting the terms of an A.P.");
const TELESCOPING = ss("C22", "Telescoping sums");

const RECURRING_9 = learnChapter("real-numbers-9")("C02", "Recurring decimals as fractions");
const SOLVING_QUADRATIC = learnChapter("quadratic-equations")("C01", "Solving a quadratic equation");
const SUM_PRODUCT = learnChapter("quadratic-equations")("C03", "Sum and product of the roots");
const LOG_RULES = learnChapter("functions")("C07", "Logarithm rules");
const DIVISORS = learnChapter("permutations-and-combinations")("C16", "Divisors and factorials");

const SKILLS: Record<string, SkillRef[]> = {
  // Arithmetic progressions
  "foundations-sequence-series": [SEQUENCES],
  "ap-nth-term-and-sum": [AP_TERM, AP_SUM],
  "ap-nth-term-from-sum": [TERM_FROM_SUM, AP_SUM],
  "ap-means-symmetric-terms": [AP_THREE, INSERTING],
  "ap-properties-condition": [IS_AP, AP_TERM],
  "ap-sum-ratios": [AP_SUM],
  "ap-clever-identities": [AP_SUM, AP_TERM],
  "ap-special-sums-sign": [AP_COUNT, AP_SUM],
  "common-terms-of-two-aps": [AP_COUNT, AP_TERM],
  // Geometric progressions
  "gp-nth-term-and-mean": [GP_TERM, GP_SPOT],
  "gp-sum-finite": [GP_SUM, REPUNITS],
  "gp-sum-infinite": [INFINITY, RECURRING],
  "self-referential-continued-fractions": [SOLVING_QUADRATIC],
  "gp-properties": [GP_SPOT, GP_TERM],
  "gp-product-symmetry": [GP_THREE, GP_TERM],
  // Harmonic progressions and the three means
  "hp-definition": [HP],
  "three-means-am-gm-hm": [MEANS],
  "harmonic-mean-computation": [MEANS, HP],
  // Interrelating AP, GP and HP
  "three-term-conditions": [IS_AP, GP_SPOT, HP],
  "log-bridge-gp-to-ap": [LOG_RULES, GP_SPOT],
  "reciprocal-bridge-hp-to-ap": [HP],
  "mixed-progression-problems": [IS_AP, GP_SPOT, HP],
  "vieta-progression-conditions": [SUM_PRODUCT, IS_AP],
  // Special series
  "power-sums": [POWER_SUMS, SIGMA],
  "arithmetic-geometric-series": [AGP],
  "factorial-series": [TELESCOPING, DIVISORS],
  "telescoping-and-number-patterns": [TELESCOPING, REPUNITS],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [{ skill: RECURRING, needs: RECURRING_9 }];

export const SEQUENCE_SERIES: ChapterMap = {
  bankChapter: "Sequence & Series",
  notes: "sequence-series",
  skills: SKILLS,
  cross: CROSS,
};
