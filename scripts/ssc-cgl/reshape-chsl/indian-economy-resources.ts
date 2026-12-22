/**
 * Reshape plan: SSC CHSL Tier I General Awareness Geography "Indian Geography: Economy, Resources and
 * Transport" (25 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 25 rows and solutions (2026-12-22) and checked every key. The move filed them under seven
 * small subtopics. CHSL has about a sixth of CGL's rows, so this cut is two pages: population and the
 * Census (15 rows: the Census 2011 figures, literacy, the growth phases and migration), then
 * resources, industries and transport (10 rows: crops, minerals, oil and steel, roads, railways and
 * ports), read with one place-and-fact method. bc05e1a1 is flawed as printed (its solution opens with
 * a Note: statement iii is cut off), so it is tagged but never featured. No key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  population: "Population and Census 2011",
  resources: "Resources, Industries and Transport",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Geography",
  chapter: "Indian Geography — Economy, Resources and Transport",
  order: [T.population, T.resources],
  byPrefix: {
    [T.population]: [
      "03382061", "597f3776", "f40a5b9b", "1e2c3ada", "b5aeadeb", "4250cd5a",
      "179ddbae", "007a94c5", "2a24fffd",
      "5601e554", "0e8f069f", "69416c9f", "44a9babe",
      "0906d19c", "ea58715d",
    ],
    [T.resources]: [
      "285e4847", "3ec07e48", "bc05e1a1",
      "fccc4629", "8f6cb1e5",
      "259cd985", "c8bcfb22",
      "96d9603a", "af71dc02", "fcc99082",
    ],
  },
  expected: {
    [T.population]: 15,
    [T.resources]: 10,
  },
  total: 25,
};

export default plan;
