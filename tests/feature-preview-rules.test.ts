/**
 * Feature previews (owner, 2026-12-26): a short animated popup the first time a
 * student meets a feature, once per account ever, never two on one visit.
 * The catalog is the one list the popups (and later the /features page) read.
 * Pure: lib/featurePreview/catalog.ts + rules.ts.
 */
import { describe, it, expect } from "vitest";
import { FEATURES, FEATURE_ID_RE, featureEntry, featuresNewestFirst, featuresVLine, isFeatureId, isNewFeature } from "@/lib/featurePreview/catalog";
import { deviceAnswer, previewArm, previewArmFor, seenKey, shouldClaim, VISIT_KEY } from "@/lib/featurePreview/rules";

// The 5th character from the end decides the half: index 31 of a 36-character uuid.
const ODD = "11111111-2222-4333-8444-555555555555"; // '5'
const EVEN = "11111111-2222-4333-8444-555555525555"; // '2'

describe("feature preview catalog", () => {
  it("names each feature once, with an id the database accepts", () => {
    const ids = FEATURES.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(FEATURE_ID_RE.test(id)).toBe(true);
  });

  it("gives every entry its words and the day it was added", () => {
    for (const f of FEATURES) {
      expect(f.name.trim()).not.toBe("");
      expect(f.title.trim()).not.toBe("");
      expect(f.text.trim()).not.toBe("");
      expect(f.button.trim()).not.toBe("");
      expect(f.where.trim()).not.toBe("");
      expect(f.addedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(f.addedOn))).toBe(false);
    }
  });

  it("carries the How did you get it? box as agreed with the owner", () => {
    expect(featureEntry("ask_box")).toMatchObject({
      title: "Tell V how you got it",
      text: "Tap a reason, or type your working. V shows you where it slipped.",
      button: "Got it",
    });
  });

  it("lists the box and the five previews the owner approved (2026-12-26), in that order", () => {
    expect(FEATURES.map((f) => f.id)).toEqual(["ask_box", "hint", "step_by_step", "fix_mistakes", "photo_question", "learn"]);
    expect(featureEntry("hint").title).toBe("Stuck? Take a hint first");
    expect(featureEntry("step_by_step").title).toBe("Work it out one step at a time");
    expect(featureEntry("fix_mistakes").title).toBe("Fix the questions you got wrong");
    expect(featureEntry("photo_question").title).toBe("Snap a question, ask V");
    expect(featureEntry("learn").title).toBe("Learn it in short lessons");
  });

  it("puts the five later previews behind their own switch; the box rides its own feature's switch", () => {
    expect(featureEntry("ask_box").previewSwitch).toBe(false);
    for (const id of ["hint", "step_by_step", "fix_mistakes", "photo_question", "learn"] as const) {
      expect(featureEntry(id).previewSwitch).toBe(true);
    }
  });

  it("links each entry that has a page of its own to a path on this site", () => {
    for (const f of FEATURES) if (f.href) expect(f.href).toMatch(/^\/[a-z]/);
  });

  it("knows its own ids and nothing else", () => {
    expect(isFeatureId("ask_box")).toBe(true);
    expect(isFeatureId("hint")).toBe(true);
    expect(isFeatureId("nope")).toBe(false);
    expect(isFeatureId("ASK_BOX")).toBe(false);
    expect(isFeatureId(7)).toBe(false);
    expect(isFeatureId(null)).toBe(false);
  });

  it("matches the database CHECK on ids (lowercase, underscores, 2 to 40)", () => {
    expect(FEATURE_ID_RE.test("a")).toBe(false);
    expect(FEATURE_ID_RE.test("ab")).toBe(true);
    expect(FEATURE_ID_RE.test("_ab")).toBe(false);
    expect(FEATURE_ID_RE.test("ab-c")).toBe(false);
    expect(FEATURE_ID_RE.test("a".repeat(40))).toBe(true);
    expect(FEATURE_ID_RE.test("a".repeat(41))).toBe(false);
  });
});

