/**
 * The /mock catalogue's TYPE axis — past papers vs practice mocks vs sectional
 * tests. Pure; no DB.
 *
 * These rules decide what a student sees on the exam page, and two of them are
 * load-bearing in a way a rendering test could not catch:
 *
 *  - a mock's TYPE comes from two independent columns (source, scope), so the
 *    mapping has to be asserted for all four combinations, not the two that
 *    exist today;
 *  - grouping keys differ per type (year / paper / section) because a practice
 *    mock HAS no year, and grouping it under one would print a sitting that
 *    never happened.
 */
import { describe, it, expect } from "vitest";
import {
  MOCK_TYPES,
  splitMockTypeCards,
  comingSoonLine,
  parseMockType,
  mockTypeOf,
  mocksOfType,
  buildMockTypeCards,
  groupMocksForType,
  mockTypeHref,
  mockKindNote,
  subjectFilterOptions,
  pickStoredSubject,
  type MockTypeSlug,
} from "@/lib/mocks/catalogue";
import type { MockListItem } from "@/lib/mocks/query";

/** A minimal published mock; every field the catalogue reads is overridable. */
function mock(over: Partial<MockListItem> & { slug: string }): MockListItem {
  return {
    id: `id-${over.slug}`,
    paperCode: "maths",
    pyqYear: 2024,
    pyqMonth: "Apr",
    title: `Title ${over.slug}`,
    durationSecs: 9000,
    marking: { correct: 2.5, wrong: -0.83 },
    sections: [{ key: "mathematics", label: "Mathematics", count: 120 }],
    totalQuestions: 120,
    totalMarks: 300,
    examName: "NDA",
    source: "pyq",
    scope: "full",
    ...over,
  };
}

describe("MOCK_TYPES + parseMockType", () => {
  it("declares exactly the three navigable types, in student order", () => {
    expect(MOCK_TYPES.map((t) => t.slug)).toEqual([
      "past-papers",
      "practice",
      "sectional",
    ]);
  });

  it("gives every type a label and a blurb (the picker renders both)", () => {
    for (const t of MOCK_TYPES) {
      expect(t.label.length).toBeGreaterThan(0);
      expect(t.blurb.length).toBeGreaterThan(0);
      expect(t.tagline.length).toBeGreaterThan(0);
    }
  });

  it("round-trips every declared slug", () => {
    for (const t of MOCK_TYPES) {
      expect(parseMockType(t.slug)?.slug).toBe(t.slug);
    }
  });

  it("returns null for an unknown slug rather than falling back to a type", () => {
    // A fallback would serve past papers at /mock/exam/nda/pratice — a typo'd
    // URL that renders content, so nobody ever finds out it was wrong.
    expect(parseMockType("pratice")).toBeNull();
    expect(parseMockType("")).toBeNull();
    expect(parseMockType("PAST-PAPERS")).toBeNull();
  });
});

describe("mockTypeOf — the two-axis mapping", () => {
  it("maps all four (source, scope) combinations", () => {
    expect(mockTypeOf({ source: "pyq", scope: "full" })).toBe("past-papers");
    expect(mockTypeOf({ source: "practice", scope: "full" })).toBe("practice");
    // SCOPE WINS. A sectional test is a sectional test whichever bank its
    // questions came from — that is the axis a student navigates by, because
    // it is the one that decides how long they need to sit down for.
    expect(mockTypeOf({ source: "pyq", scope: "sectional" })).toBe("sectional");
    expect(mockTypeOf({ source: "practice", scope: "sectional" })).toBe("sectional");
  });
});

describe("mocksOfType", () => {
  const all = [
    mock({ slug: "a" }),
    mock({ slug: "b", source: "practice", pyqYear: null }),
    mock({ slug: "c", scope: "sectional", pyqYear: null }),
    mock({ slug: "d", source: "practice", scope: "sectional", pyqYear: null }),
  ];

  it("partitions the corpus with no row lost and none double-counted", () => {
    const counts = MOCK_TYPES.map((t) => mocksOfType(all, t.slug).length);
    expect(counts).toEqual([1, 1, 2]);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(all.length);
  });
});

