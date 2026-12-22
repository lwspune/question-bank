import { describe, expect, it } from "vitest";
import { addLaneCatalogSubtopics, LANE_EXAM, laneOfPlan, laneShiftIds } from "../scripts/ssc-cgl/reshapeLane";

// The SSC CGL re-cut tool (scripts/ssc-cgl/reshape.ts) serves five exam rows since the 2026-12-22
// notes wave: CGL Tier I and II, CHSL (same lane, `chsl-` ids) and RRB NTPC's two levels (their
// own lane, same transcript format). A plan names its lane; an old plan with no lane stays CGL.
describe("laneOfPlan", () => {
  it("keeps every existing CGL plan where it was", () => {
    expect(laneOfPlan({})).toBe("cgl");
    expect(laneOfPlan({ tier: 1 })).toBe("cgl");
    expect(laneOfPlan({ tier: 2 })).toBe("cgl-t2");
  });
  it("takes an explicit lane", () => {
    expect(laneOfPlan({ lane: "chsl" })).toBe("chsl");
    expect(laneOfPlan({ lane: "rrb-ug" })).toBe("rrb-ug");
  });
  it("refuses a lane that contradicts the tier", () => {
    expect(() => laneOfPlan({ lane: "chsl", tier: 2 })).toThrow(/tier/);
  });
});

describe("LANE_EXAM", () => {
  it("names the DB exam row of each lane", () => {
    expect(LANE_EXAM).toEqual({
      cgl: "SSC CGL",
      "cgl-t2": "SSC CGL Tier II",
      chsl: "SSC CHSL",
      rrb: "RRB NTPC",
      "rrb-ug": "RRB NTPC Undergraduate",
    });
  });
});

describe("laneShiftIds", () => {
  const ids = ["t1-2024-09-09-s1", "t2-2025-01-18-s1", "chsl-t1-2024-07-01-s1", "cpo-t1-2024-06-27-s1", "g1-2026-03-16-s1", "u1-2026-05-07-s2"];
  it("picks only the lane's own shifts", () => {
    expect(laneShiftIds("cgl", ids)).toEqual(["t1-2024-09-09-s1"]);
    expect(laneShiftIds("cgl-t2", ids)).toEqual(["t2-2025-01-18-s1"]);
    expect(laneShiftIds("chsl", ids)).toEqual(["chsl-t1-2024-07-01-s1"]);
    expect(laneShiftIds("rrb", ids)).toEqual(["g1-2026-03-16-s1"]);
    expect(laneShiftIds("rrb-ug", ids)).toEqual(["u1-2026-05-07-s2"]);
  });
});

describe("addLaneCatalogSubtopics (RRB's catalog-authored.json is subject -> chapters)", () => {
  const catalog = { Mathematics: [{ chapter: "Averages", subtopics: ["Simple Average"] }] };
  it("adds a missing name to both files and leaves the inputs alone", () => {
    const authored = { History: [{ chapter: "Indian Art and Culture", subtopics: ["Music"] }] };
    const r = addLaneCatalogSubtopics(catalog, authored, "Mathematics", "Averages", ["Simple Average", "Weighted Average", "Weighted Average"]);
    expect(r.added).toEqual(["Weighted Average"]);
    expect(r.catalog.Mathematics[0].subtopics).toEqual(["Simple Average", "Weighted Average"]);
    expect(r.authored.Mathematics).toEqual([{ chapter: "Averages", subtopics: ["Weighted Average"] }]);
    expect(catalog.Mathematics[0].subtopics).toEqual(["Simple Average"]);
    expect(authored).not.toHaveProperty("Mathematics");
  });
  it("adds nothing when every name is known", () => {
    const r = addLaneCatalogSubtopics(catalog, {}, "Mathematics", "Averages", ["Simple Average"]);
    expect(r.added).toEqual([]);
    expect(r.authored).toEqual({});
  });
  it("refuses a chapter the catalog lacks", () => {
    expect(() => addLaneCatalogSubtopics(catalog, {}, "Mathematics", "Nope", ["X"])).toThrow(/no Mathematics chapter "Nope"/);
  });
});
