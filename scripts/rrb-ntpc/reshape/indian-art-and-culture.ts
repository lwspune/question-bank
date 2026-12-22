/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 History "Indian Art and Culture" (26 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 26 rows (2026-12-22, notes wave). The ingest left three subtopics: dance (13), music (10)
 * and festivals and folk traditions (3). Cut here into two pages: dance, with the Natyanjali festival
 * row joining it (a dance festival), and music with instruments, where the two Warli painting rows
 * join (they are learnt the same way as folk songs: one art, one people, one state). No row carries
 * a Note and no key is disputed. No PRIVATE row is known: the dump's 26 rows equal the manifest's count.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  dance: "Classical and Folk Dance",
  music: "Music, Instruments and Painting",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "History",
  chapter: "Indian Art and Culture",
  order: [T.dance, T.music],
  byPrefix: {
    [T.dance]: [
      "01bdf8ce", "0a0b5fd1", "0a2a1272", "14f5ebb5", "3d9e8b2d", "4a69280b", "62939200", "7f738beb",
      "a696eb48", "ce5ce4b5", "e4325011", "eb6a1b0e", "f8b12618", "3a02e5a5",
    ],
    [T.music]: [
      "023161bc", "1986bc61", "34c7d0da", "3590ca52", "7f723bd8", "96214b9d", "a8738ea7", "c72d96ac",
      "e52c32a2", "fb85118c", "a3b3d5f0", "be5e579b",
    ],
  },
  expected: {
    [T.dance]: 14,
    [T.music]: 12,
  },
  total: 26,
};

export default plan;
