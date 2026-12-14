/**
 * Reshape plan: MPSC State Services Prelims "General Mental Ability" (51 q). Keys are MPSC's final keys, read against each stored solution; figure keys on featured rows checked against the figures.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/smn.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Figure Series and Analogies",
  t1: "Folding, Cubes and Figure Counting",
  t2: "Numbers, Letters and Words",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Reasoning and Aptitude",
  chapter: "General Mental Ability",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["7a3e77ec", "49082c78", "6eeb4aa5", "8618cced", "c8ae051e", "2002d908", "88adef8a", "9d28a2f4", "cb89d23b", "f622653a", "d1a0ffa1", "0bcd4353", "65d0fdbe", "ea67b841", "edc9247f", "41c0bfc3"],
    [T.t1]: ["12e553ca", "cb366d8b", "de04a02a", "d395922d", "4137e9c8", "1ddae8f4", "bc7981a3", "07373940", "aa98b518", "fb7e94b0"],
    [T.t2]: ["65690f8f", "c68fe111", "038df76c", "0447f4fd", "bf0553c6", "3f6209c3", "7262dde9", "a95489fa", "c6860ea3", "60e81d3f", "62f68eb0", "242d7897", "e1acbcbe", "49ab5841", "5fb514ae", "7a22c4f1", "a217110c", "b416577f", "bfbae729", "ffdd1ffe", "76c0cc3a", "b16933bf", "c31203a3", "cc37ce47", "fb0483dc"],
  },
  expected: { [T.t0]: 16, [T.t1]: 10, [T.t2]: 25 },
  total: 51,
};

export default plan;
