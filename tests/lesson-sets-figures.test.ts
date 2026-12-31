import { describe, expect, it } from "vitest";
import { venn3 } from "@/lib/lessons/setsFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const said = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "words" ? [s.text] : []));
const exam = () => venn3(["Physics", "Biology", "Chemistry"], { a: 11, b: 6, c: 6, ab: 21, ac: 26, bc: 24, all: 4 }, 2, "%");

describe("three circle pictures", () => {
  it("writes each of the seven parts, the outside and the names", () => {
    const p = exam();
    for (const t of ["Physics", "Biology", "Chemistry", "11%", "6%", "21%", "26%", "24%", "4%", "2%"]) expect(said(p)).toContain(t);
    expect(p.shapes.filter((s) => s.type === "circle")).toHaveLength(3);
    expect(pictureAlt(p)).toContain("4% in all three");
  });
  it("puts each number inside exactly the circles it belongs to", () => {
    const p = venn3(["A", "B", "C"], { a: 1, b: 2, c: 3, ab: 4, ac: 5, bc: 6, all: 7 }, 8);
    const circles = p.shapes.flatMap((s) => (s.type === "circle" ? [s] : []));
    const inside = (text: string) => {
      const w = p.shapes.find((s) => s.type === "words" && s.text === text) as { x: number; y: number };
      return circles.map((c) => (Math.hypot(w.x - c.x, w.y - c.y) < c.r ? 1 : 0)).join("");
    };
    expect(["1", "2", "3", "4", "5", "6", "7", "8"].map(inside)).toEqual(["100", "010", "001", "110", "101", "011", "111", "000"]);
  });
  it("leaves the outside out when it is not given, and refuses a negative part", () => {
    expect(said(venn3(["A", "B", "C"], { a: 1, b: 2, c: 3, ab: 4, ac: 5, bc: 6, all: 7 }))).toHaveLength(10);
    expect(() => venn3(["A", "B", "C"], { a: -1, b: 2, c: 3, ab: 4, ac: 5, bc: 6, all: 7 })).toThrow();
  });
  it("fits every label, also with long numbers", () => {
    expect(labelsThatDoNotFit(exam())).toEqual([]);
    expect(labelsThatDoNotFit(venn3(["Paper I", "Paper II", "Paper III"], { a: 1000, b: 19000, c: 0, ab: 7000, ac: 1000, bc: 3000, all: 1000 }, 68000))).toEqual([]);
  });
});
