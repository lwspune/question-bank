/**
 * The knowledge-graph pilot's data: NDA Maths Trigonometric Identities (owner-approved
 * 2026-12-12). Two parts:
 *  - TRIG_IDENTITIES_SKILLS: each /notes concept of the chapter -> the Learn skills a question
 *    tagged with it needs. Every NDA PYQ carries exactly one concept tag
 *    (question_concept_tags), so this 21-row map gives all 145 PYQs their skills.
 *  - CROSS_PREREQS: prerequisite links ACROSS Learn's trig chapters (Class 9 -> 10 -> 11
 *    Trig I -> Trig II). Written to learn_concept_cross_prereqs (0349) by
 *    `npm run diagnose:seed-links`; links inside a chapter are Concept Ladder's.
 *
 * A skill is named by Learn chapter slug + concept code; `title` is the live title, which the
 * seed and smoke scripts compare against the DB so a renumbered code fails loudly instead of
 * pointing at the wrong concept. tests/diagnose-pilot-data.test.ts pins the file's shape.
 */
import { skillId, type SkillId } from "./graph";

export type SkillRef = { chapter: string; code: string; title: string };

export const PILOT_TRIG_CHAPTERS = [
  "trigonometry-9",
  "trigonometry-10",
  "trigonometric-functions",
  "compound-and-multiple-angles",
] as const;

/** Algebra skills three concepts lean on; mapped to directly, with no links into trig. */
export const PILOT_OUTSIDE_CHAPTERS = ["quadratic-equations", "sequences-and-series"] as const;

/** The NDA chapter the pilot runs on (bank taxonomy name). */
export const PILOT_BANK_CHAPTER = { exam: "NDA", subject: "Mathematics", chapter: "Trigonometric Identities" } as const;

const c9 = (code: string, title: string): SkillRef => ({ chapter: "trigonometry-9", code, title });
const c10 = (code: string, title: string): SkillRef => ({ chapter: "trigonometry-10", code, title });
const tI = (code: string, title: string): SkillRef => ({ chapter: "trigonometric-functions", code, title });
const tII = (code: string, title: string): SkillRef => ({ chapter: "compound-and-multiple-angles", code, title });

// Class 9
const RATIOS = c9("C01", "Sine, cosine and tangent");
const RATIOS_FROM_SIDES = c9("C02", "Ratios from two sides");
const STANDARD_RATIOS_9 = c9("C03", "Ratios of 0°, 30°, 45°, 60° and 90°");
const RELATIONS = c9("C04", "Relations among the ratios");
// Class 10
const THREE_IDENTITIES = c10("C01", "The three identities");
const RATIOS_FROM_ONE_10 = c10("C02", "All the ratios from one");
const PROVING = c10("C03", "Proving identities");
// Class 11 Trig I
const FROM_A_POINT = tI("C01", "Trigonometric functions from a point");
const SIGNS = tI("C02", "Signs in the four quadrants");
const STANDARD_VALUES = tI("C03", "Values at standard angles");
const LARGE_NEGATIVE = tI("C04", "Large and negative angles");
const FUNDAMENTAL = tI("C05", "The fundamental identities");
const SIX_FROM_ONE = tI("C06", "All six from one");
const SIMPLIFYING = tI("C07", "Simplifying with identities");
const RANGE = tI("C09", "Range and period");
// Class 11 Trig II
const SUM_SIN_COS = tII("C01", "sin and cos of a sum or difference");
const SUM_TAN = tII("C02", "tan of a sum or difference");
const ALLIED = tII("C03", "Allied angles");
const DOUBLE = tII("C04", "Double angles");
const HALF = tII("C05", "Half angles");
const TRIPLE = tII("C06", "Triple angles");
const SIN18 = tII("C07", "sin 18° and cos 36°");
const SUM_TO_PRODUCT = tII("C08", "Sum into product");
const PRODUCT_TO_SUM = tII("C09", "Product into sum");
const TRIANGLE = tII("C10", "Angles of a triangle");
const A_SIN_B_COS = tII("C11", "Greatest and least values of a sin θ + b cos θ");
// Outside trigonometry
const ROOTS_SUM_PRODUCT: SkillRef = { chapter: "quadratic-equations", code: "C03", title: "Sum and product of the roots" };
const MEANS: SkillRef = { chapter: "sequences-and-series", code: "C10", title: "A.M., G.M. and H.M." };

