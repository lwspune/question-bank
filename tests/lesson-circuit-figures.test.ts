import { describe, expect, it } from "vitest";
import { acCurves, bands, bridge, circuit, diodeCurve, gates, growthDecay, lcr, metreBridge, phasors, potentiometer, rectified, rectifier, resonance, transistor } from "@/lib/lessons/circuitFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((w) => w.text);
const fits = (...list: FigurePicture[]) => list.forEach((p) => {
  expect(labelsThatDoNotFit(p)).toEqual([]);
  expect(p.shapes.filter((s) => !s.type)).toEqual([]);
  const points = p.shapes.flatMap((s) => (s.type === "poly" || s.type === "line" ? s.at : []));
  for (const [x, y] of points) {
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThanOrEqual(560);
    expect(y).toBeGreaterThanOrEqual(0);
    expect(y).toBeLessThanOrEqual(p.height);
  }
});
const inked = (p: FigurePicture, ink: number) => all(p, "line").filter((l) => l.ink === ink);

/** Circuits, gates, phasors and the curves that go with them (CLASS_SLIDES.md section 5). */
describe("circuit pictures", () => {
  it("draws series, parallel and mixed circuits with a value beside each part", () => {
    const p = circuit(["cell 6 V", "switch", "A"], ["R 2 Ω", [["R 3 Ω"], ["R 6 Ω"]]]);
    expect(said(p)).toEqual(expect.arrayContaining(["6 V", "2 Ω", "3 Ω", "6 Ω", "A"]));
    expect(p.alt).toMatch(/parallel/);
    fits(p, circuit("ac 230 V", ["R 100 Ω", "L 0.5 H", "C 20 µF"]), circuit("battery 12 V", [[["R 2 Ω"], ["R 3 Ω"], ["R 6 Ω"]]]));
    fits(circuit("cell E", [[["R 4 Ω", "R 2 Ω"], ["C 5 µF"]], "lamp", "G"]), circuit("cell", ["diode", "zener 6 V", "LED", "V", "switch closed"]));
    expect(() => circuit("cell", Array<string>(12).fill("R 100 Ω"))).toThrow(/wide/);
    expect(() => circuit("cell", ["thing"])).toThrow(/Unknown/);
  });
  it("draws the bridges to scale", () => {
    fits(bridge(["10 Ω", "20 Ω", "15 Ω", "30 Ω"], { balanced: true }), bridge(["P", "Q", "R", "S"], { middle: "5 Ω" }));
    const jockey = (l: number) => metreBridge(l, "X", "10 Ω");
    const at = (p: FigurePicture) => all(p, "circle").at(-1)!.x;
    expect(at(jockey(40)) - at(jockey(20))).toBeCloseTo(100, 6);
    expect(said(jockey(40))).toEqual(expect.arrayContaining(["40 cm", "60 cm"]));
    for (const l of [5, 20, 50, 80, 95]) fits(jockey(l));
    const one = potentiometer(400, [[100, "E₁"]]);
    const two = potentiometer(400, [[300, "E₁"], [200, "E₂"]]);
    expect(all(two, "circle").filter((c) => c.r === 6).map((c) => c.x)).toEqual([415, 290]);
    fits(one, two, potentiometer(10, [[9.5, "E"]], "m"), potentiometer(400, [[20, "E"]]));
  });
  it("works out each gate's output", () => {
    const p = gates(["OR", ["AND", "A", "B"], ["NOT", "C"]], { A: 1, B: 0, C: 0 });
    expect(said(p)).toContain("Y = 1");
    expect(said(gates(["NOR", "A", "B"], { A: 1, B: 0 }))).toContain("Y = 0");
    expect(said(gates(["XOR", "A", "B"], { A: 1, B: 1 }))).toContain("Y = 0");
    expect(said(gates(["NAND", "A", "A"], { A: 1 })).filter((t) => t.startsWith("A"))).toEqual(["A = 1"]);
    fits(p, gates(["NOT", "A"]), gates(["AND", ["NAND", "A", "A"], ["NAND", "B", "B"]], { A: 0, B: 1 }));
    fits(gates(["NAND", ["NAND", "A", ["NAND", "A", "B"]], ["NAND", "B", ["NAND", "A", "B"]]], { A: 1, B: 0 }));
    fits(gates(["OR", ["NOT", "A"], ["NOT", "B"]]));
  });
  it("draws the rectifiers, the transistor and the bands", () => {
    fits(rectifier("half"), rectifier("full"), rectified("half"), rectified("full"), rectified("full", true));
    fits(transistor(), transistor({ rb: "100 kΩ", rc: "1 kΩ", vbb: "VBB = 2 V", vcc: "VCC = 10 V" }));
    fits(bands("conductor", "semiconductor", "insulator"), bands(["n-type", "0.05 eV"], ["p-type", "0.05 eV"]), bands(["semiconductor", "1.1 eV"]));
    fits(diodeCurve("diode"), diodeCurve("zener", "0.7 V", "Vz = 6 V"));
  });
  it("draws phasors and AC curves with the right phase gap", () => {
    fits(phasors("R"), phasors("L"), phasors("C"));
    const p = lcr(3, 6, 2);
    const [v] = inked(p, 1);
    const [[x1, y1], [x2, y2]] = v.at;
    expect((y1 - y2) / (x2 - x1)).toBeCloseTo(4 / 3, 6);
    fits(p, lcr(4, 2, 5), lcr(5, 3, 3), lcr(1, 10, 1), lcr(10, 1, 0), lcr(8, 6, 0, ["R", "XL", "XC", "Z"]));
    fits(acCurves(0), acCurves(90), acCurves(-90), acCurves(45), acCurves(-30, ["emf", "current"]));
    expect(said(acCurves(-90))).toContain("90°");
  });
  it("draws resonance sharper for a larger Q, and growth and decay", () => {
    const p = resonance([["small R", 8], ["large R", 2]]);
    const peaks = [...inked(p, 0).filter((l) => l.at.length > 20), ...inked(p, 1).filter((l) => l.at.length > 20)].map((l) => Math.min(...l.at.map((q) => q[1])));
    expect(peaks[0]).toBeLessThan(peaks[1]);
    fits(p, resonance([["R", 1]], true), resonance([["R = 10 Ω", 10], ["R = 40 Ω", 2.5]], true));
    fits(growthDecay("growth", { top: "q₀", tau: "RC", y: "q" }), growthDecay("decay", { top: "V₀", tau: "τ = L/R" }), growthDecay("both"), growthDecay("halves", { top: "N₀", tau: "T" }));
  });
  it("keeps upright lines off the potentiometer's lengths, whatever the two lengths are", () => {
    for (const [a, b] of [[300, 200], [200, 300], [100, 120], [20, 30], [390, 400], [250, 250]]) {
      const p = potentiometer(400, [[a, "E₁"], [b, "E₂"]]);
      for (const w of all(p, "words").filter((w) => w.text.includes(":"))) {
        const half = (w.text.length * 12) / 2;
        const across = all(p, "line").filter(({ at: [[x1, y1], [x2, y2]] }) => x1 === x2 && Math.abs(x1 - w.x) < half && Math.min(y1, y2) < w.y + 12 && Math.max(y1, y2) > w.y - 12);
        expect(across).toEqual([]);
      }
    }
  });
  it("puts a single gate in the middle and keeps half life labels apart", () => {
    const x = said(gates(["NOT", "A"])) && all(gates(["NOT", "A"]), "words").map((w) => w.x);
    expect((Math.min(...x) + Math.max(...x)) / 2).toBeGreaterThan(230);
    expect((Math.min(...x) + Math.max(...x)) / 2).toBeLessThan(330);
    const y = all(growthDecay("halves"), "words").filter((w) => w.text.startsWith("N₀/")).map((w) => w.y);
    expect(y[2] - y[1]).toBeGreaterThanOrEqual(24);
  });
});
