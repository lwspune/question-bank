/**
 * Reshape plan: SSC CHSL Tier I General Awareness Polity "Indian Constitution" (16 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 16 rows and solutions (2026-12-22) and checked every key. The ingest spread them over
 * five subtopics of one to six rows each. Cut here into two pages: how the Constitution was made
 * and what it holds (the Assembly, borrowed features, the Preamble, Parts, Schedules and
 * citizenship), then how it is changed and the Articles that let the Union act in a State's field
 * (Article 368's majorities, the amendments asked by number, Articles 249 and 355). No row is
 * flawed as printed and no key is disputed.
 *
 * PRIVATE rows: the dump carries PUBLIC rows only and this worktree has no database keys, so none
 * could be listed. If the main session's dry run names any, file a row from "Making of Constitution
 * and Constitutional History", "Making and Features of the Constitution", "Features, Parts and
 * Schedules of Constitution" or "Citizenship" on the making page, and one from "Constitutional
 * Amendments", "Centre-State Relations" or "Emergency Provisions" on the amendments page.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  making: "Making and Features of the Constitution",
  amendments: "Amendments and Union Powers",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Polity",
  chapter: "Indian Constitution — Making, Foundation and Amendments",
  order: [T.making, T.amendments],
  byPrefix: {
    [T.making]: [
      "8d9454ac",
      "0072d26a", "765e7a18", "7f0b7887",
      "346e6b0a", "de23a822",
      "75b9d83f", "e205b589", "195c51bc",
    ],
    [T.amendments]: [
      "0ae3c361",
      "49729802", "60044c34", "7e0b42af", "da51b389",
      "be6f9090", "84cbd858",
    ],
  },
  expected: {
    [T.making]: 9,
    [T.amendments]: 7,
  },
  total: 16,
};

export default plan;