describe("buildMockTypeCards", () => {
  it("returns one card per type, in MOCK_TYPES order, even when empty", () => {
    const cards = buildMockTypeCards([]);
    expect(cards.map((c) => c.slug)).toEqual(MOCK_TYPES.map((t) => t.slug));
    expect(cards.every((c) => c.count === 0)).toBe(true);
  });

  it("counts each type and its distinct papers", () => {
    const cards = buildMockTypeCards([
      mock({ slug: "p1", paperCode: "maths" }),
      mock({ slug: "p2", paperCode: "gat" }),
      mock({ slug: "x1", paperCode: "maths", source: "practice", pyqYear: null }),
      mock({ slug: "x2", paperCode: "gat", source: "practice", pyqYear: null }),
      mock({ slug: "x3", paperCode: "gat", source: "practice", pyqYear: null }),
    ]);
    const by = Object.fromEntries(cards.map((c) => [c.slug, c]));
    expect(by["past-papers"].count).toBe(2);
    expect(by["past-papers"].paperCount).toBe(2);
    expect(by["practice"].count).toBe(3);
    expect(by["practice"].paperCount).toBe(2);
    expect(by["sectional"].count).toBe(0);
  });

  it("derives a year span for past papers only", () => {
    const cards = buildMockTypeCards([
      mock({ slug: "p1", pyqYear: 2017 }),
      mock({ slug: "p2", pyqYear: 2026 }),
      mock({ slug: "x1", source: "practice", pyqYear: null }),
    ]);
    const by = Object.fromEntries(cards.map((c) => [c.slug, c]));
    expect(by["past-papers"].firstYear).toBe(2017);
    expect(by["past-papers"].lastYear).toBe(2026);
    // No sitting ⇒ no span. 0 is the "nothing to show" signal the picker
    // already uses; it must never read a year off a paper that has none.
    expect(by["practice"].firstYear).toBe(0);
    expect(by["practice"].lastYear).toBe(0);
  });

  it("ignores a stray year on a non-past-paper rather than folding it into a span", () => {
    // The DB permits a year on a practice row (only a FULL PAST PAPER is
    // required to have one). If one is ever set, it must not silently widen a
    // span that claims to describe real sittings.
    const cards = buildMockTypeCards([
      mock({ slug: "p1", pyqYear: 2024 }),
      mock({ slug: "x1", source: "practice", pyqYear: 1999 }),
    ]);
    const by = Object.fromEntries(cards.map((c) => [c.slug, c]));
    expect(by["past-papers"].firstYear).toBe(2024);
    expect(by["past-papers"].lastYear).toBe(2024);
  });
});

describe("groupMocksForType — past papers", () => {
  it("groups by year, newest first", () => {
    const groups = groupMocksForType("past-papers", [
      mock({ slug: "a", pyqYear: 2024 }),
      mock({ slug: "b", pyqYear: 2026 }),
      mock({ slug: "c", pyqYear: 2024 }),
    ]);
    expect(groups.map((g) => g.label)).toEqual(["2026", "2024"]);
    expect(groups[1].items.map((m) => m.slug)).toEqual(["a", "c"]);
  });

  it("puts the later sitting of a year first when the month is known", () => {
    // NDA sits twice a year (Apr, Sep). The exam mocks page shows the newest
    // five and offers "the newest paper you have not sat", so 2026 (II) must
    // come before 2026 (I). Rows without a month keep their order.
    const groups = groupMocksForType("past-papers", [
      mock({ slug: "i-maths", pyqYear: 2026, pyqMonth: "Apr" }),
      mock({ slug: "i-gat", pyqYear: 2026, pyqMonth: "Apr" }),
      mock({ slug: "ii-maths", pyqYear: 2026, pyqMonth: "Sep" }),
      mock({ slug: "ii-gat", pyqYear: 2026, pyqMonth: "Sep" }),
    ]);
    expect(groups[0].items.map((m) => m.slug)).toEqual(["ii-maths", "ii-gat", "i-maths", "i-gat"]);
  });

  it("surfaces an undated past paper instead of hiding it", () => {
    // A DB CHECK makes this impossible, so if one ever appears it is a defect
    // and the catalogue's job is to make it visible — not to drop the row, and
    // not to file it under a year it does not have.
    const groups = groupMocksForType("past-papers", [
      mock({ slug: "a", pyqYear: 2026 }),
      mock({ slug: "bad", pyqYear: null }),
    ]);
    expect(groups.map((g) => g.label)).toEqual(["2026", "Undated"]);
    expect(groups[1].items.map((m) => m.slug)).toEqual(["bad"]);
  });
});

describe("groupMocksForType — practice", () => {
  const practice = (slug: string, paperCode: string) =>
    mock({ slug, paperCode, source: "practice", pyqYear: null });

  it("groups by paper and labels the group from the blueprint", () => {
    const groups = groupMocksForType("practice", [
      practice("nda-practice-gat-1", "gat"),
      practice("nda-practice-maths-1", "maths"),
    ]);
    // Paper I before Paper II — the printed order, not the paper CODE's
    // alphabetical order, which would put "gat" first.
    expect(groups.map((g) => g.label)).toEqual([
      "Paper I — Mathematics",
      "Paper II — General Ability Test",
    ]);
  });

  it("falls back to the raw paper code when no blueprint is registered", () => {
    const groups = groupMocksForType("practice", [
      mock({ slug: "z", paperCode: "custom", source: "practice", pyqYear: null }),
    ]);
    expect(groups).toHaveLength(1);
    expect(groups[0].label).toBe("custom");
  });

  it("orders within a group by slug NUMERICALLY, so Mock 10 follows Mock 9", () => {
    // An undated paper has no sitting to order by. Slug order is stable across
    // rebuilds (updated_at is not — a re-run of the builder would reshuffle the
    // list under a student), and a numeric compare means the build script does
    // not have to remember to zero-pad.
    const groups = groupMocksForType("practice", [
      practice("nda-practice-maths-10", "maths"),
      practice("nda-practice-maths-2", "maths"),
      practice("nda-practice-maths-1", "maths"),
    ]);
    expect(groups[0].items.map((m) => m.slug)).toEqual([
      "nda-practice-maths-1",
      "nda-practice-maths-2",
      "nda-practice-maths-10",
    ]);
  });
});

