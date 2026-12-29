/**
 * Chapter tests on an exam's mocks page (owner, 2026-12-30). A board exam has
 * nothing else, and its page listed the first five from A to Z: all Biology on
 * HSC 12, where Physics and Chemistry are opened most. Pure.
 * Spec: tests/mocks-tab.test.ts.
 */
import { groupMocksForType, type MockGroup } from "@/lib/mocks/catalogue";
import { displayMockTitle } from "@/lib/mocks/hub";
import type { MockListItem } from "@/lib/mocks/query";

/** The order an exam's PYQs page shows, so both open on Physics. */
const SCIENCE_FIRST = ["Physics", "Chemistry", "Mathematics", "Biology"];

/** An exam with chapter tests alone, in two subjects or more: its page picks a subject. */
export function chapterTestsOnly(mocks: readonly MockListItem[]): boolean {
  return mocks.every((m) => m.scope === "sectional") && new Set(mocks.map((m) => m.sections[0]?.label)).size > 1;
}

/** Such an exam's tests by subject: the four sciences first, then A to Z. */
export function chapterSubjects(mocks: MockListItem[]): MockGroup[] {
  const rank = (g: MockGroup) => SCIENCE_FIRST.indexOf(g.label) + 1 || SCIENCE_FIRST.length + 1;
  // The groups arrive A to Z and the sort is stable.
  return groupMocksForType("sectional", mocks).sort((a, b) => rank(a) - rank(b));
}

const TAIL = " · Chapter test";

/**
 * Each chapter test's chapter name, by mock id: its title without the words all
 * of the exam's tests start with ("MH HSC 12") and without "Chapter test". Read
 * off the titles because they do not all start with the exam's stored name.
 * One test alone shares nothing with another, so it gets no short name.
 */
export function chapterNames(mocks: readonly { id: string; title: string }[]): Map<string, string> {
  const tests = mocks
    .map((m) => ({ id: m.id, title: displayMockTitle(m.title) }))
    .filter((m) => m.title.endsWith(TAIL))
    .map((m) => ({ id: m.id, words: m.title.slice(0, -TAIL.length).split(" ") }));
  if (tests.length < 2) return new Map();
  let shared = 0;
  while (tests.every((t) => t.words.length > shared + 1 && t.words[shared] === tests[0].words[shared])) shared++;
  return new Map(tests.map((t) => [t.id, t.words.slice(shared).join(" ")]));
}
