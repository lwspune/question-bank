/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Mensuration 3D" (39 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 39 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees; no
 * row opens with a Note. The ingest filed the rows under eight subtopics, five of them with 3 to 5
 * rows. Cut here by the solid, in the order the formulas build on each other: flat-ended solids
 * (cubes, cuboids and cylinders, with the cut and packed blocks); cones (slant height, volume, and
 * the cone cut parallel to its base, which takes the three "Frustums" rows that are really similar
 * cones); spheres and hemispheres (with the sphere fitted in or around a cone and the cube with
 * hemispheres carved out, which need the cone page first); and melting, recasting and water, where
 * every row is one idea: the volume does not change.
 * Moves: 869a88ca (cube under a cuboid) to the flat solids; 0bbc6ddc (hemispheres carved from a
 * cube) and the two sphere-and-cone rows to the sphere page; f60ba015 (cylinders cut from a cube)
 * to the flat solids; b6e9f50e to the cone page.
 * Never featured: 0bbc6ddc (six hemispheres of radius 7 carved from a 14 cm cube would overlap one
 * another, so the solid cannot exist as printed; the key is the textbook answer that ignores this)
 * and ab486e89 (a cone of radius 10.5 and height 30 has slant height about 31.8, more than the
 * 30 cm sheet; the key follows the setter's intended reading).
 * PRIVATE rows: the Graduate transcripts file exactly 39 rows in this chapter, all PUBLIC.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  flat: "Cubes, Cuboids and Cylinders",
  cones: "Cones",
  spheres: "Spheres, Hemispheres and Shells",
  recast: "Melting, Recasting and Flow",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Mensuration 3D",
  order: [T.flat, T.cones, T.spheres, T.recast],
  byPrefix: {
    [T.flat]: [
      "2f4f3322", "9b21843b", "939f3681", "f1042614", "869a88ca", "7b6b9f13", "c619c0d3", "0ee4980f",
      "01b7395a", "f60ba015", "6162fea8",
    ],
    [T.cones]: [
      "320134b6", "7424f151", "7737af33", "31171e2f", "6db119ff", "cf6ac0b0", "f0e051fa", "4e358612",
      "b6e9f50e", "ab486e89",
    ],
    [T.spheres]: [
      "0007c4d7", "2b567f52", "ccb3da3b", "a34f3506", "bdc31b81", "d365bfb1", "449b37d0", "51e7e82e",
      "0bbc6ddc",
    ],
    [T.recast]: [
      "6c68539a", "94b07883", "beddb5cd", "f686ac3a", "394d8009", "82e5a020", "a154efd7", "c321dd90",
      "d417d148",
    ],
  },
  expected: {
    [T.flat]: 11,
    [T.cones]: 10,
    [T.spheres]: 9,
    [T.recast]: 9,
  },
  total: 39,
};

export default plan;
