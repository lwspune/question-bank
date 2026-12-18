import { describe, expect, it } from "vitest";
import { planSubtopicMerge, rewriteSubtopicLines, type MergeSpec } from "../scripts/lib/subtopicMerge";

const spec: MergeSpec = {
  subject: "Science",
  chapters: [
    {
      chapter: "Heat",
      pages: [
        { target: "Dew Point and Humidity", from: ["Humidity and Relative Humidity", "Humidity"] },
        { target: "Specific Heat Capacity", from: ["Specific Heat Capacity", "Specific Heat - Calc"] },
      ],
    },
  ],
};

const live = [
  { id: "h1", chapter: "Heat", name: "Humidity", rows: 2 },
  { id: "h2", chapter: "Heat", name: "Humidity and Relative Humidity", rows: 3 },
  { id: "s1", chapter: "Heat", name: "Specific Heat Capacity", rows: 10 },
  { id: "s2", chapter: "Heat", name: "Specific Heat - Calc", rows: 2 },
  { id: "x1", chapter: "Lenses", name: "Humidity", rows: 1 }, // another chapter: untouched
];

describe("planSubtopicMerge", () => {
  it("keeps the subtopic already named as the target, else the largest, and moves the rest", () => {
    const { pages, errors } = planSubtopicMerge(spec, live);
    expect(errors).toEqual([]);
    expect(pages).toHaveLength(2);
    const dew = pages[0];
    expect(dew.keep).toEqual({ id: "h2", name: "Humidity and Relative Humidity", rows: 3 });
    expect(dew.rename).toBe(true);
    expect(dew.drop.map((d) => d.id)).toEqual(["h1"]);
    expect(dew.orderIndex).toBe(1);
    expect(dew.totalRows).toBe(5);
    const sp = pages[1];
    expect(sp.keep.id).toBe("s1");
    expect(sp.rename).toBe(false);
    expect(sp.drop.map((d) => d.id)).toEqual(["s2"]);
    expect(sp.orderIndex).toBe(2);
  });

  it("is idempotent: after the merge, the target alone is live and nothing moves", () => {
    const after = [
      { id: "h2", chapter: "Heat", name: "Dew Point and Humidity", rows: 5 },
      { id: "s1", chapter: "Heat", name: "Specific Heat Capacity", rows: 12 },
    ];
    const { pages, errors } = planSubtopicMerge(spec, after);
    expect(errors).toEqual([]);
    expect(pages.every((p) => !p.rename && p.drop.length === 0)).toBe(true);
  });

  it("reports a live subtopic in a mapped chapter that no page covers", () => {
    const { errors } = planSubtopicMerge(spec, [...live, { id: "z", chapter: "Heat", name: "Regelation", rows: 1 }]);
    expect(errors.join("\n")).toMatch(/Heat: live subtopic "Regelation" is in no page/);
  });

  it("reports a page with no live subtopic, and a name claimed by two pages", () => {
    const bad: MergeSpec = {
      subject: "Science",
      chapters: [
        {
          chapter: "Heat",
          pages: [
            { target: "A", from: ["Humidity", "Humidity and Relative Humidity", "Specific Heat - Calc"] },
            { target: "B", from: ["Specific Heat - Calc", "Specific Heat Capacity"] },
            { target: "C", from: ["Nothing Here"] },
          ],
        },
      ],
    };
    const { errors } = planSubtopicMerge(bad, live);
    expect(errors.join("\n")).toMatch(/"Specific Heat - Calc" is claimed by two pages/);
    expect(errors.join("\n")).toMatch(/page "C" matches no live subtopic/);
  });

  it("reports a mapped chapter that does not exist live", () => {
    const { errors } = planSubtopicMerge(
      { subject: "Science", chapters: [{ chapter: "Optics", pages: [{ target: "A", from: ["B"] }] }] },
      live,
    );
    expect(errors.join("\n")).toMatch(/chapter "Optics" has no live subtopics/);
  });
});

describe("rewriteSubtopicLines", () => {
  const renames = new Map([["Heat", new Map([["Humidity", "Dew Point and Humidity"]])]]);

  it("rewrites a subtopic line only under its own chapter, tracking the chapter line above it", () => {
    const text = [
      "[",
      "  {",
      '    "chapter": "Heat",',
      '    "subtopic": "Humidity",',
      "  },",
      "  {",
      '    "chapter": "Lenses",',
      '    "subtopic": "Humidity",',
      "  }",
      "]",
    ].join("\n");
    const out = rewriteSubtopicLines(text, renames);
    expect(out.count).toBe(1);
    expect(out.text).toContain('"chapter": "Heat",\n    "subtopic": "Dew Point and Humidity",');
    expect(out.text).toContain('"chapter": "Lenses",\n    "subtopic": "Humidity",');
  });

  it("uses a fixed chapter for files that carry none, and leaves other text byte-identical", () => {
    const text = '[\n  {\n    "ref": "Ex Q1",\n    "subtopic": "Humidity",\n    "stem": "Humidity \\u00b2"\n  }\n]\r\n';
    const out = rewriteSubtopicLines(text, renames, "Heat");
    expect(out.count).toBe(1);
    expect(out.text).toBe('[\n  {\n    "ref": "Ex Q1",\n    "subtopic": "Dew Point and Humidity",\n    "stem": "Humidity \\u00b2"\n  }\n]\r\n');
  });

  it("does not rewrite a name that is only a prefix of another", () => {
    const text = '{ "chapter": "Heat",\n "subtopic": "Humidity and Relative Humidity" }';
    expect(rewriteSubtopicLines(text, renames).count).toBe(0);
  });
});
