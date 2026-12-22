/**
 * Reshape plan: SSC CHSL Tier I Physics "Electronics and Computer Fundamentals" (18 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 18 rows and solutions (2026-12-22) and checked every key. All 18 come from the shifts of
 * July 2024 (two a shift) and all sat under one subtopic, "Computer Hardware, Software and
 * Networking". Not one is about electronics: they are computer questions, 12 of them on Microsoft
 * Office. Two pages, in the order a student meets them: Microsoft Word first (8 rows: file formats,
 * saving, font size, tables, headers and proofing), then the rest (10 rows: Excel and PowerPoint
 * commands, which reuse the ribbon idea taught on the Word page, then software types, security and
 * internet tools). Three rows are flawed as printed and carry a Note (6704debb, 90eb58e7, dc54e406);
 * no key is disputed. 486dfbb9 (Gmail "Date within" vs the calendar icon) reads two ways and has no
 * Note: see the report.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  word: "Microsoft Word",
  basics: "Excel, PowerPoint and Computer Basics",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Physics",
  chapter: "Electronics and Computer Fundamentals",
  order: [T.word, T.basics],
  byPrefix: {
    [T.word]: [
      "038a5382", "219b95b7", "ef52c619", "59da1410",
      "8a372355", "90eb58e7", "dc54e406", "6704debb",
    ],
    [T.basics]: [
      "8a2c2796", "cc04aa0e", "287fbd10", "343bbcd4",
      "5c229f08", "50691bc8",
      "20f54109", "dcbb4a72", "486dfbb9", "e8af629a",
    ],
  },
  expected: {
    [T.word]: 8,
    [T.basics]: 10,
  },
  total: 18,
};

export default plan;
