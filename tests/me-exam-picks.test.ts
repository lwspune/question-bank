import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { examPicks } from "@/lib/me/examPicks";
import { performanceFocus, resolveFocus } from "@/lib/me/focus";
import MeHeader from "@/components/me/MeHeader";
import type { MeHeaderData } from "@/lib/me/header";

/**
 * One exam row on Map and Progress (owner, 2027-01-02). Both pages draw one
 * exam at a time, so "All" meant nothing there and a second exam row sat under
 * the Focus chips. The header's row is now the only one: no All, the exam on
 * screen lit.
 */
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: () => {}, refresh: () => {}, push: () => {} }),
  usePathname: () => "/me/map",
}));

const options = [
  { slug: "nda", examName: "NDA", label: "NDA" },
  { slug: "mh-hsc-12", examName: "Maharashtra HSC Class 12", label: "MH HSC 12" },
  { slug: "mht-cet", examName: "MHT-CET", label: "MHT-CET" },
];

describe("examPicks", () => {
  it("Focus All: each exam is a link that changes this page alone, the one on screen lit", () => {
    const p = examPicks({ options, focus: null, shownExam: "NDA", extraExams: [], path: "/me/map" });
    expect(p.map((c) => c.label)).toEqual(["NDA", "MH HSC 12", "MHT-CET"]);
    expect(p.map((c) => c.on)).toEqual([true, false, false]);
    expect(p[1]).toMatchObject({ href: "/me/map?exam=Maharashtra%20HSC%20Class%2012", saves: null });
  });

  it("one exam in Focus: another exam's chip saves the focus, its own goes back to it", () => {
    const p = examPicks({ options, focus: "nda", shownExam: "MHT-CET", extraExams: [], path: "/me/map" });
    expect(p[2]).toMatchObject({ on: true, saves: "mht-cet", href: null });
    expect(p[1]).toMatchObject({ on: false, saves: "mh-hsc-12", href: null });
    // Already the saved focus: saving again would do nothing, so it is a link.
    expect(p[0]).toMatchObject({ on: false, saves: null, href: "/me/map" });
  });

  it("an exam outside Focus that is on screen or has papers gets one chip, never saved as the focus", () => {
    const p = examPicks({ options, focus: "nda", shownExam: "CDS", extraExams: ["CDS", "NDA", "AFCAT"], path: "/performance" });
    expect(p.slice(3).map((c) => c.exam)).toEqual(["CDS", "AFCAT"]);
    expect(p[3]).toMatchObject({ on: true, saves: null, href: "/performance?exam=CDS" });
  });

  it("nothing on screen yet: nothing lit", () => {
    const p = examPicks({ options, focus: null, shownExam: null, extraExams: [], path: "/me/map" });
    expect(p.some((c) => c.on)).toBe(false);
  });
});

describe("the header's row", () => {
  const data = (saved: string): MeHeaderData => ({
    greeting: "Good evening",
    name: null,
    focus: resolveFocus({ targets: ["nda", "mht-cet"], saved, recent: null }),
    examLinks: [
      { slug: "nda", label: "NDA", href: "/x" },
      { slug: "mht-cet", label: "MHT-CET", href: "/y" },
    ],
    suggestedExam: null,
  });
  const render = (saved: string) =>
    renderToStaticMarkup(
      createElement(MeHeader, {
        data: data(saved),
        active: "map",
        readOnly: false,
        examPage: { path: "/me/map", shownExam: "NDA" },
      })
    );

  it("on a one-exam page says Exam, drops All and marks the exam on screen", () => {
    const out = render("all");
    expect(out).toContain(">Exam<");
    expect(out).not.toContain(">Focus<");
    expect(out).not.toContain(">All<");
    expect(out).toMatch(/<a[^>]*aria-current="true"[^>]*>NDA<\/a>/);
    expect(out).toMatch(/<a[^>]*href="\/me\/map\?exam=MHT-CET"[^>]*>MHT-CET<\/a>/);
  });

  it("with one exam in Focus the other exams are buttons that save it", () => {
    expect(render("nda")).toMatch(/<button[^>]*>MHT-CET<\/button>/);
  });
});

describe("performanceFocus: a tapped Focus exam with no marked paper", () => {
  it("says so instead of showing another exam", () => {
    expect(
      performanceFocus({ satExams: ["NDA"], filterExamName: null, urlExam: "MHT-CET", focusExams: ["NDA", "MHT-CET"] })
    ).toEqual({ exam: undefined, showExamRow: false, noPaperFor: "MHT-CET" });
  });
  it("a link to an exam outside Focus is left to the page, as before", () => {
    expect(
      performanceFocus({ satExams: ["NDA"], filterExamName: null, urlExam: "CDS", focusExams: ["NDA", "MHT-CET"] })
    ).toEqual({ exam: "CDS", showExamRow: true, noPaperFor: null });
  });
});

describe("the pages", () => {
  const src = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
  it("hide their own exam row when the header carries the exams", () => {
    expect(src("src/app/me/map/page.tsx")).toContain("!header?.focus.switchable && mf.showExamRow");
    expect(src("src/app/performance/page.tsx")).toContain("showExamRow={pf.showExamRow && !header.focus.switchable}");
  });
  it("tell the header which exam is on screen", () => {
    for (const p of ["src/app/me/map/page.tsx", "src/app/performance/page.tsx"]) expect(src(p)).toContain("examPage={{");
  });
  it("Progress no longer sends a student to an All chip that is not there", () => {
    expect(src("src/app/performance/page.tsx")).not.toContain("Tap All above");
  });
});
