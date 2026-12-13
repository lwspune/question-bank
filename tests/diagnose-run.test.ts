/**
 * One "Find what's missing" run, the pure half (src/lib/diagnose/run.ts). The routes read and
 * write; everything they decide is here.
 *
 * Load-bearing properties:
 *  - history: only answers the engine can place (a mapped PYQ, a probe skill's Learn question),
 *    never the question that started the run, never an answer with no recorded verdict; the
 *    most recent HISTORY_MAX, oldest first;
 *  - a run's session: the wrong answer that started it needs every one of the question's skills;
 *  - step: the next probe while there is one, else the verdict;
 *  - the verdict card links to the lesson of the skill it names, in the pilot's course when
 *    that course carries it; a suspect with no lesson is not named;
 *  - the trail: the short questions' skills in the order asked, each once, "needs a look" if any
 *    answer on it went wrong, the named skill always last and marked (the trail ends where it
 *    points), a skill with no lesson left out;
 *  - a skill's class: the lowest class the pilot's own courses teach it in (the student's
 *    board first, owner 2026-12-13), else the lowest class of any course; its lesson link
 *    names the first own course that carries it;
 *  - requests: a uuid and a known source (mock, drill, bank, board); an option key A-D.
 */
import { describe, expect, it } from "vitest";
import { buildGraph, skillId } from "@/lib/diagnose/graph";
import type { SkillContext } from "@/lib/diagnose/session";
import {
  courseFor,
  levelFor,
  diagnosableIds,
  HISTORY_MAX,
  diagnoseVFact,
  historyEvidence,
  levelLabel,
  parseAnswerBody,
  parseEligibleBody,
  parseStartBody,
  sessionOf,
  step,
  trailOf,
  verdictView,
  type SkillInfo,
} from "@/lib/diagnose/run";
import { NDA_MATHS } from "@/lib/diagnose/nda-maths";
import { TRIGONOMETRIC_IDENTITIES } from "@/lib/diagnose/nda-maths/trigonometric-identities";

const U1 = skillId("upper", "C01");
const U2 = skillId("upper", "C02");
const U3 = skillId("upper", "C03");
const graph = buildGraph([
  { skill: U2, needs: U1 },
  { skill: U3, needs: U2 },
]);
const ctx: SkillContext = {
  graph,
  items: new Map([U1, U2, U3].map((s) => [s, [`${s}#1`, `${s}#2`, `${s}#3`]])),
};

const Q = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";

describe("historyEvidence", () => {
  const skillsOfQuestion = (id: string) => (id === OTHER || id === Q ? [U3] : null);
  const skillOfItem = (id: string) => (id === "item-u1" ? U1 : undefined);

  it("keeps placeable answers only, oldest first", () => {
    const ev = historyEvidence({
      practiced: [
        { questionId: OTHER, correct: true, at: "2026-12-10T10:00:00Z" },
        { questionId: Q, correct: false, at: "2026-12-09T10:00:00Z" },
        { questionId: "unmapped", correct: true, at: "2026-12-09T11:00:00Z" },
        { questionId: OTHER, correct: null, at: "2026-12-09T12:00:00Z" },
      ],
      learn: [
        { itemId: "item-u1", correct: false, at: "2026-12-08T10:00:00Z" },
        { itemId: "elsewhere", correct: false, at: "2026-12-08T11:00:00Z" },
      ],
      skillsOfQuestion,
      skillOfItem,
      exclude: Q,
    });
    expect(ev).toEqual([
      { skills: [U1], correct: false, options: 4 },
      { skills: [U3], correct: true, options: 4 },
    ]);
  });

  it("keeps the most recent HISTORY_MAX", () => {
    const practiced = Array.from({ length: HISTORY_MAX + 5 }, (_, i) => ({
      questionId: OTHER,
      correct: i >= 5, // the 5 oldest are wrong, the rest right
      at: new Date(Date.UTC(2026, 11, 1, 0, i)).toISOString(),
    }));
    const ev = historyEvidence({ practiced, learn: [], skillsOfQuestion, skillOfItem, exclude: Q });
    expect(ev).toHaveLength(HISTORY_MAX);
    expect(ev.every((e) => e.correct)).toBe(true);
  });

  it("remembers earlier runs' short questions, in time order, skipping skills no longer in the graph", () => {
    const ev = historyEvidence({
      practiced: [{ questionId: OTHER, correct: true, at: "2026-12-10T10:00:00Z" }],
      learn: [],
      earlierProbes: [
        { skill: U2, correct: false, at: "2026-12-11T10:00:00Z" },
        { skill: U1, correct: true, at: "2026-12-09T10:00:00Z" },
        { skill: "gone/C09", correct: false, at: "2026-12-11T11:00:00Z" },
      ],
      skillsOfQuestion,
      skillOfItem,
      isSkill: (s) => s !== "gone/C09",
      exclude: Q,
    });
    expect(ev).toEqual([
      { skills: [U1], correct: true, options: 4 },
      { skills: [U3], correct: true, options: 4 },
      { skills: [U2], correct: false, options: 4 },
    ]);
  });
});

