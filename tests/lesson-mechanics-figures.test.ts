import { describe, expect, it } from "vitest";
import * as m from "@/lib/lessons/mechanicsFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((w) => w.text);
type P = [number, number];
const long = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** Arrow shafts: inked two point lines. */
const shafts = (p: FigurePicture) => all(p, "line").filter((l) => l.ink !== undefined && l.at.length === 2).map((l) => long(l.at[0], l.at[1]));

/** Every side drawn, circles as many short sides. */
const sides = (p: FigurePicture): [P, P][] =>
  p.shapes.flatMap((s): [P, P][] => {
    if (s.type === "line") return s.at.slice(1).map((b, i) => [s.at[i], b]);
    if (s.type === "poly") return s.at.map((a, i) => [a, s.at[(i + 1) % s.at.length]]);
    if (s.type !== "circle") return [];
    const at = (i: number): P => [s.x + s.r * Math.cos(i / 20), s.y + s.r * Math.sin(i / 20)];
    return Array.from({ length: 126 }, (_, i) => [at(i), at(i + 1)]);
  });
/** Words a line runs through. */
const crossed = (p: FigurePicture) =>
  all(p, "words")
    .filter((w) => {
      const wide = w.text.length * 11;
      const left = w.side === "start" ? w.x : w.side === "end" ? w.x - wide : w.x - wide / 2;
      return sides(p).some(([a, b]) => {
        const n = Math.ceil(long(a, b) / 3) + 1;
        return Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]).some(([x, y]) => x > left + 1 && x < left + wide - 1 && Math.abs(y - w.y) < 9);
      });
    })
    .map((w) => w.text);
const fits = (...list: FigurePicture[]) => {
  for (const p of list) {
    expect(labelsThatDoNotFit(p), p.alt).toEqual([]);
    expect(crossed(p), p.alt).toEqual([]);
    expect(p.alt.length).toBeGreaterThan(20);
    expect(p.height).toBeLessThan(460);
    for (const [a, b] of sides(p)) for (const [x, y] of [a, b]) {
      expect(x, p.alt).toBeGreaterThanOrEqual(-1);
      expect(x, p.alt).toBeLessThanOrEqual(561);
      expect(y, p.alt).toBeGreaterThanOrEqual(-1);
      expect(y, p.alt).toBeLessThanOrEqual(p.height + 1);
    }
  }
};

