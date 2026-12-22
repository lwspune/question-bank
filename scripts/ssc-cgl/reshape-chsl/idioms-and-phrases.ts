/**
 * Reshape plan: SSC CHSL Tier I English "Idioms and Phrases" (32 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 32 rows (2026-12-22, notes wave). The ingest left seven themed subtopics, five of them
 * under 8 rows, so three pages: Work and Money and Trouble and Success keep their names, and the
 * people, speech, time, feelings and method rows share one page. One row is flawed as printed
 * (109e9e59, carries a Note): tagged, never featured.
 */
import type { ReshapePlan } from "../reshape";

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Idioms and Phrases",
  order: ["Idioms: Work and Money", "Idioms: Trouble and Success", "Idioms: People, Speech and Everyday Life"],
  byPrefix: {
    "Idioms: Work and Money": [
      "0fa83c05", "3a780b88", "08c136a8", "d0bc9384", "a159f0cb", "8dbc4ab6", "007fd532", "b0d2fef1",
    ],
    "Idioms: Trouble and Success": [
      "72ff2d8a", "a0b330b8", "fb8107e8", "7fe8c8f7", "8cf3b833",
      "d976c246", "ed32c87e", "109e9e59", "238b71a9", "4cbfddb5",
    ],
    "Idioms: People, Speech and Everyday Life": [
      "49ff9139", "8494b0a9", "d0fa0d18", "003f098c", "2e9029d7",
      "a6f3b89a", "be124760", "8a9f2b2e", "b283d01c",
      "ca45bd68", "7a54b2fe", "1e85dd48", "afd3e376", "f84cd479",
    ],
  },
  expected: {"Idioms: Work and Money": 8, "Idioms: Trouble and Success": 10, "Idioms: People, Speech and Everyday Life": 14},
  total: 32,
};

export default plan;
