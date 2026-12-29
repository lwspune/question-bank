import { describe, expect, it } from "vitest";
import { buildRecutSql, paperOfSource, patchSubtopic } from "../scripts/keam/retaxLib";

const RAW = [
  "{", ' "paper": "2024-e1",', ' "questions": [', "  {", '   "n": 1,', '   "text": "a { brace \\" and \\"n\\": 11",',
  '   "chapter": "Conic Sections",', '   "subtopic": "Old One",', '   "difficulty": "Easy"', "  },", "  {", '   "n": 11,',
  '   "chapter": "Conic Sections",', '   "subtopic": "Old Eleven"', "  }", " ]", "}", "",
].join("\r\n");

describe("paperOfSource", () => {
  it("maps a KEAM Engineering source name to its paper file", () => {
    expect(paperOfSource("KEAM 2024 Engineering Shift 3")).toBe("2024-e3");
  });
  it("maps a KEAM Pharmacy source name to its paper file", () => {
    expect(paperOfSource("KEAM 2025 Pharmacy Shift 2")).toBe("2025-p2");
  });
  it("refuses anything else", () => {
    expect(paperOfSource("KEAM 2024 Pharmacy")).toBeNull();
    expect(paperOfSource("NEET 2024")).toBeNull();
  });
});

describe("patchSubtopic", () => {
  it("changes only the named entry and keeps every other byte", () => {
    const out = patchSubtopic(RAW, 11, "Conic Sections", "Circle: Centre & $1");
    expect(out).toBe(RAW.replace("Old Eleven", () => "Circle: Centre & $1"));
    expect(patchSubtopic(RAW, 1, "Conic Sections", "New")).toBe(RAW.replace("Old One", "New"));
  });
  it("throws when the entry is missing or sits in another chapter", () => {
    expect(() => patchSubtopic(RAW, 2, "Conic Sections", "x")).toThrow(/no entry/);
    expect(() => patchSubtopic(RAW, 1, "Differentiation", "x")).toThrow(/chapter/);
  });
});

describe("buildRecutSql", () => {
  const sql = buildRecutSql({
    chapterId: "11111111-1111-4111-8111-111111111111",
    changes: [
      { id: "22222222-2222-4222-8222-222222222222", from: "Old", to: "It's New" },
      { id: "33333333-3333-4333-8333-333333333333", from: "It's New", to: "Other" },
    ],
  });
  it("escapes names, moves only rows still in the old subtopic and checks the count", () => {
    expect(sql).toContain("'It''s New'");
    expect(sql).toMatch(/old\.name = m\.from_name/);
    expect(sql).toMatch(/moved <> 2/);
    expect(sql).toMatch(/on conflict \(chapter_id, name\) do nothing/i);
  });
  it("never deletes", () => {
    expect(sql).not.toMatch(/\bdelete\b/i);
  });
  it("refuses an id that is not a uuid", () => {
    expect(() => buildRecutSql({ chapterId: "x", changes: [] })).toThrow(/uuid/);
  });
});
