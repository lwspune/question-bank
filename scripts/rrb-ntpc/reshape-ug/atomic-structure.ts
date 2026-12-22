/**
 * Reshape plan: RRB NTPC Undergraduate Chemistry "Atomic Structure and Periodic Classification" (8 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 stems and solutions (2026-12-22) and solved every key: all 8 agree, none is flawed as
 * printed. The rows sat under four subtopics (Atomic Models 2, Atomic Number, Isotopes and Isobars 1,
 * Electron Configuration and the Periodic Table 4, The Periodic Table 1). Eight rows make one page,
 * cut in teaching order inside it: atomic models, then atomic and mass numbers, then filling shells,
 * then groups and trends. The dump lists PUBLIC rows only; any PRIVATE row the dry run names goes to
 * this one page, whatever its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  atoms: "Atoms and the Periodic Table",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Chemistry",
  chapter: "Atomic Structure and Periodic Classification",
  order: [T.atoms],
  byPrefix: {
    [T.atoms]: [
      // atomic models: Rutherford's gold foil
      "7bc028d5", "9b649b36",
      // atomic number, mass number, isotopes
      "99317498",
      // K, L, M shells
      "8bd9dcf6",
      // groups, valence electrons, periodic trends
      "8b931eda", "dd3120d4", "d5e66640", "8a470867",
    ],
  },
  expected: {
    [T.atoms]: 8,
  },
  total: 8,
};

export default plan;
