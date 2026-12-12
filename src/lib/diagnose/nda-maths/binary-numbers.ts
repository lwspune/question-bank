/**
 * NDA Maths Binary Numbers (2026-12-12): Learn's "binary-numbers" chapter, place value to
 * division; the sum-of-odd-numbers fact is an A.P. sum. Shape: src/lib/diagnose/pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const bn = learnChapter("binary-numbers");

const PLACE_VALUE = bn("C01", "Binary place value");
const TO_BINARY = bn("C02", "Decimal to binary");
const ADD_SUBTRACT = bn("C03", "Adding and subtracting in binary");
const MULTIPLY_DIVIDE = bn("C04", "Multiplying and dividing in binary");
const AP_SUM = learnChapter("sequences-and-series")("C17", "Sum of n terms of an A.P.");

const SKILLS: Record<string, SkillRef[]> = {
  "bin-place-value-foundation": [PLACE_VALUE],
  "bin-binary-to-decimal": [PLACE_VALUE],
  "bin-decimal-to-binary": [TO_BINARY],
  "bin-addition-subtraction": [ADD_SUBTRACT],
  "bin-division": [MULTIPLY_DIVIDE],
  "bin-algebraic-identities": [PLACE_VALUE],
  "bin-representation-bit-count": [TO_BINARY],
  "bin-number-theory-facts": [PLACE_VALUE, AP_SUM],
};

const CROSS: CrossLink[] = [];

export const BINARY_NUMBERS: ChapterMap = {
  bankChapter: "Binary Numbers",
  notes: "binary-numbers",
  skills: SKILLS,
  cross: CROSS,
};
