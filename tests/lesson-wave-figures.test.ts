import { describe, expect, it } from "vitest";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";
import * as w from "@/lib/lessons/waveFigures";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((x) => x.text);

type Pt = [number, number];
/** Whether the segment a-b passes through the box. */
function crosses([ax, ay]: Pt, [bx, by]: Pt, l: number, r: number, t: number, b: number) {
  let [lo, hi] = [0, 1];
  for (const [p, q] of [[ax - bx, ax - l], [bx - ax, r - ax], [ay - by, ay - t], [by - ay, b - ay]]) {
    if (p === 0) {
      if (q < 0) return false;
    } else if (p < 0) lo = Math.max(lo, q / p);
    else hi = Math.min(hi, q / p);
  }
  return lo < hi;
}
/** Labels with a line, edge or circle running through their letters. */
function struck(p: FigurePicture) {
  return all(p, "words")
    .filter((s) => {
      const width = s.text.length * 11;
      const left = s.side === "start" ? s.x : s.side === "end" ? s.x - width : s.x - width / 2;
      const [l, r, t, b] = [left + 1, left + width - 1, s.y - 8, s.y + 8];
      return p.shapes.some((o) => {
        if (o.type === "line") return o.at.slice(1).some((q, i) => crosses(o.at[i], q, l, r, t, b));
        if (o.type === "poly") return o.at.some((q, i) => crosses(q, o.at[(i + 1) % o.at.length], l, r, t, b));
        if (o.type === "circle") {
          const near = Math.hypot(o.x - Math.min(Math.max(o.x, l), r), o.y - Math.min(Math.max(o.y, t), b));
          const far = Math.max(...[[l, t], [r, t], [l, b], [r, b]].map(([x, y]) => Math.hypot(o.x - x, o.y - y)));
          return near <= o.r && far >= o.r;
        }
        return false;
      });
    })
    .map((s) => s.text);
}
/** Nothing is cut off, no label sits on another or on a line. */
const fits = (...list: FigurePicture[]) => {
  for (const p of list) {
    expect([p.alt, labelsThatDoNotFit(p)]).toEqual([p.alt, []]);
    expect([p.alt, struck(p)]).toEqual([p.alt, []]);
    expect(p.alt.length).toBeGreaterThan(20);
    for (const s of p.shapes) {
      const pts = s.type === "line" || s.type === "poly" ? s.at : s.type === "circle" ? [[s.x, s.y]] : [];
      for (const [x, y] of pts) expect([p.alt, Number.isFinite(x) && x >= -1 && x <= 561 && y >= -1 && y <= p.height + 1, x, y]).toEqual([p.alt, true, x, y]);
    }
  }
};

