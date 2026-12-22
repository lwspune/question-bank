/**
 * Reshape plan: RRB NTPC Undergraduate "Mensuration 3D" (42 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 42 stems and solutions (2026-12-22). The ingest filed 12 rows under "Cylinders", 11 under
 * "Spheres, Hemispheres and Shells", 9 under "Melting and Recasting", 5 under "Cubes and Cuboids", 3
 * under "Scaling and Comparing Solids" and one each under "Solids Inside Solids" and "Water: Immersion,
 * Flow and Rainfall". Cut here into three pages: the solids whose volume is base area times height
 * (cubes, cuboids and cylinders, solid and hollow; the five cube rows are too few for a page alone);
 * the round solids (spheres, hemispheres, shells, the sphere inside a cube, and the three scaling rows,
 * all of which change a sphere's radius); and melting, recasting and water, where the volume is kept.
 * No key is disputed. Never featured: 3b155f84 (it fixes the CURVED area, under which the volume has
 * no maximum; the key 1:2 is the answer for a fixed TOTAL area, and the solution says so at its end
 * but carries no Note).
 *
 * PRIVATE rows: the dump's 42 rows equal the manifest's count, so none is known. If the real dry run
 * names one, file it by its old subtopic: Cubes and Cuboids, Cylinders, Prisms and Pyramids -> prisms;
 * Spheres, Hemispheres and Shells, Solids Inside Solids, Scaling and Comparing Solids, Cones ->
 * spheres; Melting and Recasting and the Water subtopic -> recasting.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  prisms: "Cubes, Cuboids and Cylinders",
  spheres: "Spheres, Hemispheres and Shells",
  recasting: "Melting, Recasting and Water",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Mensuration 3D",
  order: [T.prisms, T.spheres, T.recasting],
  byPrefix: {
    [T.prisms]: [
      "27ab5717", "51a3742d", "c5963046", "abf1cc65", "b2435543",
      "0d495468", "13cc3a03", "65c1068e", "8c9c4e52", "65b699ee",
      "00806e66", "440f659f", "b43d0f8c", "3b155f84",
      "d67c64d4", "d691f280", "e591a7cc",
    ],
    [T.spheres]: [
      "067748b3", "18d70721", "7026e154", "a4a5547e", "236627b5", "62909815", "5a7a4731", "b1a27bb3",
      "647ba6f2", "040a851f",
      "ad964104", "b7da8849",
      "4ce8c0db", "53b4e820", "748be28c",
    ],
    [T.recasting]: [
      "acb4067a", "c04db88e", "ec4e0d0d", "ff3bede1", "80979059",
      "6c267596", "aa4b07d3", "94e1de37", "a4720f20",
      "8ebc983d",
    ],
  },
  expected: {
    [T.prisms]: 17,
    [T.spheres]: 15,
    [T.recasting]: 10,
  },
  total: 42,
};

export default plan;
