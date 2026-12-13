/**
 * The Class 11 basics HSC Mathematics maps link down to (Maharashtra Class 11 Mathematics,
 * mh-sb-11-maths), named once so every chapter map uses the same titles. Titles are the live Learn
 * titles: the seed and smoke scripts compare them with the DB (src/lib/diagnose/pilot.ts).
 *
 * Many of these chapters are also NDA Maths chapters, and NDA's maps already link several Class 12
 * skills down to them (learn_concept_cross_prereqs is shared): a chapter map here names those
 * links' chapters so the engine uses them, but never declares an existing link again.
 */
import { learnChapter } from "../pilot";

const tf = learnChapter("trigonometric-functions");
const cma = learnChapter("compound-and-multiple-angles");
const dm = learnChapter("determinants-and-matrices");
const sl = learnChapter("straight-line");
const sets = learnChapter("sets-and-relations");

export const RANGE_PERIOD = tf("C09", "Range and period");
export const POLAR_11 = tf("C10", "Polar co-ordinates");
export const SUM_INTO_PRODUCT = cma("C08", "Sum into product");

export const DETERMINANT_VALUE = dm("C01", "Value of a determinant");
export const TRIANGLE_AREA = dm("C06", "Area of a triangle and collinearity");
export const MULTIPLYING = dm("C09", "Multiplying matrices");
export const TRANSPOSE = dm("C11", "The transpose");
export const SPECIAL_SQUARE = dm("C13", "Special square matrices");

export const SLOPE = sl("C03", "Inclination and slope");
export const PARALLEL_PERPENDICULAR = sl("C04", "Parallel and perpendicular lines");
export const GENERAL_FORM = sl("C07", "The general form ax + by + c = 0");
export const ANGLE_BETWEEN_LINES = sl("C09", "Angle between two lines");
export const POINT_LINE_DISTANCE = sl("C10", "Distance of a point from a line");

export const UNION_INTERSECTION = sets("C03", "Union and intersection");
export const DE_MORGAN_SETS = sets("C05", "De Morgan's laws");

export const DET_PROPERTIES = dm("C03", "Properties of determinants");

const fn = learnChapter("functions");
const diff11 = learnChapter("differentiation");
const cont = learnChapter("continuity");

export const LOG_RULES = fn("C07", "Logarithm rules");
export const INVERSE_FUNCTIONS = fn("C11", "Inverse functions");
export const DIFFERENTIABILITY = diff11("C02", "Differentiability and continuity");
export const STANDARD_DERIVATIVES = diff11("C03", "Standard derivatives");
export const PRODUCT_RULE = diff11("C05", "The product rule");
export const CONTINUITY_ON_INTERVAL = cont("C05", "Continuity on an interval");

export const FUNDAMENTAL_IDENTITIES = tf("C05", "The fundamental identities");
export const ALLIED_ANGLES = cma("C03", "Allied angles");
export const HALF_ANGLES = cma("C05", "Half angles");
export const PARABOLA = learnChapter("conic-sections")("C02", "The parabola y² = 4ax");

const prob = learnChapter("probability");
export const PROBABILITY_COUNTING = prob("C03", "Probability by counting");
export const COMPLEMENT = prob("C04", "Complement and odds");
export const VARIANCE_RAW = learnChapter("measures-of-dispersion")("C02", "Variance of raw data");
export const INTERCEPT_FORMS = sl("C06", "Slope–intercept, intercept and normal forms");
