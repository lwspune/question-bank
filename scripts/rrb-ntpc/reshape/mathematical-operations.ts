/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Mathematical Operations" (27 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 27 stems and solutions (2026-12-22) and solved every key by hand: all 27 keys stand and no
 * solution opens with a Note. The ingest filed them under "Symbol Substitution" (16), "Value After
 * Interchanging Signs" (4), "Interchanging Two Signs" (1) and "Operations on Number Sets" (6). The two
 * interchange subtopics hold 5 rows between them and share the substitution method (rewrite every sign,
 * then BODMAS), so they fold onto the substitution page. The number-set rows are a different job (find
 * a chain of steps from two samples and test the options), so they keep a page of their own at 6 rows.
 * One row, 31eb67dc, needs the interchange on BOTH sides of the = sign (the other reading reaches no
 * printed option); its solution says so, and it is taught as a trap, not flagged.
 * No PRIVATE row is known: the Graduate bank is all PUBLIC and the dump's 27 rows equal the manifest's
 * count. If the dry run names one, file it by its old subtopic: Symbol Substitution, Value After
 * Interchanging Signs or Interchanging Two Signs to Symbol Substitution; Operations on Number Sets to
 * Operations on Number Sets.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  subst: "Symbol Substitution",
  sets: "Operations on Number Sets",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Mathematical Operations",
  order: [T.subst, T.sets],
  byPrefix: {
    [T.subst]: [
      // letters A, B, C, D for the four signs
      "07566ebc", "0eed625b", "16774207", "521c9419", "6b70585c", "6c21c050", "8d69d9d3", "9ceb9854",
      "ae314c6d", "af86f30b", "c9ec4657", "d2dafa64", "dbe5a2bb",
      // one sign standing for another
      "3fbf1d52", "a3c4bd46", "ae64df3e",
      // + with − and × with ÷ interchanged
      "31eb67dc", "35d33be1", "658735ba", "a502f608", "a800e9a7",
    ],
    [T.sets]: ["4a3e3148", "84818f47", "99444e71", "19279f81", "8cceee1f", "fa9b63cb"],
  },
  expected: {
    [T.subst]: 21,
    [T.sets]: 6,
  },
  total: 27,
};

export default plan;
