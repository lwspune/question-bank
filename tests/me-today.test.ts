import { describe, it, expect } from "vitest";
import { pickTodayAction, greetingFor } from "@/lib/me/today";

/**
 * /me showed three full-width blue buttons before any progress (choose exam,
 * continue, fix mistakes). The "Today" card leads with ONE action, in this
 * order: a mock left open > mistakes to fix > the topic being read > a mock.
 * Whatever reading was in progress and is not the lead stays as a quiet link.
 */
const cont = { title: "Dot Product and Angle", chapter: "Vectors", href: "/notes/nda-maths/vectors/dot-product-angle" };
const resume = { title: "NDA 2026 (II) Paper I", href: "/mock/x/attempt/1" };

describe("pickTodayAction", () => {
  it("an open mock comes first", () => {
    const a = pickTodayAction({ resume, due: 62, cont, mockHref: "/mock" });
    expect(a).toMatchObject({ kind: "resume", cta: "Resume", href: resume.href, title: resume.title });
    expect(a.secondary).toEqual({ label: "Dot Product and Angle", href: cont.href });
  });

  it("then mistakes to fix, with the count in the title", () => {
    const a = pickTodayAction({ due: 62, cont, mockHref: "/mock" });
    // The button names its act: under it sits a reading link, and a bare
    // "Start" read as starting the reading (owner, 2026-10-05).
    expect(a).toMatchObject({ kind: "drill", title: "Fix 62 mistakes", href: "/drill?from=today", cta: "Start fixing" });
    expect(a.secondary?.href).toBe(cont.href);
  });

  // Since 2026-10-02 a wrong answer in the bank enters the drill too, so
  // "From your mocks" was untrue for most students (lib/questions/bankVerdict.ts).
  it("says the mistakes come from practice as well as mocks", () => {
    expect(pickTodayAction({ due: 5, mockHref: "/mock" }).subtitle).toBe(
      "From your practice and mocks, five at a time."
    );
  });

  it("says 'mistake' for one", () => {
    expect(pickTodayAction({ due: 1, mockHref: "/mock" }).title).toBe("Fix 1 mistake");
  });

  it("then the topic being read, with no duplicate link", () => {
    const a = pickTodayAction({ due: 0, cont, mockHref: "/mock" });
    expect(a).toMatchObject({ kind: "continue", title: cont.title, subtitle: "Vectors", href: cont.href });
    // Since 2026-11-06 the place can be a bank or /board chapter, not only a
    // notes topic, so the eyebrow no longer says "reading".
    expect(a.eyebrow).toBe("Continue");
    expect(a.secondary).toBeUndefined();
  });

  it("otherwise a timed mock for the student's exam", () => {
    expect(pickTodayAction({ due: null, mockHref: "/mock/exam/nda" })).toMatchObject({
      kind: "mock",
      href: "/mock/exam/nda",
    });
  });

  it("an unknown due count (still loading) never claims mistakes", () => {
    expect(pickTodayAction({ due: null, cont, mockHref: "/mock" }).kind).toBe("continue");
  });
});

/**
 * Syllabus bars (2026-12-08): once a student has answered anything, the card
 * leads with how far they have got in each exam, and the mistakes to fix drop
 * to one quiet line (61 of 132 students who drilled from this card in 30 days
 * drilled from nowhere else, so the link stays, with its `today` tag).
 */
describe("pickTodayAction with syllabus bars", () => {
  it("leads with the bars, no button, and the mistakes as a quiet line", () => {
    const a = pickTodayAction({ due: 82, cont, mockHref: "/mock", bars: true });
    expect(a).toMatchObject({ kind: "syllabus", eyebrow: "Your syllabus" });
    expect(a.cta).toBeUndefined();
    expect(a.fix).toEqual({ label: "82 mistakes", href: "/drill?from=today" });
    expect(a.secondary).toEqual({ label: cont.title, href: cont.href });
  });

  it("says 'mistake' for one, and no fix line with none due or unknown", () => {
    expect(pickTodayAction({ due: 1, mockHref: "/mock", bars: true }).fix?.label).toBe("1 mistake");
    expect(pickTodayAction({ due: 0, mockHref: "/mock", bars: true }).fix).toBeUndefined();
    expect(pickTodayAction({ due: null, mockHref: "/mock", bars: true }).fix).toBeUndefined();
  });

  it("an open mock still leads, with the fix line under the bars", () => {
    const a = pickTodayAction({ resume, due: 5, cont, mockHref: "/mock", bars: true });
    expect(a).toMatchObject({ kind: "resume", cta: "Resume", fix: { label: "5 mistakes" } });
  });

  it("without bars (no answers yet, or a failed read) the card is as before", () => {
    expect(pickTodayAction({ due: 62, cont, mockHref: "/mock", bars: false }).kind).toBe("drill");
    expect(pickTodayAction({ due: 0, mockHref: "/mock/exam/nda" }).kind).toBe("mock");
    expect(pickTodayAction({ due: 62, mockHref: "/mock" }).fix).toBeUndefined();
  });
});

describe("greetingFor (IST hour)", () => {
  it.each([
    [6, "Good morning"],
    [11, "Good morning"],
    [12, "Good afternoon"],
    [16, "Good afternoon"],
    [17, "Good evening"],
    [23, "Good evening"],
    [2, "Good evening"],
  ])("%i:00 → %s", (h, g) => {
    expect(greetingFor(h)).toBe(g);
  });
});
