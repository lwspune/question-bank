import { describe, it, expect } from "vitest";
import { watermarkFraction, markFraction, WATERMARK_THRESHOLD, figureWatermarkIssue } from "../scripts/lib/figures/watermark";

/**
 * The ingestion watermark check. A scanned exam booklet can carry a printed
 * serial-number watermark (ISC 2026: light-blue diagonal digits across every
 * page). It must never reach a published figure, and colour alone cannot tell
 * it from a light-blue fill or graph paper, so the check FLAGS and a human
 * decides: clean the crop, or record that it has none.
 */

/** An RGB buffer of `n` pixels, `blue` of them watermark-blue and the rest `fill`. */
function pixels(n: number, blue: number, fill: [number, number, number] = [255, 255, 255]) {
  const buf = new Uint8Array(n * 3);
  for (let i = 0; i < n; i++) {
    const px = i < blue ? [200, 220, 240] : fill;
    buf.set(px, i * 3);
  }
  return buf;
}

describe("watermarkFraction", () => {
  it("is zero on a white or black-and-white figure", () => {
    expect(watermarkFraction(pixels(1000, 0), 3)).toBe(0);
    expect(watermarkFraction(pixels(1000, 0, [20, 20, 20]), 3)).toBe(0);
  });

  it("counts the light blue the 2026 serial watermark is printed in", () => {
    expect(watermarkFraction(pixels(1000, 50), 3)).toBeCloseTo(0.05);
  });

  it("does not count green graph paper, whose blue is below its green", () => {
    expect(watermarkFraction(pixels(1000, 0, [150, 210, 180]), 3)).toBe(0);
  });

  it("does not count a dark blue ink line, which is not light", () => {
    expect(watermarkFraction(pixels(1000, 0, [40, 60, 140]), 3)).toBe(0);
  });

  it("reads four-channel (RGBA) data too", () => {
    const rgba = new Uint8Array(4 * 4);
    rgba.set([200, 220, 240, 255], 0);
    for (let i = 1; i < 4; i++) rgba.set([255, 255, 255, 255], i * 4);
    expect(watermarkFraction(rgba, 4)).toBeCloseTo(0.25);
  });
});

describe("figureWatermarkIssue", () => {
  it("passes a clean figure", () => {
    expect(figureWatermarkIssue("2(i)", 0)).toBeNull();
    expect(figureWatermarkIssue("2(i)", WATERMARK_THRESHOLD / 2)).toBeNull();
  });

  it("refuses a figure over the threshold until someone has looked at it", () => {
    expect(figureWatermarkIssue("2(i)", 0.01)).toMatch(/2\(i\).*watermark/);
  });

  it("lets a looked-at figure through when it was recorded as having none", () => {
    expect(figureWatermarkIssue("3(iii)", 0.01, "none")).toBeNull();
  });
});

/**
 * Grey and coloured marks (2027-01-02): 26 Maharashtra SSC figures were live
 * with a publisher's name across them in pale grey, and one CUET figure with
 * an exam site's in orange. The blue test above cannot see either.
 */
describe("markFraction", () => {
  const W = 200, H = 160;
  type RGB = [number, number, number];
  const page = (paper: RGB = [255, 255, 255]) => {
    const d = new Uint8Array(W * H * 3);
    for (let i = 0; i < W * H; i++) d.set(paper, i * 3);
    return d;
  };
  const rect = (d: Uint8Array, x0: number, y0: number, x1: number, y1: number, c: RGB) => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) d.set(c, (y * W + x) * 3);
  };
  /** A fill with a black outline, as a printed figure shades a region. */
  const outlined = (d: Uint8Array, x0: number, y0: number, x1: number, y1: number, c: RGB) => {
    rect(d, x0 - 2, y0 - 2, x1 + 2, y1 + 2, [10, 10, 10]);
    rect(d, x0, y0, x1, y1, c);
  };

  it("is zero on blank paper and on line art", () => {
    const d = page();
    rect(d, 20, 20, 180, 22, [0, 0, 0]);
    expect(markFraction(d, W, H, 3)).toBe(0);
  });

  it("finds a pale grey mark lying on the paper", () => {
    const d = page();
    rect(d, 40, 40, 70, 120, [230, 230, 230]);
    expect(markFraction(d, W, H, 3)).toBeGreaterThan(WATERMARK_THRESHOLD);
  });

  it("finds a pale orange mark", () => {
    const d = page();
    rect(d, 40, 40, 70, 120, [255, 235, 205]);
    expect(markFraction(d, W, H, 3)).toBeGreaterThan(WATERMARK_THRESHOLD);
  });

  it("still finds the mark when the figure's own lines cross it", () => {
    const d = page();
    rect(d, 40, 40, 80, 120, [230, 230, 230]);
    rect(d, 10, 78, 190, 80, [0, 0, 0]);
    expect(markFraction(d, W, H, 3)).toBeGreaterThan(WATERMARK_THRESHOLD);
  });

  it("does not count a region the figure shades inside an outline", () => {
    const d = page();
    outlined(d, 40, 40, 100, 120, [225, 225, 225]);
    expect(markFraction(d, W, H, 3)).toBe(0);
  });

  it("does not count the grey paper of a scan", () => {
    const d = page([222, 222, 220]);
    rect(d, 20, 20, 180, 22, [0, 0, 0]);
    expect(markFraction(d, W, H, 3)).toBe(0);
  });

  it("reads four-channel data too", () => {
    const d = page();
    rect(d, 40, 40, 70, 120, [230, 230, 230]);
    const rgba = new Uint8Array(W * H * 4).fill(255);
    for (let i = 0; i < W * H; i++) rgba.set(d.subarray(i * 3, i * 3 + 3), i * 4);
    expect(markFraction(rgba, W, H, 4)).toBe(markFraction(d, W, H, 3));
  });
});
