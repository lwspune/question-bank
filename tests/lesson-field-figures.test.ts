import { describe, expect, it } from "vitest";
import * as f from "@/lib/lessons/fieldFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((w) => w.text);
const fits = (p: FigurePicture) => {
  expect(labelsThatDoNotFit(p), p.alt).toEqual([]);
  expect(p.alt.length).toBeGreaterThan(20);
  expect(p.height).toBeGreaterThan(60);
  expect(p.height).toBeLessThan(470);
  for (const s of p.shapes) if (s.type === "line" || s.type === "poly") for (const [x, y] of s.at) expect(x >= -2 && x <= 562 && y >= -2 && y <= p.height + 2, `${p.alt}: ${x},${y}`).toBe(true);
};
const length = (l: Of<"line">) => Math.hypot(l.at[1][0] - l.at[0][0], l.at[1][1] - l.at[0][1]);
/** The shafts of the force or field arrows, by ink. */
const shafts = (p: FigurePicture, ink: number) => all(p, "line").filter((l) => l.ink === ink && l.at.length === 2);

/** Electricity, magnetism and modern physics (CLASS_SLIDES.md section 5). */
describe("field pictures", () => {
  it("draws the pull of each charge to scale and their resultant", () => {
    const p = f.charges([[0, 0, 1, "+q"], [2, 0, 4, "+4q"], [0, 2, 1, "+q"]], 0, { arrows: ["F₁", "F₂", "F"], join: [[0, 1, "2a"], [0, 2, "2a"]] });
    const [a, b] = shafts(p, 0);
    expect(length(a) / length(b)).toBeGreaterThan(2.5);
    expect(said(p)).toEqual(expect.arrayContaining(["F₁", "F₂", "F", "2a"]));
    fits(p);
    fits(f.charges([[0, 0, 1, "+q"], [2, 0, -1, "−q"]], [1, 1.732], { join: [[0, 1, "a"], [-1, 0, "a"], [-1, 1, "a"]] }));
    fits(f.charges([[0, 0, 1, "+q"], [1, 0, 1, "+q"], [1, 1, 1, "+q"], [0, 1, 1, "+q"]], 0));
    const mid = f.charges([[0, 0, 2, "+2q"], [2, 0, 2, "+2q"]], [1, 0]);
    expect(mid.alt).toContain("zero");
    fits(mid);
    fits(f.charges([[0, 0, 1, "q"], [3, 0, -8, "−8q"]], [1, 0]));
    expect(() => f.charges([[0, 0, 1], [1, 0, 1]], [1, 0])).toThrow();
  });
  it("traces field lines, more of them for the larger charge, and marks the neutral point", () => {
    const like = f.fieldLines([4, 1], ["+4q", "+q"]);
    expect(said(like)).toContain("N");
    const n = all(like, "circle").find((c) => c.r === 5)!;
    expect(n.x).toBeCloseTo(180 + 200 * (2 / 3), 0);
    for (const p of [like, f.fieldLines([1], ["+q"]), f.fieldLines([-1], ["−q"]), f.fieldLines([1, -1], ["+q", "−q"]), f.fieldLines([-1, -1]), f.fieldLines([1, -4], ["+q", "−4q"])]) fits(p);
  });
  it("draws dipoles, charged bodies and equipotentials", () => {
    for (const a of [0, 30, 60, 90, 120, 150, 180, -45]) {
      fits(f.dipoleInField(a));
      fits(f.dipoleInField(a, { kind: "magnet" }));
    }
    const d = f.dipolePoints();
    expect(length(shafts(d, 1)[0])).toBeGreaterThan(1.8 * length(shafts(d, 0)[0]));
    fits(d);
    for (const s of ["shell", "solid", "sheet", "wire"] as const) fits(f.charged(s));
    for (const s of ["shell", "solid"] as const) fits(f.charged(s, { show: "V" }));
    for (const k of ["point", "uniform", "dipole"] as const) fits(f.equipotentials(k));
    fits(f.equipotentials("point", ["30 V", "20 V", "10 V"]));
    fits(f.equipotentials("uniform", ["40 V", "30 V", "20 V", "10 V"]));
  });
  it("draws capacitors, with fewer field lines inside a dielectric", () => {
    const plain = f.capacitor({ gap: "d", area: "A", battery: "12 V" });
    const slab = f.capacitor({ slab: { k: 3, fills: 0.5, says: "K = 3" } });
    expect(shafts(slab, 0).length).toBeGreaterThan(shafts(plain, 0).length);
    for (const p of [plain, slab, f.capacitor({ slab: { k: 5 } }), f.capacitor({ slab: { k: 2, fills: 0.5, side: true }, gap: "d" })]) fits(p);
    for (const items of [["2 µF", "3 µF"], [["2 µF", "3 µF"]], ["6 µF", ["1 µF", "2 µF", "3 µF"]], ["C", "C", "C", "C"], [["4 µF", "4 µF"], ["2 µF", "2 µF"]]] as (string | string[])[][]) fits(f.capacitorNet(items, "10 V"));
  });
  it("draws wires, loops and coils", () => {
    const w = f.wireField("out");
    const [a, b] = shafts(w, 1);
    expect(length(a) / length(b)).toBeGreaterThan(1.7);
    for (const p of [w, f.wireField("in", [[1, "B"]]), f.wireField("out", [[1, "B"], [3, "B/3"]]), f.twoWires(2, 2), f.twoWires(2, -3, { gap: "d", says: ["2 A", "3 A"] }), f.twoWires(1, 1, { at: 0.5 }), f.twoWires(1, -1, { at: 0.5, gap: "d" }), f.twoWires(1, 3, { at: 2 }), f.twoWires(3, -1, { at: -0.5 })]) fits(p);
    for (const a of [360, 270, 180, 120, 90, 60, 30]) {
      fits(f.arcField(a));
      fits(f.arcField(a, { clockwise: true, field: "B = ?" }));
    }
    for (const p of [f.loopAxis(), f.loopAxis({ at: 0.5 }), f.loopAxis({ at: 3 }), f.solenoid(), f.solenoid({ turns: 14, length: "L" }), f.toroid()]) fits(p);
  });
  it("draws moving charges with radii to scale", () => {
    const p = f.inField([[1, 1, "p"], [2, 1, "α"]]);
    expect(said(p)).toEqual(expect.arrayContaining(["p", "α", "v", "F"]));
    for (const x of [p, f.inField([[1, 1, "proton"]], { radius: "r" }), f.inField([[1, -1, "e⁻"]], { out: true }), f.inField([[1, 1, "+q"], [1, -1, "−q"]]), f.inField([[1, 1, "p"], [1.41, 1, "d"], [2, 1, "t"]]), f.velocitySelector(), f.cyclotron(), f.cyclotron(3), f.cyclotron(8)]) fits(x);
    for (const a of [10, 30, 45, 60, 80]) fits(f.helix(a, { radius: "r" }));
  });
  it("draws magnets, materials and hysteresis", () => {
    for (const p of [f.barMagnet(), f.barMagnet({ points: ["A", "Q"], moment: "m" }), f.materials("dia"), f.materials("para", "ferro"), f.materials("dia", "para", "ferro"), f.hysteresis(), f.hysteresis({ compare: ["soft iron", "steel"] })]) fits(p);
  });
  it("draws induction: flux falls as the coil turns", () => {
    const through = (a: number) => all(f.flux(a), "line").filter((l) => l.ink === 0).length;
    expect(through(0)).toBeGreaterThan(through(60));
    expect(through(90)).toBe(0);
    for (const a of [0, 30, 45, 60, 90, 120]) fits(f.flux(a));
    for (const p of [f.rails(), f.generator(), f.generator({ curve: "both" }), f.twoCoils(), f.twoCoils({ says: ["P", "S"] }), f.transformer(100, 200), f.transformer(1000, 50, ["220 V", "11 V"]), f.transformer(5, 5)]) fits(p);
  });
  it("draws the photoelectric pictures", () => {
    const s = f.stoppingPotential([{ f0: 4, says: "A" }, { f0: 6, says: "B" }]);
    const [a, b] = all(s, "line").filter((l) => l.ink !== undefined && l.at.length === 2);
    const slope = (l: Of<"line">) => (l.at[1][1] - l.at[0][1]) / (l.at[1][0] - l.at[0][0]);
    expect(slope(a)).toBeCloseTo(slope(b), 1);
    for (const p of [s, f.stoppingPotential([{ f0: 5 }]), f.stoppingPotential([{ f0: 2, says: "Na" }, { f0: 8, says: "Pt" }]), f.photoSetup(), f.photoCurrent([{ stop: 1, sat: 2, says: "2I" }, { stop: 1, sat: 1, says: "I" }]), f.photoCurrent([{ stop: 1, sat: 1, says: "ν₁" }, { stop: 2, sat: 1, says: "ν₂" }])]) fits(p);
  });
  it("draws atoms and nuclei", () => {
    for (const p of [f.hydrogen(), f.hydrogen([[3, 2, "Hα"], [4, 2, "Hβ"], [2, 1, "Lα"]], 4), f.hydrogen([[6, 2], [1, 3]], 6), f.bohr(2), f.bohr(3, ["r", "4r", "9r"]), f.bohr(4), f.decay(1), f.decay(3, ["5 d", "10 d", "15 d"]), f.decay(5), f.decay(4, [], { mark: 2.5, says: "?" }), f.bindingEnergy(), f.bindingEnergy({ regions: true })]) fits(p);
  });
  it("draws hysteresis branches that only rise with H, steel wider than soft iron", () => {
    for (const p of [f.hysteresis(), f.hysteresis({ compare: ["soft iron", "steel"] })]) {
      for (const l of all(p, "line").filter((l) => l.ink === 0 && l.at.length > 20)) {
        const pts = l.at[0][0] < l.at[l.at.length - 1][0] ? l.at : [...l.at].reverse();
        pts.slice(1).forEach(([, y], i) => expect(y).toBeLessThanOrEqual(pts[i][1] + 0.2));
      }
    }
    const c = f.hysteresis({ compare: ["soft iron", "steel"] });
    // The dots, in order: retentivity then coercivity, for each loop.
    const [br1, hc1, br2, hc2] = all(c, "circle");
    expect(br2.x - hc2.x).toBeGreaterThan(2.5 * (br1.x - hc1.x));
    expect(hc1.y - br1.y).toBeGreaterThan(hc2.y - br2.y);
  });
  it("joins each transformer coil to its two terminals without a wire across it", () => {
    for (const [np, ns] of [[100, 200], [1000, 50], [5, 5]]) {
      const p = f.transformer(np, ns);
      for (const l of all(p, "line").filter((l) => l.ink === undefined))
        l.at.slice(1).forEach(([x, y], i) => expect(x === l.at[i][0] && Math.abs(y - l.at[i][1]) > 40, `${x}`).toBe(false));
      fits(p);
    }
  });
  it("ends the helix's radius and pitch marks on the curve", () => {
    for (const a of [30, 45, 60, 80]) {
      const p = f.helix(a, { radius: "r" });
      const curve = all(p, "line").find((l) => l.ink === 0 && l.at.length > 20)!;
      const near = ([x, y]: number[]) => Math.min(...curve.at.map((q) => Math.hypot(q[0] - x, q[1] - y)));
      const plain = all(p, "line").filter((l) => l.ink === undefined && l.at.length === 2 && l.at[0][0] === l.at[1][0]);
      expect(near(plain.find((l) => !l.dashed && Math.abs(l.at[1][1] - l.at[0][1]) > 20)!.at[1]), `${a}`).toBeLessThan(4);
      for (const l of plain.filter((l) => l.dashed)) expect(near(l.at[0]), `${a}`).toBeLessThan(4);
    }
  });
  it("keeps labels clear at harder inputs", () => {
    const long = "abcdefgh 12";
    for (const p of [
      f.charges([[0, 0, 1, "+q"], [1, 0, -1, "−q"], [2, 0, 1, "+q"], [3, 0, -1, "−q"], [1.5, 1, 2, "+2q"]], 4),
      f.charges([[0, 0, 5, "+5 µC"], [10, 0, 5, "+5 µC"]], [5, 0.2]),
      f.fieldLines([1, -1], ["+10 µC", "−10 µC"]),
      f.dipoleInField(5, { field: "E = 10⁵", force: ["F = qE", "F = qE"] }),
      f.charged("shell", { size: "10 cm" }),
      f.capacitor({ gap: "2 mm", area: "100 cm²", battery: "100 V", slab: { k: 6, says: "mica K=6" } }),
      f.capacitorNet([long, [long, long]], "100 V"),
      f.wireField("out", [[1, "4 µT"], [2, "2 µT"], [4, "1 µT"]], { says: "10 A" }),
      f.twoWires(10, -10, { says: ["10 A", "10 A"], gap: "10 cm", force: "F/L = ?" }),
      f.inField([[1, 1, "proton"], [1, 1, "deuteron"]]),
      f.barMagnet({ points: ["axial", "equator"], moment: "2 A m²" }),
      f.rails({ v: "5 m/s", length: "50 cm", field: "B = 0.4 T in", resistor: "10 Ω", current: "I = ?" }),
      f.decay(3, ["1620 years", "3240 years", "4860 years"]),
      f.hydrogen([[2, 1], [3, 1], [4, 1], [5, 1]], 5),
    ]) fits(p);
  });
  it("widens a capacitor bank to hold its labels", () => {
    const p = f.capacitorNet(["abcdefgh 12", ["abcdefgh 12", "abcdefgh 12"]], "100 V");
    const upright = all(p, "line").filter((l) => l.ink === undefined && l.at.length === 2 && l.at[0][0] === l.at[1][0] && Math.abs(l.at[1][1] - l.at[0][1]) > 50).map((l) => l.at[0][0]);
    const [left, right] = [Math.min(...upright.filter((x) => x > 280)), Math.max(...upright.filter((x) => x < 500))];
    expect(right - left).toBeGreaterThan("abcdefgh 12".length * 11);
    fits(p);
  });
});
