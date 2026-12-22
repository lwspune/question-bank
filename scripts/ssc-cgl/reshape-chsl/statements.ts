/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Statement-Based Reasoning" (21 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 21 stems and solutions (2026-12-22) and solved every key by hand; every key stands and no row
 * is flawed as printed. All 21 come from the 2025 shifts. The ingest filed them under four subtopics, two
 * of them under 8 rows (Statement and Conclusions 2, Statement and Arguments 1). Both use the same method
 * as the Inferences rows (keep only what the statement says, apply a stated rule exactly), so the three
 * become one page. The ten judgement rows, the assertion-and-reason row with them, stay as they were.
 * Never featured: none excluded.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  inferences: "Inferences and Conclusions",
  actions: "Cause, Effect and Courses of Action",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Statement-Based Reasoning",
  subject: "Reasoning",
  order: [T.inferences, T.actions],
  byPrefix: {
    [T.inferences]: [
      "1c02100b", "35e35bc4", "a6054708", "c2cb646f", "d4fb35cb",
      "4be908ec", "7471701d", "fd87f72e", "4b4ea171", "7ca16e70",
      "8b0b46b3",
    ],
    [T.actions]: [
      "806872bb", "a1f63b97", "b3ebff1f", "e8c79cf4", "dda6d308", "3aecd659",
      "16a9821b", "71957557", "d4779d1e",
      "82630b10",
    ],
  },
  expected: {
    [T.inferences]: 11,
    [T.actions]: 10,
  },
  total: 21,
};

export default plan;
