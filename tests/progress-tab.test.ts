/**
 * The Progress and Map tabs. From 2026-11-08 the map sat under Progress as
 * "Chapters" (a Papers · Chapters switch); since 2026-11-23 (owner) it is the
 * fourth tab, Map, and Progress is Papers (/performance) alone.
 *
 *  - /progress (the avatar menu's "Your progress", old links) always opens
 *    Papers: sending a student with no paper to the map would light up the
 *    Map tab instead of the one they tapped.
 *  - The map follows the exam focus, as Papers already does.
 *  - The outcome tiles left both pages on 2026-12-08 (their numbers were
 *    Review's and the Map's own legend).
 */
import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: () => {}, refresh: () => {}, push: () => {} }),
  usePathname: () => "/performance",
}));

import { ME_TABS } from "@/components/me/MeHeader";
import { mapExamFor } from "@/lib/me/progress";

describe("the tabs", () => {
  it("are Home · Review · Progress · Map, with Account in the avatar menu", () => {
    expect(ME_TABS.map((t) => t.label)).toEqual(["Home", "Review", "Progress", "Map"]);
    expect(ME_TABS.find((t) => t.key === "progress")?.href).toBe("/progress");
    expect(ME_TABS.find((t) => t.key === "map")?.href).toBe("/me/map");
  });

  it("each page lights up its own tab, with no Papers · Chapters switch left", () => {
    const perf = readFileSync(join(process.cwd(), "src/app/performance/page.tsx"), "utf8");
    const map = readFileSync(join(process.cwd(), "src/app/me/map/page.tsx"), "utf8");
    expect(perf).toContain('active="progress"');
    expect(map).toContain('active="map"');
    for (const page of [perf, map]) expect(page).not.toContain("ProgressSwitch");
  });

  it("the avatar menu links Your progress", () => {
    const menu = readFileSync(join(process.cwd(), "src/components/UserMenu.tsx"), "utf8");
    expect(menu).toContain('href="/progress"');
    expect(menu).toContain("Your progress");
    expect(menu).not.toContain("Your performance");
  });
});

describe("/progress: where the old Progress address opens", () => {
  it("always Papers, never the map (the map has its own tab)", () => {
    const page = readFileSync(join(process.cwd(), "src/app/progress/page.tsx"), "utf8");
    expect(page).toMatch(/redirect\("\/performance"\)/);
    expect(page).not.toContain("/me/map");
  });
});

describe("mapExamFor: the map follows the exam focus", () => {
  it("a link that names an exam wins, with the exam row", () => {
    expect(mapExamFor({ laneExams: ["NDA", "CDS"], focusExamName: "CDS", urlExam: "NDA" })).toEqual({ exam: "NDA", showExamRow: true });
  });
  it("the focus exam opens, and the header's chips stand in for the exam row", () => {
    expect(mapExamFor({ laneExams: ["NDA", "CDS"], focusExamName: "CDS", urlExam: undefined })).toEqual({ exam: "CDS", showExamRow: false });
  });
  it("no focus, or a focus with nothing answered: the map's own default, with the row", () => {
    expect(mapExamFor({ laneExams: ["NDA"], focusExamName: null, urlExam: undefined })).toEqual({ exam: undefined, showExamRow: true });
    expect(mapExamFor({ laneExams: ["NDA"], focusExamName: "CDS", urlExam: undefined })).toEqual({ exam: undefined, showExamRow: true });
  });
});

describe("the international site's map", () => {
  it("keeps its own header there: intl has no Home, Review or Papers to tab to", () => {
    const page = readFileSync(join(process.cwd(), "src/app/me/map/page.tsx"), "utf8");
    expect(page).toMatch(/intl \? Promise\.resolve\(null\) : getExamIdMap\(\)/);
    expect(page).toContain("Your map");
  });
});
