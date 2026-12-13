/**
 * MHT-CET Maths Complex Numbers: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const cn = learnChapter("complex-numbers");
const POWERS_OF_I = cn("C02", "Powers of i");
const STANDARD_FORM = cn("C03", "Standard form & equality");
const CONJUGATE = cn("C05", "Conjugate");
const DIVISION = cn("C06", "Division");
const PURELY = cn("C07", "Purely real / purely imaginary");
const SOLVING = cn("C08", "Solving for z");
const MODULUS_DISTANCE = cn("C11", "Modulus as distance");
const MODULUS_RULES = cn("C12", "Modulus rules");
const ARGUMENT = cn("C14", "Argument");
const POLAR = cn("C15", "Polar & Euler form");
const DE_MOIVRE = cn("C17", "De Moivre's theorem");
const ROTATION = cn("C18", "Rotation");
const QUADRATICS = cn("C19", "Quadratics with complex roots");
const CUBE_ROOTS = cn("C20", "Cube roots of unity");
const USING_OMEGA = cn("C21", "Using ω");
const POLYNOMIAL_AT = cn("C23", "Polynomial at a complex x");
const CIRCLE_LOCUS = cn("C24", "Circle locus");
const PERPENDICULAR_BISECTOR = cn("C25", "Perpendicular bisector");
const ALGEBRAIC_LOCI = cn("C26", "Loci from algebraic conditions");
const GREATEST_LEAST = cn("C29", "Greatest/least modulus");

export const COMPLEX_NUMBERS: ChapterMap = {
  bankChapter: "Complex Numbers",
  notes: "complex-numbers",
  skills: {
    "cetcn-powers-of-i-and-standard-form": [POWERS_OF_I, STANDARD_FORM],
    "cetcn-conjugate-and-rationalising": [CONJUGATE, DIVISION],
    "cetcn-purely-real-or-imaginary-condition": [PURELY],
    "cetcn-solve-for-z-with-a-parameter": [SOLVING],
    "cetcn-minimal-quadratic-and-polynomial-values": [POLYNOMIAL_AT, QUADRATICS],
    "cetcn-cube-roots-of-unity": [CUBE_ROOTS, USING_OMEGA],
    "cetcn-modulus-and-its-properties": [MODULUS_RULES],
    "cetcn-argument-and-quadrant": [ARGUMENT],
    "cetcn-polar-form-and-de-moivre": [POLAR, DE_MOIVRE, ROTATION],
    "cetcn-modulus-plus-z-equation": [SOLVING, MODULUS_DISTANCE],
    "cetcn-find-z-from-a-given-modulus": [MODULUS_RULES, SOLVING],
    "cetcn-circle-from-modulus-condition": [CIRCLE_LOCUS],
    "cetcn-perpendicular-bisector-and-lines": [PERPENDICULAR_BISECTOR],
    "cetcn-real-part-of-a-quotient-is-zero": [ALGEBRAIC_LOCI, DIVISION],
    "cetcn-greatest-and-least-modulus-on-a-disc": [GREATEST_LEAST],
  },
  cross: [],
};