describe("waves", () => {
  it("marks one wavelength and the amplitude, and more cycles make a shorter wavelength", () => {
    const len = (p: FigurePicture) => {
      const l = all(p, "line").find((s) => s.step === 2)!.at;
      return l[1][0] - l[0][0];
    };
    expect(len(w.travellingWave({ cycles: 2 }))).toBeCloseTo(250, 5);
    expect(len(w.travellingWave({ cycles: 4 }))).toBeCloseTo(125, 5);
    fits(w.travellingWave(), w.travellingWave({ cycles: 1.5, wavelength: "λ = 40 cm", amplitude: "A = 2 cm", moves: "left", says: "v = fλ = 120 m/s" }), w.travellingWave({ cycles: 5 }));
  });
  it("adds two waves by their phase", () => {
    expect(said(w.addWaves(3, 4, 90))).toContain("amplitude of the sum = 5");
    expect(said(w.addWaves(3, 3, 180))).toContain("amplitude of the sum = 0");
    fits(w.addWaves(3, 4, 90), w.addWaves(1, 10, 0), w.addWaves(5, 5, 120, "sum = one wave again"));
  });
  it("counts beats by the difference", () => {
    expect(said(w.beatsWave(256, 260))).toContain("beats per second = 4");
    fits(w.beatsWave(256, 260), w.beatsWave(512, 509), w.beatsWave(300, 300));
  });
  it("puts one more node than loops on a string", () => {
    expect(said(w.stringWave(3)).filter((t) => t === "N")).toHaveLength(4);
    expect(said(w.stringWave(3)).filter((t) => t === "A")).toHaveLength(3);
    fits(w.stringWave(1), w.stringWave(2), w.stringWave(5, "5th harmonic, 4th overtone"), w.stringWave(12));
  });
  it("gives a closed pipe odd harmonics only, with a node at the closed end", () => {
    expect(() => w.pipeWave("closed", 2)).toThrow(/odd/);
    const p = w.pipeWave("closed", 5);
    expect(said(p).filter((t) => t === "N")).toHaveLength(3);
    expect(said(p).filter((t) => t === "A")).toHaveLength(3);
    expect(said(w.pipeWave("open", 2)).filter((t) => t === "N")).toHaveLength(2);
    for (const n of [1, 3, 5, 7, 11]) fits(w.pipeWave("closed", n));
    for (const n of [1, 2, 3, 4, 8, 11]) fits(w.pipeWave("open", n));
  });
  it("draws the resonance lengths to scale", () => {
    const p = w.resonanceTube({ l1: 16, l2: 50, e: 1 });
    const water = all(p, "poly").filter((s) => s.fill === 0).map((s) => s.at[0][1] - 56);
    expect(water[1] / water[0]).toBeCloseTo(50 / 16, 5);
    fits(p, w.resonanceTube({ l1: 17 }), w.resonanceTube({ l1: 24.5, l2: 75.5, e: 1.2 }), w.resonanceTube({ l1: 0.16, l2: 0.5, unit: "m" }));
  });
});

describe("oscillations and Doppler", () => {
  it("slides the mass to where it is displaced", () => {
    const mass = (p: FigurePicture) => all(p, "poly").find((s) => s.fill === 0)!;
    expect(mass(w.spring("horizontal", { x: 1 })).at[0][0] - mass(w.spring("horizontal")).at[0][0]).toBeCloseTo(80, 5);
    expect(mass(w.spring("vertical", { x: 1 })).at[0][1]).toBeGreaterThan(mass(w.spring("vertical", { x: -1 })).at[0][1]);
    for (const kind of ["horizontal", "vertical", "series", "parallel"] as const) {
      for (const x of [-1, 0, 0.4, 1]) fits(w.spring(kind, { x }));
      fits(w.spring(kind, { x: 1, m: "m = 2 kg", k: ["100 N/m", "300 N/m"], shift: "A", says: "T = 2π√(m/k)" }));
    }
  });
  it("draws the pendulum with its weight split", () => {
    const p = w.pendulum({ angle: 30, length: "L = 1 m", forces: true });
    expect(said(p)).toEqual(expect.arrayContaining(["mg", "mg cos θ", "mg sin θ"]));
    fits(p, w.pendulum(), w.pendulum({ angle: 4, length: "1 m", bob: "m" }), w.pendulum({ angle: 60, forces: true, says: "T = 2π√(L/g)" }), w.pendulum({ angle: 5, forces: true }));
  });
  it("puts the shadow at A cos θ", () => {
    const p = w.shmCircle(60);
    expect(all(p, "circle").at(-1)!.x - 150).toBeCloseTo(50, 5);
    for (let a = 0; a < 360; a += 15) fits(w.shmCircle(a), w.shmCircle(a, { axis: "y" }));
  });
  it("draws the SHM curves and energies", () => {
    fits(w.shmCurves(), w.shmCurves(["x", "v"], { phaseDeg: 90, mark: 0.25 }), w.shmCurves(["a"]));
    fits(w.shmEnergy("x"), w.shmEnergy("t"), w.shmEnergy("x", 0.5), w.shmEnergy("x", -1), w.shmEnergy("t", 0.125));
  });
  it("crowds the wavefronts ahead of a moving source", () => {
    const ring = (p: FigurePicture) => all(p, "circle")[0];
    expect(ring(w.doppler(1, 0)).x).toBeLessThan(190);
    expect(ring(w.doppler(-1, 0)).x).toBeGreaterThan(190);
    for (const s of [-1, 0, 1] as const) for (const o of [-1, 0, 1] as const) fits(w.doppler(s, o));
    fits(w.doppler(1, -1, { source: "20 m/s", observer: "10 m/s", says: "f' = f (v − v₀)/(v − vₛ)" }));
  });
});

