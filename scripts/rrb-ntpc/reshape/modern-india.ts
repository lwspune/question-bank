/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 History "Modern India" (83 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 83 rows (2026-12-22, notes wave). The ingest left twelve subtopics, eight of them under 8 rows.
 * Cut here in time order into seven pages: the Europeans and the Company's first wars; the Acts of
 * Parliament with the drain of wealth (the 1858 transfer to the Crown moved here from the revolt page);
 * 1857 with the earlier and later popular risings; the reform movements with Ambedkar's campaigns;
 * the Congress from 1876 to the Lucknow Pact with the Swadeshi samitis and the revolutionaries; Gandhi's
 * movements; and India after 1947 with literature, music and the arts. Never featured: adcad25b (the
 * Ghadar failure has two defensible options, Note) and dca89ae0 (no option is both last to arrive and
 * last to leave, Note).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  europe: "European Trading and Early British Conquest",
  acts: "British Acts and the Drain of Wealth",
  revolts: "Revolt of 1857 and Popular Uprisings",
  reform: "Social and Religious Reform Movements",
  early: "Early Nationalism and Revolutionaries",
  gandhi: "Gandhi and the Mass Movements",
  culture: "India After 1947 and Culture",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "History",
  chapter: "Modern India",
  order: [T.europe, T.acts, T.revolts, T.reform, T.early, T.gandhi, T.culture],
  byPrefix: {
    [T.europe]: [
      "19488ee5", "46e8af9c", "51baa819", "7c59188a", "83d8b140", "9e775037", "a13c245d", "b2c43b8a",
      "d2bef58f", "dca89ae0", "e10b752f",
    ],
    [T.acts]: ["6d9a3805", "84cbdc22", "8549412a", "8e928842", "dad97f64", "254550f0", "11d45465", "4e9a1bdf"],
    [T.revolts]: [
      "26f8eefe", "324c1c55", "359ccca7", "4badbd62", "5155c601", "53064ddc", "552d3ce9", "5fc809be",
      "6d48ca87", "7db80fd2", "915c274d", "c382e3b1", "d3df617c", "e0e62a5e", "ebb33cd4", "fe571fd2",
    ],
    [T.reform]: [
      "139f6475", "5621120f", "5cdd20cd", "772528d8", "91b04fd1", "a576b44a", "b842d0ba", "d389b099",
      "f93039d3", "a2ffc81b",
    ],
    [T.early]: [
      "03587cfd", "23eed10d", "2bdebd4a", "45d2f607", "67e143d9", "700fa17d", "72d4f662", "982e94cc",
      "adcad25b", "b246c006", "bba46e1e", "bc4e54ae", "bc83ef9c", "d92cd347", "f75b1145", "fe359fff",
      "34fbf9a3", "eb8292d5",
    ],
    [T.gandhi]: ["074410db", "1fd820b8", "24cbb887", "32d8b147", "3c822405", "5632a16d", "ac856b74", "f6caa21d"],
    [T.culture]: [
      "191f1c89", "966b999f", "df4a0b4d", "3674feaf", "58516b7a", "a1e4ff0c", "bb2b8943", "ef49d901",
      "3fec2227", "6b3c2233", "b4bf6776", "ef0230f8",
    ],
  },
  expected: {
    [T.europe]: 11,
    [T.acts]: 8,
    [T.revolts]: 16,
    [T.reform]: 10,
    [T.early]: 18,
    [T.gandhi]: 8,
    [T.culture]: 12,
  },
  total: 83,
};

export default plan;
