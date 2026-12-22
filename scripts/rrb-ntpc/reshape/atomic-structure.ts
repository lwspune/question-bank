/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Chemistry "Atomic Structure and Periodic Classification"
 * (8 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 rows and solutions (2026-12-22, notes wave) and checked every key by hand: none
 * disputed, none flawed, no solution opens with a Note. The ingest filed six rows under "Atomic
 * Models" and two under "The Periodic Table". Two rows cannot carry a page of their own, so the
 * chapter is ONE page, "Atoms and the Periodic Table": Dalton's theory first, then the experiments
 * that opened the atom (Thomson, Rutherford, Bohr and the particles), then the group families of
 * the periodic table, which use the shells and outer electrons taught before.
 *
 * PRIVATE rows: the Graduate transcripts (g1-*) file exactly 8 rows under this chapter, the same 8
 * the dump holds, so none is held back. If the main session's dry run names one, file it here:
 * the chapter has one page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  atoms: "Atoms and the Periodic Table",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Chemistry",
  chapter: "Atomic Structure and Periodic Classification",
  order: [T.atoms],
  byPrefix: {
    [T.atoms]: [
      "00011de9", "432d5e88",
      "781fcb79", "b6a75c64", "d9e7aef1", "e472e06f",
      "c317ecf3", "f45af38c",
    ],
  },
  expected: {
    [T.atoms]: 8,
  },
  total: 8,
};

export default plan;
