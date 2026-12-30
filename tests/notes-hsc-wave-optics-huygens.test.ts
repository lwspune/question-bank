/**
 * HSC Physics, Wave Optics, the Huygens page: a student reported (2026-12-30) that it taught
 * neither the construction of a plane wavefront nor the Doppler effect (red shift, board 2017).
 */
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import HuygensPlaneWavefront, {
  NEW_FRONT_X,
  OLD_FRONT_X,
  SOURCES_Y,
  WAVELET_R,
  waveletPath,
} from "../src/app/notes/_components/visualizations/HuygensPlaneWavefront";
import { HSC_PH_WO_HUYGENS_NOTE as NOTE } from "../src/app/notes/mh-hsc-12-physics/wave-optics/_data/huygens";

const concept = (slug: string) => NOTE.concepts.find((c) => c.slug === slug);

describe("plane wavefront construction", () => {
  it("puts the new wavefront one wavelet radius ahead, touching every wavelet", () => {
    expect(SOURCES_Y.length).toBeGreaterThanOrEqual(4);
    for (const y of SOURCES_Y) {
      // The forward-most point of each wavelet is (x + r, y): it must lie on the new front.
      expect(OLD_FRONT_X + WAVELET_R).toBe(NEW_FRONT_X);
      // A forward (right-hand) half circle: top to bottom, clockwise, equal radii.
      expect(waveletPath(y)).toBe(
        `M${OLD_FRONT_X} ${y - WAVELET_R} A${WAVELET_R} ${WAVELET_R} 0 0 1 ${OLD_FRONT_X} ${y + WAVELET_R}`,
      );
    }
  });

  it("carries the labels the board answer needs", () => {
    const text = renderToStaticMarkup(createElement(HuygensPlaneWavefront)).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
    for (const label of ["Old wavefront", "New wavefront", "Secondary wavelets", "vT", "A′", "B′"]) expect(text).toContain(label);
  });

  it("sits on the Huygens' principle concept, which spells out the plane case", () => {
    const c = concept("hscpwo-huygens-principle");
    expect(c?.visualizationSlug).toBe("huygens-plane-wavefront");
    expect(c?.definition).toContain("Construction of a plane wavefront");
    expect(c?.definition).toContain("Construction of a spherical wavefront");
  });
});

describe("Doppler effect of light", () => {
  const c = concept("hscpwo-doppler");

  it("teaches red shift and blue shift, and features the 2017 board question", () => {
    expect(c?.definition).toContain("Red shift");
    expect(c?.definition).toContain("Blue shift");
    expect(c?.pyqExampleId).toBe("540af022-e1f1-4442-8708-bf929cf534ac");
  });

  it("tells the student the present textbook does not teach it", () => {
    expect(c?.definition).toMatch(/2017.*present/);
  });

  it("works its examples correctly", () => {
    if (c?.kind !== "formula") throw new Error("expected a formula concept");
    const C = 3e8;
    // 600 nm line, source receding at 1.5 x 10^6 m/s.
    const shift = (600 * 1.5e6) / C;
    expect(shift).toBeCloseTo(3, 10);
    expect(c.authoredExample.answer).toContain("603 nm");
    // 500 nm line seen at 499 nm: approaching.
    expect((C * 1) / 500).toBeCloseTo(6e5, 3);
    expect(c.selfCheckExample?.answer).toContain("6 \\times 10^{5}");
    expect(c.selfCheckExample?.answer).toContain("towards");
  });
});