describe("groupMocksForType — sectional", () => {
  const sectional = (slug: string, label: string) =>
    mock({
      slug,
      scope: "sectional",
      pyqYear: null,
      sections: [{ key: "k", label, count: 25 }],
    });

  it("groups by the test's own section label, alphabetically", () => {
    const groups = groupMocksForType("sectional", [
      sectional("s2", "Mathematics"),
      sectional("s1", "English"),
    ]);
    expect(groups.map((g) => g.label)).toEqual(["English", "Mathematics"]);
  });

  it("does not drop a test that carries no sections", () => {
    const groups = groupMocksForType("sectional", [
      mock({ slug: "s0", scope: "sectional", pyqYear: null, sections: [] }),
    ]);
    expect(groups.flatMap((g) => g.items.map((m) => m.slug))).toEqual(["s0"]);
  });
});

describe("subjectFilterOptions — the subject buttons on the sectional list", () => {
  const sectional = (slug: string, label: string) =>
    mock({
      slug,
      scope: "sectional",
      pyqYear: null,
      sections: [{ key: "k", label, count: 25 }],
    });

  it("one option per subject group, in the list's own A to Z order, with its test count", () => {
    const groups = groupMocksForType("sectional", [
      sectional("p1", "Physics"),
      sectional("m1", "Mathematics"),
      sectional("p2", "Physics"),
      sectional("c1", "Chemistry"),
    ]);
    expect(subjectFilterOptions(groups)).toEqual([
      { key: "Chemistry", label: "Chemistry", count: 1 },
      { key: "Mathematics", label: "Mathematics", count: 1 },
      { key: "Physics", label: "Physics", count: 2 },
    ]);
  });

  it("offers no filter when there is only one subject, since it would filter nothing", () => {
    const groups = groupMocksForType("sectional", [
      sectional("m1", "Mathematics"),
      sectional("m2", "Mathematics"),
    ]);
    expect(subjectFilterOptions(groups)).toEqual([]);
  });

  it("offers no filter on an empty list", () => {
    expect(subjectFilterOptions([])).toEqual([]);
  });
});

describe("pickStoredSubject — restoring the remembered choice", () => {
  const options = [
    { key: "Chemistry", label: "Chemistry", count: 3 },
    { key: "Physics", label: "Physics", count: 5 },
  ];

  it("restores a subject that is still on the list", () => {
    expect(pickStoredSubject("Physics", options)).toBe("Physics");
  });

  it("starts on the first subject when nothing was stored", () => {
    expect(pickStoredSubject(null, options)).toBe("Chemistry");
  });

  it("falls back to the first subject when the stored one is gone, never to an empty list", () => {
    expect(pickStoredSubject("Biology", options)).toBe("Chemistry");
  });

  it("returns null when there are no options to pick from", () => {
    expect(pickStoredSubject("Physics", [])).toBeNull();
  });
});

describe("groupMocksForType — shared invariants", () => {
  const corpus: MockListItem[] = [
    mock({ slug: "a", pyqYear: 2026 }),
    mock({ slug: "b", pyqYear: 2024 }),
    mock({ slug: "c", source: "practice", pyqYear: null, paperCode: "gat" }),
    mock({ slug: "d", scope: "sectional", pyqYear: null }),
  ];

  it("never loses or duplicates a row, for every type", () => {
    for (const t of MOCK_TYPES) {
      const mine = mocksOfType(corpus, t.slug);
      const flat = groupMocksForType(t.slug, mine).flatMap((g) => g.items);
      expect(flat.map((m) => m.slug).sort()).toEqual(
        mine.map((m) => m.slug).sort()
      );
    }
  });

  it("returns no groups for an empty list", () => {
    for (const t of MOCK_TYPES) {
      expect(groupMocksForType(t.slug, [])).toEqual([]);
    }
  });
});

