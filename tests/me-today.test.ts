import { describe, it, expect } from "vitest";
import { pickTodayAction, greetingFor } from "@/lib/me/today";

/**
 * The "Today" card leads with ONE action. Since 2026-12-30 the order is: a mock
 * left open > the place they were last working > mistakes to fix > a mock. The
 * busiest 100 students went back to the chapter they had just left on 89% of
 * their moves from Home to a PYQ chapter, from a small text link. The mistakes
 * line sits right under the lead, still tagged `today`.
 */
const cont = { title: "Dot Product and Angle", chapter: "Notes \u00b7 Vectors", href: "/notes/nda-maths/vectors/dot-product-angle" };
const resume = { title: "NDA 2026 (II) Paper I", href: "/mock/x/attempt/1" };

describe("pickTodayAction", () => {
  it("an open mock comes first, with where they were and the mistakes as quiet lines", () => {
    const a = pickTodayAction({ resume, due: 62, cont, mockHref: "/mock" });
    expect(a).toMatchObject({ kind: "resume", cta: "Resume", href: resume.href, title: resume.title });
    expect(a.secondary).toEqual({ label: "Dot Product and Angle", href: cont.href });
    expect(a.fix).toEqual({ label: "62 mistakes", href: "/drill?from=today" });
  });

  it("then Continue, with the mistakes under it and no second link to the same place", () => {
    const a = pickTodayAction({ due: 82, cont, mockHref: "/mock" });
    expect(a).toMatchObject({ kind: "continue", eyebrow: "Continue", title: cont.title, subtitle: cont.chapter, cta: "Continue", href: cont.href });
    expect(a.fix).toEqual({ label: "82 mistakes", href: "/drill?from=today" });
    expect(a.secondary).toBeUndefined();
  });

  it("says 'mistake' for one, and no fix line with none due or unknown", () => {
    expect(pickTodayAction({ due: 1, cont, mockHref: "/mock" }).fix?.label).toBe("1 mistake");
    expect(pickTodayAction({ due: 0, cont, mockHref: "/mock" }).fix).toBeUndefined();
    expect(pickTodayAction({ due: null, cont, mockHref: "/mock" }).fix).toBeUndefined();
  });

  it("with nowhere to continue, the mistakes lead, and are not repeated under themselves", () => {
    const a = pickTodayAction({ due: 62, mockHref: "/mock" });
    expect(a).toMatchObject({ kind: "drill", title: "Fix 62 mistakes", href: "/drill?from=today", cta: "Start fixing" });
    expect(a.subtitle).toBe("From your practice and mocks, five at a time.");
    expect(a.fix).toBeUndefined();
    expect(pickTodayAction({ due: 1, mockHref: "/mock" }).title).toBe("Fix 1 mistake");
  });

  it("otherwise a timed mock for the student's exam", () => {
    expect(pickTodayAction({ due: null, mockHref: "/mock/exam/nda" })).toMatchObject({ kind: "mock", href: "/mock/exam/nda" });
    expect(pickTodayAction({ due: 0, mockHref: "/mock/exam/nda" }).kind).toBe("mock");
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
