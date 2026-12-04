/**
 * Pricing in the avatar menu (owner, 2026-12-04): "Add pricing page to avatar
 * menu". Every signed-in account sees it, under Account & access. The menu is
 * behind a tap, so it is pinned in source.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const menu = readFileSync(join(process.cwd(), "src/components/UserMenu.tsx"), "utf8");

describe("the avatar menu links /pricing", () => {
  const link = menu.match(/<Link[^>]*?href="\/pricing"[\s\S]*?<\/Link>/);

  it("has a Pricing link", () => {
    expect(link, "a Link to /pricing").not.toBeNull();
    expect(link![0]).toMatch(/>\s*Pricing\s*</);
  });

  it("sits right after Account & access, for every account", () => {
    const after = menu.slice(menu.indexOf("Account &amp; access"));
    expect(after.indexOf('href="/pricing"')).toBeGreaterThan(-1);
    expect(after.indexOf('href="/pricing"')).toBeLessThan(after.indexOf("<Link", 1) + 200);
    const before = menu.slice(0, menu.indexOf('href="/pricing"'));
    expect(before.slice(before.lastIndexOf("</Link>"))).not.toMatch(/role === null|isStaff/);
  });
});