describe("mockTypeHref", () => {
  it("builds the per-exam, per-type route", () => {
    const cases: [MockTypeSlug, string][] = [
      ["past-papers", "/mock/exam/nda/past-papers"],
      ["practice", "/mock/exam/nda/practice"],
      ["sectional", "/mock/exam/nda/sectional"],
    ];
    for (const [type, href] of cases) {
      expect(mockTypeHref("nda", type)).toBe(href);
    }
  });
});

describe("mockKindNote — the honesty line on the instructions page", () => {
  const note = (over: Parameters<typeof mockKindNote>[0]) => mockKindNote(over);

  it("gives EVERY type a note, so absence never carries the meaning", () => {
    // If only practice mocks said what they were, "no note" would silently mean
    // "past paper" — a claim made by omission, which is the failure this
    // codebase has paid for repeatedly. Every type states itself.
    const shapes = [
      { source: "pyq", scope: "full" },
      { source: "practice", scope: "full" },
      { source: "pyq", scope: "sectional" },
      { source: "practice", scope: "sectional" },
    ] as const;
    for (const sh of shapes) {
      const text = note({ ...sh, examName: "NDA", totalQuestions: 120 });
      expect(text.length).toBeGreaterThan(0);
    }
  });

  it("writes no em dash in any note (owner rule: they read as AI-written)", () => {
    for (const source of ["pyq", "practice"] as const)
      for (const scope of ["full", "sectional"] as const)
        expect(note({ source, scope, examName: "NDA", totalQuestions: 25 })).not.toMatch(/—/);
  });

  it("says a past paper is the real thing", () => {
    const text = note({ source: "pyq", scope: "full", examName: "NDA", totalQuestions: 120 });
    expect(text).toContain("real NDA paper");
  });

  it("says outright that a practice paper is NOT a past paper", () => {
    const text = note({ source: "practice", scope: "full", examName: "NDA", totalQuestions: 120 });
    expect(text).toMatch(/not a past paper/i);
    expect(text).toContain("blueprint");
  });

  it("calls a chapter test a chapter test, as its title and buttons do", () => {
    for (const source of ["pyq", "practice"] as const) {
      const text = note({ source, scope: "sectional", examName: "NDA", totalQuestions: 25 });
      expect(text).toMatch(/^A chapter test: 25 /);
      expect(text).toContain("on this chapter only");
      expect(text).not.toMatch(/sectional/i);
    }
  });

  it("says a sectional test is not a full paper, and names its source", () => {
    const fromPyq = note({ source: "pyq", scope: "sectional", examName: "NDA", totalQuestions: 25 });
    expect(fromPyq).toMatch(/not a full paper/i);
    expect(fromPyq).toContain("25");
    expect(fromPyq).toMatch(/past-paper questions/i);

    const fromBank = note({ source: "practice", scope: "sectional", examName: "NDA", totalQuestions: 25 });
    expect(fromBank).toMatch(/not a full paper/i);
    expect(fromBank).not.toMatch(/past-paper questions/i);
  });
});

// Clarity (2026-10-01): on /mock/exam/cds a visitor tapped both faded "Coming
// soon" cards (no CDS sectional tests or practice mocks), which are not links.
// Empty types keep their place on the page as ONE plain sentence, so an empty
// shelf is still visible without looking like something to tap.
describe("splitMockTypeCards", () => {
  it("separates types with tests from types without, keeping MOCK_TYPES order", () => {
    const cards = buildMockTypeCards([mock({ slug: "p1" })]);
    const { open, comingSoon } = splitMockTypeCards(cards);
    expect(open.map((c) => c.slug)).toEqual(["past-papers"]);
    expect(comingSoon.map((c) => c.slug)).toEqual(["practice", "sectional"]);
  });

  it("puts every type in open when all have tests", () => {
    const cards = buildMockTypeCards([
      mock({ slug: "p1" }),
      mock({ slug: "x1", source: "practice", pyqYear: null }),
      mock({ slug: "s1", source: "practice", scope: "sectional", pyqYear: null }),
    ]);
    expect(splitMockTypeCards(cards).comingSoon).toEqual([]);
  });
});

describe("comingSoonLine", () => {
  const empty = (slugs: string[]) =>
    buildMockTypeCards([]).filter((c) => slugs.includes(c.slug));

  it("names two missing types in one sentence", () => {
    expect(comingSoonLine(empty(["practice", "sectional"]), "CDS")).toBe(
      "Practice mocks and sectional tests are coming soon for CDS."
    );
  });

  it("names one missing type", () => {
    expect(comingSoonLine(empty(["sectional"]), "NDA")).toBe("Sectional tests are coming soon for NDA.");
  });

  it("names three with commas", () => {
    expect(comingSoonLine(empty(["past-papers", "practice", "sectional"]), "IPMAT")).toBe(
      "Past papers, practice mocks and sectional tests are coming soon for IPMAT."
    );
  });

  it("is null when nothing is missing", () => {
    expect(comingSoonLine([], "NDA")).toBeNull();
  });
});
