/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness History "Modern India" (99 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 99 rows (2026-12-22, draft agent). The ingest filed them under eleven subtopics, four of them
 * with one to four rows. Cut here in time order into six pages: the Europeans and the Company's first
 * conquests (the Dual Government row moves here from the Acts); 1857 with the earlier and later risings;
 * the Acts and the Viceroys' measures; the reform movements (the one row on vernacular literature joins
 * them); the Congress from 1885, the Extremists and the revolutionaries (the founding-members row joins
 * them); and Gandhi's movements with the three rows from 1942 and after. Never featured: 3f8a81fb (Kol
 * rebellion, the paper's tentative key was D and the bank keys C with a Note). The transcripts carry
 * exactly 99 Modern India rows, so no PRIVATE row is known; the main session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  europe: "European Trading and Early British Conquest",
  revolts: "Revolt of 1857 and Popular Uprisings",
  acts: "British Administration, Acts and Legislation",
  reform: "19th Century Social and Religious Reform",
  nation: "Early Nationalism and Revolutionaries",
  gandhi: "Gandhian Era and After 1947",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "History",
  chapter: "Modern India",
  order: [T.europe, T.revolts, T.acts, T.reform, T.nation, T.gandhi],
  byPrefix: {
    [T.europe]: [
      "72d30279", "60404d79", "b4bbf5d2", "d7596ea9", "3edf9e7d", "2ad63028", "0b7be252",
      "36d6f88c", "8fe4396c", "9e6c1f3e", "cc1bc6f0", "38883efe",
      "a45de393", "82912002",
    ],
    [T.revolts]: [
      "ab5efdfb", "8cfb3786", "dc00de43", "c400f220",
      "3f522ce3", "49b7eb7f", "96df922f", "b56cb63f",
      "549ddec2", "0aba47cb", "64c21323", "ca87b9be",
      "29caa3e7", "3f8a81fb", "1bd67975", "b187441b", "647479f7", "7c8d9023", "5060a44a",
    ],
    [T.acts]: [
      "b5a8d4e4", "0f540690", "ccf031f2", "633dae3b", "339f9662",
      "1661d35c", "4b51be1f", "863d3d89", "a888faf2", "c6923803",
    ],
    [T.reform]: [
      "4313c549", "78771e1f", "9b4a227f", "e3f8b675", "f99c661c", "9a480506",
      "06778059", "92be0530", "1570b139",
      "06e0fc31", "ced07c63", "b25af1cd", "5a7b5325", "5220cb2d", "0367c829",
      "32cc92b9", "ef28889f", "5a9d5637",
    ],
    [T.nation]: [
      "66c0363c", "d0b9de1f", "586dca71", "cb60987c", "7783696f", "565d1ffb", "92b0ce7f", "d24c940d",
      "18eec6b3", "27b4cf38", "39138670", "70766f5a", "8073e616", "9046bbb0", "d8df9ad1", "e232523c",
      "e9ab78be", "f8b477fb",
      "49004b2e", "3f429699", "7e7a0fda", "8e76bf28", "b9d60f5c",
    ],
    [T.gandhi]: [
      "02b02122", "73597d80", "096cd38c", "64c6d15b", "592e004b",
      "b2944c6d", "a87c808f", "c49cd379", "b2be0f46", "a4368c61", "c83d6be8", "e310a43d",
      "6338abbe", "8a9da29b", "8bbc25f8",
    ],
  },
  expected: {
    [T.europe]: 14,
    [T.revolts]: 19,
    [T.acts]: 10,
    [T.reform]: 18,
    [T.nation]: 23,
    [T.gandhi]: 15,
  },
  total: 99,
};

export default plan;
