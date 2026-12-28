import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import FerryBlackbody, {
  APEX,
  CENTRE,
  CONE_HALF_BASE,
  HOLE_HALF_ANGLE,
  INNER_R,
  RAY,
  type Point,
} from "../src/app/notes/_components/visualizations/FerryBlackbody";
import { HSC_PH_KT_BLACKBODY_NOTE } from "../src/app/notes/mh-hsc-12-physics/kinetic-theory-of-gases/_data/blackbody";

const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const unit = (v: Point): Point => {
  const n = Math.hypot(v[0], v[1]);
  return [v[0] / n, v[1] / n];
};
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const radius = (p: Point) => Math.hypot(...sub(p, CENTRE));

describe("Ferry's blackbody diagram", () => {
  it("sends the ray in through the hole and onto the cone first", () => {
    const [start, first] = RAY;
    expect(start[0]).toBeLessThan(CENTRE[0] - INNER_R);
    expect(Math.abs(start[1] - CENTRE[1])).toBeLessThan(INNER_R * Math.sin(HOLE_HALF_ANGLE));
    expect(first[0]).toBeGreaterThan(APEX[0]);
    expect(Math.abs(first[1] - CENTRE[1])).toBeLessThan(CONE_HALF_BASE);
    expect(radius(first)).toBeLessThan(INNER_R);
  });

  it("reflects at the wall with equal angles, many times, and never leaves by the hole", () => {
    const wall = RAY.slice(2);
    expect(wall.length).toBeGreaterThanOrEqual(5);
    for (const p of wall) {
      expect(radius(p)).toBeCloseTo(INNER_R, 3);
      const fromHole = Math.abs(Math.atan2(p[1] - CENTRE[1], -(p[0] - CENTRE[0])));
      expect(fromHole).toBeGreaterThan(HOLE_HALF_ANGLE);
    }
    for (let i = 2; i < RAY.length - 1; i++) {
      const normal = unit(sub(CENTRE, RAY[i]));
      const incoming = unit(sub(RAY[i - 1], RAY[i]));
      const outgoing = unit(sub(RAY[i + 1], RAY[i]));
      expect(dot(incoming, normal)).toBeCloseTo(dot(outgoing, normal), 3);
    }
  });

  it("never draws the ray through the cone or back near the hole", () => {
    const slope = CONE_HALF_BASE / (CENTRE[0] + Math.sqrt(INNER_R ** 2 - CONE_HALF_BASE ** 2) - APEX[0]);
    for (let i = 2; i < RAY.length - 1; i++) {
      for (let s = 0; s <= 200; s++) {
        const x = RAY[i][0] + ((RAY[i + 1][0] - RAY[i][0]) * s) / 200;
        const y = RAY[i][1] + ((RAY[i + 1][1] - RAY[i][1]) * s) / 200;
        expect(x > APEX[0] && Math.abs(y - CENTRE[1]) < (x - APEX[0]) * slope).toBe(false);
      }
      const fromHole = Math.abs(Math.atan2(RAY[i][1] - CENTRE[1], -(RAY[i][0] - CENTRE[0])));
      expect(fromHole).toBeGreaterThan(3 * HOLE_HALF_ANGLE);
    }
  });

  it("carries every label the board answer needs", () => {
    const text = renderToStaticMarkup(createElement(FerryBlackbody)).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
    for (const label of ["Small hole", "Conical projection", "Lamp black", "Evacuated space", "Silvered"]) {
      expect(text).toContain(label);
    }
  });

  it("sits on the perfect blackbody concept", () => {
    const concept = HSC_PH_KT_BLACKBODY_NOTE.concepts.find((c) => c.slug === "hscpkt-perfect-blackbody");
    expect(concept?.visualizationSlug).toBe("ferry-blackbody");
  });
});
