/**
 * Reshape plan: SSC CHSL Tier I General Awareness History "Medieval India" (37 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 37 rows (2026-12-22, notes wave). The ingest left eleven subtopics, nine of them under 8 rows.
 * Cut here in time order into four pages: the kingdoms and society of 650 to 1200 (the struggle for
 * Kannauj, the Cholas, Kashmir, land grants and pastoral peoples); the Delhi Sultanate with its iqtas
 * and taxes; the Mughals with Vijayanagara and the regional powers of the eighteenth century; and saints,
 * books and monuments. No row carries a Note and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  kingdoms: "Early Medieval Kingdoms and Society",
  sultanate: "Delhi Sultanate",
  mughals: "Mughals and Regional Powers",
  culture: "Saints, Books and Monuments",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "History",
  chapter: "Medieval India",
  order: [T.kingdoms, T.sultanate, T.mughals, T.culture],
  byPrefix: {
    [T.kingdoms]: ["b05bf783", "00c16c43", "bbe91214", "848e3157", "6c418673", "a0e6e84f", "ded20b54", "7503aff0"],
    [T.sultanate]: ["1758421d", "c8646267", "0e2a0eb0", "3361349c", "583e86e8", "74a4588f", "bea188eb", "ee51d3bc"],
    [T.mughals]: [
      "0b150ee2", "330acd1a", "a6e64e62", "0102fe00", "0611ef80", "4149a676", "13a71916",
      "6a37e0dc", "7351ea8a", "a4d7bb75", "d1e3ea84", "fc5bf12e",
    ],
    [T.culture]: ["5bef44a6", "ee2fe68e", "8a8ed50b", "55ecfe63", "7a53f310", "c068378a", "72169c1f", "75fa84ef", "dc301c23"],
  },
  expected: { [T.kingdoms]: 8, [T.sultanate]: 8, [T.mughals]: 12, [T.culture]: 9 },
  total: 37,
};

export default plan;
