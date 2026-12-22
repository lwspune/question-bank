/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Syllogism" (48 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 48 stems and solutions (2026-12-22) and solved every key by hand from the circle picture:
 * every key agrees and no row opens with a Note. Every row is three statements and two conclusions, two
 * from each of the 24 shifts, all filed by the ingest under one subtopic, "Three-Statement Syllogism".
 * That name no longer tells two methods apart, so the cut here is by the statements the student reads:
 * rows with only All and Some statements (28), and rows with at least one No statement (20), whose rule
 * (does the No reach this group or not?) is a second method. No PRIVATE row is known: the Graduate
 * bank is all PUBLIC and the dump's 48 rows equal the manifest's count. If the dry run names one, file
 * it by its statements: any No statement to Chains with a No Statement, else All and Some Chains.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  allsome: "All and Some Chains",
  negative: "Chains with a No Statement",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Syllogism",
  order: [T.allsome, T.negative],
  byPrefix: {
    [T.allsome]: [
      "0029742e", "5ae886ee", "c34e7005", "8d92795f", "a85c6cfb", "9df4f29e",
      "03aa6240", "4d1e14a7", "7a798532", "822916c4", "56ee41b5", "75aba693", "bdd35a9f", "fe993f18",
      "5fbf264b", "a3d0e041", "364a29cc",
      "0e451ed1", "7a6cc7c4", "ad5d6566", "4995e1b3", "58d9d4df", "db03c985", "96b72c68", "3bf62d72",
      "637836db", "da1c5b5a", "faef2d6a",
    ],
    [T.negative]: [
      "1e1e38f9", "4438b40a", "52e8392f", "e1dea7ab", "f94114c3", "e3ba4e33", "75a6c54b", "d97e0931",
      "0796f69c", "53db066f", "463e179e", "54d4ca30", "5c8cb1d0", "e3b2abf4", "ee987885", "9ad039da",
      "1993ea8b",
      "13f3bbc8", "65886e07", "66fcf853",
    ],
  },
  expected: {
    [T.allsome]: 28,
    [T.negative]: 20,
  },
  total: 48,
};

export default plan;
