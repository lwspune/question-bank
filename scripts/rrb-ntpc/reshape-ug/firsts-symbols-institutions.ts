/**
 * Reshape plan: RRB NTPC Undergraduate Static GK "Firsts, Symbols and Institutions" (12 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 stems and solutions (2026-12-22) and checked every key; all agree with the stored key.
 * The ingest filed 11 rows under "Institutions, Organisations and Headquarters" and one (the Atal
 * Tunnel record) under "Firsts in India". Twelve rows make one page, so the single page takes a name
 * that also covers the record row. Never featured: 7186d7f2 (opens with a Note: RRB's tentative key
 * said mass communication for Pragati Maidan; the stored key D, trade fairs and exhibitions, is right).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 12 rows under this chapter (11 + 1 by
 * subtopic), the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  institutions: "Institutions, Headquarters and Firsts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Static GK",
  chapter: "Firsts, Symbols and Institutions",
  order: [T.institutions],
  byPrefix: {
    [T.institutions]: [
      "0212a453", "4a526be5", "a0ebc5cd", "9540af7d", "a17c90f7", "53c4bae5", "7186d7f2", "57e28a91",
      "50c57291", "8aaad565", "90936ff8", "69519d85",
    ],
  },
  expected: {
    [T.institutions]: 12,
  },
  total: 12,
};

export default plan;
