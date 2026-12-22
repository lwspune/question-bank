/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Geography "World and Human Geography"
 * (30 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 30 rows (2026-12-22, draft agent). The ingest filed them under seven subtopics, four of them
 * with one to five rows. Cut here into four pages, in the order a student meets them: the continents and
 * a handful of world landmarks and records (the five continent rows, Etna, the Bangladesh delta, world
 * hydropower and the Orient Express); the natural regions of the world with the farming types that go
 * with them (five biome rows and two farming rows); where people live, why they move and the language
 * families (density, settlement factors, megaregions, push and pull, Brahui); and how a population
 * changes (birth rate formula, the demographic transition, pyramids and China's policy).
 * 094c240e carries a Note (two printed options identical): tagged, never featured. No key is disputed.
 * The dump shows PUBLIC rows only and no PRIVATE row of this chapter is known; the main session's dry
 * run will name any, and each goes on the page of its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  continents: "Continents, Landmarks and World Records",
  regions: "Natural Regions and Farming of the World",
  density: "Population Density, Migration and Settlements",
  transition: "Population Change and Demographic Transition",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Geography",
  chapter: "World and Human Geography",
  order: [T.continents, T.regions, T.density, T.transition],
  byPrefix: {
    [T.continents]: [
      "02b9c64e", "3fae10ed", "80fe2403", "bf1ef25b",
      "029c33a6", "24ac3c51",
      "07483061", "4b0bab33",
    ],
    [T.regions]: [
      "035f2765", "5d1e0f49", "68891a1d", "f190bb59",
      "8f966b1a",
      "4ae23d48", "a6e09de7",
    ],
    [T.density]: [
      "6c4d1d0e", "ad99c5e9",
      "756964d3", "b0d84277", "d923fbf6", "e37431ce",
      "9111002d", "91a54846",
    ],
    [T.transition]: [
      "f0fd4948",
      "0cc9041f", "197b38ee", "7f833d0a", "8f8a5a76",
      "094c240e", "42612b4a",
    ],
  },
  expected: {
    [T.continents]: 8,
    [T.regions]: 7,
    [T.density]: 8,
    [T.transition]: 7,
  },
  total: 30,
};

export default plan;
