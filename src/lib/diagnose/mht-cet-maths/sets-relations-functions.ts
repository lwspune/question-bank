/**
 * MHT-CET Maths Sets, Relations and Functions: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts. MHT-CET's Learn course has no chapter on functions, so
 * the function concepts lean on relations, intervals and inequalities.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const sr = learnChapter("sets-and-relations");
const SUBSETS = sr("C02", "Subsets and the power set");
export const TWO_SETS = sr("C06", "Counting with two sets");
const INTERVALS = sr("C09", "Interval notation");
const INTERVAL_OPERATIONS = sr("C10", "Operations on intervals");
const INEQUALITIES = sr("C11", "Solving inequalities as intervals");
const CARTESIAN = sr("C12", "Ordered pairs and the Cartesian product");
const RELATIONS = sr("C13", "Relations: domain, co-domain and range");

const PRINCIPAL_VALUES = learnChapter("trigonometric-functions-12")("C12", "Principal values of inverse functions");

export const SETS_RELATIONS_FUNCTIONS: ChapterMap = {
  bankChapter: "Sets, Relations and Functions",
  notes: "sets-relations-and-functions",
  skills: {
    "cetsrf-sets-cartesian-product-and-subset-counts": [CARTESIAN, SUBSETS, TWO_SETS],
    "cetsrf-one-one-and-onto": [RELATIONS],
    "cetsrf-greatest-integer-equations": [INEQUALITIES, INTERVALS],
    "cetsrf-polynomial-identities-compare-coefficients": [RELATIONS],
    "cetsrf-domain-from-each-piece": [RELATIONS, INTERVAL_OPERATIONS, PRINCIPAL_VALUES],
    "cetsrf-domain-with-modulus-and-quadratic-inequality": [INEQUALITIES, RELATIONS],
    "cetsrf-range-by-discriminant": [RELATIONS, INEQUALITIES],
    "cetsrf-evaluate-a-composite-at-a-point": [RELATIONS],
    "cetsrf-composite-as-a-formula": [RELATIONS],
    "cetsrf-recover-f-from-a-composite": [RELATIONS],
    "cetsrf-log-functional-identities": [RELATIONS],
    "cetsrf-inverse-of-a-linear-fractional-function": [RELATIONS],
    "cetsrf-self-inverse-condition": [RELATIONS],
    "cetsrf-inverse-with-a-root-choose-the-branch": [RELATIONS, INTERVALS],
    "cetsrf-solve-f-equals-f-inverse": [RELATIONS],
  },
  cross: [],
};
