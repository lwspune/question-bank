/**
 * The past papers page's layout (2026-12-25, DESIGN_SPEC; owner's four decisions
 * of 2026-12-24). A source scan, because the page is a server component and this
 * repo has no DOM renderer: it pins the ORDER of the sections and the one filled
 * button, the two things a later edit could quietly undo.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

const page = readFileSync("src/app/mock/exam/[examSlug]/download/page.tsx", "utf8");
const at = (needle: string) => {
  const i = page.indexOf(needle);
  expect(i, `missing: ${needle}`).toBeGreaterThan(-1);
  return i;
};

describe("past papers page layout", () => {
  it("lists the papers before 'at a glance', then trends, the FAQ and the next step", () => {
    const order = ['id="all-papers"', 'id="paper-facts"', 'id="paper-trends"', 'id="papers-faq"', 'id="papers-next-step"'].map(at);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("fills only the first (newest) paper's Download button", () => {
    expect(page).toMatch(/filled=\{gi === 0 && mi === 0\}/);
  });

  it("keeps My attempts in the hero as well as in the next step", () => {
    const hero = page.slice(at("<GuideHero"), at("</GuideHero>"));
    expect(hero).toContain('href="/mock/attempts"');
  });

  it("keeps the anchor words of the read and mock links", () => {
    expect(page).toContain("Read online");
    expect(page).toContain("Sit as a timed mock");
  });
});