describe("sessionOf and step", () => {
  it("starts from a wrong answer needing every skill of the question", () => {
    const s = sessionOf({ directSkills: [U3, U2], history: [], probes: [] });
    expect(s.missed).toEqual({ skills: [U3, U2], correct: false, options: 4 });
  });

  it("asks while there is a probe, then gives the verdict", () => {
    const first = step(sessionOf({ directSkills: [U3], history: [], probes: [] }), ctx);
    expect(first.kind).toBe("probe");
    const done = step(
      sessionOf({
        directSkills: [U3],
        history: [],
        probes: [
          { skill: U3, itemId: `${U3}#1`, correct: false },
          { skill: U2, itemId: `${U2}#1`, correct: false },
          { skill: U1, itemId: `${U1}#1`, correct: false },
        ],
      }),
      ctx,
    );
    expect(done).toMatchObject({ kind: "done", verdict: { kind: "missing", skill: U1 } });
  });
});

describe("verdictView", () => {
  const info = new Map<string, SkillInfo>([
    [U1, { title: "Ratios of an angle", chapter: "upper", slug: "ratios", course: "nda-maths", level: 9 }],
    [U3, { title: "Double angle", chapter: "upper", slug: "double-angle", course: null, level: 11 }],
  ]);
  const of = (s: string) => info.get(s);

  it("names the skill and links to its lesson, in the course when there is one", () => {
    expect(verdictView({ kind: "missing", skill: U1, depth: 2, misses: 1, misconceptions: [] }, of)).toEqual({
      kind: "missing",
      title: "Ratios of an angle",
      lessonHref: "/learn/lesson/upper/ratios?course=nda-maths",
      lesson: { chapter: "upper", concept: "ratios", course: "nda-maths" },
      level: 9,
      misses: 1,
      below: true,
      trail: [{ title: "Ratios of an angle", level: 9, status: "needs-a-look", root: true }],
    });
    expect(verdictView({ kind: "missing", skill: U3, depth: 0, misses: 2, misconceptions: [] }, of)).toMatchObject({
      lessonHref: "/learn/lesson/upper/double-angle",
      below: false,
    });
  });

  it("carries the trail of the short questions asked", () => {
    const v = verdictView({ kind: "missing", skill: U1, depth: 2, misses: 2, misconceptions: [] }, of, [
      { skill: U3, itemId: "i3", correct: false, misconception: null },
      { skill: U1, itemId: "i1", correct: false, misconception: null },
    ]);
    expect(v).toMatchObject({
      trail: [
        { title: "Double angle", level: 11, status: "needs-a-look", root: false },
        { title: "Ratios of an angle", level: 9, status: "needs-a-look", root: true },
      ],
    });
  });

  it("passes basics-ok through and names a suspect only when it has a lesson", () => {
    expect(verdictView({ kind: "basics-ok" }, of)).toEqual({ kind: "basics-ok" });
    expect(verdictView({ kind: "unsure", suspect: U3 }, of)).toEqual({
      kind: "unsure",
      suspect: {
        title: "Double angle",
        lessonHref: "/learn/lesson/upper/double-angle",
        lesson: { chapter: "upper", concept: "double-angle", course: null },
        level: 11,
      },
    });
    expect(verdictView({ kind: "unsure", suspect: U2 }, of)).toEqual({ kind: "unsure", suspect: null });
    expect(verdictView({ kind: "unsure", suspect: null }, of)).toEqual({ kind: "unsure", suspect: null });
  });

  it("falls back to unsure when the named skill has no lesson", () => {
    expect(verdictView({ kind: "missing", skill: U2, depth: 1, misses: 1, misconceptions: [] }, of)).toEqual({
      kind: "unsure",
      suspect: null,
    });
  });
});

