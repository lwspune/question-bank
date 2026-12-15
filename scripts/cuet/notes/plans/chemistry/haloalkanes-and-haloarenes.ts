import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Haloalkanes and Haloarenes (15 q, 2023-2026), re-cut for /notes into two pages:
 * the haloalkanes (SN1 and SN2, elimination, the named reactions), then the haloarenes with the
 * polyhalogen compounds. The ingestion put 13 of the 15 under "Chemical Reactions", so the four
 * haloarene rows move by id. Every key re-derived 2026-12-15: all 15 agree.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Haloalkanes and Haloarenes",
  order: ["Haloalkanes: Substitution, Elimination and Named Reactions", "Haloarenes and Polyhalogen Compounds"],
  bySubtopic: {
    "Haloalkanes: Substitution, Elimination and Named Reactions": ["Chemical Reactions"],
    "Haloarenes and Polyhalogen Compounds": ["Polyhalogen Compounds"],
  },
  byPrefix: {
    "Haloarenes and Polyhalogen Compounds": ["bd2a95b2", "4915fcbc", "47a4c865", "e758e2be"],
  },
  expected: { "Haloalkanes: Substitution, Elimination and Named Reactions": 9, "Haloarenes and Polyhalogen Compounds": 6 },
  total: 15,
};
export default plan;
