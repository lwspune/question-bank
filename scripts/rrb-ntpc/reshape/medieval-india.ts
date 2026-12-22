/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 History "Medieval India" (43 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 43 rows (2026-12-22, notes wave). The ingest left eleven subtopics, eight of them under 8 rows.
 * Cut here into four pages in teaching order: the regional kingdoms after the Guptas (the lone Chola row
 * and the agraharam row join them); the Delhi Sultanate with the three Mughal administration rows; temples,
 * Indo-Islamic buildings and the one painting row; and the books, languages and Bhakti saints (the two
 * "Literature" subtopics, the Al-Biruni row and both Bhakti rows). No row carries a Note. Not featured:
 * a7eea0b3 (the Quwwat-ul-Islam mosque, also Aibak's and begun in 1193, is a second defensible option).
 * No PRIVATE row is known: the dump's 43 rows equal the manifest's count.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  kingdoms: "Early Medieval Kingdoms",
  sultanate: "Delhi Sultanate and the Mughals",
  architecture: "Architecture and Painting",
  literature: "Literature, Saints and Travellers",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "History",
  chapter: "Medieval India",
  order: [T.kingdoms, T.sultanate, T.architecture, T.literature],
  byPrefix: {
    [T.kingdoms]: [
      "de3c1be1", "75344991", "d4a5fee9", "ee09b70f", "33a032b3", "8c6f796c", "60c7e6f0", "935054dc",
      "a72ada7e",
    ],
    [T.sultanate]: [
      "d4f0c59b", "5e3351a9", "a7eea0b3", "c1c8262c", "007fb920", "551d733d", "bfeb6f00", "06ad037f",
      "6259de9f", "f9c8e16c",
    ],
    [T.architecture]: [
      "b70953ee", "8c22978b", "eb7a9af9", "5f84e863", "1f4236b6", "9ecf9375", "d0c22bb2", "f2231bab",
      "2125c684", "27ffa9d7", "b7b717ce", "6c38dabb", "92780158",
    ],
    [T.literature]: [
      "9509ff20", "aba05072", "cc56622e", "b3eb905c", "00b80d9d", "1683dee5", "eb7d66e6", "96afd2b0",
      "fae4634e", "3646a3a7", "e6171bba",
    ],
  },
  expected: {
    [T.kingdoms]: 9,
    [T.sultanate]: 10,
    [T.architecture]: 13,
    [T.literature]: 11,
  },
  total: 43,
};

export default plan;
