/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Geography "Indian Geography: Physical Features"
 * (54 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 54 rows (2026-12-22, draft agent). The ingest filed them under eight subtopics, five of them
 * with one to five rows. Cut here into five pages, in the order a student meets the map: where India
 * lies, its borders, coasts and islands (the location and island rows, with the five coastal-plain rows);
 * the mountains, plateaus and plains (the Himalaya, the northern plains, the Thar and the peninsular
 * ranges); rivers, lakes and dams (the one "Rivers, Lakes and Water Resources" row joins them); climate,
 * seasons and soils (the two soil rows join the climate rows); and forests. No row carries a Note and no
 * key is disputed. The transcripts carry exactly 54 rows of this chapter, so no PRIVATE row is known; the
 * main session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  location: "Location, Coasts and Islands of India",
  relief: "Mountains, Plateaus and Plains of India",
  rivers: "Indian Rivers, Lakes and Water Bodies",
  climate: "Climate, Seasons and Soils of India",
  forests: "Forests and Natural Vegetation of India",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Geography",
  chapter: "Indian Geography — Physical Features",
  order: [T.location, T.relief, T.rivers, T.climate, T.forests],
  byPrefix: {
    [T.location]: [
      "24c35350", "77533046", "8f1e977d",
      "47fbf0e2", "948e8800", "aeeda168", "ada5f27f",
      "5c419ceb", "1b6fb857", "9c7c94e0", "f59f986b", "ff24130c",
    ],
    [T.relief]: [
      "97f66a5f", "a1590733",
      "03f384b3", "65165497", "ab077aa1", "ee539ad2", "f70eb1d2",
      "4e265092", "6aa4208a",
      "48ebadc9", "a35d0e50", "d4817e5d", "ff42db39",
    ],
    [T.rivers]: [
      "07141741", "1b0e5cc8", "9a4b463b", "3f629a93",
      "822a4264", "a144ef46", "d791e1cd",
      "4383ee7a", "9f63099e",
      "4535b94a", "5ad1f3c3", "b61acf83",
    ],
    [T.climate]: [
      "06937dd7", "aeb180e7", "2cd97b5f",
      "41879ab4", "dccad9a2", "7df3e8f0", "66b89181",
      "55356e9b", "d1e739c6",
    ],
    [T.forests]: [
      "25e205bd", "7d4b0503", "84d1d156", "0a56ef3a",
      "8a15e621", "d57a8882", "340a7995", "cd120a6d",
    ],
  },
  expected: {
    [T.location]: 12,
    [T.relief]: 13,
    [T.rivers]: 12,
    [T.climate]: 9,
    [T.forests]: 8,
  },
  total: 54,
};

export default plan;
