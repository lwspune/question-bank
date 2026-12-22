/**
 * Reshape plan: RRB NTPC Undergraduate "Computer Fundamentals" (26 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 26 stems and solutions (2026-12-22). The ingest filed them under five subtopics, two of
 * them with three rows and one row. Cut here into three recall pages, in teaching order:
 * the machines and the people behind them (pioneers, the five generations, and the supercomputer row
 * from Types of Computers, which asks what a type of machine is for); what a computer is good at and
 * where it is used (characteristics, its limits, fields of application); and the names and units a
 * student must read off an option (abbreviations, plus the three Number Systems rows on bits and
 * ASCII codes, too few for a page of their own).
 * Every key checked; none disputed. f991f9ca is flawed as printed (its solution opens with a Note:
 * the tentative key said 32, the row is keyed 33): tagged, never featured.
 *
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 26 Computer Fundamentals rows, the same
 * as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  history: "History, Generations and Types of Computers",
  features: "Characteristics and Applications of Computers",
  terms: "Abbreviations, Bits and Character Codes",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Computer Knowledge",
  chapter: "Computer Fundamentals",
  order: [T.history, T.features, T.terms],
  byPrefix: {
    [T.history]: ["4e604689", "6a3da41c", "b3dc46c2", "bb284d56", "c53dc838", "f21f7cb3"],
    [T.features]: [
      "0b89cfe1", "42e09670", "45863812", "65bf5802", "aa42778d", "aeacd27b", "c2987c75", "e5deec52",
      "eaf66dbc",
    ],
    [T.terms]: [
      "0a5f3431", "0d92f718", "82bea7eb", "882aadc7", "c4715446", "c974d3ca", "e982733a", "f76349a0",
      "ef253128", "f0fe800b", "f991f9ca",
    ],
  },
  expected: {
    [T.history]: 6,
    [T.features]: 9,
    [T.terms]: 11,
  },
  total: 26,
};

export default plan;
