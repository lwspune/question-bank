/**
 * Feature previews (owner, 2026-12-26): a short animated popup the first time a
 * student meets a feature, once per account ever, never two on one visit.
 * The catalog is the one list the popups (and later the /features page) read.
 * Pure: lib/featurePreview/catalog.ts + rules.ts.
 */
import { describe, it, expect } from "vitest";
import { FEATURES, FEATURE_ID_RE, featureEntry, isFeatureId } from "@/lib/featurePreview/catalog";
import { previewArm, previewArmFor, seenKey, shouldClaim, VISIT_KEY } from "@/lib/featurePreview/rules";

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

  it("knows its own ids and nothing else", () => {
    expect(isFeatureId("ask_box")).toBe(true);
    expect(isFeatureId("hint")).toBe(false);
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

  it("keeps one storage key per feature and one for the visit", () => {
    expect(seenKey("ask_box")).toBe("qb_fp_seen_ask_box");
    expect(VISIT_KEY).toBe("qb_fp_visit");
  });
});
