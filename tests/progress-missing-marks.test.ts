/**
 * Progress tab after the four-tab cleanup (owner, 2026-12-08). Progress is
 * "how my papers went", so its missing-marks list and its hero speak only of
 * chapters the student was TESTED on in a paper. An untested chapter projects
 * 0 and carries its whole weight as "gap", which is how a student with 9
 * answers saw "0 of 20" and a list of chapters marked "not tested yet". Those
 * chapters are the Map's job; Progress says how many there are and links on.
 */
import { describe, it, expect, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PerformanceBody from "@/components/performance/PerformanceBody";
import { buildPerformance, type PerfInput, type Projection, type ProjectionRow } from "@/lib/performance/compute";
import { buildLaneNav } from "@/lib/performance/laneNav";
import type { PerfAttempt, PerfFact } from "@/lib/performance/types";
import { heroGap, marksPhrase, projectionCoverage, projectionReady, testedView, PROJECTION_MIN_COVERAGE } from "@/lib/performance/projectionView";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: () => {}, refresh: () => {}, push: () => {} }),
  usePathname: () => "/performance",
  useSearchParams: () => new URLSearchParams(),
}));

const r = (chapter: string, gap: number, tested: boolean): ProjectionRow => ({
  chapter,
  marksAtStake: 10,
  projected: 10 - gap,
  gap,
  accuracy: tested ? 50 : null,
  wrongRate: tested ? 0.5 : null,
  judged: tested ? 4 : 0,
  reached: tested ? 4 : 0,
  thin: !tested,
  tested,
});
const P: Projection = {
  total: 12,
  ceiling: 40,
  rows: [r("Untested A", 10, false), r("Conics", 4, true), r("Untested B", 10, false), r("Vectors", 2, true)],
  subtopicRows: [
    { ...r("Untested A", 10, false), subtopic: "a1" },
    { ...r("Conics", 4, true), subtopic: "Parabola" },
  ],
};

describe("testedView", () => {
  it("keeps only tested rows, at both grains, and counts the chapters left out", () => {
    const v = testedView(P);
    expect(v.projection.rows.map((x) => x.chapter)).toEqual(["Conics", "Vectors"]);
    expect(v.projection.subtopicRows.map((x) => x.subtopic)).toEqual(["Parabola"]);
    expect(v.untested).toBe(2);
    expect(v.projection.total).toBe(12);
  });
});

describe("heroGap", () => {
  it("names the biggest gain among TESTED chapters, never an untested one", () => {
    expect(heroGap(P)?.chapter).toBe("Conics");
  });
  it("is null when no tested chapter has a whole mark to gain", () => {
    expect(heroGap({ ...P, rows: [r("Untested A", 10, false), r("Conics", 0.4, true)] })).toBeNull();
  });
});

describe("projectionCoverage: how much of the paper the projection rests on", () => {
  it("is the tested chapters' share of the marks", () => {
    // Conics and Vectors tested, 10 marks each, of 40.
    expect(projectionCoverage(P)).toBe(0.5);
  });
  it("is 0 for an empty paper", () => {
    expect(projectionCoverage({ ...P, ceiling: 0, rows: [] })).toBe(0);
  });
  it("is ready at a quarter of the marks (owner, 2026-12-08)", () => {
    expect(PROJECTION_MIN_COVERAGE).toBe(0.25);
    expect(projectionReady(P)).toBe(true);
    const low = { ...P, ceiling: 50, rows: [r("A", 10, false), r("B", 10, false), r("C", 10, false), r("D", 10, true)] };
    expect(projectionReady(low)).toBe(false);
    expect(projectionReady(null)).toBe(false);
  });
});

describe("marksPhrase", () => {
  it("says 1 mark, never '1 marks'", () => {
    expect(marksPhrase(1.2)).toBe("1 mark");
    expect(marksPhrase(4.6)).toBe("5 marks");
  });
});

// ── markup ──────────────────────────────────────────────────────────────────

