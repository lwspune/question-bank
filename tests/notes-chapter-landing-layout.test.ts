/**
 * The /notes chapter page layout (DESIGN_SPEC.md Step "notes chapter page",
 * owner OK on the mockup 2026-12-24).
 *
 * The repo has no jsdom, so these read the SOURCE: they pin the decisions the
 * owner approved and the HTML a crawler needs (Rule 13), not the pixels. The
 * before/after sheet and the HTML diff against
 * generated-papers/seo-baseline/notes-live/ cover the rest.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
const DIR = ["src", "app", "notes", "_components"];
const landing = read(...DIR, "NotesChapterLanding.tsx");

describe("the head of the page", () => {
  it("has no hero box: the title block is plain, on the page", () => {
    expect(landing).not.toMatch(/<GuideHero\b/);
    expect(landing).not.toMatch(/hero-soft/);
  });

  it("keeps the h1 text and the full intro in the HTML (clamped by CSS only)", () => {
    expect(landing).toMatch(/<h1[^>]*>\s*\{meta\.title\}\s*<\/h1>/);
    expect(landing).toMatch(/<ExpandableProse[\s\S]*?text=\{meta\.intro\}/);
  });

  it("opens with ONE filled button: the way into topic 1 (Rule 1)", () => {
    expect(landing).toMatch(/<NotesKeepGoing[\s\S]*?next=\{chapterStart\(chapter, lang\)\}[\s\S]*?variant="primary"/);
  });

  it("shows the quick links as plain links that wrap, not a sideways chip row (Rule 8)", () => {
    expect(landing).not.toMatch(/scroll-fade-x/);
    expect(landing).not.toMatch(/overflow-x-auto/);
    // The subject guide link stays conditional (tests/notes-chapters-registry.test.ts).
    expect(landing).toMatch(/\{guideHref && \(/);
  });
});

describe("downloads ask for sign-in only after the tap (Rule 11)", () => {
  const handout = read(...DIR, "NotesHandoutLink.tsx");

  it("never leads with a sign-in label", () => {
    expect(handout).not.toMatch(/Sign in to download/);
  });

  it("is an outlined button in every state, never a filled one", () => {
    expect(handout).not.toMatch(/bg-brand\b/);
  });

  it("the formula sheet button on this page is outlined too", () => {
    expect(landing).toMatch(/<FormulaSheetDownload[\s\S]*?buttonVariant="outline"/);
  });
});

describe("the topics are rows of one card (Rule 5)", () => {
  it("renders one list with dividers, keeping each topic's h3", () => {
    expect(landing).toMatch(/<ul className="[^"]*divide-y[^"]*"/);
    expect(landing).toMatch(/<h3[^>]*>\s*\{note\.title\}\s*<\/h3>/);
  });

  it("clamps a description on a phone only, and always renders it", () => {
    expect(landing).toMatch(/line-clamp-2 sm:line-clamp-none[^"]*">\s*\{note\.oneLineDefinition\}/);
  });

  it("does not colour the topic numbers blue: they cannot be tapped on their own (Rule 3)", () => {
    expect(landing).not.toMatch(/bg-brand\/10[^"]*text-brand-accent/);
  });
});

describe("the two folds are rows of one card", () => {
  for (const f of ["ChapterRevisionSheet.tsx", "ConceptWeightTable.tsx"]) {
    const src = read(...DIR, f);
    it(`${f} is a borderless fold (the card is the page's) and keeps its h2`, () => {
      expect(src).toMatch(/<details className="group"/);
      expect(src).toMatch(/<h2\b/);
      expect(src).not.toMatch(/icon-tile/);
    });
  }

  it("the page wraps both in one card", () => {
    expect(landing).toMatch(/divide-y[^"]*">\s*<ChapterRevisionSheet[\s\S]*?<ConceptWeightTable/);
  });
});

describe("the bottom: a Next step card", () => {
  it("uses the next-step look of the test card, with the short label", () => {
    expect(landing).toMatch(/<NotesMockCard[\s\S]*?variant="next"/);
    expect(landing).toMatch(/kind === "chapter" \? t\.chapterTest/);
  });

  it("links the next chapter (owner OK 2026-12-24)", () => {
    expect(landing).toMatch(/nextChapter\(chapter, undefined, lang\)/);
  });

  it("keeps the topic page's test card as it is", () => {
    const mockCard = read(...DIR, "NotesMockCard.tsx");
    expect(mockCard).toMatch(/variant\?: "next"/);
    const topic = read(...DIR, "NotesSubtopicPage.tsx");
    expect(topic).not.toMatch(/variant="next"/);
  });
});
