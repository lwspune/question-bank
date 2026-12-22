/**
 * Reshape plan: SSC CHSL Tier I General Awareness Economics "National Income, Growth and Development
 * Indicators" (22 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 22 rows (2026-12-22, notes wave). The ingest left seven subtopics, every one under 8 rows
 * (two of them near-duplicate names). Cut into three pages: national income accounting, with the sector
 * row and the one macro theory row (a debt-financed tax cut) folded in (7); industrial policy from 1956 to
 * the PLI schemes, joining "Industrial Policy and Reforms" with "Industrial and Manufacturing Policy" (7);
 * and the indices with who publishes them, plus the three labour and brain-drain rows, under a new name (8).
 * No row carries a Note and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  income: "National Income Accounting",
  industry: "Industrial Policy and Reforms",
  indices: "Indices, Employment and Human Development",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Economics",
  chapter: "National Income, Growth and Development Indicators",
  order: [T.income, T.industry, T.indices],
  byPrefix: {
    [T.income]: ["ce46f7b8", "b83f74e8", "d3853f6b", "2650e3fa", "6b962acd", "a34950c8", "3b497d13"],
    [T.industry]: ["2101132f", "10ff4740", "9471fa30", "2604278e", "f795ac81", "51c0e2f2", "cc6cb997"],
    [T.indices]: ["8745eeca", "696beee7", "fcc399fa", "8218c611", "d78dd91c", "018057cd", "e1db91f8", "22e5decb"],
  },
  expected: { [T.income]: 7, [T.industry]: 7, [T.indices]: 8 },
  total: 22,
};

export default plan;
