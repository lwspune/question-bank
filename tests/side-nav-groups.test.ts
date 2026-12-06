/**
 * The shared side menu's grouping (2026-11-04): items that carry a group are
 * shown under its heading; items without one stay as they were, so every guide
 * page that passes plain items renders exactly as before. Pure.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { familyRuns, headingRuns, sideNavSegments } from "@/lib/nav/sideNavGroups";

describe("sideNavSegments", () => {
  it("leaves a plain list as one ungrouped run", () => {
    const items = [{ href: "/a", label: "A" }, { href: "/b", label: "B" }];
    expect(sideNavSegments(items)).toEqual([{ group: null, items }]);
  });

  it("starts a new run each time the group changes, ungrouped items included", () => {
    const top = { href: "/h", label: "All" };
    const g1 = { label: "CBSE Class 12", href: "/h/exam/cbse-12" };
    const a = { href: "/h/a", label: "Maths", group: g1 };
    const b = { href: "/h/b", label: "Physics", group: g1 };
    const c = { href: "/h/c", label: "Maths", group: { label: "NDA" } };
    expect(sideNavSegments([top, a, b, c])).toEqual([
      { group: null, items: [top] },
      { group: g1, items: [a, b] },
      { group: { label: "NDA" }, items: [c] },
    ]);
  });

  it("is empty for no items", () => {
    expect(sideNavSegments([])).toEqual([]);
  });
});

// Owner, 2026-12-06: inside a stage, an exam family (MPSC's nine, SSC's four)
// folds into one row. A run of one is not a family: the student's own exam
// may have taken its siblings up to "Your exams".
describe("familyRuns", () => {
  const mpsc = { key: "MPSC", label: "MPSC" };
  const a = { href: "/a", label: "CDS" };
  const m1 = { href: "/m1", label: "MPSC Group B & C", family: mpsc };
  const m2 = { href: "/m2", label: "MPSC STI Mains", family: mpsc };
  const b = { href: "/b", label: "UPSC CSE" };

  it("groups consecutive members of one family; other items stay single", () => {
    expect(familyRuns([a, m1, m2, b])).toEqual([
      { family: null, items: [a] },
      { family: mpsc, items: [m1, m2] },
      { family: null, items: [b] },
    ]);
  });

  it("a family left with one member is a plain item", () => {
    expect(familyRuns([a, m2, b])).toEqual([
      { family: null, items: [a] },
      { family: null, items: [m2] },
      { family: null, items: [b] },
    ]);
  });

  it("is empty for no items", () => {
    expect(familyRuns([])).toEqual([]);
  });
});

// Owner, 2026-12-06 (second): inside a stage, small headings by what the exam
// is for. A heading is a label, not a fold: no extra tap.
describe("headingRuns", () => {
  const sci = { key: "senior-science", label: "Engineering & medical" };
  const def = { key: "senior-defence", label: "Defence" };
  const j = { href: "/j", label: "JEE Mains", heading: sci };
  const n = { href: "/n", label: "NEET", heading: sci };
  const d = { href: "/d", label: "NDA", heading: def };
  const plain = { href: "/p", label: "Plain" };

  it("groups consecutive items under one heading; items with none stay apart", () => {
    expect(headingRuns([j, n, d, plain])).toEqual([
      { heading: sci, items: [j, n] },
      { heading: def, items: [d] },
      { heading: null, items: [plain] },
    ]);
  });

  it("is empty for no items", () => {
    expect(headingRuns([])).toEqual([]);
  });
});

describe("the side menu draws a family as one folding row inside a stage", () => {
  // A source scan: this repo renders no components in tests.
  const src = readFileSync(join(process.cwd(), "src", "app", "guide", "_components", "GuideSideNav.tsx"), "utf8");
  it("splits a folding stage's exams with familyRuns", () => {
    expect(src).toMatch(/import \{[^}]*familyRuns[^}]*\} from "@\/lib\/nav\/sideNavGroups"/);
    expect(src).toContain("familyRuns(rows)");
  });
  it("splits a folding stage into its goal headings first, each a plain label", () => {
    expect(src).toContain("headingRuns(seg.items)");
    const at = src.indexOf("headingRuns(seg.items)");
    expect(src.indexOf("familyRows(hr.items)", at)).toBeGreaterThan(at);
    expect(src).toMatch(/aria-labelledby=\{/);
  });
  it("a family is a <details>, so its links stay in the HTML", () => {
    const at = src.indexOf("familyRuns(rows)");
    expect(src.indexOf("<details", at)).toBeGreaterThan(at);
  });
});
