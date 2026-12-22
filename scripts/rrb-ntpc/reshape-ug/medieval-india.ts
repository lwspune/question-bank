/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness History "Medieval India" (47 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 47 rows (2026-12-22, draft agent). The ingest filed them under ten subtopics, five of them
 * with one to four rows. Cut here into four pages, in time order with culture last: the kingdoms after
 * the Guptas (the Pushyabhutis, Karkotas and Palas, the Chalukya and Pallava rivalry and the Chola
 * kings; the post-Gupta coinage row joins it from Society, Economy and Land Grants); the Delhi
 * Sultanate with the Bahmani and Vijayanagara rows (each a one-row subtopic); the Mughals with the
 * one Maratha row (Third Panipat); and temples, Bhakti saints and chronicles (the two Bhakti rows and
 * the four literature rows join the architecture rows). No row carries a Note and no key is disputed.
 * The transcripts carry exactly 47 Medieval India rows, so no PRIVATE row is known; the main
 * session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  kingdoms: "Early Medieval Kingdoms",
  sultanate: "Delhi Sultanate and the Deccan Kingdoms",
  mughals: "Mughal Empire and the Marathas",
  culture: "Temples, Bhakti and Medieval Texts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "History",
  chapter: "Medieval India",
  order: [T.kingdoms, T.sultanate, T.mughals, T.culture],
  byPrefix: {
    [T.kingdoms]: [
      "2892c024", "0db3dbc6", "46b7d1ac", "0152a5cc",
      "1b46fec1", "965b0177",
      "b3e64d86", "bea88c78", "ecaabea0",
    ],
    [T.sultanate]: [
      "1cd2be50", "9aad9eb8", "7c50481c", "fa2725fa", "2ae50d18", "5b8458c4",
      "e32d1588", "79a5b7a2", "8c77712b", "1ba1cf8a", "fe0b960a", "b2066dc3",
      "03cb6ee1", "fd0004c7",
    ],
    [T.mughals]: [
      "c5b5c34a", "3d7fa077", "d230e50e", "486fc082",
      "52b99691", "8485dd00", "67eaa102", "e6f369be",
      "71131dbd", "89490364",
    ],
    [T.culture]: [
      "41f615b6", "c447e6e5", "c15d999b", "1e48009f",
      "2f32058b", "61ca0722", "b1fc2f4a", "d3677177",
      "37a0fecb", "bf0c2fa9", "28a9cd88", "84c447b0",
      "2e251dd4", "4c60560e",
    ],
  },
  expected: {
    [T.kingdoms]: 9,
    [T.sultanate]: 14,
    [T.mughals]: 10,
    [T.culture]: 14,
  },
  total: 47,
};

export default plan;
