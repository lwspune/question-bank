/**
 * Reshape plan: RRB NTPC (Graduate) Computer Knowledge "Computer Hardware" (13 q), for
 * scripts/ssc-cgl/reshape.ts. Read all 13 stems and keys (2026-12-22); every key agreed. The ingest's
 * three subtopics hold 3, 5 and 5 rows, each under the ~8-row page floor, and all three are the same
 * kind of work (recall what one part of the machine does), so they merge into one page.
 * Never featured: 8dab6bc4 (solution opens with a **Note:**: "microprocessors" and "integrated
 * circuits" both describe the chip). No PRIVATE row is known for this chapter (the Graduate bank is
 * PUBLIC); the main session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = { parts: "Processor, Memory and Devices" } as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Computer Knowledge",
  chapter: "Computer Hardware",
  order: [T.parts],
  byPrefix: {
    [T.parts]: [
      // CPU and Its Components
      "b3397495", "bd625cef", "8dab6bc4",
      // Memory and Storage Devices
      "abe68e88", "3b5ebf03", "a3fe4c1d", "158e065f", "1a7e59b5",
      // Input and Output Devices
      "15953179", "457b73ec", "bd4c0ef9", "ed26bd7b", "c39b601d",
    ],
  },
  expected: { [T.parts]: 13 },
  total: 13,
};

export default plan;
