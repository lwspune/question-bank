/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Polity "Fundamental Rights, DPSP and Local
 * Governance" (48 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 48 rows (2026-12-22). The ingest's four subtopics become three teaching pages: Fundamental
 * Rights (Part III) first, then the Directive Principles with the Fundamental Duties on one page (Parts
 * IV and IVA sit side by side, the seven Duties rows are under a page alone, and the DPSP questions keep
 * contrasting Article 51 with 51A and the 42nd Amendment's two additions), then Panchayats and
 * Municipalities, which builds on Article 40 from the page before.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 48 rows under this chapter, the same as
 * the dump, so the chapter has none.
 * No solution opens with a Note. 625afbf7's stem says "this Constitutional Amendment Act" without naming
 * it (still one answer); never featured.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  rights: "Fundamental Rights",
  principles: "Directive Principles and Fundamental Duties",
  local: "Local Self-Government and Panchayati Raj",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Polity",
  chapter: "Fundamental Rights, DPSP and Local Governance",
  order: [T.rights, T.principles, T.local],
  byPrefix: {
    [T.rights]: [
      "2fd77697", "37197976", "406ab9d5", "56d2ba5f", "5a4ec6f5", "5b709d10",
      "66674401", "903d941b", "c326a6b4", "c9c811b0", "d7164abf", "f089f252",
    ],
    [T.principles]: [
      // was Directive Principles of State Policy
      "1d325aac", "1db2e665", "31e45a56", "51b3d7b1", "591e630a", "641fd56d", "648beb86",
      "6c4d8e9f", "809eaec9", "aa3eae7d", "c5152ba6", "f27ef068", "fe82a43c", "fedb261f",
      // was Fundamental Duties
      "00715ae0", "4943b33c", "674c04c7", "8cdf30d2", "a1be8371", "dcc9fb60", "fd34c78e",
    ],
    [T.local]: [
      "079b7362", "0bcec130", "0bf0d162", "2f7b4b4e", "5d7e42f7", "625afbf7", "74d8f214", "82b06e1a",
      "82dc0b22", "846b0256", "aa7b6be3", "b56b59f2", "c9de2aed", "d138720d", "d4218834",
    ],
  },
  expected: {
    [T.rights]: 12,
    [T.principles]: 21,
    [T.local]: 15,
  },
  total: 48,
};

export default plan;
