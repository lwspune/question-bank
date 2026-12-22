/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Economics "Indian Economy" (15 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 15 rows (2026-12-22, notes wave). The ingest left four subtopics: the plans (4), the
 * agriculture and livestock schemes (4), the Green Revolution and farm schemes (2) and trade (5).
 * The plans and both farm subtopics share one page under a new name (10): the mixed economy and the
 * plans, the schemes for farmers and villages (PMGSY moves here from the plans subtopic), and farm
 * markets with crop varieties. Trade keeps its page and name (5): too few rows for a page by the
 * usual rule, but its facts share nothing with planning. No row carries a Note and no key is disputed.
 *
 * PRIVATE rows: the dump's 15 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file it by its old subtopic: Five Year Plans, Government Schemes and
 * Green Revolution rows on the planning page; International Trade and Finance rows on the trade page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  planning: "Planning and Farm Policy",
  trade: "International Trade and Finance",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Economics",
  chapter: "Indian Economy",
  order: [T.planning, T.trade],
  byPrefix: {
    [T.planning]: [
      "afa35d4a", "27d8091e", "972f76cc", "cb9b7f38", "3106eb15", "339b19a0", "63bca039", "a43d9aa8",
      "02b3ad56", "90b85500",
    ],
    [T.trade]: ["0cbe5954", "889c7697", "6af4ce50", "72dbd903", "f071f8b1"],
  },
  expected: {
    [T.planning]: 10,
    [T.trade]: 5,
  },
  total: 15,
};

export default plan;
