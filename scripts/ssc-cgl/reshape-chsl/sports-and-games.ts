/**
 * Reshape plan: SSC CHSL Tier I Static GK "Sports and Games" (41 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 41 stems and solutions (2026-12-22) and checked every key. The move filed them under three
 * subtopics (terms and rules 20, sportspersons 7, trophies and venues 14). Cut here by what a student
 * learns together: first the rules, numbers and words of the games themselves (the two "who invented it"
 * rows move out); then Indian sports bodies, the years games began and their Olympic and Asian Games debuts,
 * which are all "pick the year" questions; then Indian players, firsts, trophies and national awards.
 * No row is flawed as printed and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  rules: "Sports Terms, Rules and Equipment",
  years: "Sports Bodies and Milestone Years",
  people: "Sportspersons, Trophies and Awards",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Sports and Games",
  subject: "Static GK",
  order: [T.rules, T.years, T.people],
  byPrefix: {
    [T.rules]: [
      "02a3a003", "16a66f7f", "2a6d19c6", "9dbee78c", "beea48dd", "d242212f", "d9b1b56d",
      "260a7e6e", "94a2ed68", "ce6ec29e",
      "5555fd85", "e3a2c8aa", "7983ff0e", "5ea2bcba",
      "166c3f58", "78e6cd29", "80b3f6bd", "c9fdff68",
    ],
    [T.years]: [
      "23417cf1", "5783ba5b", "a483862e", "4766c3b0", "e50c46e6", "7621932e",
      "008a52a5", "1317b07d",
      "c93ce9a0", "e5f2fd5a", "fb1706d9", "a61932fe", "f439e013",
    ],
    [T.people]: [
      "2c9354c3", "1a263869", "de37ce5c", "d719bba8",
      "4f681a17", "2a871227",
      "fd0ca33a", "d47d9989", "3be65ac8", "0a69c751",
    ],
  },
  expected: {
    [T.rules]: 18,
    [T.years]: 13,
    [T.people]: 10,
  },
  total: 41,
};

export default plan;
