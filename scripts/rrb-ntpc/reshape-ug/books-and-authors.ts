/**
 * Reshape plan: RRB NTPC Undergraduate Static GK "Books and Authors" (5 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 stems and solutions (2026-12-22) and checked every key; all agree with the stored key
 * and no row opens with a Note. The ingest filed all five under one subtopic, "Books and Authors",
 * and five rows make one page, so the page keeps that name (no new catalog name needed). Inside the
 * page the concepts split by kind of book: classics in Indian languages (Tirukkural, Anandamath),
 * modern books in English (The Mango Season, The Argumentative Indian) and autobiographies
 * (Playing It My Way).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 5 rows under this chapter (5 shifts,
 * one each), the same as the dump, so the chapter has none. Any that appears later goes by its old
 * subtopic: Books and Authors -> books.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  books: "Books and Authors",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Static GK",
  chapter: "Books and Authors",
  order: [T.books],
  byPrefix: {
    [T.books]: ["16a8a8c1", "6066e361", "7cfef963", "91b83124", "b04caa62"],
  },
  expected: { [T.books]: 5 },
  total: 5,
};

export default plan;
