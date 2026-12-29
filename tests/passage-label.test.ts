import { describe, expect, it } from "vitest";
import { passageLabel } from "@/lib/questions/passageLabel";

const at = (total: number, ...pos: number[]) => pos.map((p) => ({ pos: p, total }));

describe("passageLabel", () => {
  it("keeps the old label for a whole passage and for a set with no place known", () => {
    expect(passageLabel(at(3, 1, 2, 3))).toBe("Set · 3 questions");
    expect(passageLabel([null, null])).toBe("Set · 2 questions");
    expect(passageLabel([undefined])).toBe("Set · 1 question");
  });

  it("says where the rest are when a page ends inside the passage", () => {
    expect(passageLabel(at(10, 1, 2, 3, 4, 5, 6), { nextPage: true })).toBe("Questions 1 to 6 of 10, the rest on the next page");
    expect(passageLabel(at(10, 7, 8, 9, 10), { previousPage: true })).toBe("Questions 7 to 10 of 10, the rest on the page before");
    expect(passageLabel(at(40, 11, 12), { previousPage: true, nextPage: true })).toBe("Questions 11 to 12 of 40, more on the pages before and after");
  });

  it("says a filter or a topic holds only some of them", () => {
    expect(passageLabel(at(7, 1, 6))).toBe("2 of 7 questions");
    expect(passageLabel(at(7, 1, 6), { otherTopics: true })).toBe("2 of 7 questions, the others are under other topics");
    expect(passageLabel(at(7, 4), { otherTopics: true })).toBe("Question 4 of 7, the others are under other topics");
    expect(passageLabel(at(7, 1, 6), { nextPage: true })).toBe("2 of 7 questions, more on the next page");
  });
});
