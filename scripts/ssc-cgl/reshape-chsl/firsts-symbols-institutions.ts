/**
 * Reshape plan: SSC CHSL Tier I Static GK "Firsts, Symbols and Institutions" (13 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 13 stems and solutions (2026-12-22) and checked every key. The move filed them under four
 * subtopics (institutions 9, national symbols 2, firsts 1, personalities 1). Too few rows for four pages,
 * so two, split by where the fact lives: first India (the national songs, a state's official language,
 * two Indian scientists, and two Indian institutes with their states or cities), then the international
 * groupings SSC asked in the 2025 shifts (SAARC, ASEAN, the SCO, the UN Security Council and WADA).
 * No row is flawed as printed and no key is disputed.
 *
 * PRIVATE rows: the dump carries PUBLIC rows only and this worktree has no database keys, so none could
 * be listed. If the main session's dry run names any, file a row from "National Symbols", "Firsts in
 * India" or "Famous Personalities and Titles" on the India page, and a row from "Institutions,
 * Organisations and Headquarters" by its subject: an Indian institute on the India page, an
 * international body on the world page.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  india: "Indian Personalities, Symbols and Institutes",
  world: "International Organisations",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Firsts, Symbols and Institutions",
  subject: "Static GK",
  order: [T.india, T.world],
  byPrefix: {
    [T.india]: [
      "5d027ed6", "39a742db",
      "8f7f7c5c", "d669f387",
      "9c6305ad", "f7fcf20a",
    ],
    [T.world]: [
      "0584f73b",
      "934c0010", "d4ac83d6",
      "6b9b53a1", "ed56b151",
      "9395be67", "54dac6b0",
    ],
  },
  expected: {
    [T.india]: 6,
    [T.world]: 7,
  },
  total: 13,
};

export default plan;