describe("wave optics", () => {
  it("draws the slits, fringes and path difference", () => {
    fits(w.doubleSlit(), w.doubleSlit({ d: "d = 1 mm", D: "D = 1.5 m", beta: "β = 0.6 mm", order: 2, says: "β = λD/d" }), w.doubleSlit({ order: 0 }), w.doubleSlit({ order: -3 }));
    fits(w.fringePattern("double"), w.fringePattern("single", { says: "central width = 2λD/a" }));
    for (const angle of [5, 18, 30, 45, 60]) fits(w.pathDifference({ angle }));
    fits(w.pathDifference({ angle: 30, d: "d = 2λ", says: "Δ = d sin θ" }));
  });
  it("passes cos² through the analyser", () => {
    expect(w.polaroids(60).alt).toContain("0.25");
    for (const a of [0, 30, 45, 60, 90]) fits(w.polaroids(a));
    fits(w.polaroids(60, { before: "32 W/m²", between: "16", after: "4 W/m²", says: "I = (I₀/2) cos² θ" }));
  });
  it("draws wavefronts", () => {
    fits(w.wavefronts("plane"), w.wavefronts("spherical"), w.wavefronts("converging"));
    for (const [n, i] of [[1.5, 45], [1.33, 30], [2, 60], [1.5, 20], [1.6, 65]]) fits(w.wavefrontRefraction(n, i));
  });
});

describe("rays", () => {
  it("bends towards the normal into glass and reflects totally past the critical angle", () => {
    expect(said(w.refraction(1, 1.5, 30))).toContain("r = 19.5°");
    expect(said(w.refraction(1.5, 1, 60))).toContain("total reflection");
    for (const i of [0, 20, 30, 45, 60, 80]) fits(w.refraction(1, 1.5, i), w.refraction(1.5, 1, i), w.refraction(1.33, 1, i));
    for (const i of [10, 30, 45, 60]) fits(w.glassSlab(1.5, i));
    expect(said(w.brewster(1.5))).toContain("i = 56.3°");
    fits(w.brewster(1.33), w.brewster(1.5), w.brewster(1.73), w.brewster(2.4));
  });
  it("deviates a ray through a prism by i + e − A", () => {
    expect(said(w.prism(60, 1.5, 48.59))).toContain("δ = 37.2°");
    for (const [A, n, i] of [[60, 1.5, 48.6], [60, 1.5, 30], [60, 1.5, 85], [60, 1.6, 0], [30, 1.5, 45], [75, 1.4, 60], [45, 1.5, 0], [60, 1.414, 45]]) fits(w.prism(A, n, i));
  });
  it("places the image by the mirror and lens formulas", () => {
    expect(w.rayImage("concave mirror", 30, 10).alt).toContain("at distance 15");
    expect(w.rayImage("convex lens", 30, 10).alt).toContain("real, inverted, 0.5 times");
    expect(w.rayImage("convex lens", 5, 10).alt).toContain("virtual, upright, 2 times");
    expect(w.rayImage("concave lens", 30, 15).alt).toContain("virtual, upright");
    expect(w.rayImage("concave mirror", 10, 10).alt).toContain("infinity");
    for (const kind of ["concave mirror", "convex mirror", "convex lens", "concave lens"] as const) {
      for (const [u, f] of [[30, 10], [20, 10], [15, 10], [5, 10], [12, 10], [10, 10], [100, 10], [8, 10], [40, 40]]) fits(w.rayImage(kind, u, f));
      fits(w.rayImage(kind, 30, 20, { says: "1/f = 1/v + 1/u" }));
    }
    fits(w.planeMirror(), w.planeMirror("30 cm"));
    fits(w.telescope(), w.telescope({ fo: "100 cm", fe: "5 cm", says: "M = fo/fe = 20" }), w.microscope(), w.microscope({ says: "M = mo × me = 100" }));
  });
});
