/**
 * Two page-level SEO rules from the 2026-11-29 core-update audit, checked in
 * the page source (the pages read the database, so their metadata cannot be
 * built here; tests/notes-print-route.test.ts does the same).
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { canonicalFor } from "@/lib/sites/intl";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("Learn lesson pages", () => {
  // One slide at a time means ~40 words for a crawler, and 1,418 of them.
  // noindex keeps them out of Google's quality sums; follow keeps the links
  // to the course and chapter pages counting.
  it("are noindex but followed", () => {
    const src = read("src/app/learn/lesson/[chapter]/[concept]/page.tsx");
    expect(src).toMatch(/robots: \{ index: false, follow: true \}/);
  });
});

describe("homework canonicals", () => {
  function pages(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) return pages(p);
      return name === "page.tsx" ? [p] : [];
    });
  }

  // A relative canonical resolves against the root layout's www metadataBase,
  // so intl's /homework/imat-* pages named the www copy as the real one.
  it("pass every canonical through canonicalFor", () => {
    const offenders = pages(join(process.cwd(), "src/app/homework")).filter((p) => {
      const src = readFileSync(p, "utf8");
      return /canonical:/.test(src) && !/canonical: canonicalFor\(/.test(src);
    });
    expect(offenders).toEqual([]);
  });

  it("puts an international exam's homework on intl and the rest on www", () => {
    expect(canonicalFor("/homework/imat-biology")).toBe("https://intl.pyqvault.com/homework/imat-biology");
    expect(canonicalFor("/homework/exam/imat")).toBe("https://intl.pyqvault.com/homework/exam/imat");
    expect(canonicalFor("/homework/nda-maths")).toBe("/homework/nda-maths");
    expect(canonicalFor("/homework")).toBe("/homework");
  });
});
