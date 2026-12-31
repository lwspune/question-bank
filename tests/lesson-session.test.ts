import { describe, expect, it } from "vitest";
import {
  back,
  bankQuestionIds,
  flattenSession,
  forward,
  forwardLabel,
  goTo,
  homeworkStart,
  presses,
  sessionMinutes,
  startPosition,
  withQuestions,
} from "@/lib/lessons/session";
import { LESSON_SESSIONS, findSession, sessionsByChapter } from "@/lib/lessons/registry";
import { STAGE_ORDER, type LessonSession, type Slide } from "@/lib/lessons/types";
import { parseTableBlocks } from "@/components/math/parseTableBlocks";

/**
 * One-hour class sessions on the projector (owner, 2026-12-31). A teacher taps
 * forward and the slide opens one part at a time, then the next slide comes.
 */
const idea: Slide = { kind: "idea", title: "T", points: ["a", "b", "c"] };
const worked: Slide = { kind: "worked", title: "T", prompt: "p", steps: ["s1", "s2"], answer: "x" };
const ask: Slide = { kind: "try", title: "T", prompt: "p", answer: "x" };
const bank: Slide = { kind: "question", questionId: "q1" };
const mistake: Slide = { kind: "mistake", title: "T", wrong: "w", right: "r" };
const recap: Slide = { kind: "recap", points: ["a", "b"] };
const homework: Slide = { kind: "homework", questionIds: ["q2", "q3"] };

const session: LessonSession = {
  slug: "s",
  exam: "E",
  subject: "S",
  chapter: "C",
  number: 1,
  title: "T",
  goal: "G",
  stages: [
    { id: "basic", minutes: 20, slides: [idea, worked] },
    { id: "close", minutes: 5, slides: [bank, homework] },
  ],
};

describe("presses: how many taps open a whole slide", () => {
  it("shows the first point of an idea at once and the rest one by one", () => {
    expect(presses(idea)).toBe(2);
    expect(presses({ ...idea, points: ["only"] })).toBe(0);
  });
  it("opens a worked example step by step, the answer last", () => {
    expect(presses(worked)).toBe(3);
  });
  it("shows a question first; its answer, then its working", () => {
    expect(presses(bank)).toBe(2);
    expect(presses(ask)).toBe(1);
    expect(presses({ ...ask, working: "w" })).toBe(2);
  });
  it("adds the trap and the faster way after a question's working", () => {
    expect(presses({ ...bank, trap: "t" })).toBe(3);
    expect(presses({ ...bank, trap: "t", faster: "f" })).toBe(4);
  });
  it("shows the wrong way first, then the right way", () => {
    expect(presses(mistake)).toBe(1);
  });
  it("shows the recap one point at a time and homework all at once", () => {
    expect(presses(recap)).toBe(1);
    expect(presses(homework)).toBe(0);
  });
});

describe("moving through a session", () => {
  const slides = flattenSession(session);

  it("keeps each slide's stage", () => {
    expect(slides.map((s) => s.stage.id)).toEqual(["basic", "basic", "close", "close"]);
  });

  it("opens the slide before moving on, and starts the next one closed", () => {
    let at = startPosition();
    at = forward(slides, at);
    expect(at).toEqual({ index: 0, shown: 1 });
    at = forward(slides, at);
    at = forward(slides, at);
    expect(at).toEqual({ index: 1, shown: 0 });
  });

  it("stops at the end", () => {
    expect(forward(slides, { index: 3, shown: 0 })).toEqual({ index: 3, shown: 0 });
  });

  it("goes back one part, and onto the previous slide fully open", () => {
    expect(back(slides, { index: 1, shown: 2 })).toEqual({ index: 1, shown: 1 });
    expect(back(slides, { index: 1, shown: 0 })).toEqual({ index: 0, shown: 2 });
    expect(back(slides, { index: 0, shown: 0 })).toEqual({ index: 0, shown: 0 });
  });

  it("jumps to any slide closed, and ignores one that is not there", () => {
    expect(goTo(slides, 2)).toEqual({ index: 2, shown: 0 });
    expect(goTo(slides, 99)).toEqual({ index: 3, shown: 0 });
    expect(goTo(slides, -1)).toEqual({ index: 0, shown: 0 });
  });

  it("totals the minutes and lists each bank question once", () => {
    expect(sessionMinutes(session)).toBe(25);
    expect(bankQuestionIds(session)).toEqual(["q1", "q2", "q3"]);
  });
});

describe("the forward button says what it will do", () => {
  const slides = flattenSession(session);
  it.each([
    [{ index: 0, shown: 0 }, "Next point"],
    [{ index: 0, shown: 2 }, "Next slide"],
    [{ index: 1, shown: 0 }, "Next step"],
    [{ index: 1, shown: 2 }, "Show answer"],
    [{ index: 2, shown: 0 }, "Show answer"],
    [{ index: 2, shown: 1 }, "Show working"],
    [{ index: 3, shown: 0 }, "End of class"],
  ])("%o -> %s", (at, label) => expect(forwardLabel(slides, at)).toBe(label));
  it("names the trap, then the faster way", () => {
    const one = flattenSession({ ...session, stages: [{ id: "exam", minutes: 1, slides: [{ ...bank, trap: "t", faster: "f" }, { ...bank, faster: "f" }] }] });
    expect([2, 3, 4].map((shown) => forwardLabel(one, { index: 0, shown }))).toEqual(["Show the trap", "Show the faster way", "Next slide"]);
    expect(forwardLabel(one, { index: 1, shown: 2 })).toBe("Show the faster way");
  });
  it("names the right way on a mistake slide", () => {
    const one = flattenSession({ ...session, stages: [{ id: "close", minutes: 1, slides: [mistake, recap] }] });
    expect(forwardLabel(one, { index: 0, shown: 0 })).toBe("Show the right way");
  });
});

