import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PAPER_OPEN_VIAS, paperOpenDedupeKey, paperOpenEvent, parsePaperOpenVia } from "@/lib/mocks/paperOpen";
import { buildFunnelEvent } from "@/lib/analytics/funnelEvents";

/**
 * `past_paper_open` (2026-12-02): a paper opened from an exam's past-papers
 * list, the baseline for the "at a glance" change that moves the list's
 * surroundings. Its scale is the page's own Vercel views.
 */
describe("parsePaperOpenVia", () => {
  it("accepts the three ways a paper is opened from the list", () => {
    expect(PAPER_OPEN_VIAS).toEqual(["read", "mock", "download"]);
    for (const v of PAPER_OPEN_VIAS) expect(parsePaperOpenVia(v)).toBe(v);
  });

  it("rejects anything else, so a stray attribute never sends a made-up value", () => {
    expect(parsePaperOpenVia(null)).toBeNull();
    expect(parsePaperOpenVia(undefined)).toBeNull();
    expect(parsePaperOpenVia("")).toBeNull();
    expect(parsePaperOpenVia("Read")).toBeNull();
    expect(parsePaperOpenVia("buy")).toBeNull();
  });
});

describe("paperOpenEvent", () => {
  it("sends the exam and the way, nothing that names a paper or a person", () => {
    expect(paperOpenEvent("mht-cet", "read")).toEqual({ exam: "mht-cet", via: "read" });
  });

  it("passes the funnel guard (two properties at most, nothing personal)", () => {
    const built = buildFunnelEvent("past_paper_open", paperOpenEvent("ssc-cgl-tier-2", "download"));
    expect(built.ok).toBe(true);
  });
});

describe("paperOpenDedupeKey", () => {
  it("counts each paper once per way per page view, so a double tap is one open", () => {
    expect(paperOpenDedupeKey("mht-cet-2026-19-may-s2-maths", "read")).toBe("mht-cet-2026-19-may-s2-maths:read");
    expect(paperOpenDedupeKey("a", "read")).not.toBe(paperOpenDedupeKey("a", "mock"));
    expect(paperOpenDedupeKey("a", "read")).not.toBe(paperOpenDedupeKey("b", "read"));
  });
});

/** A source scan: the build cannot tell whether a click on the list reaches the tracker. */
describe("the past-papers list marks every way to open a paper", () => {
  const page = readFileSync(join(process.cwd(), "src/app/mock/exam/[examSlug]/download/page.tsx"), "utf8");

  it("wraps the list in the tracker", () => {
    expect(page).toMatch(/<PastPaperOpenTracker exam=\{exam\.slug\}>/);
  });

  it("tags the title and Read online as read, the mock link as mock, the download box as download", () => {
    expect(page.match(/data-paper-open="read"/g)?.length).toBe(2);
    // The list's mock link, and the Next step card's newest paper (2026-12-25).
    expect(page.match(/data-paper-open="mock"/g)?.length).toBe(2);
    expect(page).toContain("data-paper-slug={first.slug}");
    expect(page.match(/data-paper-open="download"/g)?.length).toBe(1);
    expect(page.match(/data-paper-slug=\{m\.slug\}/g)?.length).toBe(4);
  });
});

describe("the tracker", () => {
  const src = readFileSync(join(process.cwd(), "src/app/mock/_components/PastPaperOpenTracker.tsx"), "utf8");

  it("is a client island that sends the event once per paper and way", () => {
    expect(src).toMatch(/^"use client";/);
    expect(src).toMatch(/trackFunnelOnce\(\s*"past_paper_open"/);
    expect(src).toMatch(/paperOpenDedupeKey\(/);
  });
});
