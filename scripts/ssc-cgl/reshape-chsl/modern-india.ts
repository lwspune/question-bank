/**
 * Reshape plan: SSC CHSL Tier I General Awareness History "Modern India" (25 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 25 rows (2026-12-22, notes wave). The ingest left eight subtopics, every one under 8 rows.
 * Cut here in time order into three pages: the Company's conquest (the Bengal nawabs, Plassey and Buxar,
 * Mysore, paramountcy and the Doctrine of Lapse, the Permanent Settlement); the revolts with the reform
 * movements (1857, the Sanyasi and indigo risings, Ram Mohan Roy, Dayanand and Vivekananda); and the
 * freedom struggle from the Radicals to 1947 with India after independence. No row carries a Note and no
 * key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  conquest: "Company Conquest and Land Revenue",
  revolts: "Revolts and Reform Movements",
  freedom: "Freedom Struggle and Independent India",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "History",
  chapter: "Modern India",
  order: [T.conquest, T.revolts, T.freedom],
  byPrefix: {
    [T.conquest]: ["f37ccb2c", "df23b944", "6baaabce", "e438268b", "1a9f14bc", "26db6952", "d598ae2e", "17b76ae4"],
    [T.revolts]: ["1140bb17", "e82df55b", "9cc456a2", "6a76a037", "68869065", "bdfe7133", "45bca676", "77487ee1"],
    [T.freedom]: ["17b65fd9", "a1a4ceb3", "de0766bd", "fa19de92", "06d54d18", "645b2168", "04a4d025", "850f5d59", "1432fac2"],
  },
  expected: { [T.conquest]: 8, [T.revolts]: 8, [T.freedom]: 9 },
  total: 25,
};

export default plan;
