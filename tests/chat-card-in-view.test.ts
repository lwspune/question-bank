/**
 * V's question card is in view once its question has loaded (owner, 2026-12-25:
 * "tap the card to confirm" with no card on the screen). The card mounts as a
 * short placeholder and grows after the chat's last scroll.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cardScrollTop, followsEnd } from "@/lib/chat/cardInView";

describe("cardScrollTop", () => {
  it("goes to the end of the chat when the card fits, so its buttons show", () => {
    expect(cardScrollTop({ scrollHeight: 1000, clientHeight: 500, cardTop: 700 })).toBe(500);
  });

  it("stops at the card's top when the card is taller than the chat", () => {
    expect(cardScrollTop({ scrollHeight: 1600, clientHeight: 500, cardTop: 700 })).toBe(692);
  });

  it("is never negative", () => {
    expect(cardScrollTop({ scrollHeight: 300, clientHeight: 500, cardTop: 4 })).toBe(0);
  });
});

describe("followsEnd", () => {
  it("is false once the student scrolls up to read", () => {
    expect(followsEnd(true, { scrollTop: 200, lastTop: 400, scrollHeight: 1000, clientHeight: 500 })).toBe(false);
  });

  it("stays true when the content grew under a chat that was at its end", () => {
    expect(followsEnd(true, { scrollTop: 500, lastTop: 500, scrollHeight: 1300, clientHeight: 500 })).toBe(true);
  });

  it("is true again at the end", () => {
    expect(followsEnd(false, { scrollTop: 496, lastTop: 500, scrollHeight: 1000, clientHeight: 500 })).toBe(true);
  });

  it("stays false while the student scrolls down but is not at the end", () => {
    expect(followsEnd(false, { scrollTop: 300, lastTop: 200, scrollHeight: 1000, clientHeight: 500 })).toBe(false);
  });
});

describe("the student's own message", () => {
  it("draws its maths, as V's replies do (a photo's question arrives as LaTeX)", () => {
    const src = readFileSync(join(process.cwd(), "src/components/chat/ChatWidget.tsx"), "utf8");
    const bubble = src.slice(src.indexOf("`${USER_BUBBLE} relative`"), src.indexOf("<VReactionBadge"));
    expect(bubble).toContain("<MathText text={shown.text} />");
    expect(bubble).not.toMatch(/^\s*\{(t|shown)\.text\}\s*$/m);
  });
});
