/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Direction and Distance" (11 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 11 stems and solutions (2026-12-22) and solved every key by hand: every row is from the
 * 2025 shifts, ten EASY and one MODERATE. The ingest filed them as "Direction Sense" (7) and
 * "Distance from the Start" (4), but two of the seven Direction Sense rows (2004f29b, a42e0f47) are
 * walks that ask where the walker ends up, which is the second page's method. The cut here is by the
 * work: the first page holds the five rows about which way a person FACES after (or before) a list
 * of turns; the second holds the six walks that ask where a person IS compared with the start.
 * Both current subtopic names still fit, so both are kept. A read-only query (2026-12-22) found no
 * PRIVATE row in this chapter, so every bank row is named below.
 * No row carries a Note and no key is disputed. 1a2aeade and 785fbf07 print the same four options
 * (one starts east, the other west); both keys hold.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  turns: "Direction Sense",
  position: "Distance from the Start",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Direction and Distance",
  subject: "Reasoning",
  order: [T.turns, T.position],
  byPrefix: {
    [T.turns]: [
      "354b9c7f", "df2c006b",
      "1a2aeade", "785fbf07", "c7b20910",
    ],
    [T.position]: [
      "2004f29b", "a42e0f47", "b3d66afc", "dda40011",
      "7f261fd9",
      "70fe6319",
    ],
  },
  expected: {
    [T.turns]: 5,
    [T.position]: 6,
  },
  total: 11,
};

export default plan;