describe("trailOf", () => {
  const info = new Map<string, SkillInfo>([
    [U1, { title: "Relations among the ratios", chapter: "t9", slug: "relations", course: null, level: 9 }],
    [U2, { title: "The three identities", chapter: "t10", slug: "three", course: null, level: 10 }],
    [U3, { title: "The fundamental identities", chapter: "t11", slug: "fundamental", course: null, level: 11 }],
  ]);
  const of = (s: string) => info.get(s);
  const probe = (skill: string, correct: boolean) => ({ skill, itemId: `i-${skill}`, correct, misconception: null });

  it("lists the skills in the order asked, the named one last and marked", () => {
    expect(trailOf([probe(U3, false), probe(U2, false), probe(U1, false)], U1, of)).toEqual([
      { title: "The fundamental identities", level: 11, status: "needs-a-look", root: false },
      { title: "The three identities", level: 10, status: "needs-a-look", root: false },
      { title: "Relations among the ratios", level: 9, status: "needs-a-look", root: true },
    ]);
  });

  it("says fine for a skill answered right", () => {
    expect(trailOf([probe(U3, true), probe(U1, false)], U1, of).map((t) => t.status)).toEqual(["fine", "needs-a-look"]);
  });

  it("adds the named skill at the end when no short question was on it", () => {
    expect(trailOf([probe(U3, false)], U1, of)).toEqual([
      { title: "The fundamental identities", level: 11, status: "needs-a-look", root: false },
      { title: "Relations among the ratios", level: 9, status: "needs-a-look", root: true },
    ]);
  });

  it("shows a skill asked twice once, needing a look if either went wrong", () => {
    expect(trailOf([probe(U3, true), probe(U3, false), probe(U1, false)], U1, of)).toEqual([
      { title: "The fundamental identities", level: 11, status: "needs-a-look", root: false },
      { title: "Relations among the ratios", level: 9, status: "needs-a-look", root: true },
    ]);
  });

  it("puts the named skill last even when it was asked first", () => {
    expect(trailOf([probe(U1, false), probe(U2, true), probe(U1, false)], U1, of)).toEqual([
      { title: "The three identities", level: 10, status: "fine", root: false },
      { title: "Relations among the ratios", level: 9, status: "needs-a-look", root: true },
    ]);
  });

  it("leaves out a skill with no lesson", () => {
    expect(trailOf([probe("gone/C01", false), probe(U1, false)], U1, of)).toHaveLength(1);
  });
});

describe("levelLabel", () => {
  it("names the class, or nothing when it is not known", () => {
    expect(levelLabel(9)).toBe("Class 9");
    expect(levelLabel(12)).toBe("Class 12");
    expect(levelLabel(null)).toBeNull();
  });
});

