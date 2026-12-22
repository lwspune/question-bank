/**
 * Reshape plan: RRB NTPC Undergraduate Polity "Government Structure" (69 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 69 stems and solutions (2026-12-22) and checked every key; all agree and no row opens with
 * a Note. The ingest filed the rows under ten subtopics, four of them with 1 to 4 rows. Cut here by
 * organ of government, in the order a student meets them: the Union executive with the constitutional
 * bodies (the President's suspensive veto row 7f3f70b3 joins the pocket-veto row here, so both vetoes
 * are taught together); Parliament with its committees; the Supreme Court, High Courts and subordinate
 * courts with judicial activism; the States; and the laws and statutory bodies (tribunals, Lok Adalats,
 * RTI and other Acts, with the one metro-rail row). Never featured: a756a6e4 (the Railway Convention
 * Committee's members are nominated by both presiding officers, so the key is the better answer, not
 * the only one) and bef8fc48 (statement II is a loose claim; see the prep report).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 69 rows under this chapter, the same as
 * the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  union: "Union Executive and Constitutional Bodies",
  parliament: "Parliament",
  courts: "Supreme Court and High Courts",
  states: "State Legislatures and Governors",
  acts: "Statutory Bodies and Post-Independence Legislation",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Polity",
  chapter: "Government Structure — Parliament, Judiciary and Constitutional Bodies",
  order: [T.union, T.parliament, T.courts, T.states, T.acts],
  byPrefix: {
    [T.union]: [
      "1ea78751", "a867329d", "5e787046", "774a702b", "b4e154c3", "477e591f", "7f3f70b3", "7fa0cfc9",
      "c598f4ad", "c62ec5bf", "05cd6229", "bb2db22d", "11a2f07c", "302c907d", "e13f707e", "7aa8c37c",
      "9ba940dd",
    ],
    [T.parliament]: [
      "efd61eb9", "f499396b", "b1d34b63", "0edae12b", "0f366891", "ff951c06", "724c15b8", "40e0fcd6",
      "6537a743", "a19ee047", "a756a6e4", "da991938",
    ],
    [T.courts]: [
      "44ae7d0c", "8a28f2d0", "08bc445c", "77c224ba", "4c5b58dc", "78b33840", "ee2efcb2", "a32c9b85",
      "04baa3bb", "37d39044", "7f7be41a", "fe895dc6", "bf8a6a92",
    ],
    [T.states]: ["162b8abf", "768c4fdd", "7da68f97", "8ee8db6b", "e92227fa", "c0767425", "e6b6ef79", "7ae35936"],
    [T.acts]: [
      "11592713", "bf44fd24", "cfad9ea0", "f7442e1c", "d0524c92", "8cb34141", "2e495492", "c039bc16",
      "dcacee6c", "e5b33eb0", "1fcdba0d", "3e77ff67", "66d84ddc", "90b4eca5", "bef8fc48", "2557893f",
      "7d146371", "aba20134", "458c4acf",
    ],
  },
  expected: {
    [T.union]: 17,
    [T.parliament]: 12,
    [T.courts]: 13,
    [T.states]: 8,
    [T.acts]: 19,
  },
  total: 69,
};

export default plan;
