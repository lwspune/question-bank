/**
 * Where the + (add to the download cart) shows, site-wide (owner, 2026-12-04).
 *
 * On: the PYQs chapters, Most Asked, /board, Review (Saved, chapter fixes) and
 * /formula, so a teacher can keep adding questions as they read, and download
 * them all from the cart pill on any page.
 * Off: the notes drills, the paper editor, an exam circle (a chat, like V's;
 * its cards are its own and have none), and the paper readers (/question-papers, a mock's paper), which download
 * the whole paper. The mock runner, /drill and /play have no question card
 * with a +, and the pill stays off there (lib/chat/placement).
 *
 * Source scans: there is no DOM in this suite.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), "src", ...p), "utf8");

describe("the site-wide cart pill", () => {
  it("is mounted once, in the root layout", () => {
    expect(read("app", "layout.tsx")).toMatch(/<SiteCartPill\s*\/>/);
  });

  it("downloads as the box \"cart\"", () => {
    expect(read("components", "cart", "SiteCartPillInner.tsx")).toMatch(/box:\s*"cart"/);
  });

  it("loads its body (the list and the download box) only when there is a cart", () => {
    const shell = read("components", "cart", "SiteCartPill.tsx");
    expect(shell).toMatch(/dynamic\(\(\) => import\("\.\/SiteCartPillInner"\)/);
    expect(shell).not.toMatch(/from "@\/app\/browse\/CartPill"/);
  });
});

describe("the + on board-style cards (BoardQuestionItem)", () => {
  it("is on for /board and Most Asked", () => {
    expect(read("app", "board", "BoardReader.tsx")).toMatch(/<BoardQuestionItem[^>]*\bcart\b/s);
    expect(read("app", "homework", "_components", "HomeworkSlotList.tsx")).toMatch(/<BoardQuestionItem[^>]*\bcart\b/s);
  });

  it("is off for the past-paper and mock-paper readers", () => {
    expect(read("app", "question-papers", "_components", "PaperReader.tsx")).not.toMatch(/<BoardQuestionItem[^>]*\bcart\b/s);
    expect(read("app", "mock", "[slug]", "paper", "MockPaperReader.tsx")).not.toMatch(/<BoardQuestionItem[^>]*\bcart\b/s);
  });
});

describe("the + on question cards (QuestionCard)", () => {
  it("is hidden in the notes drills and the paper editor", () => {
    expect(read("app", "notes", "_components", "NotesDrillPanel.tsx")).toMatch(/hideCart/);
    expect(read("app", "dashboard", "papers", "[id]", "PaperEditor.tsx")).toMatch(/hideCart/);
  });

  it("is not in an exam circle, whose question cards are its own (a chat, like V's)", () => {
    const rooms = read("components", "rooms", "RoomsWindow.tsx");
    expect(rooms).not.toMatch(/CartToggle|@\/app\/browse\/QuestionCard/);
  });
});

describe("V is told (CLAUDE.md: V is told about everything a student can see)", () => {
  it("about the cart, from the sentence kept beside its code", async () => {
    const { NAV_FACTS } = await import("@/lib/chat/facts");
    const { CART_V_FACT } = await import("@/lib/cart/vFact");
    expect(CART_V_FACT).toMatch(/\+/);
    expect(CART_V_FACT).toMatch(/Paper/);
    expect(NAV_FACTS.join("\n")).toContain(CART_V_FACT);
  });

  it("about the PYQs tab with no exam (the picker on /questions) and the chapter page's year buttons and Download", async () => {
    const { NAV_FACTS } = await import("@/lib/chat/facts");
    const all = NAV_FACTS.join("\n");
    expect(all).not.toMatch(/with no exam chosen it opens \/browse/);
    expect(all).toMatch(/Which exam are you preparing for/);
    expect(all).toMatch(/Last 5 years/);
  });
});
