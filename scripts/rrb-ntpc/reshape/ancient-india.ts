/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 History "Ancient India" (47 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 47 rows (2026-12-22, notes wave). The ingest left twelve subtopics, ten of them under 8 rows.
 * Cut here in time order into four pages: the Stone Age, the Chalcolithic and the Harappan towns; the
 * Vedic age with Magadha and the Mauryas (Prinsep's reading of the Ashokan Brahmi moves here from the
 * literature subtopic, and the iron-plough row joins the Vedic texts); the post-Mauryan centuries with
 * the Sangam texts, the Buddhist canon and the rock-cut caves; and the Guptas, Harsha and the post-Gupta
 * world with its samantas, guilds and the Pallava temple at Kanchipuram. No row carries a Note, so none
 * is barred from being featured; e6a7f2f3 prints its second statement as "I." (read as II), never featured.
 *
 * PRIVATE rows: the dump's 47 rows equal the manifest's count, so none is known. If the main session's
 * dry run names one, file it by its old subtopic: Prehistory, Chalcolithic and Harappan rows on the
 * early page; Vedic, Mahajanapadas/Mauryan and Society/Trade rows on the Vedic-Maurya page; Post-Mauryan,
 * Sangam, Buddhism and cave rows on the post-Mauryan page; Gupta, literature/inscription and temple rows
 * on the Gupta page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  early: "Prehistory and Harappan Civilisation",
  maurya: "Vedic Age, Magadha and the Mauryas",
  post: "Post-Mauryan Kingdoms, Sangam and Buddhist Texts",
  gupta: "The Guptas and Their Successors",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "History",
  chapter: "Ancient India",
  order: [T.early, T.maurya, T.post, T.gupta],
  byPrefix: {
    [T.early]: [
      "220126a4", "50416417", "7b35c492", "980297c2", "fd90557d",
      "fe45d1ff", "1fed93d2", "c9752a16", "cd96ab41",
      "4b2e715f", "012803d9", "2b8a4c72", "4504ed49", "e6a7f2f3",
      "10f9fa82", "a89e52b1", "6efe1d53", "e395f111", "af8d4459",
    ],
    [T.maurya]: [
      "98605834", "02aec2c6", "f0d4c60b", "d190ff91",
      "f9d00ae9", "6641f9bf", "120bff26", "92113ba7",
      "55fd7a4f", "78ac5c8f", "b176b29a",
    ],
    [T.post]: ["76b0471a", "98fbea97", "da8b4a3e", "a649bdb2", "49c21a09", "4e7b20bc", "ffd21286"],
    [T.gupta]: [
      "23b2c7b7", "30c0d6d9", "78dbfcc6", "42352aa1",
      "7081fdaf", "94ba28f2", "a0430470",
      "f3605557", "95ccdb0b", "26e6a56a",
    ],
  },
  expected: {
    [T.early]: 19,
    [T.maurya]: 11,
    [T.post]: 7,
    [T.gupta]: 10,
  },
  total: 47,
};

export default plan;
