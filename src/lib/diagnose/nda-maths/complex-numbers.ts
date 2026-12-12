/**
 * NDA Maths Complex Numbers (2026-12-12). The notes have 9 broad concepts; Learn's
 * "complex-numbers" has 30 finer ones with their own chain (imaginary unit -> arithmetic ->
 * conjugate -> modulus/argument -> polar -> De Moivre -> roots), so each concept names the 1 to 3
 * Learn steps its questions test. Below the chapter: quadratics (complex roots come from a negative
 * discriminant), Class 10 coordinate geometry (modulus is a distance; |z - a| = |z - b| is the
 * equidistant-points locus), trig quadrant signs and standard values (argument, polar form) and the
 * Class 11 circle equation (|z - a| = r). Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const cn = learnChapter("complex-numbers");

const POWERS_OF_I = cn("C02", "Powers of i");
const STANDARD_FORM = cn("C03", "Standard form & equality");
const ARITHMETIC = cn("C04", "Arithmetic");
const CONJUGATE = cn("C05", "Conjugate");
const DIVISION = cn("C06", "Division");
const PURELY_REAL = cn("C07", "Purely real / purely imaginary");
const MODULUS_DISTANCE = cn("C11", "Modulus as distance");
const MODULUS_RULES = cn("C12", "Modulus rules");
const TRIANGLE_INEQUALITY = cn("C13", "Triangle inequality & bounds");
const ARGUMENT = cn("C14", "Argument");
const POLAR = cn("C15", "Polar & Euler form");
const DE_MOIVRE = cn("C17", "De Moivre's theorem");
const COMPLEX_ROOTS = cn("C19", "Quadratics with complex roots");
const CUBE_ROOTS = cn("C20", "Cube roots of unity");
const USING_OMEGA = cn("C21", "Using ω");
const NTH_ROOTS = cn("C22", "nth roots of unity");
const CIRCLE_LOCUS = cn("C24", "Circle locus");
const BISECTOR_LOCUS = cn("C25", "Perpendicular bisector");
const ARGUMENT_LOCUS = cn("C27", "Argument loci");

const SIGNS = learnChapter("trigonometric-functions")("C02", "Signs in the four quadrants");
const STANDARD_VALUES = learnChapter("trigonometric-functions")("C03", "Values at standard angles");
const DISCRIMINANT = learnChapter("quadratic-equations")("C02", "The discriminant and the nature of roots");
const DISTANCE_10 = learnChapter("coordinate-geometry-10")("C01", "Distance formula");
const EQUIDISTANT_10 = learnChapter("coordinate-geometry-10")("C03", "Equidistant points");
const CIRCLE_CENTRE_RADIUS = learnChapter("circle")("C01", "Centre–radius form");

const SKILLS: Record<string, SkillRef[]> = {
  // Modulus, argument and conjugate
  "cn-complex-fundamentals": [STANDARD_FORM, ARITHMETIC, DIVISION],
  "cn-conjugate-and-real-imaginary": [CONJUGATE, PURELY_REAL],
  "cn-modulus-properties": [MODULUS_RULES, TRIANGLE_INEQUALITY],
  "cn-argument-polar": [ARGUMENT, POLAR],
  "cn-loci-in-argand-plane": [CIRCLE_LOCUS, BISECTOR_LOCUS, ARGUMENT_LOCUS],
  // Powers of i, De Moivre and roots
  "cn-powers-of-i": [POWERS_OF_I],
  "cn-de-moivre-and-roots": [DE_MOIVRE, NTH_ROOTS],
  // Cube roots of unity
  "cn-cube-roots-properties": [CUBE_ROOTS],
  "cn-cube-roots-applications": [USING_OMEGA],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: ARGUMENT, needs: SIGNS }, // the principal argument's quadrant
  { skill: POLAR, needs: STANDARD_VALUES }, // r(cos θ + i sin θ) at the standard angles
  { skill: COMPLEX_ROOTS, needs: DISCRIMINANT },
  { skill: MODULUS_DISTANCE, needs: DISTANCE_10 },
  { skill: BISECTOR_LOCUS, needs: EQUIDISTANT_10 },
  { skill: CIRCLE_LOCUS, needs: CIRCLE_CENTRE_RADIUS },
];

export const COMPLEX_NUMBERS: ChapterMap = {
  bankChapter: "Complex Numbers",
  notes: "complex-numbers",
  skills: SKILLS,
  cross: CROSS,
};