describe("forces and motion", () => {
  it("draws force arrows to scale", () => {
    const p = m.forces([[90, 50, "N"], [270, 50, "mg"], [0, 100, "F = 100 N"], [180, 25, "f"]], { ground: true });
    const [n, , f, fr] = shafts(p);
    expect(f / n).toBeCloseTo(2, 1);
    expect(f / fr).toBeCloseTo(4, 1);
    fits(p, m.forces([[30, 10, "T"], [150, 10, "T"], [270, 10, "W"]], { body: "ball" }), m.forces([[0, 1, "a force"], [45, 1000, "big one"]]));
  });
  it("puts a block or a rolling body on a slope", () => {
    const p = m.slope(30, { forces: [["weight", 100, "mg"], ["normal", 87, "N"], ["up", 50, "f"]], height: "h" });
    const [w, n] = shafts(p);
    expect(n / w).toBeCloseTo(0.87, 2);
    fits(p, m.slope(10), m.slope(60, { body: "ring", height: "h = 7 m", length: "s = 14 m", base: "x" }), m.slope(45, { body: "sphere", forces: [["down", 5, "mg sin θ"]] }), m.slope(75, { forces: [["weight", 10, "mg"], ["normal", 3, "N"]] }));
  });
  it("hangs blocks on a pulley and pulls blocks in a row", () => {
    fits(m.pulley("hang", [3, 5], { tension: "T", accel: "a" }), m.pulley("table", ["m₁", "m₂"], { tension: "T", accel: "a" }), m.pulley("slope", [10, 2.5], { angle: 30, tension: "T" }), m.pulley("slope", [2, 2], { angle: 60, accel: "a" }));
    fits(m.train([2, 3, 5], "F = 20 N", { tensions: ["T₁", "T₂"] }), m.train([10, 1], "20 N"));
  });
  it("adds two vectors head to tail", () => {
    const p = m.vectors([3, 0, "3 N"], [4, 90, "4 N"], { sum: "5 N" });
    const [a, b, r] = shafts(p);
    expect(b / a).toBeCloseTo(4 / 3, 1);
    expect(r / a).toBeCloseTo(5 / 3, 1);
    fits(p, m.vectors([5, 0, "u"], [5, 120, "v"], { sum: "R", angle: "120°" }), m.vectors([8, 30, "v₁"], [3, 210, "v₂"], { difference: "v₁ − v₂" }), m.vectors([20, 180, "rain"], [2, 270, "man"]));
  });
  it("throws a projectile to scale, with range and height", () => {
    const p = m.projectile(20, 45);
    expect(said(p)).toContain("R = 40 m");
    expect(said(p)).toContain("H = 10 m");
    const path = all(p, "line").find((l) => l.at.length > 10)!.at;
    const xs = path.map((q) => q[0]);
    const ys = path.map((q) => q[1]);
    expect((Math.max(...xs) - Math.min(...xs)) / (Math.max(...ys) - Math.min(...ys))).toBeCloseTo(4, 1);
    fits(p, m.projectile(10, 85), m.projectile(50, 5), m.projectile(20, 0, { from: 45 }), m.projectile(20, 30, { second: 60 }), m.projectile(30, 60, { from: 40, range: "x = ?", height: false }), m.projectile(10, 90));
  });
  it("crosses a river", () => {
    fits(m.river({ boat: 5, stream: 3, width: "100 m" }), m.river({ boat: 5, stream: 3, aim: 36.87, width: "d" }), m.river({ boat: 2, stream: 6 }), m.river({ boat: 10, stream: 1, aim: 60 }));
  });
  it("shows a collision before and after", () => {
    const p = m.collision([[2, 6], [1, 0]], [[2, 2], [1, 8]]);
    expect(said(p)).toContain("before");
    expect(said(p)).toContain("at rest");
    fits(p, m.collision([[1, 10], [1, -10]], [[2, 0]]), m.collision([[5, 3, "m", "u"]], [[2, -4, "m₁", "v₁"], [3, 8, "m₂", "v₂"]]));
  });
});

describe("circles and rotation", () => {
  it("shows the four circular motions", () => {
    fits(m.turn(), m.turn({ speed: "v = 20 m/s", force: "friction", radius: "r = 50 m" }));
    for (const a of [10, 30, 60]) fits(m.banked(a, { radius: "r" }), m.banked(a, { friction: "in" }), m.banked(a, { friction: "out" }), m.conical(a, { length: "L = 1 m", radius: "r", height: "h" }));
    fits(m.verticalCircle(), m.verticalCircle({ top: "v = √(rg)", bottom: "v = √(5rg)", side: "√(3rg)", tension: true }), m.verticalCircle({ angle: 60, radius: "r" }), m.verticalCircle({ angle: 150, point: "P" }));
  });
  it("draws rotating bodies with their axes", () => {
    for (const body of ["ring", "disc", "rod", "sphere", "shell", "cylinder"] as const) {
      for (const axis of ["centre", "diameter", "tangent", "end"] as const) {
        fits(m.spin(body, { axis, says: "I = MR²/2" }), m.spin(body, { axis, shift: "h = R" }));
      }
    }
    fits(m.perpendicular(), m.perpendicular("disc"));
  });
  it("balances a see-saw and turns a spanner", () => {
    const p = m.seesaw([[-2, 30, "30 N"], [3, 20, "20 N"]]);
    const [a, b] = shafts(p);
    expect(a / b).toBeCloseTo(1.5, 1);
    fits(p, m.seesaw([[0, 10, "W"], [100, 5, "5 g"]], { pivot: 40, ends: [0, 100], unit: "cm" }), m.seesaw([[-1, 5, "5 N"], [1, 5, "5 N"], [2, -10, "10 N"]]));
    fits(m.torque(90), m.torque(30, { arm: "r = 0.5 m", force: "F = 10 N" }), m.torque(150));
  });
});

describe("gravity", () => {
  it("draws the orbit to scale", () => {
    const p = m.orbit([[1, "h = R"]]);
    const [planet, path] = all(p, "circle");
    expect(path.r / planet.r).toBeCloseTo(2, 5);
    fits(p, m.orbit([[0.1, "h"]]), m.orbit([[1, "A"], [3, "B"]], { velocity: "v" }), m.orbit([[6, "h = 6R"]], { planet: "M", radius: "R" }));
  });
  it("plots g against distance from the centre", () => {
    fits(m.gravityGraph(), m.gravityGraph([[0.5, "g/2"], [2, "g/4"]]), m.gravityGraph([[1, "g"], [3, "g/9"]]));
  });
});

