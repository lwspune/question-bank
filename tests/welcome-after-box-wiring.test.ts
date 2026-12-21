import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

/**
 * Every download box that renders <PassOffer> (whose Google button signs in
 * without leaving the page) must send a brand-new account through /welcome
 * when the box closes. Without it those accounts never pick an exam: 1,289 of
 * 1,318 box sign-ups, 6-19 Dec 2026. A source scan, so a fifth box cannot
 * forget the hook (no jsdom here to render one).
 */
const ROOT = join(process.cwd(), "src");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    return /\.tsx?$/.test(name) ? [p] : [];
  });
}

const files = walk(ROOT).map((p) => ({ path: relative(process.cwd(), p).replace(/\\/g, "/"), src: readFileSync(p, "utf8") }));

describe("download boxes send new accounts through /welcome", () => {
  const boxes = files.filter((f) => /<PassOffer\b/.test(f.src));

  it("finds the download boxes", () => {
    expect(boxes.length).toBeGreaterThanOrEqual(4);
  });

  it.each(boxes.map((b) => [b.path, b.src]))("%s watches its close with useWelcomeAfterBox", (_path, src) => {
    expect(src).toMatch(/useWelcomeAfterBox\(\s*open\s*\)/);
  });

  it("PassOffer records a sign-in made inside the box", () => {
    const passOffer = files.find((f) => f.path === "src/app/browse/PassOffer.tsx");
    expect(passOffer?.src).toMatch(/markBoxSignIn\(\s*userId\s*\)/);
  });
});
