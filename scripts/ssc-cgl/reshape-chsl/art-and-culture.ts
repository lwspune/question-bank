/**
 * Reshape plan: SSC CHSL Tier I Static GK "Art and Culture" (46 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 46 rows and solutions (2026-12-22) and checked every key. The move filed them under three
 * subtopics (dances 21, music 20, heritage 5). CHSL has about a fifth of CGL's rows, so this cut is
 * broader, in the order a student learns them: every dance on one page (the eight classical dances,
 * their dancers and the Lucknow gharana, then folk dances state by state, all read with one
 * region-first method); classical music (Hindustani and Carnatic forms, tala, gharanas, institutions);
 * folk songs and instruments (the Natya Shastra's four classes, regional songs, maestros; 1590956e
 * turns on the kamaicha, so it sits here after tala is taught on the music page); and heritage
 * (five monuments and Surya Namaskar), a short page because no other page shares its facts.
 * No row is flawed as printed and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  dances: "Classical and Folk Dances",
  music: "Hindustani and Carnatic Music",
  songs: "Folk Songs and Instruments",
  heritage: "Art, Architecture and Heritage",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Static GK",
  chapter: "Art and Culture",
  order: [T.dances, T.music, T.songs, T.heritage],
  byPrefix: {
    [T.dances]: [
      "72470af9", "23195494", "ab25ffb8", "da7d9f35", "f7b6de36", "fa699b71", "8d7da651",
      "2d1f59d3", "7e271304", "be129cbb", "d43ac67d", "0f4dc09e", "2c31be39", "9b1ee32a",
      "a00cc4aa", "a7698535", "af5a59a5", "b2db3cef", "ca2cb4eb", "cbd58cb5", "ffb21e92",
    ],
    [T.music]: [
      "3fcb47f7", "4305466c", "83820931", "98bb1e43", "9ef8103f", "d968cc5c", "e3317792",
      "7d68bd79", "26f11061",
    ],
    [T.songs]: [
      "12a66d46", "40fcd360", "9c55a0d1", "be37fb54", "e3848131", "c0c6e732",
      "1590956e", "58e7969d", "7fa67903", "cb000d3a", "f252ad4f",
    ],
    [T.heritage]: ["4d46bac4", "abb71b0b", "3de657e7", "69ac2d50", "afaef9f9"],
  },
  expected: {
    [T.dances]: 21,
    [T.music]: 9,
    [T.songs]: 11,
    [T.heritage]: 5,
  },
  total: 46,
};

export default plan;
