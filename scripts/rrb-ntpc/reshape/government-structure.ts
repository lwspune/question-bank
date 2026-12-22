/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Polity "Government Structure" (43 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 43 rows and solutions (2026-12-22) and checked every key by hand. Every stored key
 * agrees. Three rows open with a Note and are tagged but never featured: 13b3cb9c (a Governor
 * statement that was no longer true by the exam), de1a0a63 (the tentative key counted a wrong
 * Article 165 statement as correct) and fb024301 (the tentative key named the first ARC).
 * The ingest spread the rows over nine subtopics of one to nine rows. Cut here by organ of
 * government into four pages in teaching order: Parliament and the State legislatures first
 * (the Houses every later page refers to), then the Union and State executive, then the courts
 * with legal services and Lok Adalats, and last the constitutional and statutory bodies.
 *
 * PRIVATE rows: the dump's 43 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file a row from "Parliament — Composition, Procedures and Powers"
 * on the legislature page, "Union Executive and Constitutional Bodies" (a President, minister or
 * Vice-President row) or "State Legislatures and Governors" (a Governor row) on the executive
 * page, a "State Legislatures and Governors" row about the Assembly or Council on the legislature
 * page, "Judiciary — Supreme Court and High Courts", "Supreme Court and High Courts" or "Lok
 * Adalats and Legal Services" on the courts page, and "Constitutional Bodies and Offices",
 * "Statutory Bodies and Post-Independence Legislation" or "Government Departments and Schemes"
 * on the bodies page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  legislature: "Parliament and State Legislatures",
  executive: "Union and State Executive",
  courts: "Courts and Lok Adalats",
  bodies: "Constitutional and Statutory Bodies",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Polity",
  chapter: "Government Structure — Parliament, Judiciary and Constitutional Bodies",
  order: [T.legislature, T.executive, T.courts, T.bodies],
  byPrefix: {
    [T.legislature]: [
      "b7a90585", "d8cc98b0", "567c426a", "41850006",
      "c049a57f", "c808bbe7", "d2c2f62c", "9c917e16",
    ],
    [T.executive]: [
      "1e6cb2e8", "648a9d76", "08c26747",
      "00c3144d", "1be01ccf", "46adcc9a", "92cff055", "be8c69a6", "f600e7cc",
      "123740d9", "13b3cb9c", "d4523b9a", "d7f8b183", "de1a0a63",
    ],
    [T.courts]: [
      "ba8f2157", "7b6c4c01", "b48462f2",
      "24efc7c1", "e1adf0d4", "23458e1c", "ac61ac2f",
      "0e4e706c", "8785a910", "ca5aa199", "b14b56f9",
    ],
    [T.bodies]: [
      "314835d5", "5cc6e11a",
      "0988f013", "3221a480", "58ccb1e8", "60ba08d6",
      "5a018a81", "731990c6", "fb024301", "1b5ef46f",
    ],
  },
  expected: {
    [T.legislature]: 8,
    [T.executive]: 14,
    [T.courts]: 11,
    [T.bodies]: 10,
  },
  total: 43,
};

export default plan;
