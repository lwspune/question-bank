/**
 * Reshape plan: RRB NTPC Undergraduate Physics "Light and Optics" (7 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 7 stems and solutions (2026-12-22) and solved every key: all 7 agree, none is flawed as
 * printed. The rows sat under three subtopics (Refraction, Speed of Light and TIR 3, Human Eye and
 * Optical Instruments 2, Light Phenomena and Spectrum 2). Seven rows make one page, cut in teaching
 * order inside it: why light bends, then total internal reflection, then lens power and the eye, then
 * polarisation. The dump lists PUBLIC rows only; any PRIVATE row the dry run names goes to this one
 * page, whatever its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  optics: "Refraction, Lenses and Polarisation",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Physics",
  chapter: "Light and Optics",
  order: [T.optics],
  byPrefix: {
    [T.optics]: [
      // refraction: a change of speed bends light
      "edfdc182",
      // total internal reflection: optical fibre, mirage
      "dbd06474", "1d33aade",
      // lens power and correcting the eye
      "a1d0f3e5", "2b245111",
      // polarisation: glare, transverse nature
      "648ccbf5", "95cdf25a",
    ],
  },
  expected: {
    [T.optics]: 7,
  },
  total: 7,
};

export default plan;
