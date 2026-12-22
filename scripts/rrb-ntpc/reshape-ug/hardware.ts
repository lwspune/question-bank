/**
 * Reshape plan: RRB NTPC Undergraduate Computer Knowledge "Computer Hardware" (19 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 19 stems and solutions (2026-12-22) and checked every key: all 19 stand, and no row
 * carries a Note. The ingest filed the rows under three subtopics (Memory and Storage Devices 9,
 * CPU and Its Components 6, Input and Output Devices 4). The cut is two pages in teaching order:
 * the processor and the devices around it first (the four input/output rows are too few for a page
 * and use the same "which part does which job" move), then memory and storage. No PRIVATE row of
 * this chapter was visible offline; the main session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  cpu: "CPU, Input and Output Devices",
  memory: "Memory and Storage Devices",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Computer Knowledge",
  chapter: "Computer Hardware",
  order: [T.cpu, T.memory],
  byPrefix: {
    [T.cpu]: [
      "47279128", "518e8c25", "97e4d85b", "e2dd48ec", "8338da51", "9f31ed44",
      "5bafe03e", "b5e80bfc", "78f03b84", "db0919bc",
    ],
    [T.memory]: [
      "229f8179", "2c9387c5", "f5cb9163", "cc72a079",
      "1e73c155", "6c27fcee", "ea3de675",
      "4071b298", "87ed3dd3",
    ],
  },
  expected: {
    [T.cpu]: 10,
    [T.memory]: 9,
  },
  total: 19,
};

export default plan;
