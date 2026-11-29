/**
 * The tips reply is wired where it must be (2026-11-29). There is no route or
 * DOM harness here, so this reads the source: the message POST hands a posted
 * message to replyWithTipsLink inside after() (the student's post never waits
 * on it), and the window draws V's replies with ownSiteLinks, so the link in a
 * tips reply is tappable while any other site stays plain text.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("tips reply wiring", () => {
  it("the message POST runs the tips reply after the response", () => {
    const src = read("src/app/api/rooms/[slug]/messages/route.ts");
    expect(src).toMatch(/import\s*\{[^}]*\bafter\b[^}]*\}\s*from\s*"next\/server"/);
    expect(src).toMatch(/after\(\s*\(\)\s*=>\s*replyWithTipsLink\(/);
  });

  it("the window draws V's replies through ownSiteLinks", () => {
    const src = read("src/components/rooms/RoomsWindow.tsx");
    expect(src).toMatch(/ownSiteLinks\(/);
  });
});
