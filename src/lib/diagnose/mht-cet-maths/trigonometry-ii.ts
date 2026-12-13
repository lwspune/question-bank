/**
 * MHT-CET Maths Trigonometry - II: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const ca = learnChapter("compound-and-multiple-angles");
const SUM_DIFFERENCE = ca("C01", "sin and cos of a sum or difference");
export const TAN_SUM = ca("C02", "tan of a sum or difference");
export const ALLIED_ANGLES = ca("C03", "Allied angles");
export const DOUBLE_ANGLES = ca("C04", "Double angles");
const HALF_ANGLES = ca("C05", "Half angles");
const TRIPLE_ANGLES = ca("C06", "Triple angles");
const SIN_18 = ca("C07", "sin 18° and cos 36°");
export const SUM_INTO_PRODUCT = ca("C08", "Sum into product");
const PRODUCT_INTO_SUM = ca("C09", "Product into sum");
export const GREATEST_LEAST = ca("C11", "Greatest and least values of a sin θ + b cos θ");

export const TRIGONOMETRY_II: ChapterMap = {
  bankChapter: "Trigonometry - II",
  notes: "trigonometry-ii",
  skills: {
    "cett2-compound-formulas": [SUM_DIFFERENCE, GREATEST_LEAST],
    "cett2-tan-sums": [TAN_SUM],
    "cett2-double-half": [DOUBLE_ANGLES, HALF_ANGLES],
    "cett2-triple-standard": [TRIPLE_ANGLES, SIN_18],
    "cett2-sum-to-product": [SUM_INTO_PRODUCT],
    "cett2-product-formulas": [PRODUCT_INTO_SUM],
  },
  cross: [],
};
