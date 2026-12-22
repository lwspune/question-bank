/**
 * Reshape plan: RRB NTPC Undergraduate Static GK "Art and Culture" (51 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 51 stems and solutions (2026-12-22) and checked every key; all agree and no row opens with
 * a Note. The ingest filed the rows under three subtopics, and Music (23 rows) held two different
 * things to learn: the forms and terms of the two classical streams, and the instruments, their
 * maestros and the folk songs of each state. So music splits in two, taught first because the
 * Natyashastra and the Hindustani/Carnatic split come back on the dance page. Then the dances, then
 * paintings, puppetry, monuments and the classical languages. Never featured: a113074d (the stem's
 * "a total of five" is out of date: Maharashtra has six sites since the Maratha Military Landscapes,
 * 2025) and 34ebd275 (the album title as printed could not be confirmed; see the prep report).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 51 rows under this chapter (23 + 15 + 13
 * by subtopic), the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  music: "Hindustani and Carnatic Music",
  instruments: "Music, Musicians and Instruments",
  dances: "Classical and Folk Dances",
  heritage: "Art, Architecture and Heritage",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Static GK",
  chapter: "Art and Culture",
  order: [T.music, T.instruments, T.dances, T.heritage],
  byPrefix: {
    [T.music]: [
      "b3409afa", "8a75cd70", "f723e0f9", "6b083a93", "7aae0943", "868623c2", "913a2f5b", "e2c3bb75",
      "943a2f43", "a7224770",
    ],
    [T.instruments]: [
      "f6184874", "448ec454", "ccf71ee3", "091d90bf", "12492983", "34ebd275", "c25240fd", "d143fb3a",
      "e3822f0c", "af793fb0", "b25a3735", "dc6128fb", "ed730297",
    ],
    [T.dances]: [
      "f7d3a7fe", "8543f763", "8b1072c8", "797ee6b7", "8722080a", "9a1fc9bf", "c1137cd7", "d7360395",
      "3ffbed45", "478feec5", "5618699e", "8bdfc422", "e31574a8",
    ],
    [T.heritage]: [
      "861608b4", "98e2e15e", "caa20fd2", "6b427ea5", "6174ca11", "fe4629fa", "1fb2f8cf", "d2f9a6fc",
      "dd7c26c1", "16263089", "a113074d", "ace012ea", "bbf93f1f", "f5a76543", "af6a1604",
    ],
  },
  expected: {
    [T.music]: 10,
    [T.instruments]: 13,
    [T.dances]: 13,
    [T.heritage]: 15,
  },
  total: 51,
};

export default plan;
