/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Mensuration 3D" (70 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 70 stems and solutions (2026-12-22) and solved every key by hand. The ingest filed the
 * rows under ten subtopics, three of them with 1 to 4 rows (Solids Inside Solids 3, Water 4, Frustums
 * 1). CHSL has under a third of CGL's rows, so this cut is broader: cubes and cuboids take the tank
 * fill-rate row (a cuboid's volume in litres); prisms and pyramids stay together (base area times
 * height, then the one-third rule and the slant-height triangle); every round solid shares one page
 * (cylinder, cone, sphere, hemisphere, and the solids fitted inside one another, with the two
 * cone-to-cylinder 1 : 3 rows); scaling takes every "how many times / what percentage" row, including
 * the two sphere surface rows and the cone cut at half its height; and melting and recasting take the
 * three displaced-water rows, since all nine rest on one idea: the volume does not change.
 * No row is flawed as printed; none opens with a Note.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  cuboids: "Cubes and Cuboids",
  prisms: "Prisms and Pyramids",
  round: "Cylinders, Cones and Spheres",
  scaling: "Scaling and Comparing Solids",
  recasting: "Melting, Recasting and Displaced Water",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Mensuration 3D",
  subject: "Quantitative Aptitude",
  order: [T.cuboids, T.prisms, T.round, T.scaling, T.recasting],
  byPrefix: {
    [T.cuboids]: [
      // formulas
      "07a628b6", "10d0a625", "3b2a1dde", "3fc3d66e", "0e6c57ba",
      // dimensions in a ratio
      "21bc8e4f", "cf245a7f", "a77e5c77", "f6576933",
      // packing, cutting, wood and capacity
      "d1a41348", "e50d74c4", "ae0725b1", "bab53829", "cbd164a3",
    ],
    [T.prisms]: [
      // right prisms
      "259849b2", "30d54ff9", "559bbb35", "884e6ac0", "8eb03929", "ba76d8a8",
      // pyramid volume and faces
      "018dae25", "2b3faa2d", "5d1f95d4", "9d5a4d5a", "d26640e0",
      // the slant-height triangle
      "32cf67d5", "bbf0ff98", "c74bb95e",
    ],
    [T.round]: [
      // cylinders, solid and hollow
      "2688abec", "3b8b2be7", "42466954", "be52c222", "59a8c10e", "62615b16", "ff20901a",
      // cones
      "2f98fe59", "56d93c8b", "74cc3f9a", "ab7c037a", "abd8b1e5", "c61b5eb6", "e3b9755d", "baeb2ed7", "911c9e05",
      // spheres and hemispheres
      "3c0ddece", "4a1f125f", "7f5e9d39", "81309f74",
      // a sphere fitted in or around a cube
      "c75af32f", "1c3f2fdf",
    ],
    [T.scaling]: [
      // every length by the same factor
      "0c07114f", "96da605c", "beb422b3", "dc1aba45", "8a7783f7", "aa40a367", "9ca9c766",
      // radius and height by different factors
      "b44ab3ff", "6de1ff6d", "c83a22a6", "ad05bf79",
    ],
    [T.recasting]: [
      // melting and recasting
      "2bf0e49f", "526112f2", "652ae715", "b68cd908", "20574b8a", "88e78e12",
      // displaced water
      "5f643a0a", "98f2709a", "b77a16f2",
    ],
  },
  expected: {
    [T.cuboids]: 14,
    [T.prisms]: 14,
    [T.round]: 22,
    [T.scaling]: 11,
    [T.recasting]: 9,
  },
  total: 70,
};

export default plan;
