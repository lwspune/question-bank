/**
 * HSC Mathematics Indefinite Integration: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to Differentiation and the Class 11 basics.
 * Shape: ../pilot.ts.
 *
 * NDA Maths already links the reverse of differentiation, substitution, trigonometric powers,
 * completing the square, parts and partial fractions downwards; only new links are here.
 * Definite Integration and Differential Equations use three of these skills, so they are exported.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { FUNDAMENTAL_IDENTITIES, HALF_ANGLES } from "./basics";
import { INVERSE_TRIG } from "./differentiation";

const ii = learnChapter("indefinite-integration");
const REVERSE = ii("C01", "Integration as the reverse of differentiation");
const REWRITING = ii("C02", "Rewriting before integrating");
export const SUBSTITUTION = ii("C03", "Integration by substitution");
const TRIG_POWERS = ii("C04", "Powers and products of trigonometric functions");
export const TAN_HALF = ii("C05", "The substitution t = tan(x/2)");
const QUADRATIC_FORMS = ii("C06", "Standard integrals of quadratic forms");
export const COMPLETING_SQUARE = ii("C07", "Completing the square");
const LINEAR_OVER_QUADRATIC = ii("C08", "Integrals of (px + q) over a quadratic");
const PARTS = ii("C09", "Integration by parts");
const PARTS_SPECIAL = ii("C10", "Special forms from integration by parts");
const PARTIAL_FRACTIONS = ii("C11", "Integration by partial fractions");

const SKILLS: ChapterMap["skills"] = {
  "hscmii-formulae": [REVERSE],
  "hscmii-axb": [REWRITING],
  "hscmii-identities": [REWRITING],
  "hscmii-chain": [SUBSTITUTION],
  "hscmii-logform": [SUBSTITUTION],
  "hscmii-algebraic": [SUBSTITUTION],
  "hscmii-powers": [TRIG_POWERS],
  "hscmii-angles": [TRIG_POWERS, REWRITING],
  "hscmii-sinsquare": [TRIG_POWERS],
  "hscmii-halfangle": [TAN_HALF],
  "hscmii-six": [QUADRATIC_FORMS],
  "hscmii-square": [COMPLETING_SQUARE],
  "hscmii-reduce": [QUADRATIC_FORMS, SUBSTITUTION],
  "hscmii-split": [LINEAR_OVER_QUADRATIC],
  "hscmii-ratio": [QUADRATIC_FORMS, REWRITING],
  "hscmii-liate": [PARTS],
  "hscmii-cyclic": [PARTS_SPECIAL],
  "hscmii-roots": [PARTS_SPECIAL],
  "hscmii-exfx": [PARTS_SPECIAL],
  "hscmii-linfactors": [PARTIAL_FRACTIONS],
  "hscmii-repeated": [PARTIAL_FRACTIONS],
  "hscmii-pfsub": [PARTIAL_FRACTIONS, SUBSTITUTION],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: REWRITING, needs: FUNDAMENTAL_IDENTITIES },
  { skill: TAN_HALF, needs: HALF_ANGLES }, // sin x = 2t/(1 + t²) comes from the half-angle formulae
  { skill: QUADRATIC_FORMS, needs: INVERSE_TRIG }, // the six forms come back as sin⁻¹ and tan⁻¹
];

export const INDEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Indefinite Integration",
  notes: "indefinite-integration",
  skills: SKILLS,
  cross: CROSS,
};