describe("a question taken off the site", () => {
  it("drops its slide and its homework line, never leaving a blank slide", () => {
    const s = withQuestions(session, new Set(["q3"]));
    expect(flattenSession(s).map((x) => x.slide.kind)).toEqual(["idea", "worked", "homework"]);
    expect(bankQuestionIds(s)).toEqual(["q3"]);
    expect(flattenSession(withQuestions(session, new Set())).map((x) => x.slide.kind)).toEqual(["idea", "worked"]);
  });
});

describe("homework numbers", () => {
  it("run on from one homework slide to the next", () => {
    const two: Slide = { kind: "homework", questionIds: ["q4"] };
    const s = flattenSession({ ...session, stages: [{ id: "close", minutes: 1, slides: [homework, recap, two] }] });
    expect(homeworkStart(s, 0)).toBe(1);
    expect(homeworkStart(s, 2)).toBe(3);
  });
});

/** Rules every session on the list has to meet. */
describe.each(LESSON_SESSIONS.map((s) => [s.slug, s] as const))("session %s", (_slug, s) => {
  it("fills one hour", () => {
    expect(sessionMinutes(s)).toBe(60);
  });

  it("runs recall, basic, build, exam level, close, in that order", () => {
    expect(s.stages.map((x) => x.id)).toEqual([...STAGE_ORDER]);
    for (const stage of s.stages) expect(stage.slides.length).toBeGreaterThan(0);
  });

  it("ends with homework", () => {
    expect(s.stages.at(-1)!.slides.at(-1)!.kind).toBe("homework");
  });

  it("asks before it tells: a class question comes before the first idea", () => {
    const kinds = s.stages.find((x) => x.id === "basic")!.slides.map((x) => x.kind);
    expect(["try", "question"]).toContain(kinds[0]);
  });

  it("uses no question twice", () => {
    const used = flattenSession(s).flatMap(({ slide }) =>
      slide.kind === "question" ? [slide.questionId] : slide.kind === "homework" ? slide.questionIds : []
    );
    expect(new Set(used).size).toBe(used.length);
  });

  it("keeps slides short enough to read from the back row", () => {
    for (const { slide } of flattenSession(s)) {
      if (slide.kind === "idea" || slide.kind === "recap") {
        expect(slide.points.length).toBeLessThanOrEqual(4);
        for (const p of slide.points) expect(p.length, p).toBeLessThanOrEqual(130);
      }
      if (slide.kind === "worked") expect(slide.steps.length).toBeLessThanOrEqual(4);
      if (slide.kind === "homework") expect(slide.questionIds.length).toBeLessThanOrEqual(3);
    }
  });

  it("has balanced maths and no table (the slide layout has no room for one)", () => {
    const text = JSON.stringify(flattenSession(s).map((x) => x.slide));
    expect(text.split("\\\\(").length).toBe(text.split("\\\\)").length);
    expect(parseTableBlocks(text).every((b) => b.kind !== "table")).toBe(true);
  });
});

/** CLASS_SLIDES.md, the rule book (owner, 2026-12-31). The AFCAT sessions were written before it. */
describe.each(LESSON_SESSIONS.filter((s) => s.exam !== "AFCAT").map((s) => [s.slug, s] as const))("rule book: session %s", (_slug, s) => {
  const slides = flattenSession(s).map((x) => x.slide);
  const questions = slides.flatMap((x) => (x.kind === "question" ? [x] : []));
  it("warns of at least two traps on real questions and shows at least two faster ways", () => {
    expect(questions.filter((x) => x.trap).length).toBeGreaterThanOrEqual(2);
    expect(questions.filter((x) => x.faster).length).toBeGreaterThanOrEqual(2);
  });
  it("keeps each to one short line", () => {
    for (const x of questions) for (const line of [x.trap, x.faster]) expect((line ?? "").length, line).toBeLessThanOrEqual(150);
  });
  it("closes with a common mistake and a recap", () => {
    expect(s.stages.at(-1)!.slides.slice(0, 2).map((x) => x.kind)).toEqual(["mistake", "recap"]);
  });
});

describe("the list", () => {
  it("uses no question twice in a chapter", () => {
    for (const { chapter, sessions } of sessionsByChapter()) {
      const used = sessions.flatMap((s) => flattenSession(s)).flatMap(({ slide }) => (slide.kind === "question" ? [slide.questionId] : slide.kind === "homework" ? slide.questionIds : []));
      expect(used.filter((id, i) => used.indexOf(id) !== i), chapter).toEqual([]);
    }
  });
  it("has the average speed class after the first one", () => {
    expect(findSession("afcat-speed-time-distance-2")?.title).toBe("Average speed");
  });

  it("has late and early third", () => {
    expect(findSession("afcat-speed-time-distance-3")?.title).toBe("Late and early");
  });

  it("has unique slugs and finds a session by its slug", () => {
    const slugs = LESSON_SESSIONS.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(findSession(slugs[0])?.slug).toBe(slugs[0]);
    expect(findSession("nope")).toBeNull();
  });

  it("groups by chapter in teaching order, numbered 1, 2, 3 with no gap", () => {
    for (const g of sessionsByChapter()) {
      const n = g.sessions.map((s) => s.number);
      expect(n).toEqual(n.map((_, i) => i + 1));
    }
  });
});
