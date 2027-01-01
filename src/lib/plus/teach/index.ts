/** Which ideas have a step-by-step teaching, each chapter's loaded only when one of its ideas is taught. */
import type { Teaching } from "./core";

/** Idea slug -> teaching. */
export type TeachSet = Record<string, Teaching>;
/** By notes topic (the first half of an idea). */
const TOPICS: Record<string, () => Promise<TeachSet>> = {
  "magnitude-unit-vectors": () => import("./mht-cet-maths/vectors-magnitude").then((m) => m.MAGNITUDE),
  "section-formula-geometry": () => import("./mht-cet-maths/vectors-section").then((m) => m.SECTION),
  "linear-combinations-coplanarity": () => import("./mht-cet-maths/vectors-combinations").then((m) => m.COMBINATIONS),
  "dot-product": () => import("./mht-cet-maths/vectors-dot").then((m) => m.DOT),
  "cross-product": () => import("./mht-cet-maths/vectors-cross").then((m) => m.CROSS),
  "scalar-triple-product": () => import("./mht-cet-maths/vectors-triple").then((m) => m.TRIPLE),
  // Trigonometric functions
  "cettf-equations": () => import("./mht-cet-maths/trigonometric-functions--cettf-equations").then((m) => m.TEACH),
  "cettf-triangle-rules": () => import("./mht-cet-maths/trigonometric-functions--cettf-triangle-rules").then((m) => m.TEACH),
  "cettf-triangle-half-angle": () => import("./mht-cet-maths/trigonometric-functions--cettf-triangle-half-angle").then((m) => m.TEACH),
  "cettf-inverse-values": () => import("./mht-cet-maths/trigonometric-functions--cettf-inverse-values").then((m) => m.TEACH),
  "cettf-inverse-identities": () => import("./mht-cet-maths/trigonometric-functions--cettf-inverse-identities").then((m) => m.TEACH),
  "cettf-inverse-equations": () => import("./mht-cet-maths/trigonometric-functions--cettf-inverse-equations").then((m) => m.TEACH),
  // Line and plane
  "line-equation": () => import("./mht-cet-maths/line-and-plane--line-equation").then((m) => m.TEACH),
  "plane-equation": () => import("./mht-cet-maths/line-and-plane--plane-equation").then((m) => m.TEACH),
  "angles-conditions": () => import("./mht-cet-maths/line-and-plane--angles-conditions").then((m) => m.TEACH),
  "distances-3d": () => import("./mht-cet-maths/line-and-plane--distances-3d").then((m) => m.TEACH),
  "foot-image-projection": () => import("./mht-cet-maths/line-and-plane--foot-image-projection").then((m) => m.TEACH),
  "intersection-coplanarity-skew": () => import("./mht-cet-maths/line-and-plane--intersection-coplanarity-skew").then((m) => m.TEACH),
  "tetrahedron-geometry": () => import("./mht-cet-maths/line-and-plane--tetrahedron-geometry").then((m) => m.TEACH),
  // Applications of derivative
  "tangents-normals": () => import("./mht-cet-maths/applications-of-derivative--tangents-normals").then((m) => m.TEACH),
  "angle-between-curves": () => import("./mht-cet-maths/applications-of-derivative--angle-between-curves").then((m) => m.TEACH),
  "approximations": () => import("./mht-cet-maths/applications-of-derivative--approximations").then((m) => m.TEACH),
  "rate-of-change": () => import("./mht-cet-maths/applications-of-derivative--rate-of-change").then((m) => m.TEACH),
  "increasing-decreasing": () => import("./mht-cet-maths/applications-of-derivative--increasing-decreasing").then((m) => m.TEACH),
  "maxima-minima": () => import("./mht-cet-maths/applications-of-derivative--maxima-minima").then((m) => m.TEACH),
  "rolle-mvt": () => import("./mht-cet-maths/applications-of-derivative--rolle-mvt").then((m) => m.TEACH),
  // Indefinite integration
  "fundamentals": () => import("./mht-cet-maths/indefinite-integration--fundamentals").then((m) => m.TEACH),
  "substitution": () => import("./mht-cet-maths/indefinite-integration--substitution").then((m) => m.TEACH),
  "trigonometric-integrals-powers": () => import("./mht-cet-maths/indefinite-integration--trigonometric-integrals-powers").then((m) => m.TEACH),
  "trigonometric-integrals-rational": () => import("./mht-cet-maths/indefinite-integration--trigonometric-integrals-rational").then((m) => m.TEACH),
  "rational-and-partial-fractions": () => import("./mht-cet-maths/indefinite-integration--rational-and-partial-fractions").then((m) => m.TEACH),
  "integration-by-parts": () => import("./mht-cet-maths/indefinite-integration--integration-by-parts").then((m) => m.TEACH),
  // Differentiation
  "foundations-chain": () => import("./mht-cet-maths/differentiation--foundations-chain").then((m) => m.TEACH),
  "logarithmic": () => import("./mht-cet-maths/differentiation--logarithmic").then((m) => m.TEACH),
  "implicit-special": () => import("./mht-cet-maths/differentiation--implicit-special").then((m) => m.TEACH),
  "inverse-functions": () => import("./mht-cet-maths/differentiation--inverse-functions").then((m) => m.TEACH),
  "parametric-higher": () => import("./mht-cet-maths/differentiation--parametric-higher").then((m) => m.TEACH),
  "derivative-wrt": () => import("./mht-cet-maths/differentiation--derivative-wrt").then((m) => m.TEACH),
  // Differential equations
  "order-degree-formation": () => import("./mht-cet-maths/differential-equations--order-degree-formation").then((m) => m.TEACH),
  "variable-separable": () => import("./mht-cet-maths/differential-equations--variable-separable").then((m) => m.TEACH),
  "homogeneous-reducible": () => import("./mht-cet-maths/differential-equations--homogeneous-reducible").then((m) => m.TEACH),
  "linear-integrating-factor": () => import("./mht-cet-maths/differential-equations--linear-integrating-factor").then((m) => m.TEACH),
  "growth-decay-models": () => import("./mht-cet-maths/differential-equations--growth-decay-models").then((m) => m.TEACH),
  "newtons-law-cooling": () => import("./mht-cet-maths/differential-equations--newtons-law-cooling").then((m) => m.TEACH),
  // Probability distribution
  "classical-probability-odds": () => import("./mht-cet-maths/probability-distribution--classical-probability-odds").then((m) => m.TEACH),
  "conditional-independence-bayes": () => import("./mht-cet-maths/probability-distribution--conditional-independence-bayes").then((m) => m.TEACH),
  "discrete-random-variables": () => import("./mht-cet-maths/probability-distribution--discrete-random-variables").then((m) => m.TEACH),
  "expectation-variance-sd": () => import("./mht-cet-maths/probability-distribution--expectation-variance-sd").then((m) => m.TEACH),
  // Mathematical logic
  "statements-connectives-truth-tables": () => import("./mht-cet-maths/mathematical-logic--statements-connectives-truth-tables").then((m) => m.TEACH),
  "finding-truth-values": () => import("./mht-cet-maths/mathematical-logic--finding-truth-values").then((m) => m.TEACH),
  "negation-and-quantifiers": () => import("./mht-cet-maths/mathematical-logic--negation-and-quantifiers").then((m) => m.TEACH),
  "converse-inverse-contrapositive": () => import("./mht-cet-maths/mathematical-logic--converse-inverse-contrapositive").then((m) => m.TEACH),
  "logical-equivalence-algebra": () => import("./mht-cet-maths/mathematical-logic--logical-equivalence-algebra").then((m) => m.TEACH),
  "switching-circuits": () => import("./mht-cet-maths/mathematical-logic--switching-circuits").then((m) => m.TEACH),
  // Limits
  "cetlim-existence-and-infinity": () => import("./mht-cet-maths/limits--cetlim-existence-and-infinity").then((m) => m.TEACH),
  "cetlim-algebraic": () => import("./mht-cet-maths/limits--cetlim-algebraic").then((m) => m.TEACH),
  "cetlim-trigonometric": () => import("./mht-cet-maths/limits--cetlim-trigonometric").then((m) => m.TEACH),
  "cetlim-exponential-log": () => import("./mht-cet-maths/limits--cetlim-exponential-log").then((m) => m.TEACH),
  "cetlim-continuity-at-a-point": () => import("./mht-cet-maths/limits--cetlim-continuity-at-a-point").then((m) => m.TEACH),
  "cetlim-piecewise-continuity": () => import("./mht-cet-maths/limits--cetlim-piecewise-continuity").then((m) => m.TEACH),
  "cetlim-special-functions": () => import("./mht-cet-maths/limits--cetlim-special-functions").then((m) => m.TEACH),
  // Definite integration
  "cetdi-evaluation-and-substitution": () => import("./mht-cet-maths/definite-integration--cetdi-evaluation-and-substitution").then((m) => m.TEACH),
  "cetdi-trigonometric-integrals": () => import("./mht-cet-maths/definite-integration--cetdi-trigonometric-integrals").then((m) => m.TEACH),
  "cetdi-odd-even-symmetry": () => import("./mht-cet-maths/definite-integration--cetdi-odd-even-symmetry").then((m) => m.TEACH),
  "cetdi-kings-property": () => import("./mht-cet-maths/definite-integration--cetdi-kings-property").then((m) => m.TEACH),
  "cetdi-modulus-and-greatest-integer": () => import("./mht-cet-maths/definite-integration--cetdi-modulus-and-greatest-integer").then((m) => m.TEACH),
  // Determinants and matrices
  "cetdm-determinants-and-adjoint": () => import("./mht-cet-maths/determinants-and-matrices--cetdm-determinants-and-adjoint").then((m) => m.TEACH),
  "cetdm-inverse": () => import("./mht-cet-maths/determinants-and-matrices--cetdm-inverse").then((m) => m.TEACH),
  "cetdm-cayley-hamilton": () => import("./mht-cet-maths/determinants-and-matrices--cetdm-cayley-hamilton").then((m) => m.TEACH),
  "cetdm-linear-systems-and-symmetry": () => import("./mht-cet-maths/determinants-and-matrices--cetdm-linear-systems-and-symmetry").then((m) => m.TEACH),
  // Binomial distribution
  "binomial-setting-pmf": () => import("./mht-cet-maths/binomial-distribution--binomial-setting-pmf").then((m) => m.TEACH),
  "computing-binomial-probabilities": () => import("./mht-cet-maths/binomial-distribution--computing-binomial-probabilities").then((m) => m.TEACH),
  "binomial-mean-variance": () => import("./mht-cet-maths/binomial-distribution--binomial-mean-variance").then((m) => m.TEACH),
  "binomial-parameter-estimation": () => import("./mht-cet-maths/binomial-distribution--binomial-parameter-estimation").then((m) => m.TEACH),
  // Applications of definite integral
  "cetadi-area-under-a-curve": () => import("./mht-cet-maths/applications-of-definite-integral--cetadi-area-under-a-curve").then((m) => m.TEACH),
  "cetadi-area-between-curves": () => import("./mht-cet-maths/applications-of-definite-integral--cetadi-area-between-curves").then((m) => m.TEACH),
  "cetadi-conic-regions": () => import("./mht-cet-maths/applications-of-definite-integral--cetadi-conic-regions").then((m) => m.TEACH),
  // Straight line
  "cetsl-slope-angle-and-rotation": () => import("./mht-cet-maths/straight-line--cetsl-slope-angle-and-rotation").then((m) => m.TEACH),
  "cetsl-forms-intersections-and-concurrency": () => import("./mht-cet-maths/straight-line--cetsl-forms-intersections-and-concurrency").then((m) => m.TEACH),
  "cetsl-section-formula-and-rectangles": () => import("./mht-cet-maths/straight-line--cetsl-section-formula-and-rectangles").then((m) => m.TEACH),
  "cetsl-distance-and-foot-of-perpendicular": () => import("./mht-cet-maths/straight-line--cetsl-distance-and-foot-of-perpendicular").then((m) => m.TEACH),
  // Pair of straight lines
  "cetpsl-joint-equation": () => import("./mht-cet-maths/pair-of-straight-lines--cetpsl-joint-equation").then((m) => m.TEACH),
  "cetpsl-slopes-of-a-pair": () => import("./mht-cet-maths/pair-of-straight-lines--cetpsl-slopes-of-a-pair").then((m) => m.TEACH),
  "cetpsl-angle-between-the-pair": () => import("./mht-cet-maths/pair-of-straight-lines--cetpsl-angle-between-the-pair").then((m) => m.TEACH),
  "cetpsl-general-second-degree-equation": () => import("./mht-cet-maths/pair-of-straight-lines--cetpsl-general-second-degree-equation").then((m) => m.TEACH),
  // Circle
  "cetcir-equation-of-a-circle": () => import("./mht-cet-maths/circle--cetcir-equation-of-a-circle").then((m) => m.TEACH),
  "cetcir-concentric-and-touching": () => import("./mht-cet-maths/circle--cetcir-concentric-and-touching").then((m) => m.TEACH),
  "cetcir-tangents": () => import("./mht-cet-maths/circle--cetcir-tangents").then((m) => m.TEACH),
  "cetcir-distance-to-a-circle": () => import("./mht-cet-maths/circle--cetcir-distance-to-a-circle").then((m) => m.TEACH),
  "cetcir-two-circles": () => import("./mht-cet-maths/circle--cetcir-two-circles").then((m) => m.TEACH),
  // Linear programming
  "cetlpp-feasible-region": () => import("./mht-cet-maths/linear-programming--cetlpp-feasible-region").then((m) => m.TEACH),
  "cetlpp-reading-constraints": () => import("./mht-cet-maths/linear-programming--cetlpp-reading-constraints").then((m) => m.TEACH),
  "cetlpp-corner-point-method": () => import("./mht-cet-maths/linear-programming--cetlpp-corner-point-method").then((m) => m.TEACH),
  "cetlpp-formulation-and-special-cases": () => import("./mht-cet-maths/linear-programming--cetlpp-formulation-and-special-cases").then((m) => m.TEACH),
  // Complex numbers
  "cetcn-algebra-and-cube-roots": () => import("./mht-cet-maths/complex-numbers--cetcn-algebra-and-cube-roots").then((m) => m.TEACH),
  "cetcn-modulus-argument-polar": () => import("./mht-cet-maths/complex-numbers--cetcn-modulus-argument-polar").then((m) => m.TEACH),
  "cetcn-locus": () => import("./mht-cet-maths/complex-numbers--cetcn-locus").then((m) => m.TEACH),
  // Sets relations and functions
  "cetsrf-sets-relations-and-function-types": () => import("./mht-cet-maths/sets-relations-and-functions--cetsrf-sets-relations-and-function-types").then((m) => m.TEACH),
  "cetsrf-domain-and-range": () => import("./mht-cet-maths/sets-relations-and-functions--cetsrf-domain-and-range").then((m) => m.TEACH),
  "cetsrf-composite-functions": () => import("./mht-cet-maths/sets-relations-and-functions--cetsrf-composite-functions").then((m) => m.TEACH),
  "cetsrf-inverse-functions": () => import("./mht-cet-maths/sets-relations-and-functions--cetsrf-inverse-functions").then((m) => m.TEACH),
  // Permutations and combinations
  "cetpc-fundamentals": () => import("./mht-cet-maths/permutations-and-combinations--cetpc-fundamentals").then((m) => m.TEACH),
  "cetpc-arrangements-with-constraints": () => import("./mht-cet-maths/permutations-and-combinations--cetpc-arrangements-with-constraints").then((m) => m.TEACH),
  "cetpc-selections-with-conditions": () => import("./mht-cet-maths/permutations-and-combinations--cetpc-selections-with-conditions").then((m) => m.TEACH),
  "cetpc-circular-arrangements": () => import("./mht-cet-maths/permutations-and-combinations--cetpc-circular-arrangements").then((m) => m.TEACH),
  "cetpc-counting-numbers-and-figures": () => import("./mht-cet-maths/permutations-and-combinations--cetpc-counting-numbers-and-figures").then((m) => m.TEACH),
  // Trigonometry ii
  "cett2-compound": () => import("./mht-cet-maths/trigonometry-ii--cett2-compound").then((m) => m.TEACH),
  "cett2-multiple": () => import("./mht-cet-maths/trigonometry-ii--cett2-multiple").then((m) => m.TEACH),
  "cett2-factorisation": () => import("./mht-cet-maths/trigonometry-ii--cett2-factorisation").then((m) => m.TEACH),
  // Conic sections
  "cetcon-parabola": () => import("./mht-cet-maths/conic-sections--cetcon-parabola").then((m) => m.TEACH),
  "cetcon-ellipse-hyperbola": () => import("./mht-cet-maths/conic-sections--cetcon-ellipse-hyperbola").then((m) => m.TEACH),
  // Measures of dispersion
  "cetdisp-mean-and-variance-from-sums": () => import("./mht-cet-maths/measures-of-dispersion--cetdisp-mean-and-variance-from-sums").then((m) => m.TEACH),
  "cetdisp-shift-and-scale": () => import("./mht-cet-maths/measures-of-dispersion--cetdisp-shift-and-scale").then((m) => m.TEACH),
  "cetdisp-standard-series-and-missing-observations": () => import("./mht-cet-maths/measures-of-dispersion--cetdisp-standard-series-and-missing-observations").then((m) => m.TEACH),
};

export async function getTeaching(idea: string): Promise<Teaching | null> {
  const [topic, slug] = idea.split("/");
  const set = Object.hasOwn(TOPICS, topic) ? await TOPICS[topic]() : null;
  return set?.[slug] ?? null;
}
