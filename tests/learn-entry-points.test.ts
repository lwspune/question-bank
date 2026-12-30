import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { footerLinks } from "@/lib/nav/footerLinks";

/**
 * Where Learn is reachable from.
 *
 * - 2026-11-08 (owner): Learn kept ONE way in, the avatar menu (3 students had
 *   mastered a concept; the footer and board-chapter links were removed).
 * - 2026-12-22 (owner: "swap learn and gallery"): Learn takes the header slot
 *   the Visuals gallery had, for every visitor, signed in or out, and leaves
 *   the avatar menu; Visuals takes Learn's menu place plus a footer link for
 *   signed-out visitors (tests/gallery-pages.test.ts). Learn by then had 27
 *   courses, and 55 students answered 542 lesson questions in 28 days, against
 *   17 who tapped Practise in the gallery. Experiment learn-header.
 *
 * The menu is behind a tap, so this pins the entry points in source.
 */
const src = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const header = src("src/components/header/HeaderBar.tsx");
const menu = src("src/components/UserMenu.tsx");

function body(file: string, fn: string): string {
  const start = file.indexOf(`function ${fn}(`);
  expect(start, fn).toBeGreaterThan(-1);
  return file.slice(start, file.indexOf("\n}\n", start));
}

describe("Learn entry points", () => {
  it("has a header button for everyone, in the slot Visuals had, before Play", () => {
    const row = header.slice(header.indexOf("<StoreLink />"), header.indexOf("<PlayLink />"));
    expect(row).toMatch(/<LearnLink href=\{nav\.learnHref\} \/>/);
    expect(row).not.toMatch(/VisualsLink/);
    // Outside the session branch: signed-out visitors see it too.
    expect(header.indexOf("<LearnLink")).toBeLessThan(header.indexOf("{sessionLoading ? ("));
  });

  it("the button goes to the exam's course, is marked active on /learn and counts the tap", () => {
    const b = body(header, "LearnLink");
    expect(b).toMatch(/pathname\.startsWith\("\/learn"\)/);
    expect(b).toMatch(/trackFunnel\("learn_link_click"/);
    expect(b).toMatch(/aria-current=\{active \? "page" : undefined\}/);
    expect(b).toMatch(/<span>Learn<\/span>/);
  });

  it("is no longer in the avatar menu (the header button replaces it)", () => {
    expect(menu).not.toMatch(/href=\{learnHref\}/);
    expect(menu).not.toMatch(/learnHref/);
    expect(header).not.toMatch(/learnHref=\{nav\.learnHref\}/);
  });

  it("is not in the footer", () => {
    const hrefs = footerLinks().flatMap((g) => g.links.map((l) => l.href));
    expect(hrefs.filter((h) => h === "/learn" || h.startsWith("/learn/"))).toEqual([]);
  });

  it("is not linked from a board chapter page", () => {
    expect(src("src/app/board/[examSlug]/[subjectRoute]/[chapterSlug]/page.tsx")).not.toMatch(/LearnChapterLink/);
  });

  it("V is told Learn is the header's button and Visuals is in the menu and footer", () => {
    const facts = src("src/lib/chat/facts.ts");
    expect(facts).not.toMatch(/Courses: \$\{courses\.join\("; "\)\}\. In the account menu\./);
    expect(facts).toMatch(/the header's Learn button/);
    expect(facts).toMatch(/["`]\/visuals:[^"`]*account menu[^"`]*footer/);
  });
});
