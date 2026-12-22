/**
 * Reshape plan: SSC CHSL Tier I General Awareness Economics "Indian Economy" (17 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 17 rows (2026-12-22, notes wave). The ingest left three subtopics: the plans (11), trade (4)
 * and farm schemes (2). The plans keep their page. Trade and the two farm-scheme rows (Operation Flood,
 * MOVCDNER) are too few for pages of their own, so they share one page under a new name (6). No row
 * carries a Note and no key is disputed. The dump lists PUBLIC rows only; no PRIVATE row was seen.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  plans: "Five Year Plans and Indian Planning",
  trade: "Trade, Reforms and Farm Schemes",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Economics",
  chapter: "Indian Economy",
  order: [T.plans, T.trade],
  byPrefix: {
    [T.plans]: [
      "003f89c0", "3deb6559", "62dde5e9", "a7caa594", "03bcb7db", "18908899",
      "1d80dc00", "22b6a7d3", "618dcc3d", "6fdd0652", "d433b700",
    ],
    [T.trade]: ["ea69f4a4", "3581be21", "3762758c", "9e059808", "0dfe1304", "32621580"],
  },
  expected: { [T.plans]: 11, [T.trade]: 6 },
  total: 17,
};

export default plan;
