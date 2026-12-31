import { describe, expect, it } from "vitest";
import { ask, chapter, homework, idea, maths, q, recap, worked, wrong } from "@/lib/lessons/write";
import { bars } from "@/lib/lessons/pictures";

/** The short form the session files are written in. */
describe("writing a session", () => {
  it("turns $...$ into the site's inline maths, and leaves other text alone", () => {
    expect(maths("so $x^2$ is ₹4, and $y$")).toBe("so \\(x^2\\) is ₹4, and \\(y\\)");
  });
  it("refuses a lone $, which would swallow the rest of the slide", () => {
    expect(() => maths("cost $5")).toThrow(/\$/);
  });
  it("builds each slide, with maths in every field that shows it", () => {
    const p = bars(["", [[1, "1"]]]);
    expect(ask("T", "$a$?", "$b$", "$c$", p)).toEqual({ kind: "try", title: "T", prompt: "\\(a\\)?", answer: "\\(b\\)", working: "\\(c\\)", picture: p });
    expect(idea("T", "a = b", ["$p$"])).toEqual({ kind: "idea", title: "T", formula: "a = b", points: ["\\(p\\)"], picture: undefined });
    expect(worked("T", "$a$", ["$s$"], "$b$")).toMatchObject({ steps: ["\\(s\\)"] });
    expect(wrong("T", "$a$", "$b$")).toMatchObject({ wrong: "\\(a\\)", right: "\\(b\\)" });
    expect(recap("$a$")).toEqual({ kind: "recap", points: ["\\(a\\)"] });
    expect(q("id")).toEqual({ kind: "question", questionId: "id", picture: undefined });
    expect(homework("a", "b", "c", "d")).toEqual([
      { kind: "homework", questionIds: ["a", "b", "c"] },
      { kind: "homework", questionIds: ["d"] },
    ]);
  });
  it("numbers a chapter's sessions and gives each the standard hour", () => {
    const s = { title: "T", goal: "G", recall: [recap("a")], basic: [], build: [], exam: [], close: homework("a") };
    const [a, b] = chapter({ exam: "E", subject: "S", chapter: "C", slug: "c" }, [s, s]);
    expect([a.slug, a.number, b.slug, b.number]).toEqual(["c-1", 1, "c-2", 2]);
    expect(b.stages.map((x) => [x.id, x.minutes])).toEqual([["recall", 5], ["basic", 15], ["build", 15], ["exam", 20], ["close", 5]]);
  });
});
