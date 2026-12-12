/**
 * NDA Maths Properties of Triangle (2026-12-12): Learn's "trigonometric-functions-12" C07-C11 and
 * C16 (sine, cosine, projection rules, half angles, in- and circumradius), on Trig II's
 * angles-of-a-triangle identities and Class 9 and 10 triangle geometry.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const t12 = learnChapter("trigonometric-functions-12");
const ca = learnChapter("compound-and-multiple-angles");

const SINE_RULE = t12("C07", "The sine rule");
const COSINE_RULE = t12("C08", "The cosine rule");
const HALF_ANGLE_AREA = t12("C10", "Half-angle formulae and area");
const TRIANGLE_IDENTITIES = t12("C11", "Proving triangle identities");
const IN_CIRCUMRADIUS = t12("C16", "Inradius and circumradius");

const TAN_SUM = ca("C02", "tan of a sum or difference");
const ALLIED = ca("C03", "Allied angles");
const HALF = ca("C05", "Half angles");
const SUM_TO_PRODUCT = ca("C08", "Sum into product");
const TRIANGLE_ANGLES = ca("C10", "Angles of a triangle");

const STANDARD_VALUES = learnChapter("trigonometric-functions")("C03", "Values at standard angles");
const ACUTE_OBTUSE_10 = learnChapter("pythagoras-10")("C05", "Squares of sides opposite acute and obtuse angles");
const INCIRCLE_9 = learnChapter("circle-9")("C03", "Incircle of a triangle");
const POLYGON_ANGLES = learnChapter("angle-measurement")("C04", "Angles of triangles and polygons");
const IS_AP = learnChapter("sequences-and-series")("C19", "Is it an A.P.?");

const SKILLS: Record<string, SkillRef[]> = {
  // Sine and cosine rules
  "pt-triangle-notation": [TRIANGLE_ANGLES],
  "pt-sine-rule": [SINE_RULE],
  "pt-cosine-rule": [COSINE_RULE],
  "pt-nature-of-triangle": [COSINE_RULE, ACUTE_OBTUSE_10],
  "pt-area-of-triangle": [HALF_ANGLE_AREA],
  "pt-angles-sides-relations": [SINE_RULE, IS_AP],
  "pt-sine-rule-configurations": [SINE_RULE],
  // Triangle identities
  "pt-angle-sum-consequences": [TRIANGLE_ANGLES, ALLIED],
  "pt-tan-cot-product-identity": [TRIANGLE_ANGLES, TAN_SUM],
  "pt-cos2-sin2-identities": [TRIANGLE_ANGLES, SUM_TO_PRODUCT],
  "pt-half-angle-and-sum-product": [HALF_ANGLE_AREA, SUM_TO_PRODUCT],
  // Incircle, circumcircle, polygons
  "pt-incircle-circumcircle": [IN_CIRCUMRADIUS],
  "pt-regular-polygon-geometry": [IN_CIRCUMRADIUS, POLYGON_ANGLES],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: SINE_RULE, needs: STANDARD_VALUES },
  { skill: COSINE_RULE, needs: ACUTE_OBTUSE_10 },
  { skill: HALF_ANGLE_AREA, needs: HALF },
  { skill: TRIANGLE_IDENTITIES, needs: TRIANGLE_ANGLES },
  { skill: IN_CIRCUMRADIUS, needs: INCIRCLE_9 },
];

export const PROPERTIES_OF_TRIANGLE: ChapterMap = {
  bankChapter: "Properties of Triangle",
  notes: "properties-of-triangle",
  skills: SKILLS,
  cross: CROSS,
};
