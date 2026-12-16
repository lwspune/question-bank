/**
 * Reshape plan: AISSEE Class 6 "Mathematical Operations" (15 q, 2020 and 2022-2026). Every key
 * re-solved and agreed, figure rows checked on their figures. 9451ee48 (area of a rectangle) and
 * 7f57c899 (bus timetable) are arithmetic word problems filed here; they sit on the first page.
 * Signs and symbols first, then missing numbers in figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  symbols: "Symbols and Signs",
  missing: "Missing Numbers",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Mathematical Operations",
  order: [T.symbols, T.missing],
  byPrefix: {
    [T.symbols]: ["a6cff051", "c703bb25", "fd204f53", "8a95dc31", "b92b6b8c", "9451ee48", "7f57c899"],
    [T.missing]: ["7086c7ad", "b0b4f3fc", "0dae2e45", "3caba333", "461e1842", "c2f468de", "0525907e", "9d67eb36"],
  },
  expected: { [T.symbols]: 7, [T.missing]: 8 },
  total: 15,
};

export default plan;
