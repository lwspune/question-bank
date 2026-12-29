import { describe, expect, it } from "vitest";
import { paperOfSource, patchSubtopic } from "../scripts/kcet/retaxLib";

const RAW = [
  "{", '  "year": 2022,', '  "questions": [', "    {", '      "n": 1,', '      "text": "a { brace \\" and \\"n\\": 11",',
  '      "subject": "Mathematics",', '      "chapter": "Sets",', '      "subtopic": "Old One",', '      "difficulty": "Easy"', "    },",
  "    {", '      "n": 11,', '      "subject": "Mathematics",', '      "chapter": "Sets",', '      "subtopic": "Old Eleven"', "    }", "  ]", "}", "",
].join("\n");

describe("paperOfSource", () => {
  it("maps a KCET source name to its paper file, with or without a version", () => {
    expect(paperOfSource("KCET 2022 Mathematics (version A3)")).toBe("2022-mathematics");
    expect(paperOfSource("KCET 2026 Physics")).toBe("2026-physics");
  });
  it("refuses anything else", () => {
    expect(paperOfSource("KCET 2022 Biology (version A3)")).toBeNull();
    expect(paperOfSource("KEAM 2024 Engineering Shift 3")).toBeNull();
  });
});

describe("patchSubtopic", () => {
  it("changes only the named entry and keeps every other byte", () => {
    expect(patchSubtopic(RAW, 11, "Sets", "Lists & $1")).toBe(RAW.replace("Old Eleven", () => "Lists & $1"));
    const crlf = RAW.replace(/\n/g, "\r\n");
    expect(patchSubtopic(crlf, 1, "Sets", "New")).toBe(crlf.replace("Old One", "New"));
  });
  it("reads the 2023 files too, which are indented by one space a level", () => {
    const thin = RAW.replace(/^( +)/gm, (m) => " ".repeat(m.length / 2));
    expect(patchSubtopic(thin, 11, "Sets", "New")).toBe(thin.replace("Old Eleven", "New"));
  });
  it("throws when the entry is missing or sits in another chapter", () => {
    expect(() => patchSubtopic(RAW, 2, "Sets", "x")).toThrow(/no entry/);
    expect(() => patchSubtopic(RAW, 1, "Matrices", "x")).toThrow(/chapter/);
  });
});
