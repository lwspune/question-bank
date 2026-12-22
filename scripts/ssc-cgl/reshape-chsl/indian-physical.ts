/**
 * Reshape plan: SSC CHSL Tier I General Awareness Geography "Indian Geography: Physical Features" (12 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 rows and solutions (2026-12-22, notes wave) and checked every key. The ingest spread them
 * over six small subtopics. Twelve rows make two pages of six: the land (where India lies, its coast and
 * coastal States, the island channels, the Himalayan ranges, the northern plains and the old plateau),
 * then the water and the weather (Himalayan rivers and water divides, peninsular dams and water use,
 * climate and mangroves). No row carries a Note. 0cdba621 (the plateau "was part of Africa") is
 * ambiguous as printed, since South America was also part of Gondwana, so it is tagged but never
 * featured. The dump lists PUBLIC rows only; no PRIVATE row was seen.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  land: "Location, Relief and Islands of India",
  water: "Rivers, Climate and Vegetation of India",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Geography",
  chapter: "Indian Geography — Physical Features",
  order: [T.land, T.water],
  byPrefix: {
    [T.land]: [
      "10428a62", "7e87204a",
      "5b866d6c",
      "396ba104",
      "299db888", "0cdba621",
    ],
    [T.water]: [
      "3da14258", "b55e8755",
      "5e57588e", "ead9519c",
      "4b3cbde9", "e1129c30",
    ],
  },
  expected: {
    [T.land]: 6,
    [T.water]: 6,
  },
  total: 12,
};

export default plan;
