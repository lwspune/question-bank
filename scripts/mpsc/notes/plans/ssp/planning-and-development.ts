/**
 * Reshape plan: MPSC State Services Prelims "Planning and Development" (66 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/spd.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Growth, Development and Its Thinkers",
  t1: "Development Indices: HDI, MPI, GII and PQLI",
  t2: "Sustainable Development, MDGs and SDGs",
  t3: "Five Year Plans, NITI Aayog and Planning Strategy",
  t4: "Population Policy and Urbanisation",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Economics",
  chapter: "Planning and Development",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["02a0c8ae", "6524791a", "61fecde6", "acf0af21", "f50900c7", "410a5570", "2ec56991", "292e6345", "9756c070", "670fb439"],
    [T.t1]: ["7acd88e4", "ed19b40c", "a159b2e3", "941645e1", "d940eb08", "9dc90004", "bd3725f8", "65cd489f", "c0c63a9a", "1a105df3"],
    [T.t2]: ["b5552a54", "9ec072a4", "675eebac", "6906be8e", "619bbac5", "b1b77055", "55e1fdf7", "3940cd9e", "9746fd5a", "2af569fb", "f888e9fe", "a763775e"],
    [T.t3]: ["a13c20d1", "a727ef8c", "4d4f723d", "d7515bdb", "c50f84c6", "e778e428", "1e28c6d7", "79da9179", "44b9d391", "8c3333cb", "9e548474", "931528d1", "6cad756d", "f169d0e8", "f99dff8a", "7ae82bf1", "7195ef21", "70fa117b", "e8e2f018", "e2d878cd", "7e8b379e", "e99bd0f6"],
    [T.t4]: ["759d40b6", "d8cd0c5c", "f3b245f0", "9103a11e", "e3c52bba", "a7efbe3f", "5228b7a8", "1033acb0", "cd685186", "89d2a19b", "d5b06d52", "16fb54d2"],
  },
  expected: { [T.t0]: 10, [T.t1]: 10, [T.t2]: 12, [T.t3]: 22, [T.t4]: 12 },
  total: 66,
};

export default plan;
