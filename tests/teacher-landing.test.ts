/**
 * The teacher site's www landing page, /question-paper-generator
 * (TEACHER_SITE_SPEC.md Phase 4). One switch, TEACHER_SITE_LIVE, holds back
 * everything that would send a visitor to the teacher host before it resolves:
 * the banners keep pointing at /browse, and the page stays out of the sitemap,
 * llms.txt and V's facts, and is not indexed. Flipped in the launch push.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  TEACHER_LANDING_FAQ,
  TEACHER_LANDING_PATH,
  forTeachersLink,
  teacherLandingHubs,
  teacherLandingNavFacts,
  teacherLandingSitemap,
  teacherHostRobots,
  teacherHostSitemapXml,
  teacherIndexing,
  teacherPlanLine,
  TEACHER_SITE_LIVE,
} from "@/lib/teacher/landing";
import { buildLlmsTxt } from "@/lib/seo/llmsTxt";
import type { Plan } from "@/lib/billing/plans";

const PLAN: Plan = {
  id: "p1",
  label: "Teacher Plan",
  blurb: "",
  perks: [],
  urlKey: "teacher-pass-1y",
  amountPaise: 199900,
  currency: "INR",
  site: "pyqvault",
  durationDays: 365,
  scope: "teacher",
  active: true,
  sortOrder: 1,
  countries: null,
  endsOn: null,
  paymentProvider: "razorpay",
  paddleProductId: null,
};

describe("the launch switch", () => {
  it("keeps the banners on their old link until the site is live", () => {
    expect(forTeachersLink({ href: "/browse", label: "Open the question bank" }, false)).toEqual({
      href: "/browse",
      label: "Open the question bank",
    });
  });

  it("sends the banners to the landing page once live", () => {
    expect(forTeachersLink({ href: "/browse", label: "Open the question bank" }, true)).toEqual({
      href: TEACHER_LANDING_PATH,
      label: "Make a question paper",
    });
  });

  it("names the page to V only once live", () => {
    expect(teacherLandingNavFacts(false)).toEqual([]);
    const [line] = teacherLandingNavFacts(true);
    expect(line).toMatch(/^\/question-paper-generator: /);
    expect(line).toMatch(/createquestionpaper\.pyqvault\.com/);
  });

  it("lists the page in llms.txt only once live", () => {
    const base = { exams: [], totalPublicQuestions: 1 };
    expect(buildLlmsTxt({ ...base, teacherSiteLive: false })).not.toContain(TEACHER_LANDING_PATH);
    expect(buildLlmsTxt({ ...base, teacherSiteLive: true })).toContain(
      `](https://www.pyqvault.com${TEACHER_LANDING_PATH}):`
    );
    expect(teacherLandingHubs(false)).toEqual([]);
  });

  it("puts the page in the sitemap only once live", () => {
    const d = new Date("2026-12-05T00:00:00Z");
    expect(teacherLandingSitemap(d, false)).toEqual([]);
    expect(teacherLandingSitemap(d, true)).toEqual([
      expect.objectContaining({ url: `https://www.pyqvault.com${TEACHER_LANDING_PATH}`, lastModified: d }),
    ]);
  });

  it("is used by both banners (homepage and /nda)", () => {
    for (const f of ["src/components/home/HomeLanding.tsx", "src/app/nda/page.tsx"]) {
      expect(readFileSync(join(process.cwd(), f), "utf8"), f).toMatch(/forTeachersLink\(/);
    }
  });
});

describe("teacherPlanLine", () => {
  it("says the price and length when the plan is on sale", () => {
    expect(teacherPlanLine(PLAN)).toBe("₹1,999 for a year");
  });

  it("says nothing while the plan is off", () => {
    expect(teacherPlanLine(null)).toBeNull();
  });
});

describe("the FAQ", () => {
  it("answers what a teacher asks first, with no em dashes", () => {
    const qs = TEACHER_LANDING_FAQ.map((f) => f.q).join("\n");
    expect(qs).toMatch(/free/i);
    expect(qs).toMatch(/AI/);
    expect(qs).toMatch(/edit/i);
    for (const f of TEACHER_LANDING_FAQ) {
      expect(`${f.q} ${f.a}`, f.q).not.toMatch(/—| – | -- /);
    }
  });

  it("names no price, so it can never disagree with the plan row", () => {
    for (const f of TEACHER_LANDING_FAQ) expect(f.a, f.q).not.toMatch(/₹|\brs\b|rupee/i);
  });
});

describe("the teacher host, once live", () => {
  it("is live (the launch push)", () => {
    expect(TEACHER_SITE_LIVE).toBe(true);
  });

  it("closes robots.txt to every crawler until then", () => {
    expect(teacherHostRobots(false)).toBe("User-agent: *\nDisallow: /\n");
  });

  it("opens the home and pricing pages once live, never the private pages or the filter space", () => {
    const r = teacherHostRobots(true);
    expect(r.startsWith("User-agent: *\nAllow: /\n")).toBe(true);
    const lines = r.split("\n");
    for (const p of ["/api/", "/account", "/papers", "/settings", "/welcome", "/browse?"]) {
      expect(lines).toContain(`Disallow: ${p}`);
    }
    expect(lines).not.toContain("Disallow: /");
    expect(r).toContain("Sitemap: https://createquestionpaper.pyqvault.com/sitemap.xml");
  });

  it("lists the home alone until live, then the home and pricing", () => {
    expect(teacherHostSitemapXml(false).match(/<loc>/g)).toHaveLength(1);
    const live = teacherHostSitemapXml(true);
    expect(live).toContain("<loc>https://createquestionpaper.pyqvault.com/</loc>");
    expect(live).toContain("<loc>https://createquestionpaper.pyqvault.com/pricing</loc>");
  });

  it("indexes the home and pricing pages once live, and nothing before", () => {
    expect(teacherIndexing(false)).toEqual({ robots: { index: false, follow: false } });
    expect(teacherIndexing(true)).toEqual({});
  });

  it("is used by the home and pricing pages, and by robots.txt and the sitemap", () => {
    const has = (f: string, re: RegExp) => expect(readFileSync(join(process.cwd(), f), "utf8"), f).toMatch(re);
    has("src/app/teacher/page.tsx", /teacherIndexing\(/);
    has("src/app/teacher/pricing/page.tsx", /teacherIndexing\(/);
    has("src/app/teacher/robots.txt/route.ts", /teacherHostRobots\(/);
    has("src/app/teacher/sitemap.xml/route.ts", /teacherHostSitemapXml\(/);
  });
});
