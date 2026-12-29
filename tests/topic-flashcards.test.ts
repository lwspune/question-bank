import { describe, it, expect, vi, beforeEach } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FLASHCARDS_V_FACT } from "@/lib/present/deck";

/**
 * Flashcards once at the top of an open PYQs topic (owner OK 2026-12-29), in
 * place of an icon on every card. The deck always held that topic's visible
 * questions, so the button belongs to the topic. Two things must survive:
 * staff keep the icon on each card, to put ONE question on the board, and
 * every other page (/browse, Review, Saved, formula pages) keeps it too,
 * because those have no topic header.
 */
const viewer = vi.hoisted(() => ({ isStaff: false }));
vi.mock("@/lib/viewer/useViewerSession", () => ({ useIsStaff: () => ({ isStaff: viewer.isStaff }) }));

import PresentButton from "@/components/present/PresentButton";
import PresentDeckButton from "@/components/present/PresentDeckButton";
import type { PresentableQuestion } from "@/lib/present/viewModel";

const question = { key: "q1" } as unknown as PresentableQuestion;
const icon = (staffOnly?: boolean) =>
  renderToStaticMarkup(createElement(PresentButton, { question, surface: "bank", staffOnly }));
const deck = () => renderToStaticMarkup(createElement(PresentDeckButton, { surface: "bank" }));

beforeEach(() => {
  viewer.isStaff = false;
});

describe("the icon on a card", () => {
  it("shows for a student by default", () => {
    expect(icon()).toContain("Practise these questions as flashcards");
  });
  it("is gone for a student where the topic has its own button", () => {
    expect(icon(true)).toBe("");
  });
  it("stays for staff there", () => {
    viewer.isStaff = true;
    expect(icon(true)).toContain("Project this question on the board");
  });
});

describe("the topic's button", () => {
  it("says what it does in words, at a 44 px touch height, with a focus ring", () => {
    const html = deck();
    expect(html).toContain("Practise as flashcards");
    expect(html).toContain("min-h-11");
    expect(html).toContain("focus-visible:ring-2");
  });
  it("offers staff the board instead", () => {
    viewer.isStaff = true;
    expect(deck()).toContain("Project on the board");
  });
});

describe("where each is used", () => {
  const read = (...p: string[]) => readFileSync(join(process.cwd(), "src", ...p), "utf8");
  const TOPICS = read("app", "questions", "_components", "ChapterTopics.tsx");

  it("a topic's shown list has the button, its hidden rest only drops the icons", () => {
    expect(TOPICS.match(/deck="top"/g)?.length).toBe(1);
    expect(TOPICS.match(/deck="none"/g)?.length).toBe(1);
  });
  it("no other page changes", () => {
    for (const f of [
      ["app", "browse", "QuestionList.tsx"],
      ["app", "formula", "[slug]", "FilteredQuestions.tsx"],
      ["app", "notes", "_components", "NotesDrillPanel.tsx"],
      ["app", "review", "SavedList.tsx"],
    ])
      expect(read(...f)).not.toMatch(/deck=|flashcardsAbove/);
  });
});

describe("FLASHCARDS_V_FACT", () => {
  it("tells V where the button is, in plain words", () => {
    expect(FLASHCARDS_V_FACT).toContain("Practise as flashcards");
    expect(FLASHCARDS_V_FACT).not.toMatch(/[\u2013\u2014]/);
  });
});