export const TRIG_IDENTITIES_SKILLS: Record<string, SkillRef[]> = {
  // Standard Values, Signs & Special Angles
  "trig-fundamental-identities": [FUNDAMENTAL],
  "trig-standard-values": [STANDARD_VALUES, LARGE_NEGATIVE],
  "trig-quadrant-signs-allied": [SIGNS, LARGE_NEGATIVE, ALLIED],
  "trig-ratios-from-one": [SIX_FROM_ONE],
  "trig-special-angle-values": [SIN18, SUM_SIN_COS, HALF],
  // Compound angles
  "trig-compound-sin-cos": [SUM_SIN_COS],
  "trig-compound-tan": [SUM_TAN],
  "trig-compound-applications": [SUM_SIN_COS, SUM_TAN],
  "trig-compound-identities": [SUM_SIN_COS, SIMPLIFYING],
  "trig-compound-conditional-roots": [SUM_TAN, ROOTS_SUM_PRODUCT],
  // Double, triple & half angle
  "trig-double-angle": [DOUBLE],
  "trig-triple-angle": [TRIPLE],
  "trig-half-angle": [HALF],
  "trig-multiple-applications": [DOUBLE, FUNDAMENTAL],
  // Product-to-sum & sum-to-product
  "trig-product-to-sum": [PRODUCT_TO_SUM],
  "trig-sum-to-product": [SUM_TO_PRODUCT],
  "trig-telescoping-products": [DOUBLE], // no exact Learn skill; nearest
  "trig-conditional-identities": [TRIANGLE],
  // Maximum & minimum values
  "trig-asinx-bcosx-range": [A_SIN_B_COS],
  "trig-am-gm-minimum": [MEANS, FUNDAMENTAL],
  "trig-substitution-range": [RANGE, FUNDAMENTAL], // no Learn skill for "minimum of a quadratic"
};

/** skill <- needs. */
export const CROSS_PREREQS: { skill: SkillRef; needs: SkillRef }[] = [
  { skill: THREE_IDENTITIES, needs: RELATIONS },
  { skill: RATIOS_FROM_ONE_10, needs: RATIOS_FROM_SIDES },
  { skill: FROM_A_POINT, needs: RATIOS },
  { skill: STANDARD_VALUES, needs: STANDARD_RATIOS_9 },
  { skill: FUNDAMENTAL, needs: THREE_IDENTITIES },
  { skill: SIX_FROM_ONE, needs: RATIOS_FROM_ONE_10 },
  { skill: SIMPLIFYING, needs: PROVING },
  { skill: SUM_SIN_COS, needs: STANDARD_VALUES },
  { skill: ALLIED, needs: SIGNS },
  { skill: ALLIED, needs: LARGE_NEGATIVE },
  { skill: DOUBLE, needs: FUNDAMENTAL },
  { skill: HALF, needs: SIGNS }, // the ± sign comes from the quadrant of A/2
  { skill: A_SIN_B_COS, needs: RANGE },
];

export function refSkill(ref: SkillRef): SkillId {
  return skillId(ref.chapter, ref.code);
}

/** The skills a question tagged with this NDA concept needs, or null for an unmapped concept. */
export function directSkills(conceptSlug: string): SkillId[] | null {
  const refs = TRIG_IDENTITIES_SKILLS[conceptSlug];
  return refs ? refs.map(refSkill) : null;
}

/** CROSS_PREREQS as engine edges. */
export function crossEdges(): { skill: SkillId; needs: SkillId }[] {
  return CROSS_PREREQS.map((e) => ({ skill: refSkill(e.skill), needs: refSkill(e.needs) }));
}

/**
 * Everything the run service needs to know about a pilot: the Learn chapters its skills live
 * in, the bank chapter whose wrong answers can start a run, which skills a tagged question
 * needs, the cross links to use before 0349 is applied, and the course a lesson link names.
 * One object so a test can run the real service over a small pilot of its own.
 */
export type PilotConfig = {
  learnChapters: readonly string[];
  bank: { exam: string; subject: string; chapter: string };
  skillsOf: (conceptSlug: string) => SkillId[] | null;
  fallbackCross: () => { skill: SkillId; needs: SkillId }[];
  course: string;
};

export const NDA_TRIG_PILOT: PilotConfig = {
  learnChapters: [...PILOT_TRIG_CHAPTERS, ...PILOT_OUTSIDE_CHAPTERS],
  bank: PILOT_BANK_CHAPTER,
  skillsOf: directSkills,
  fallbackCross: crossEdges,
  course: "nda-maths",
};
