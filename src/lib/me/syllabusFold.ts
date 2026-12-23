/**
 * Rows the Home syllabus card shows before "Show N more" (TodayCard). A phone
 * shows 3 so the "mistakes waiting" line under the bars stays near the top
 * (UI audit wave 3, 2026-12-23: with 5, an MH HSC 12 student scrolled ~200 px
 * past subject bars to reach it); a wider screen keeps 5.
 */
export const SYLLABUS_ROWS = { phone: 3, wide: 5 } as const;

/** How many rows each screen hides behind "Show N more". */
export function syllabusFold(total: number): { phoneHidden: number; wideHidden: number } {
  return {
    phoneHidden: Math.max(0, total - SYLLABUS_ROWS.phone),
    wideHidden: Math.max(0, total - SYLLABUS_ROWS.wide),
  };
}