describe("liquids", () => {
  it("draws tanks, tubes and drops", () => {
    fits(m.depthTank([[0.3, "P₁"], [0.9, "P₂"]]), m.depthTank([[1, "bottom"]], { liquid: "water", h: "h" }));
    fits(m.leak(1, 0.5), m.leak(20, 5, { height: "H = 20 m", depth: "h = 5 m", range: "x = ?" }), m.leak(10, 9), m.leak(10, 1));
    fits(m.utube([[6, "water", "10 cm"]], [[4, "water", "x"], [3, "oil", "5 cm"]]), m.utube([[5, "Hg"]], [[5, "Hg"]]));
    fits(m.pipe(2, 1, { wide: ["v₁", "P₁"], narrow: ["v₂", "P₂"] }), m.pipe(3, 2.5), m.pipe(6, 1, { wide: ["2 m/s"], narrow: ["72 m/s"] }));
    fits(m.capillary([[1, "h"], [0.5, "2h"]]), m.capillary([[-1, "Hg"]]), m.capillary([[1, "r"], [2, "r/2"], [4, "r/4"]]));
    fits(m.contact(30), m.contact(90), m.contact(140, "140°"));
    fits(m.drops(8), m.drops(27, { small: "r", big: "R = 3r" }), m.drops(1000));
    fits(m.drag(), m.drag({ weight: "W", up: "U", drag: "6πηrv", speed: "v" }));
    fits(m.rod("stretch", { length: "L", extra: "ΔL", force: "F" }), m.rod("heat", { length: "L = 2 m", extra: "ΔL = 1 mm" }));
  });
});

describe("heat and gases", () => {
  it("passes heat through slabs and cools", () => {
    fits(m.slabs([[1, "k"]]), m.slabs([[1, "k₁ = 2k"], [2, "k₂"]], { hot: "100 °C", cold: "0 °C", middle: "θ" }), m.slabs([[1, "k₁"], [1, "k₂"]], { parallel: true, hot: "T₁", cold: "T₂" }));
    fits(m.cooling(80, 30), m.cooling(90, 20, [[5, "60 °C"], [10, "45 °C"]]));
    fits(m.blackbody([3000, 5000]), m.blackbody([4000]), m.blackbody([3000, 4000, 6000]));
  });
  it("draws gas in cylinders and boxes", () => {
    fits(m.piston([[0.5, "V"]]), m.piston([[0.4, "V"], [0.8, "2V"]], { heat: "in" }), m.piston([[0.8, "V₁"], [0.3, "V₂"]], { heat: "out" }), m.molecules(), m.molecules([{ n: 8, speed: 1, says: "300 K" }, { n: 8, speed: 2, says: "1200 K" }]));
  });
  it("draws p-V paths through their points", () => {
    const p = m.pv([[1, 4, "A"], [4, null, "B"]], ["T"]);
    const path = all(p, "line").find((l) => l.at.length > 10)!.at;
    expect(path[path.length - 1][1]).toBeGreaterThan(path[0][1]);
    fits(p);
    const cycle = m.pv([[1, 1, "A"], [1, 3, "B"], [3, 3, "C"], [3, 1, "D"]], ["V", "P", "V", "P"], { shade: "W = 4PV" });
    expect(said(cycle)).toContain("W = 4PV");
    expect(all(cycle, "poly").some((s) => s.fill !== undefined && s.at.length > 3)).toBe(true);
    fits(cycle, m.pv([[1, 4, "A"], [3, null, "B"], [3, 1, "C"]], ["Q", "V", "line"], { shade: "W" }), m.pvFrom(1, 8, 3, ["P", "T", "Q"]), m.pvFrom(1, 8, 2, ["T", "Q"]), m.pvFrom(2, 4, 1, ["T", "Q"]), m.pv([[1, 2, ""], [3, 2, ""]], ["P"], { under: "W = PΔV" }));
  });
  it("shows the energy flow of an engine and a fridge", () => {
    fits(m.engine("engine", { qh: 100, qc: 60 }), m.engine("fridge", { qh: 500, qc: 400, hot: "300 K", cold: "240 K" }), m.engine("engine", { qh: 10, qc: 1, says: ["Q₁", "Q₂", "W"] }));
  });
});

