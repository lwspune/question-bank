import { describe, expect, it } from "vitest";
import { getBlueprint, nestPaper, totalMarks, totalQuestions } from "@/lib/mocks/blueprints";
import { assignSection } from "@/lib/mocks/reconstruct";
import { deriveNestSittings, droppedInNestPaper, NEST_MOCK_PAPERS, nestSittings } from "../scripts/mocks/nestSittings";
import { PAPERS } from "../scripts/nest/config";

const spec = (id: string) => ({ durationMins: PAPERS[id].durationMins, sections: PAPERS[id].sections });

describe("nestPaper: each paper as NEST printed its marks", () => {
  it("2018: General 10 at +3 with no negative, then per subject 10 single-correct at +3/-1 and 5 multiple-correct at +4/0, 3 hours, 230 marks", () => {
    const bp = nestPaper(spec("2018"));
    expect(bp).toMatchObject({ code: "paper", examName: "NEST", examSlug: "nest", durationSecs: 180 * 60 });
    expect(bp.sections.slice(0, 3).map((s) => [s.key, s.label, s.subjects, s.count, s.questionNumbers, s.marking, s.formats, s.msqScheme ?? null])).toEqual([
      ["general", "General", ["General"], 10, { from: 1, to: 10 }, { correct: 3, wrong: 0 }, ["mcq"], null],
      ["biology-mcq", "Biology, single correct", ["Biology"], 10, { from: 11, to: 20 }, { correct: 3, wrong: -1 }, ["mcq"], null],
      ["biology-msq", "Biology, multiple correct", ["Biology"], 5, { from: 21, to: 25 }, { correct: 4, wrong: 0 }, ["msq"], "exact"],
    ]);
    expect(bp.sections.map((s) => s.key)).toEqual([
      "general",
      "biology-mcq",
      "biology-msq",
      "chemistry-mcq",
      "chemistry-msq",
      "mathematics-mcq",
      "mathematics-msq",
      "physics-mcq",
      "physics-msq",
    ]);
    expect(bp.sections.at(-1)?.questionNumbers).toEqual({ from: 66, to: 70 });
    expect(totalQuestions(bp)).toBe(70);
    expect(totalMarks(bp)).toBe(230);
  });

  it("2019: General 10 at +3/-1, the same four subjects, 3.5 hours, 230 marks", () => {
    const bp = nestPaper(spec("2019-s1"));
    expect(bp.durationSecs).toBe(210 * 60);
    expect(bp.sections[0].marking).toEqual({ correct: 3, wrong: -1 });
    expect(totalMarks(bp)).toBe(230);
  });

  it("2021-2023: per subject 12 single-correct at +2.5/-1 and 5 multiple-correct at +4/0, no General, 200 marks", () => {
    const bp = nestPaper(spec("2023-s2"));
    expect(bp.sections.slice(0, 2).map((s) => [s.key, s.count, s.questionNumbers, s.marking])).toEqual([
      ["biology-mcq", 12, { from: 1, to: 12 }, { correct: 2.5, wrong: -1 }],
      ["biology-msq", 5, { from: 13, to: 17 }, { correct: 4, wrong: 0 }],
    ]);
    expect(totalQuestions(bp)).toBe(68);
    expect(totalMarks(bp)).toBe(200);
  });

  it("2024-2026: four subjects of 20 single-correct at +3/-1, one section each, 3 hours, 240 marks", () => {
    const bp = nestPaper(spec("2026"));
    expect(bp.durationSecs).toBe(180 * 60);
    expect(bp.sections.map((s) => [s.key, s.label, s.count, s.questionNumbers])).toEqual([
      ["biology", "Biology", 20, { from: 1, to: 20 }],
      ["chemistry", "Chemistry", 20, { from: 21, to: 40 }],
      ["mathematics", "Mathematics", 20, { from: 41, to: 60 }],
      ["physics", "Physics", 20, { from: 61, to: 80 }],
    ]);
    expect(totalMarks(bp)).toBe(240);
  });

  it("places a row by its subject, format and number straight through the paper", () => {
    const bp = nestPaper(spec("2018"));
    expect(assignSection(bp, "Chemistry", null, "msq", 38)).toBe("chemistry-msq");
    expect(assignSection(bp, "Chemistry", null, "mcq", 30)).toBe("chemistry-mcq");
    expect(assignSection(bp, "Chemistry", null, "mcq", 38)).toBeNull();
    expect(assignSection(bp, "General", null, "mcq", 7)).toBe("general");
  });

  it("is registered for lookup", () => {
    expect(getBlueprint("nest", "paper")?.examSlug).toBe("nest");
  });
});

describe("deriveNestSittings", () => {
  it("lists a mock per committed paper, newest first, Session 1 before Session 2, NEST's drops as grace", () => {
    const dropped = (id: string) => (id === "2019-s1" ? [48] : []);
    const got = deriveNestSittings(["2019-s2", "2026", "2019-s1"], dropped);
    expect(got.map(({ spec: _s, ...rest }) => rest)).toEqual([
      { key: "2026", year: 2026, sourceFile: "NEST 2026", slug: "nest-2026", title: "NEST 2026", graceNumbers: [] },
      { key: "2019-s1", year: 2019, sourceFile: "NEST 2019 Session 1", slug: "nest-2019-session-1", title: "NEST 2019 Session 1", graceNumbers: [48] },
      { key: "2019-s2", year: 2019, sourceFile: "NEST 2019 Session 2", slug: "nest-2019-session-2", title: "NEST 2019 Session 2", graceNumbers: [] },
    ]);
    expect(got[0].spec).toEqual(spec("2026"));
  });

  it("covers all fifteen papers 2018-2026", () => {
    expect([...NEST_MOCK_PAPERS].sort()).toEqual(Object.keys(PAPERS).sort());
    expect(nestSittings()).toHaveLength(15);
  });
});

describe("droppedInNestPaper", () => {
  it("reads the questions NEST dropped (marks to all) from the committed transcription", () => {
    expect(droppedInNestPaper("2018")).toEqual([16]);
    expect(droppedInNestPaper("2026")).toEqual([25, 65]);
    expect(droppedInNestPaper("2023-s1")).toEqual([]);
  });
});
