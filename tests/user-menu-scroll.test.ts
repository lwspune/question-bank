import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// The avatar menu holds ~20 items for staff. On a phone it ran past the
// bottom of the screen with no way to scroll, so Sign out could not be
// reached (owner, 2026-12-04). The menu must cap itself at the height Radix
// says is free and scroll inside. A source check: the menu sits behind a
// click, so no headless render can see it.
const src = readFileSync(join(__dirname, "..", "src", "components", "UserMenu.tsx"), "utf8");
const content = src.slice(src.indexOf("<Popover.Content"), src.indexOf(">", src.indexOf('className="z-50')));

describe("UserMenu popover fits the screen", () => {
  it("caps its height at the space Radix reports as free", () => {
    expect(content).toContain("max-h-[var(--radix-popover-content-available-height)]");
  });

  it("scrolls inside when the items do not fit", () => {
    expect(content).toContain("overflow-y-auto");
  });

  it("keeps a gap from the screen edge", () => {
    expect(content).toMatch(/collisionPadding=\{\d+\}/);
  });
});