describe("feature preview split", () => {
  it("shows the popup to an odd 5th-from-last character and not to an even one", () => {
    expect(previewArm(ODD)).toBe("popup");
    expect(previewArm(EVEN)).toBe("none");
  });

  it("reads a character no other running split uses", () => {
    // The last (pyqs tab), 2nd (online link), 3rd (first question) and 4th (V's student brief) from the end are taken:
    // changing them must not move this half.
    const a = "11111111-2222-4333-8444-555555555550";
    const b = "11111111-2222-4333-8444-55555555eff9";
    expect(previewArm(a)).toBe(previewArm(b));
  });

  it("falls back to the popup on an id it cannot read", () => {
    expect(previewArm("")).toBe("popup");
    expect(previewArm("zzzz")).toBe("popup");
  });

  it("always shows the owner the popup, so the owner sees what students see", () => {
    expect(previewArmFor({ userId: EVEN, isSuperadmin: true })).toBe("popup");
    expect(previewArmFor({ userId: EVEN, isSuperadmin: false })).toBe("none");
    expect(previewArmFor({ userId: ODD, isSuperadmin: false })).toBe("popup");
  });
});

describe("when the browser asks the server", () => {
  it("asks only when this device has no answer and no preview showed this visit", () => {
    expect(shouldClaim({ seenOnDevice: false, shownThisVisit: false })).toBe(true);
    expect(shouldClaim({ seenOnDevice: true, shownThisVisit: false })).toBe(false);
    expect(shouldClaim({ seenOnDevice: false, shownThisVisit: true })).toBe(false);
  });

  it("keeps the server's answer on the device only when it is a real answer", () => {
    expect(deviceAnswer({ ok: true, show: true })).toBe("shown");
    expect(deviceAnswer({ ok: true, show: false })).toBe("no");
    // The switch is off: ask again once it is on, so keep nothing.
    expect(deviceAnswer({ ok: true, show: false, off: true })).toBeNull();
    expect(deviceAnswer({ ok: false })).toBeNull();
    expect(deviceAnswer(null)).toBeNull();
  });

  it("keeps one storage key per feature and one for the visit", () => {
    expect(seenKey("ask_box")).toBe("qb_fp_seen_ask_box");
    expect(VISIT_KEY).toBe("qb_fp_visit");
  });
});

describe("the /features page", () => {
  it("marks a feature New for 30 days from the day it was added, in India time", () => {
    expect(isNewFeature("2026-12-26", new Date("2026-12-26T00:00:00+05:30"))).toBe(true);
    expect(isNewFeature("2026-12-26", new Date("2027-01-24T23:59:00+05:30"))).toBe(true);
    expect(isNewFeature("2026-12-26", new Date("2027-01-25T00:01:00+05:30"))).toBe(false);
    // 20:00 UTC on 24 Jan is already 25 Jan in India.
    expect(isNewFeature("2026-12-26", new Date("2027-01-24T20:00:00Z"))).toBe(false);
  });

  it("lists the newest first, keeping catalog order within a day", () => {
    const list = featuresNewestFirst();
    expect(list).toHaveLength(FEATURES.length);
    for (let i = 1; i < list.length; i++) expect(list[i - 1].addedOn >= list[i].addedOn).toBe(true);
    const sameDay = list.filter((f) => f.addedOn === "2026-12-26").map((f) => f.id);
    expect(sameDay).toEqual(FEATURES.filter((f) => f.addedOn === "2026-12-26").map((f) => f.id));
  });

  it("gives V one line naming the page and every feature on it, built from the list", () => {
    const line = featuresVLine();
    expect(line.startsWith("/features:")).toBe(true);
    for (const f of FEATURES) expect(line).toContain(f.name);
    expect(line).not.toMatch(/\u2014|\u2013/);
  });
});
