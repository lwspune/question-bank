/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Data Sufficiency" (24 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 24 stems and solutions (2026-12-22) and solved every key by hand: every key agrees.
 * One row, c670ab14, opens with a Note (RRB's tentative key B, corrected to D in the bank): it is
 * tagged but never featured. Every row is one question and two statements, one from each of the 24
 * shifts, all filed by the ingest under the chapter's own name. The cut is by the clue the student reads:
 * rows whose statements are only "taller than" chains (14), and rows that carry a rank or seat clue
 * ("taller than only two", "immediately to the right", a row or a circle) (10), which need the place
 * to be pinned first. No PRIVATE row is known: the dump's 24 rows equal the manifest's count. If the dry
 * run names one, file it by its clue: a rank or seat clue to Rank and Seat Clues, else Comparison Chains.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  chains: "Comparison Chains",
  places: "Rank and Seat Clues",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Data Sufficiency",
  order: [T.chains, T.places],
  byPrefix: {
    [T.chains]: [
      "04014c95", "04101436", "36a9871a", "799d4344", "c143610e", "e99952fa", "fdcdf6d1", "0f9763bc",
      "0300b973", "1cf097d5", "50aa9977", "7930c571", "8fc7ff13", "b2e059cc",
    ],
    [T.places]: [
      "2c3f7119", "3e458279", "500e7980", "74ba7604", "d8a2be26", "d97ce310",
      "05a36576", "76110a07", "80e5a766", "c670ab14",
    ],
  },
  expected: { [T.chains]: 14, [T.places]: 10 },
  total: 24,
};

export default plan;
