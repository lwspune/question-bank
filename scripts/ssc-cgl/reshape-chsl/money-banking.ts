/**
 * Reshape plan: SSC CHSL Tier I General Awareness Economics "Money, Banking and Public Finance" (30 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 30 rows (2026-12-22, notes wave). The ingest left five subtopics, three of them under 8 rows.
 * Cut into two pages of 15: the RBI, banks, markets and financial inclusion (the money, monetary policy,
 * microfinance and institution rows fold into the existing "Banking, RBI and Financial Institutions");
 * and the Union Budget with fiscal policy, the FRBM Act and taxation (the four tax rows fold into
 * "Union Budget and Fiscal Policy"). No row carries a Note and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  banking: "Banking, RBI and Financial Institutions",
  budget: "Union Budget and Fiscal Policy",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Economics",
  chapter: "Money, Banking and Public Finance",
  order: [T.banking, T.budget],
  byPrefix: {
    [T.banking]: [
      "c4c1c73a", "f7fdbe2b", "2c3801c0", "d121c75c", "2a291c16", "4082cd90", "7a1088c4", "7b515eb3",
      "803e3a9a", "a5055fdf", "c279ccea", "37db7a5e", "e833d3b6", "2a4982cb", "3da60fa4",
    ],
    [T.budget]: [
      "189736b1", "6d014421", "0a92667a", "335a3574", "58eb32bc", "6b54809a", "702923b7", "7051014c",
      "9926b80e", "b313c628", "c32f090b", "08a4ef2e", "22499e28", "547b3db6", "612cf87c",
    ],
  },
  expected: { [T.banking]: 15, [T.budget]: 15 },
  total: 30,
};

export default plan;
