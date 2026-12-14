/**
 * Reshape plan: MPSC State Services Prelims "Physics" (79 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sph.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Light and Optical Instruments",
  t1: "Sound and Waves",
  t2: "Electromagnetic Waves",
  t3: "Gravitation, Satellites and Space",
  t4: "Motion, Energy and Units",
  t5: "Properties of Matter and Heat",
  t6: "Electricity and Magnetism",
  t7: "Atoms and Radioactivity",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "General Science",
  chapter: "Physics",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7],
  byPrefix: {
    [T.t0]: ["7569d228", "3f0afb0c", "c1f9a021", "0ef397dc", "87fc1445", "d47256b6", "d8f59f33", "ffb72298", "27f3fbaf", "3f2d497e", "69052593", "134ec2a2"],
    [T.t1]: ["3e5a3fd8", "efe8da1d", "2d35cfb9", "ada53aa8", "7cdebad6", "84e7d8e9", "f12b9407"],
    [T.t2]: ["0712577c", "af432a98", "d15541c4", "de2ec9c0", "7215e64e", "bf382984", "5292ed23", "485767d4"],
    [T.t3]: ["faf1ffe6", "e6339a43", "f304e083", "f96f36b1", "826dee33", "f3defeda", "f5382849", "eec6999e", "0b2bd392"],
    [T.t4]: ["014c404e", "0704ccf2", "3a88c82f", "05d06602", "1a5ee167", "55abae2f", "87c6de2b", "baa2df50", "e3eaacd4"],
    [T.t5]: ["90c98043", "a5b1ff3d", "9f066ae2", "7e91bf33", "8d91963e", "d9746326", "aa16d49c", "cd460182", "6604f323", "72cffd9c", "65547704", "39a726f3"],
    [T.t6]: ["12d1b646", "a4b56e32", "1a2706ab", "45092113", "b26feb61", "be259e54", "e2747c12", "61517306", "315a89de", "733c28ef"],
    [T.t7]: ["8b2bebba", "d9813329", "c37664b8", "65965125", "5d09a1e8", "e4e79aa6", "f422eab9", "ddb3e510", "be11fd23", "d4e8bbd7", "9ced8d66", "679e8f69"],
  },
  expected: { [T.t0]: 12, [T.t1]: 7, [T.t2]: 8, [T.t3]: 9, [T.t4]: 9, [T.t5]: 12, [T.t6]: 10, [T.t7]: 12 },
  total: 79,
};

export default plan;
