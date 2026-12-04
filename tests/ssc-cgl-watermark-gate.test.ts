import { describe, expect, it } from "vitest";
import { cleanKey, watermarkErrors } from "../scripts/ssc-cgl/watermarkGate";

/**
 * The SSC lane's watermark gate (2026-12-02, PYQ_TOUCHPOINTS.md section 1). The
 * lane uploaded figures without the shared check the CISCE lane runs. SSC charts
 * are often blue, so about 1 in 9 SSC figures trips the 0.2% threshold with no
 * watermark at all: a figure over it is refused until a person has looked and
 * recorded it in scripts/ssc-cgl/watermark-clean.json.
 */
describe("SSC watermark gate", () => {
  const scored = [
    { shift: "t1-2026-10-05-s3", file: "C:/x/figures/t1-2026-10-05-s3/q054.png", fraction: 0.15 },
    { shift: "t1-2026-10-05-s3", file: "C:/x/figures/t1-2026-10-05-s3/q055.png", fraction: 0.0005 },
    { shift: "t1-2026-10-06-s1", file: "C:\\x\\figures\\t1-2026-10-06-s1\\q012-A.png", fraction: 0.03 },
  ];

  it("refuses every figure over the threshold, naming shift and file", () => {
    const errs = watermarkErrors(scored, new Set());
    expect(errs).toHaveLength(2);
    expect(errs[0]).toMatch(/^t1-2026-10-05-s3 q054\.png: figure may carry a watermark \(15\.00%/);
    expect(errs[1]).toMatch(/^t1-2026-10-06-s1 q012-A\.png/);
  });

  it("passes a figure a person recorded as clean", () => {
    const clean = new Set([cleanKey("t1-2026-10-05-s3", "q054.png"), cleanKey("t1-2026-10-06-s1", "q012-A.png")]);
    expect(watermarkErrors(scored, clean)).toEqual([]);
  });

  it("keys the clean list by shift and file name, whatever the path separator", () => {
    expect(cleanKey("t1-2026-10-06-s1", "C:\\x\\q012-A.png")).toBe("t1-2026-10-06-s1/q012-A.png");
  });
});
