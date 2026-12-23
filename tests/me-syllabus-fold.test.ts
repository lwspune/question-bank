import { describe, expect, it } from "vitest";
import { SYLLABUS_ROWS, syllabusFold } from "@/lib/me/syllabusFold";

describe("syllabusFold (Home syllabus card: rows before 'Show N more')", () => {
  it("shows 3 rows on a phone and 5 on a wider screen", () => {
    expect(SYLLABUS_ROWS).toEqual({ phone: 3, wide: 5 });
  });

  it("hides the rest on each screen: MH HSC 12 has 9 subjects", () => {
    expect(syllabusFold(9)).toEqual({ phoneHidden: 6, wideHidden: 4 });
  });

  it("4 or 5 rows fold on a phone only", () => {
    expect(syllabusFold(4)).toEqual({ phoneHidden: 1, wideHidden: 0 });
    expect(syllabusFold(5)).toEqual({ phoneHidden: 2, wideHidden: 0 });
  });

  it("3 rows or fewer never fold", () => {
    expect(syllabusFold(3)).toEqual({ phoneHidden: 0, wideHidden: 0 });
    expect(syllabusFold(0)).toEqual({ phoneHidden: 0, wideHidden: 0 });
  });
});
