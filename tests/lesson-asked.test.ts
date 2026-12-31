import { describe, expect, it } from "vitest";
import { askedLine } from "@/lib/lessons/asked";
import { q } from "@/lib/lessons/write";
import { bars } from "@/lib/lessons/pictures";

const papers = (n: number) => Array.from({ length: n }, (_, i) => `P${i}`);

/** How often a question came, from the homework plan's groups. */
describe("how often it was asked", () => {
  it("counts the papers that asked the same question, or its type when that came more", () => {
    expect(askedLine([{ tier: "repeat", sittings: papers(4) }])).toBe("asked in 4 papers");
    expect(askedLine([{ tier: "repeat", sittings: papers(2) }, { tier: "type", sittings: papers(8) }])).toBe("this type came in 8 papers");
  });
  it("says nothing of a question asked once or not grouped", () => {
    expect(askedLine([])).toBeNull();
    expect(askedLine([{ tier: "type", sittings: ["P1"] }])).toBeNull();
  });
  it("counts a paper once", () => {
    expect(askedLine([{ tier: "repeat", sittings: ["P1", "P1*", "P2"] }])).toBe("asked in 2 papers");
  });
});

describe("a question's trap and faster way", () => {
  it("are written beside it, before or after its picture, with maths", () => {
    const p = bars(["", [[1, "1"]]]);
    const slide = { kind: "question", questionId: "x", picture: p, trap: "not \\(a\\)", faster: "b" };
    expect(q("x", p, { trap: "not $a$", faster: "b" })).toEqual(slide);
    expect(q("x", { trap: "not $a$", faster: "b" }, p)).toEqual(slide);
    expect(q("x")).toEqual({ kind: "question", questionId: "x", picture: undefined });
  });
});