const NOW = new Date("2026-11-08T12:00:00Z");
const daysAgo = (n: number) => new Date(NOW.getTime() - n * 86_400_000).toISOString();
function attempt(id: string, ago: number, score: number): PerfAttempt {
  return {
    attemptId: id, mockSlug: `nda-maths-${id}`, mockTitle: `NDA Mathematics ${id}`, examName: "NDA", paperCode: "maths",
    pyqYear: 2025, source: "pyq", scope: "full", sections: [{ key: "maths", label: "Mathematics", count: 4 }],
    totalQuestions: 4, totalMarks: 10, durationSecs: 9000, status: "submitted", startedAt: daysAgo(ago),
    submittedAt: daysAgo(ago), score, maxScore: 10,
  };
}
function fact(a: string, p: number, rr: PerfFact["r"]): PerfFact {
  return { a, p, q: `${a}-q${p}`, s: 0, c: 0, t: 0, d: "MODERATE", f: "mcq", k: "A", kn: null, r: rr, rn: null, g: false, m: 2.5, nm: -0.83, ts: 30, rc: true };
}
function render(viewer: "self" | { kind: "staff" } = "self", untestedQ = 10): string {
  const input: PerfInput = {
    userId: "u1",
    attempts: [attempt("A1", 10, 2.5), attempt("A2", 2, 10)],
    facts: [
      fact("A1", 1, "A"), fact("A1", 2, "B"), fact("A1", 3, "B"), fact("A1", 4, "B"),
      fact("A2", 1, "A"), fact("A2", 2, "A"), fact("A2", 3, "A"), fact("A2", 4, "B"),
    ],
    dims: { subjects: ["Mathematics"], chapters: ["Conics"], subtopics: ["Parabola"] },
    weightage: [
      { exam: "NDA", subject: "Mathematics", chapter: "Conics", subtopic: "Parabola", q: 40 },
      { exam: "NDA", subject: "Mathematics", chapter: "Vectors Never Sat", subtopic: "Dot product", q: untestedQ },
    ],
  };
  const perf = buildPerformance(input, NOW);
  const nav = buildLaneNav(perf.lanes, perf.summary.latest?.exam ?? null, {});
  return renderToStaticMarkup(
    createElement(PerformanceBody, { perf, nav, basePath: "/performance", viewer: viewer as "self" })
  ).replace(/<!-- -->/g, "");
}

describe("Progress markup", () => {
  it("lists no untested chapter under the missing marks, and says how many there are", () => {
    const html = render();
    const section = html.slice(html.indexOf("missing marks are"), html.indexOf("used the clock"));
    expect(section).not.toContain("Vectors Never Sat");
    expect(section).not.toContain("not tested yet");
    expect(section).toContain("1 chapter not in your papers yet");
    expect(section).toContain('href="/me/map?exam=NDA&amp;subject=Mathematics"');
  });

  it("shows the projected score once tested chapters carry a quarter of the marks", () => {
    const band = render().slice(0, render().indexOf("</section>"));
    expect(band).toContain("Projected score");
    expect(band).not.toContain("projected score shows once");
  });

  it("shows answers right below that, and says when the projection comes", () => {
    const html = render("self", 400);
    const band = html.slice(0, html.indexOf("</section>"));
    expect(band).toContain("Answers right");
    expect(band).not.toContain("Projected score");
    expect(band).toContain("Your projected score shows once your papers cover chapters worth a quarter of the marks.");
    // The list of tested chapters still shows below.
    expect(html).toContain("missing marks are");
  });

  it("has no Where to start for the student: the Map and Fix next carry it", () => {
    expect(render()).not.toContain("Where to start");
  });
});

describe("the projected-score trial follows the same rule", () => {
  it("offers the trial or the lock card only on a lane whose projection is ready", async () => {
    const { readFileSync } = await import("node:fs");
    const page = readFileSync("src/app/performance/page.tsx", "utf8");
    expect(page).toMatch(/hadProjection = locked\s*\?\s*built\.lanes\.some\(\s*\(l\) =>[^;]*projectionReady\(l\.projection\)/);
  });
});
