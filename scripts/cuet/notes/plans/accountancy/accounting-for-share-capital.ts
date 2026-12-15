import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Accounting for Share Capital (34 q, 2023-2026), re-cut for /notes into three
 * pages: the company and its share capital; issuing shares and securities premium; and
 * forfeiting and reissuing shares. Every key re-derived 2026-12-15: all 34 agree. 2023 Q35 (the
 * order of the categories of share capital) moves to the first page.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Accounting for Share Capital",
  order: [
    "The Company and Its Share Capital",
    "Issuing Shares and Securities Premium",
    "Forfeiting and Reissuing Shares",
  ],
  bySubtopic: {
    "The Company and Its Share Capital": ["Features of a Company and Kinds of Shares"],
    "Issuing Shares and Securities Premium": ["Issue of Shares", "Securities Premium"],
    "Forfeiting and Reissuing Shares": ["Forfeiture and Reissue of Shares"],
  },
  byPrefix: {
    "The Company and Its Share Capital": ["6e4e4fcf"],
  },
  expected: {
    "The Company and Its Share Capital": 8,
    "Issuing Shares and Securities Premium": 17,
    "Forfeiting and Reissuing Shares": 9,
  },
  total: 34,
};
export default plan;
