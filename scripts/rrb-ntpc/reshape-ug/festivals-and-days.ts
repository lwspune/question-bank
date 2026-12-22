/**
 * Reshape plan: RRB NTPC Undergraduate Static GK "Festivals, Fairs and Important Days" (13 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 13 stems and solutions (2026-12-22) and checked every key; all agree and no row opens with
 * a Note. The ingest filed them under two subtopics, Festivals and Fairs (6) and National and
 * International Days (7), and the two really are two kinds of learning: a festival is learnt with
 * its people and its state, a day with its date and its person or cause. So the cut stays: festivals
 * first (where the people-then-state method is taught), then the days. Both pages are under the usual
 * 8 rows, which the wave brief allows for a chapter of 5 to 15 rows.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 13 rows under this chapter (12 shifts,
 * 8 May Shift 2 twice), the same as the dump, so the chapter has none. Any that appears later goes
 * by its old subtopic: Festivals and Fairs -> fairs; National and International Days -> days.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  fairs: "Festivals and Fairs",
  days: "National and International Days",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Static GK",
  chapter: "Festivals, Fairs and Important Days",
  order: [T.fairs, T.days],
  byPrefix: {
    [T.fairs]: ["06c8b7a6", "154d1755", "3520fa74", "7e482ec5", "86fe86f2", "ebf393e5"],
    [T.days]: ["516b1156", "53adce75", "74eacbd1", "901ef0ab", "a8fc4e51", "b2fa764a", "c05fd4eb"],
  },
  expected: { [T.fairs]: 6, [T.days]: 7 },
  total: 13,
};

export default plan;
