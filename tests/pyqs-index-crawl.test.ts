/**
 * The PYQs index (/questions) is the crawl hub for every chapter page
 * (2026-12-04): the exam picker and cards came first, but the full list,
 * exam by exam, must stay in the cached HTML, folded in a <details> (not
 * left out, and not rendered by a client island that a crawler may not run).
 *
 * Source scan: there is no DOM in this suite.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const src = readFileSync(join(process.cwd(), "src", "app", "questions", "page.tsx"), "utf8");

describe("the /questions crawl hub", () => {
  it("still links every chapter page from the server-rendered list", () => {
    expect(src).toMatch(/listChapterLandings\(\)/);
    expect(src).toMatch(/href=\{landingHref\(l\)\}/);
  });

  it("folds that list in a <details>, which keeps it in the HTML", () => {
    const details = src.indexOf("<details");
    expect(details).toBeGreaterThan(-1);
    expect(src.indexOf("href={landingHref(l)}", details)).toBeGreaterThan(details);
  });

  it("is a server page: the list is not inside a client component", () => {
    expect(src).not.toMatch(/^"use client"/m);
  });
});
