/**
 * MHT-CET Maths Permutations and Combinations: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { TWO_SETS } from "./sets-relations-functions";

const pc = learnChapter("permutations-and-combinations");
const ADD_MULTIPLY = pc("C01", "Adding or multiplying choices");
const REPETITION = pc("C03", "Arrangements with repetition");
const NPR = pc("C04", "Permutations: nPr");
const CONDITIONS = pc("C05", "Arrangements with conditions");
const IDENTICAL = pc("C06", "Arranging identical objects");
const CIRCULAR = pc("C07", "Circular arrangements");
export const NCR = pc("C09", "Combinations: nCr");
export const NCR_PROPERTIES = pc("C10", "Properties of nCr");
const SELECTIONS = pc("C11", "Selections with conditions");
const LINES_TRIANGLES = pc("C12", "Lines, triangles and diagonals");
const DIVISORS = pc("C16", "Divisors and factorials");

export const PERMUTATIONS_COMBINATIONS: ChapterMap = {
  bankChapter: "Permutations and Combinations",
  notes: "permutations-and-combinations",
  skills: {
    "cetpc-fundamental-principle-of-counting": [ADD_MULTIPLY],
    "cetpc-npr-and-ncr-definitions": [NPR, NCR],
    "cetpc-binomial-coefficient-identities": [NCR_PROPERTIES],
    "cetpc-arrangements-with-repeated-letters": [IDENTICAL],
    "cetpc-fixed-positions-first": [CONDITIONS],
    "cetpc-together-block-method": [CONDITIONS],
    "cetpc-never-together-gap-and-complement": [CONDITIONS],
    "cetpc-at-least-at-most-by-cases": [SELECTIONS],
    "cetpc-complement-subtract-the-forbidden": [SELECTIONS],
    "cetpc-select-then-assign-a-role": [SELECTIONS, ADD_MULTIPLY],
    "cetpc-round-table-and-gaps": [CIRCULAR],
    "cetpc-never-together-around-a-table": [CIRCULAR, CONDITIONS],
    "cetpc-alternating-seats-and-adjacent-colourings": [CIRCULAR, ADD_MULTIPLY],
    "cetpc-digit-counting-leading-zero-and-divisibility": [CONDITIONS, REPETITION],
    "cetpc-inclusion-exclusion-on-multiples": [TWO_SETS, DIVISORS],
    "cetpc-handshakes-diagonals-and-nc2-equations": [LINES_TRIANGLES, NCR],
    "cetpc-figures-from-points-with-collinear-subsets": [LINES_TRIANGLES],
  },
  cross: [],
};
