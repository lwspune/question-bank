/**
 * Reshape plan: AISSEE Class 9 "Mensuration" (39 q, 2020-2022 and 2024-2026). Every key re-solved and agreed;
 * 91749866 (cuboids stacked into a cube) is keyed by volume alone: 90 cuboids give 60³ cm³, but 60 is not a
 * multiple of 8, so they cannot be stacked into that cube. Reported, kept, never featured.
 * Six pages: rectangles and squares, triangles and quadrilaterals, solid shapes and Euler's formula,
 * volume of cubes and cuboids, surface area, then cylinders, cones and spheres.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  rect: "Rectangles and Squares",
  shapes: "Triangles and Quadrilaterals",
  solids: "Solid Shapes and Polyhedra",
  cuboid: "Volume of Cubes and Cuboids",
  surface: "Surface Area",
  round: "Cylinders, Cones and Spheres",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Mensuration",
  order: [T.rect, T.shapes, T.solids, T.cuboid, T.surface, T.round],
  byPrefix: {
    [T.rect]: ["70f913f1", "2f999a23", "aa829837", "41ff7564", "c3721fb1", "d056c68b", "90c3e0ea"],
    [T.shapes]: ["3945eba5", "b2adeafe", "37bf443c", "ee706db9", "73af6f75", "8366b08b"],
    [T.solids]: ["75de0607", "ad5a4d0e", "472eeece", "88be3d23", "dd609780", "6b7ce37c"],
    [T.cuboid]: ["657f0377", "91749866", "3eafacd1", "915a25c8", "9fe183a3"],
    [T.surface]: ["ea82e89f", "7a43430c", "d4e6b9a9", "eb36ac8f", "bf432b30", "cdaf519e", "a2035a1c"],
    [T.round]: ["c2249b3b", "c3d1998e", "462832b1", "a0969f11", "91e73008", "9656bf96", "5284af1e", "c80e7bf4"],
  },
  expected: { [T.rect]: 7, [T.shapes]: 6, [T.solids]: 6, [T.cuboid]: 5, [T.surface]: 7, [T.round]: 8 },
  total: 39,
};

export default plan;
