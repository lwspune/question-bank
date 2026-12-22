/**
 * Reshape plan: RRB NTPC Undergraduate Physics "Electricity and Magnetism" (8 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 stems and solutions (2026-12-22) and solved every key: all 8 agree, none is flawed as
 * printed. The rows sat under three subtopics (Electric Current and Ohm's Law 1, Resistance and
 * Resistivity 1, Electrical Power, Energy and Heating 6). None asks about magnetism. Eight rows make
 * one page, cut in teaching order inside it: Ohm's law and its units, then resistivity, then power
 * and energy (the kilowatt hour), then Joule's heating. The dump lists PUBLIC rows only; any PRIVATE
 * row the dry run names goes to this one page, whatever its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  power: "Current, Resistance and Electric Power",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Physics",
  chapter: "Electricity and Magnetism",
  order: [T.power],
  byPrefix: {
    [T.power]: [
      // Ohm's law: volt per ampere is the ohm
      "5c063ddd",
      // resistivity of conductors
      "f8c0d6f3",
      // power and energy: E = P t, the kilowatt hour
      "1b42fcf0", "5ecace3e", "964f2506",
      // Joule's law of heating
      "037dddc0", "3f9bab3f", "b2c1f14b",
    ],
  },
  expected: {
    [T.power]: 8,
  },
  total: 8,
};

export default plan;
