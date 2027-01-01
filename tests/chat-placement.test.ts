import { describe, it, expect } from "vitest";
import { siteCartPillShown, vPlacement } from "@/lib/chat/placement";

const empty = { hydrated: true, count: 0 };

describe("siteCartPillShown: where the site-wide cart pill may show (2026-12-04)", () => {
  it("shows on ordinary pages", () => {
    for (const p of ["/", "/questions/nda/mathematics/probability", "/board/cbse-12/physics/optics", "/homework", "/review", "/formula/x", "/notes/nda"]) {
      expect(siteCartPillShown(p)).toBe(true);
    }
  });

  it("not on /browse, which mounts its own pill with the page's download settings", () => {
    expect(siteCartPillShown("/browse")).toBe(false);
  });

  it("not on focus surfaces or the paper editor, which hides the + too", () => {
    for (const p of ["/mock/nda-2024-i-maths/attempt/abc", "/drill", "/drill/x", "/welcome", "/play/number-rain", "/dashboard/papers/abc-123"]) {
      expect(siteCartPillShown(p)).toBe(false);
    }
    expect(siteCartPillShown("/play")).toBe(true);
    expect(siteCartPillShown("/dashboard/papers")).toBe(true);
  });
});

describe("vPlacement", () => {
  it("shows V unlifted on an ordinary page", () => {
    expect(vPlacement("/notes/nda", empty)).toEqual({ hidden: false, aboveCart: false });
    expect(vPlacement("/", empty)).toEqual({ hidden: false, aboveCart: false });
  });

  it("hides V in the timed mock runner", () => {
    expect(vPlacement("/mock/nda-2024-i-maths/attempt/abc-123", empty).hidden).toBe(true);
    expect(vPlacement("/mock/nda-2024-i-maths/attempt/abc-123/", empty).hidden).toBe(true);
  });

  it("keeps V on the mock catalogue, instructions and result pages", () => {
    expect(vPlacement("/mock", empty).hidden).toBe(false);
    expect(vPlacement("/mock/nda-2024-i-maths", empty).hidden).toBe(false);
    expect(vPlacement("/mock/attempt/abc-123/result", empty).hidden).toBe(false);
  });

  it("hides V on /welcome, the sign-up step (it covered the exam chips on a phone)", () => {
    expect(vPlacement("/welcome", empty).hidden).toBe(true);
    expect(vPlacement("/welcomes", empty).hidden).toBe(false);
  });

  it("hides V on /drill, whose bottom bar it would cover", () => {
    expect(vPlacement("/drill", empty).hidden).toBe(true);
    expect(vPlacement("/drill/anything", empty).hidden).toBe(true);
    expect(vPlacement("/drillings", empty).hidden).toBe(false); // prefix, not substring
  });

  it("lifts V above the cart pill on /browse only while the pill shows", () => {
    expect(vPlacement("/browse", { hydrated: true, count: 3 }).aboveCart).toBe(true);
    expect(vPlacement("/browse", { hydrated: true, count: 0 }).aboveCart).toBe(false);
    // CartPill renders nothing until the cart hydrates, so V must not jump early.
    expect(vPlacement("/browse", { hydrated: false, count: 3 }).aboveCart).toBe(false);
  });

  it("hides V inside a /play game, whose keypad and controls it covered on a phone; keeps it on the hub", () => {
    const empty = { hydrated: true, count: 0 };
    for (const p of ["/play/maths", "/play/word-groups", "/play/pin-it/"]) expect(vPlacement(p, empty).hidden, p).toBe(true);
    expect(vPlacement("/play", empty).hidden).toBe(false);
    expect(vPlacement("/playbook", empty).hidden).toBe(false);
  });

  it("lifts V above the site-wide cart pill on other pages too (2026-12-04)", () => {
    expect(vPlacement("/notes/nda", { hydrated: true, count: 3 }).aboveCart).toBe(true);
    expect(vPlacement("/questions/nda/mathematics/probability", { hydrated: true, count: 1 }).aboveCart).toBe(true);
    expect(vPlacement("/notes/nda", { hydrated: true, count: 0 }).aboveCart).toBe(false);
  });

  it("does not lift V where the pill is not shown (the paper editor, focus surfaces)", () => {
    expect(vPlacement("/dashboard/papers/abc-123", { hydrated: true, count: 3 }).aboveCart).toBe(false);
    expect(vPlacement("/drill", { hydrated: true, count: 3 }).aboveCart).toBe(false);
  });

  it("leaves every V+ page to V+ (2027-01-01)", () => {
    for (const p of ["/plus", "/plus/", "/plus/plan"]) {
      expect(vPlacement(p, empty).hidden).toBe(true);
      expect(siteCartPillShown(p)).toBe(false);
    }
    expect(vPlacement("/plus-size", empty).hidden).toBe(false);
  });
  it("keeps V on /study, lifted over the lesson's own bottom bar, with no cart pill there (2026-12-31)", () => {
    expect(siteCartPillShown("/study")).toBe(false);
    expect(vPlacement("/study", { hydrated: true, count: 3 })).toEqual({ hidden: false, aboveCart: false, aboveBar: true });
    expect(vPlacement("/studying", empty).aboveBar).toBeUndefined();
  });
});
