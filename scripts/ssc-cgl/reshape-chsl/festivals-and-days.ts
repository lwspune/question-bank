/**
 * Reshape plan: SSC CHSL Tier I Static GK "Festivals, Fairs and Important Days" (17 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 17 stems and solutions (2026-12-22) and checked every key. The move filed them under two
 * subtopics (festivals and fairs 15, national and international days 2). Too few rows for a page per
 * region, so two pages: first the festivals that belong to a faith (Parsi, Hindu, Buddhist) with the two
 * national-day rows, which are the same "pair the day with its person" recall; then the festivals and
 * fairs that belong to a state, where the question names the festival and asks the state or city
 * (Himachal, Kashmir, Haryana, Rajasthan against Karnataka, and the five north-eastern tribal festivals).
 * No row is flawed as printed and no key is disputed (74553d76: Navroz has a weak case for "Muslim" too,
 * see the report; the key stands).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  faiths: "Festivals of Faiths and National Days",
  states: "Festivals and Fairs",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Festivals, Fairs and Important Days",
  subject: "Static GK",
  order: [T.faiths, T.states],
  byPrefix: {
    [T.faiths]: [
      "10cd1845", "4f421c51", "74553d76",
      "22c2748f", "2960be54", "f9b5976e",
      "14fa4650", "e7fd3874",
    ],
    [T.states]: [
      "792c6a03", "c7fafe66", "a515702e", "ba0ebf6b",
      "e3df0fed", "16fba9b6", "ca12c28f",
      "48c41318", "eab67b04",
    ],
  },
  expected: {
    [T.faiths]: 8,
    [T.states]: 9,
  },
  total: 17,
};

export default plan;