describe("labels sit by what they name", () => {
  const word = (p: FigurePicture, text: string) => all(p, "words").find((w) => w.text === text)!;
  it("keeps the small drops apart", () => {
    for (const n of [2, 8, 27, 64, 1000]) {
      const list = all(m.drops(n), "circle");
      const small = list.slice(0, -1);
      for (const [i, a] of small.entries()) for (const b of small.slice(i + 1)) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(a.r + b.r);
      expect(list[list.length - 1].r / small[0].r).toBeCloseTo(Math.cbrt(n), 1);
    }
  });
  it("writes the mass inside a block on a slope", () => {
    for (const angle of [20, 30, 45, 60]) {
      const p = m.pulley("slope", [10, 5], { angle, tension: "T", accel: "a" });
      const w = word(p, "10 kg");
      const b = all(p, "poly").find((q) => q.at.length === 4)!.at;
      const c = [b.reduce((a, q) => a + q[0], 0) / 4, b.reduce((a, q) => a + q[1], 0) / 4];
      expect(Math.hypot(w.x - c[0], w.y - c[1]), `${angle}`).toBeLessThan(6);
      fits(p);
    }
  });
  it("hangs the second block clear of the slope", () => {
    for (const angle of [20, 30, 45, 60]) {
      for (const second of [3, "2.5 kg load"]) {
        const p = m.pulley("slope", [2, second], { angle });
        const [wedge, , hung] = all(p, "poly");
        expect(Math.min(...hung.at.map((q) => q[0]))).toBeGreaterThan(Math.max(...wedge.at.map((q) => q[0])) + 2);
        fits(p);
      }
    }
  });
  it("stops the radius lines short of the tension arrows", () => {
    const p = m.verticalCircle({ angle: 60, radius: "r", tension: true });
    const ring = all(p, "circle")[0];
    const radii = all(p, "line").filter((l) => l.ink === undefined && l.at.length === 2 && long(l.at[0], [ring.x, ring.y]) < 1);
    expect(radii.length).toBe(2);
    for (const l of radii) expect(long(l.at[0], l.at[1])).toBeLessThan(ring.r - 55);
  });
  it("keeps the table legs clear of the hanging string", () => {
    const p = m.pulley("table", [2, 3]);
    const upright = all(p, "line").filter((l) => l.at.length === 2 && Math.abs(l.at[0][0] - l.at[1][0]) < 0.1).map((l) => l.at[0][0]);
    const string = Math.max(...all(p, "line").find((l) => l.at.length > 5)!.at.map((q) => q[0]));
    for (const x of upright) expect(string - x).toBeGreaterThan(50);
  });
  it("draws the arrow to the centre above the normal force", () => {
    for (const a of [15, 30, 60]) {
      const p = m.banked(a, { radius: "r" });
      expect(word(p, "to centre, r").y).toBeLessThan(word(p, "N").y - 24);
    }
  });
  it("writes the depth of the hole beside its own mark, and the key clear of the tube", () => {
    const tank = m.leak(20, 5, { depth: "h = 5 m" });
    const hole = all(tank, "circle")[0];
    expect(word(tank, "h = 5 m").x).toBeGreaterThan(hole.x + 34);
    const tube = m.utube([[6, "water", "10 cm"]], [[4, "water", "x"], [3, "oil", "5 cm"]]);
    const keys = all(tube, "poly").slice(-2);
    const walls = Math.max(...all(tube, "line").flatMap((l) => l.at.map((q) => q[1])));
    for (const k of keys) expect(Math.min(...k.at.map((q) => q[1]))).toBeGreaterThan(walls);
    for (const name of ["water", "mercury"]) {
      const p = m.utube([[6, name, "10 cm"]], [[4, name, "x"], [3, "kerosene", "5 cm"]]);
      fits(p);
      const key = word(p, "kerosene");
      expect(Math.abs(key.y - word(p, name).y)).toBeLessThan(2);
    }
  });
  it("names the three ways beside the ends of their curves", () => {
    const p = m.pvFrom(1, 8, 3, ["P", "T", "Q"]);
    for (const name of ["isobaric", "isothermal", "adiabatic"]) expect(word(p, name).y).toBeLessThan(word(p, "V₁").y - 20);
  });
});
