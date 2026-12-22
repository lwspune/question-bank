/**
 * Reshape plan: SSC CHSL Tier I General Awareness History "Ancient India" (28 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 28 rows (2026-12-22, notes wave). The ingest left eight subtopics, seven of them under 8 rows.
 * Cut here into three pages in time order: Harappa, the Vedas and the lives of the Buddha and Mahavira;
 * the mahajanapadas, the empires after them, the foreign visitors and the court poets; and the stupas,
 * temples and sculpture. 4f361288 carries a Note (Mahapadma Nanda's century: the right answer, 4th, is
 * not printed) and is never featured. No key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  early: "Harappa, the Vedas and the New Faiths",
  kingdoms: "Kingdoms, Empires and Their Writers",
  art: "Stupas, Temples and Sculpture",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "History",
  chapter: "Ancient India",
  order: [T.early, T.kingdoms, T.art],
  byPrefix: {
    [T.early]: ["67eb8fcf", "7c7db5c8", "aa43eb51", "02e0ad6a", "8cb79907", "9a9a22fe", "ab43e96a", "04448ea2", "5f317dbb", "8cb535e0"],
    [T.kingdoms]: ["0c76160f", "4f361288", "70540bda", "fa22bcc2", "e632c5a1", "5f47d3bb", "57fd1325", "2a7e438a", "b9b0eb2c"],
    [T.art]: ["2a0f278e", "ad6b695e", "2edb57e6", "23bd5150", "70230ccd", "0420a1c0", "705920c2", "8f5b2b16", "a7c5b16a"],
  },
  expected: { [T.early]: 10, [T.kingdoms]: 9, [T.art]: 9 },
  total: 28,
};

export default plan;
