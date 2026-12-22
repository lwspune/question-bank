/**
 * Reshape plan: RRB NTPC (Graduate) Computer Knowledge "Operating System and Software" (56 q), for
 * scripts/ssc-cgl/reshape.ts. Read all 56 stems and keys (2026-12-22). The ingest's four subtopics
 * already cut by what a student learns together, so they stay; the one compiler row
 * ("Programming Languages and Translators") joins Types of Software, where translators are taught as
 * system software. Never featured: 2b0e7781 (Sleep and Standby name the same mode, and Hibernate also
 * keeps the session, so two or three options fit as printed) and 9187dec6 ("latest" ages).
 * No PRIVATE row is known for this chapter (the Graduate bank is PUBLIC); the main session's dry run
 * will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  software: "Types of Software",
  functions: "Operating System Functions",
  files: "Windows Explorer and File Management",
  shortcuts: "Keyboard Shortcuts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Computer Knowledge",
  chapter: "Operating System and Software",
  order: [T.software, T.functions, T.files, T.shortcuts],
  byPrefix: {
    [T.software]: [
      "519caa84", "5b516d08", "67740fae", "86cdb861", "dea05bb7", "e57e43ff", "febd4cbe",
      "7ad3c842", "be9ae7ae", "1682350c",
      "0b507432", "dfedf142", "51b40ab4",
    ],
    [T.functions]: [
      "3ffe6710", "4538ee1c", "345c2dce", "8d884d25", "9187dec6",
      "2b0e7781", "3370846a", "4831ee3a", "f85efd58",
      "0ef53fe7", "576b3a52", "6cb9d1e2", "ac23ad9e", "85bb933d", "ab8d9b66", "ea93ea74",
    ],
    [T.files]: [
      "0c3c5214", "9ac114b0", "cd0b8849",
      "19e5cb24", "86d2eefd", "dd29918e",
      "2540823b", "4e5012bd", "53b0ca8d", "ea57a790",
    ],
    [T.shortcuts]: [
      "126ae045", "16ce7432", "33d01b1d", "4f39f204", "678a1d59", "7dbe7cf2", "fb44e3ec", "fe999215",
      "3efd7b41", "7a5a2663", "ae12e75d", "d972e8cf", "ef643b16", "5aa770da",
      "504416fd", "79d7aaef", "21a0ff88",
    ],
  },
  expected: {
    [T.software]: 13,
    [T.functions]: 16,
    [T.files]: 10,
    [T.shortcuts]: 17,
  },
  total: 56,
};

export default plan;
