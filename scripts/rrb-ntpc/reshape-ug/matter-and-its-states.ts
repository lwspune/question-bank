/**
 * Reshape plan: RRB NTPC Undergraduate Chemistry "Matter and Its States" (7 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 7 stems and solutions (2026-12-22) and solved every key: all 7 agree, none is flawed as
 * printed. The rows sat under four subtopics (States of Matter, Phase Changes and Diffusion 3;
 * Compounds, Mixtures and Solutions 2; Separation Techniques 1; Colloids and Suspensions 1). Seven
 * rows make one page, in teaching order inside it: the three states, the gas laws, mixtures and
 * solutions, then separating a mixture. No CGL twin exists, so the topic list came from the rows.
 * The dump lists PUBLIC rows only; any PRIVATE row the dry run names goes to this one page,
 * whatever its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  matter: "States of Matter and Mixtures",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Chemistry",
  chapter: "Matter and Its States",
  order: [T.matter],
  byPrefix: {
    [T.matter]: [
      // solid, liquid, gas: forces between particles
      "9c71c265", "d0ba83de",
      // gas laws
      "be58964d",
      // mixtures, solutions, mass percent
      "780a301a", "041fbfe6",
      // separating mixtures: crystallization, coagulation
      "7468a499", "008fb2f4",
    ],
  },
  expected: {
    [T.matter]: 7,
  },
  total: 7,
};

export default plan;
