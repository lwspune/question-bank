/**
 * NDA Maths Logarithms (2026-12-12): the log laws are Learn's "functions" C07; change of base,
 * sign, equations and the unknown in the exponent are the small "logarithms" chapter. Sequences
 * (logs in AP/GP, AM-GM), quadratics (the t = aˣ substitution) and factorials (trailing zeros)
 * come in directly. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const lg = learnChapter("logarithms");
const ss = learnChapter("sequences-and-series");

const LOG_RULES = learnChapter("functions")("C07", "Logarithm rules");
const CHANGE_OF_BASE = lg("C01", "Changing bases and summing reciprocals");
const SIGN_AND_SIZE = lg("C02", "The sign and size of a logarithm");
const LOG_EQUATIONS = lg("C03", "Logarithmic equations");
const UNKNOWN_EXPONENT = lg("C04", "The unknown in the exponent");

const GP_TERM = ss("C02", "The nth term of a G.P.");
const MEANS = ss("C10", "A.M., G.M. and H.M.");
const AP_TERM = ss("C16", "A.P. and its nth term");
const SOLVING_QUADRATIC = learnChapter("quadratic-equations")("C01", "Solving a quadratic equation");
const DIVISORS = learnChapter("permutations-and-combinations")("C16", "Divisors and factorials");

const SKILLS: Record<string, SkillRef[]> = {
  // Identities, change of base and sums
  "log-foundations": [LOG_RULES],
  "log-laws-evaluate-combine": [LOG_RULES],
  "log-change-of-base": [CHANGE_OF_BASE],
  "log-sign-and-bounds": [SIGN_AND_SIZE],
  "log-in-sequences": [LOG_RULES, AP_TERM, GP_TERM],
  // Equations and applications
  "log-solve-exponential": [UNKNOWN_EXPONENT],
  "log-substitute-to-quadratic": [LOG_EQUATIONS, SOLVING_QUADRATIC],
  "log-domain-and-count": [LOG_EQUATIONS],
  "log-advanced-conditions": [CHANGE_OF_BASE, MEANS],
  "log-trailing-zeros": [DIVISORS], // Legendre's count of 5s in n!
};

/** skill <- needs. */
const CROSS: CrossLink[] = [{ skill: CHANGE_OF_BASE, needs: LOG_RULES }];

export const LOGARITHMS: ChapterMap = {
  bankChapter: "Logarithms",
  notes: "logarithms",
  skills: SKILLS,
  cross: CROSS,
};
