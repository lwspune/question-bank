/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Arithmetic Reasoning" (27 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 27 stems and solutions (2026-12-22) and solved every key by hand. Every row is from the
 * 2025 shifts and 25 are EASY. The ingest filed them under six subtopics of 3 to 8 rows, too small
 * for a page each, so the cut is three pages in teaching order: number facts and plain calculation
 * first (the one cloth-length subtraction joins them); then everything that is a total split into
 * parts or a part read against a base (percentages, ratio shares, averages); then speed, man-days
 * and equations built from a story, which reuse the average and the share.
 * Never featured: f90cdfd5 (SSC's provisional key gives 30; 36 and 24 satisfy the stem). It opens
 * with a Note.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  calculation: "Calculation and Number Facts",
  shares: "Percentages, Ratios and Averages",
  speed: "Speed, Work and Equations",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Arithmetic Reasoning",
  subject: "Reasoning",
  order: [T.calculation, T.shares, T.speed],
  byPrefix: {
    [T.calculation]: [
      "032b26ea", "b34f6da4", "164975e8", "f9d90cf4",
      "318076e2", "700425b5", "135a3dad", "0595f9e3",
    ],
    [T.shares]: [
      "d5cb4ef1", "77b4b2d9", "1ef8e922", "3c8abba3",
      "4ee7124d", "5b098c40", "91425283",
      "0590acfd", "9ef8a403", "a5c5f8a8",
    ],
    [T.speed]: [
      "2e83b1eb", "30d8a653", "26d92911", "6b5155af", "82db705c", "605e9cea",
      "6c7d236b", "97e2eb4e", "f90cdfd5",
    ],
  },
  expected: {
    [T.calculation]: 8,
    [T.shares]: 10,
    [T.speed]: 9,
  },
  total: 27,
};

export default plan;
