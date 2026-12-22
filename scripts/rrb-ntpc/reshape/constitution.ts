/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Polity "Indian Constitution" (61 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 61 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees.
 * One row opens with a Note (fdf9721b, citizenship by descent after 2004: the tentative key read
 * one way, the stored key another), so it is tagged but never featured. One solution has a wrong
 * figure (17200ee3: the 95th Amendment took the reservation from 60 to 70 years, not 70 to 80).
 * The ingest spread the rows over eight subtopics of three to twenty rows. Cut here into five
 * pages in teaching order: the Preamble, Parts and Schedules; citizenship (Articles 5 to 11 and
 * the Citizenship Act); Union Territories and Delhi; Centre-State relations (the Lists, the
 * Articles that let Parliament enter the State field, money and GST, and the emergencies); and
 * the amendments asked by number, last because they name things the earlier pages teach.
 *
 * PRIVATE rows: the dump's 61 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file a row from "Making and Features of the Constitution" or
 * "Features, Parts and Schedules of Constitution" on the making page, "Citizenship" on the
 * citizenship page, "Federal Structure — States, UTs and Finance" on the territories page,
 * "Centre-State Relations", "Centre-State Finance and GST" or "Emergency Provisions" on the
 * relations page, and "Constitutional Amendments" on the amendments page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  making: "Making and Features of the Constitution",
  citizenship: "Citizenship",
  territories: "Union Territories and Delhi",
  relations: "Centre-State Relations",
  amendments: "Constitutional Amendments",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Polity",
  chapter: "Indian Constitution — Making, Foundation and Amendments",
  order: [T.making, T.citizenship, T.territories, T.relations, T.amendments],
  byPrefix: {
    [T.making]: [
      "1c2fa9df", "254830b3", "9d57d484", "ff67a5ad",
      "1e31c8de", "7b1595b0", "9094e708", "a5a8520b", "ad38e3c5",
    ],
    [T.citizenship]: [
      "05653a2c", "1059ae2a", "3f9c7e21", "9ee4fedf", "0176a383",
      "6a0f5453", "d3b84863", "fdf9721b", "8b70de75", "198657d3", "b8a44930",
    ],
    [T.territories]: [
      "87f6618f", "778267ca", "60d05760", "7900486a", "eeee2fce",
      "221721a4", "2c77a63f", "1b0c9329",
    ],
    [T.relations]: [
      "921b5108", "3c991fa2", "b8463fed", "5fe31ffa",
      "0dee2041", "6401420c", "428d6b7c", "6ab38bf5", "7cfd67ee", "c6d7297c",
      "aacb01f7", "d2e4dcea", "fae84862",
    ],
    [T.amendments]: [
      "606a9071", "dce72a84", "1235b782", "ab4d5130", "0b268a24",
      "ae0aab74", "b127c5ba", "cc2c3e4b", "dfb69524", "17200ee3", "b593d997", "dfa2412c",
      "64d7c88c", "f68b1f6c", "860e1c8d", "c22ec87a", "70d3b69c", "18111b0d", "67603903", "86cf643f",
    ],
  },
  expected: {
    [T.making]: 9,
    [T.citizenship]: 11,
    [T.territories]: 8,
    [T.relations]: 13,
    [T.amendments]: 20,
  },
  total: 61,
};

export default plan;
