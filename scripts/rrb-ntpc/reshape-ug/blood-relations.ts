/**
 * Reshape plan: RRB NTPC Undergraduate "Blood Relations" (64 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 64 stems and solutions (2026-12-22) and solved every key: all stand, and no row opens with
 * a Note. The ingest filed them under "Coded Relations" (52), "Direct Relations" (10) and "Family
 * Puzzles" (2). Cut here by the method that solves the row: plain statements read into a family tree
 * (the two Family Puzzles rows are short chains of plain statements too, so they join Direct
 * Relations); coded chains whose answer stays on the blood line (sibling, parent, grandparent, aunt,
 * niece, cousin); and coded chains whose answer crosses a marriage (wife's brother, brother's wife,
 * and the long in-law chains), including the rows where the marriage is never printed and has to be
 * read from a shared child.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 64 rows in this chapter, the same as the
 * dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  direct: "Direct Relations",
  coded: "Coded Relations",
  inlaw: "Coded In-Law Relations",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Blood Relations",
  order: [T.direct, T.coded, T.inlaw],
  byPrefix: {
    [T.direct]: [
      // shared parents, a parent's spouse
      "2ea44ab6", "7b150e99", "8fb8777f", "11e8c9a9", "0d9e6be7", "d85880e3",
      // a gender fixed by a later statement
      "64147586", "6b579a00",
      // in-law answers
      "042167e7", "cf0b1d44", "cf55b543", "f59089b2",
    ],
    [T.coded]: [
      // decoded chain collapses to one word
      "3040b7d1", "4b1cd4ff", "4c781e45", "7a13a62a", "9c01d4a6", "9c0cda56",
      // generations, built back from the target
      "0107d96e", "0dfa8782", "0fd9f1cd", "18b4ed08", "4963ebcc", "605a1776", "669955a1", "8848aa10",
      "9083b480", "b7a25e32", "bc5caa45", "d3517f4e", "f83383aa",
      // father's or mother's side, sister's or brother's
      "1c7fea6b", "381863b1", "3fb2df21", "a3209738", "a4043405", "f301f6c8", "fb93add9",
    ],
    [T.inlaw]: [
      // one printed marriage
      "13159e28", "1792bf64", "38217061", "62f065e7", "68468aa3", "76b4e907", "79ffd055", "8f9b11f8",
      "e2cbd1a6", "f8dca0ed",
      // the marriage read from a shared child
      "44f8f7cf", "7b44c594", "f32fbfcd", "ae82b8e1", "bdcf4725", "9dc61c29", "a6b68f09",
      // three- and four-word in-law answers
      "04c98bb5", "2535244c", "4a434bd3", "4b1586b6", "9bcee849", "9bf0f183", "a9c8a9f9", "aaa38576",
      "e04e3a49",
    ],
  },
  expected: {
    [T.direct]: 12,
    [T.coded]: 26,
    [T.inlaw]: 26,
  },
  total: 64,
};

export default plan;
