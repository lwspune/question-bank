/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness History "Ancient India" (60 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 60 rows (2026-12-22, draft agent). The ingest filed them under fourteen subtopics, eight of
 * them with one to five rows. Cut here in time order into six pages: the Stone Ages and their sites;
 * the Harappan cities (the Daimabad bronzes row moves in from Chalcolithic Cultures); the Vedic age
 * (the arya and dasa varna row and the Painted Grey Ware row join it); the Buddhist and Jain texts with
 * the Mauryas and Ashoka's edicts (the Ashoka and Kharavela language row moves in from Literature and
 * Inscriptions); the post-Mauryan kingdoms and the Sangam age (the Kharavela, Junagadh and Kadamba rows
 * join it); and the Guptas, Harsha's time, their scholars and the temple and cave art of the period.
 * Never featured: 780b202a (gopurams, the paper's tentative key was A and the bank keys D with a
 * Note). The transcripts carry exactly 60 Ancient India rows, so no PRIVATE row is known; the main
 * session's dry run will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  prehistory: "Prehistory, Stone Age and Rock Art",
  harappa: "Harappan and Indus Valley Civilization",
  vedic: "Vedic Age, Society and Literature",
  mauryas: "Buddhism, Jainism and the Mauryan Empire",
  sangam: "Post-Mauryan Kingdoms and the Sangam Age",
  guptas: "The Guptas and Their Successors",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "History",
  chapter: "Ancient India",
  order: [T.prehistory, T.harappa, T.vedic, T.mauryas, T.sangam, T.guptas],
  byPrefix: {
    [T.prehistory]: ["2bbeabdf", "5dc46938", "80890fd5", "e5ce77c4", "c654463f", "f2209823", "ff0a3743"],
    [T.harappa]: [
      "0d2020ec", "ae94d12e", "6500b8de", "33fb7c98", "ace71467",
      "58f189be", "c76ea107", "792c89f8", "8a6daeaf", "aa784e05", "d0c59d3d",
      "bd6ed98e", "7e5a2056", "e7c96733",
    ],
    [T.vedic]: ["3e724e82", "be2c26bc", "cd1e815e", "d18029b3", "8682e68f", "d59341e9", "73aa0982", "b57cfda1"],
    [T.mauryas]: [
      "2fb2db20", "577196a7", "e2b82db2", "84bf2221",
      "a89bd23d", "dabdcba0", "f0303f32",
      "83199c4c", "e97061c9",
    ],
    [T.sangam]: ["b64ad7b5", "17d0d8d1", "ec7a73f6", "fd0cfe5f", "5ecdc823", "527b7993", "a667736a"],
    [T.guptas]: [
      "0bd925f7", "f201ffb3", "e3616b61", "aae418c8",
      "2d7379fe", "63440e15", "f7b1f0ab",
      "01ed528b", "e18a677b", "365ea23b",
      "780b202a", "ce9febaf", "fc73d8d1", "ae74d966", "fa2f1fbf",
    ],
  },
  expected: {
    [T.prehistory]: 7,
    [T.harappa]: 14,
    [T.vedic]: 8,
    [T.mauryas]: 9,
    [T.sangam]: 7,
    [T.guptas]: 15,
  },
  total: 60,
};

export default plan;
