/**
 * Reshape plan: SSC CHSL Tier I General Awareness Polity "Fundamental Rights, DPSP and Local
 * Governance" (16 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 16 rows and solutions (2026-12-22) and checked every key. The bank holds no row on the
 * Directive Principles alone or on local bodies: nine rows are on Part III and seven on Part IVA.
 * So the cut keeps the two subtopics the ingest used, Fundamental Rights first (the Articles, who
 * is covered, the writs), then Fundamental Duties (where they came from, the list, and the one row
 * that asks a duty apart from a Directive Principle). No row is flawed as printed and no key is
 * disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  rights: "Fundamental Rights",
  duties: "Fundamental Duties",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Polity",
  chapter: "Fundamental Rights, DPSP and Local Governance",
  order: [T.rights, T.duties],
  byPrefix: {
    [T.rights]: [
      "1dac3550", "ea7e6423", "ecf8719a", "7b372db8", "93ecec35",
      "72171327", "5ef2a059",
      "d566bb08", "df206e99",
    ],
    [T.duties]: [
      "17cea0ff", "78e322a1", "f01e1d7f", "a75d9b25", "fc4a97d8",
      "ef7ed60c",
      "7cf646bc",
    ],
  },
  expected: {
    [T.rights]: 9,
    [T.duties]: 7,
  },
  total: 16,
};

export default plan;