describe("courseFor", () => {
  it("names the first of the pilot's own courses that carries the skill, else none", () => {
    expect(courseFor(["cbse-11-maths", "nda-maths"], ["nda-maths"])).toBe("nda-maths");
    expect(courseFor(["mh-sb-9-maths"], ["nda-maths"])).toBeNull();
    expect(courseFor([], ["nda-maths"])).toBeNull();
    const hsc = ["mh-hsc-12-physics", "mh-sb-11-physics"];
    expect(courseFor(["cbse-11-physics", "mh-sb-11-physics"], hsc)).toBe("mh-sb-11-physics");
    expect(courseFor(["mh-sb-11-physics", "mh-hsc-12-physics"], hsc)).toBe("mh-hsc-12-physics");
  });
});

describe("levelFor", () => {
  const hsc = ["mh-hsc-12-physics", "mh-sb-11-physics"];
  it("takes the lowest class among the pilot's own courses", () => {
    expect(levelFor([{ course: "cbse-11-physics", standard: 11 }, { course: "mh-hsc-12-physics", standard: 12 }], hsc)).toBe(12);
    expect(levelFor([{ course: "mh-hsc-12-physics", standard: 12 }, { course: "mh-sb-11-physics", standard: 11 }], hsc)).toBe(11);
  });
  it("falls back to the lowest class of any course when no own course carries it", () => {
    expect(levelFor([{ course: "cbse-10-maths", standard: 10 }, { course: "mh-sb-9-maths", standard: 9 }], hsc)).toBe(9);
  });
  it("is unknown when no course carries it", () => {
    expect(levelFor([], hsc)).toBeNull();
  });
});

describe("diagnosableIds", () => {
  it("keeps the questions whose concept tag the pilot maps", () => {
    const mapped = Object.keys(TRIGONOMETRIC_IDENTITIES.skills)[0];
    const ids = diagnosableIds(
      [
        { questionId: Q, conceptSlug: mapped },
        { questionId: OTHER, conceptSlug: "not-a-pilot-concept" },
      ],
      NDA_MATHS.skillsOf,
    );
    expect([...ids]).toEqual([Q]);
  });
});

describe("diagnoseVFact", () => {
  it("names the subjects the button runs on and the four places it shows, in plain English", () => {
    expect(diagnoseVFact(["NDA Maths"])).toContain("on NDA Maths questions for now");
    const two = diagnoseVFact(["NDA Maths", "Maharashtra HSC Class 12 Physics"]);
    expect(two).toContain("on NDA Maths and Maharashtra HSC Class 12 Physics questions for now");
    expect(two).toContain("in mock review, in /drill, in the question bank and in the /board reader");
  });
});

describe("request bodies", () => {
  it("start: a question uuid and a known source", () => {
    expect(parseStartBody({ questionId: Q, source: "mock" })).toEqual({ ok: true, questionId: Q, source: "mock" });
    expect(parseStartBody({ questionId: Q, source: "drill" }).ok).toBe(true);
    expect(parseStartBody({ questionId: "nope", source: "mock" }).ok).toBe(false);
    expect(parseStartBody({ questionId: Q, source: "bank" }).ok).toBe(true);
    expect(parseStartBody({ questionId: Q, source: "board" }).ok).toBe(true);
    expect(parseStartBody({ questionId: Q, source: "browse" }).ok).toBe(false);
    expect(parseStartBody(null).ok).toBe(false);
  });

  it("eligible: a question uuid", () => {
    expect(parseEligibleBody({ questionId: Q })).toEqual({ ok: true, questionId: Q });
    expect(parseEligibleBody({ questionId: "nope" }).ok).toBe(false);
    expect(parseEligibleBody({}).ok).toBe(false);
  });

  it("answer: a run uuid and an option key A-D", () => {
    expect(parseAnswerBody({ runId: Q, key: "C" })).toEqual({ ok: true, runId: Q, key: "C" });
    expect(parseAnswerBody({ runId: Q, key: "E" }).ok).toBe(false);
    expect(parseAnswerBody({ runId: "x", key: "A" }).ok).toBe(false);
  });
});
