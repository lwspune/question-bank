import { describe, expect, it } from "vitest";
import * as c from "@/lib/lessons/chemistryFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((w) => w.text);
const word = (p: FigurePicture, text: string) => all(p, "words").find((w) => w.text === text)!;
const fits = (...list: FigurePicture[]) => list.forEach((p) => {
  expect(labelsThatDoNotFit(p)).toEqual([]);
  expect(p.alt.length).toBeGreaterThan(10);
});
/** The arrows' shafts: two-point lines of one ink. */
const shafts = (p: FigurePicture, ink: number) => all(p, "line").filter((l) => l.ink === ink && l.at.length === 2);

describe("reaction maps", () => {
  it("joins a row of compounds, turning when the row is full or falling into a column", () => {
    const p = c.reactionChain("C₂H₅OH", ["PCC", "", "CH₃CHO"], ["KMnO₄", "heat", "CH₃COOH"]);
    expect(said(p)).toEqual(expect.arrayContaining(["PCC", "KMnO₄", "heat", "CH₃COOH"]));
    expect(word(p, "C₂H₅OH").x).toBeLessThan(word(p, "CH₃CHO").x);
    fits(
      p,
      c.reactionChain("C₆H₅NH₂", ["NaNO₂ + HCl", "273 K", "C₆H₅N₂Cl"], ["CuCN/KCN", "", "C₆H₅CN"], ["H₃O⁺", "heat", "C₆H₅COOH"], ["SOCl₂", "", "C₆H₅COCl"]),
      c.reactionChain("2-methylpropan-2-ol", ["conc. H₂SO₄", "443 K", "2-methylpropene"], ["HBr, peroxide", "", "1-bromo-2-methylpropane"]),
    );
  });
  it("branches from one compound, one line down for each reagent", () => {
    const p = c.reactionBranch("phenol", ["Br₂ water", "", "2,4,6-TBP"], ["Zn dust", "heat", "benzene"], ["CHCl₃ + NaOH", "", "salicylaldehyde"]);
    expect(word(p, "2,4,6-TBP").y).toBeLessThan(word(p, "benzene").y);
    fits(p, c.reactionBranch("C₂H₅Br", ["aq. KOH", "", "C₂H₅OH"], ["alc. KOH", "heat", "C₂H₄"], ["KCN", "", "C₂H₅CN"], ["AgCN", "", "C₂H₅NC"]));
    expect(() => c.reactionBranch("a very long compound name here", ["a very long reagent name", "", "another very long name"])).toThrow(/Too wide/);
  });
  it("goes round a cycle of three or four", () => {
    fits(
      c.reactionCycle(["N₂", "NO", "NO₂"], [["O₂", "arc"], ["O₂", ""], ["light", ""]]),
      c.reactionCycle(["C₂H₅OH", "C₂H₄", "C₂H₅Br", "C₂H₅MgBr"], [["H₂SO₄", "443 K"], ["HBr", ""], ["Mg", "ether"], ["H₂O", ""]]),
    );
    expect(() => c.reactionCycle(["A", "B"], [["x", ""], ["y", ""]])).toThrow();
  });
});

describe("graphs", () => {
  it("halves a first order reaction in equal times and ends a zero order one at twice the half-life", () => {
    const first = c.kineticsGraph(1, "concentration", { a0: 0.8, k: 0.0693 });
    expect(said(first)).toEqual(expect.arrayContaining(["0.8", "0.4", "0.2", "10", "20"]));
    expect(word(first, "20").x - word(first, "10").x).toBeCloseTo(word(first, "10").x - 110, 0);
    const zero = c.kineticsGraph(0, "concentration", { a0: 0.8, k: 0.02 });
    expect(said(zero)).toEqual(expect.arrayContaining(["20", "40"]));
    fits(first, zero, c.kineticsGraph(1, "concentration"), c.kineticsGraph(0, "concentration"));
    for (const order of [0, 1] as const) fits(c.kineticsGraph(order, "rate"), c.kineticsGraph(order, "half-life"));
    fits(c.kineticsGraph(1, "log", { k: 0.02303 }), c.kineticsGraph(1, "log"));
    expect(() => c.kineticsGraph(0, "log")).toThrow();
  });
  it("draws activation energy and enthalpy change to scale, the catalysed peak lower", () => {
    const p = c.energyProfile(75, -40, { catalyst: 45 });
    const [main, cat] = all(p, "line").filter((l) => l.ink !== undefined && l.at.length > 10);
    const top = (l: Of<"line">) => Math.min(...l.at.map((q) => q[1]));
    expect(top(main)).toBeLessThan(top(cat));
    const start = main.at[0][1];
    const end = main.at[main.at.length - 1][1];
    expect((end - start) / (start - top(main))).toBeCloseTo(40 / 75, 2);
    fits(p, c.energyProfile(100, 60, { unit: "kJ/mol", catalyst: 80 }), c.energyProfile(50, -2), c.energyProfile(30, -400), c.energyProfile(200, 190), c.energyProfile(5, -1000));
    expect(() => c.energyProfile(20, 40)).toThrow();
  });
  it("puts more molecules past Ea at the higher temperature, however close the two are", () => {
    const p = c.boltzmann(300, 600);
    const [hot, cold] = all(p, "poly");
    const tall = (q: Of<"poly">) => 210 - Math.min(...q.at.map((v) => v[1]));
    expect(tall(hot)).toBeGreaterThan(tall(cold));
    fits(p, c.boltzmann(), c.boltzmann(300, 301), c.boltzmann(273, 1000, 5));
    expect(() => c.boltzmann(400, 300)).toThrow();
  });
  it("draws every gas law and isotherm", () => {
    for (const k of ["boyle", "boyle-pv", "charles", "charles-celsius", "pressure", "avogadro"] as const) fits(c.gasLaw(k));
    for (const k of ["freundlich", "log", "physical", "chemical"] as const) fits(c.isotherm(k));
  });
  it("boils higher and freezes lower than the solvent", () => {
    const p = c.vapourTemperature();
    expect(word(p, "Tb′").x).toBeGreaterThan(word(p, "Tb").x);
    expect(word(p, "Tf′").x).toBeLessThan(word(p, "Tf").x);
    fits(p);
  });
  it("puts the total above Raoult's line for a positive deviation and below for a negative one", () => {
    const total = (p: FigurePicture) => all(p, "line").find((l) => l.ink === 0)!.at;
    const mid = (p: FigurePicture) => total(p)[30][1];
    const none = c.vapourFraction(400, 700);
    const pos = c.vapourFraction(400, 700, "positive");
    const neg = c.vapourFraction(600, 300, "negative");
    const chord = (p: FigurePicture) => (total(p)[0][1] + total(p)[60][1]) / 2;
    expect(mid(none)).toBeCloseTo(chord(none), 4);
    expect(mid(pos)).toBeLessThan(chord(pos));
    expect(mid(neg)).toBeGreaterThan(chord(neg));
    fits(none, pos, neg, c.vapourFraction(500, 500, "negative"), c.vapourFraction(50, 900, "positive"), c.vapourFraction(900, 50, "negative"));
  });
  it("has the equivalence point at 25 mL, above 7 for a weak acid", () => {
    expect(said(c.titration("strong"))).toContain("equivalence, pH 7");
    expect(said(c.titration("weak", 4.76))).toEqual(expect.arrayContaining(["equivalence, pH 8.7", "pH = pKa"]));
    fits(c.titration("strong"), c.titration("weak"), c.titration("weak", 3), c.titration("weak", 6));
  });
});

describe("cells", () => {
  it("sends electrons from anode to cathode in a galvanic cell", () => {
    const p = c.galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"], "1.10 V");
    const [shaft] = shafts(p, 1);
    expect(shaft.at[1][0]).toBeGreaterThan(shaft.at[0][0]);
    expect(said(p)).toEqual(expect.arrayContaining(["anode (−)", "cathode (+)", "salt bridge", "1.10 V"]));
    fits(p, c.galvanicCell(["Pt", "Fe²⁺, Fe³⁺"], ["Ag", "Ag⁺"]));
  });
  it("sends electrons leftwards, into the cathode, in an electrolytic cell", () => {
    const p = c.electrolyticCell("Na⁺", "Cl⁻", "Na", "Cl₂", "molten NaCl");
    const [cation, anion] = [all(p, "line").find((l) => l.ink === 0 && l.at[0][1] === l.at[1]?.[1])!, shafts(p, 1).find((l) => l.at[0][1] > 100)!];
    expect(cation.at[1][0]).toBeLessThan(cation.at[0][0]);
    expect(anion.at[1][0]).toBeGreaterThan(anion.at[0][0]);
    for (const wire of shafts(p, 1).filter((l) => l.at[0][1] < 100)) expect(wire.at[1][0]).toBeLessThan(wire.at[0][0]);
    // The long plate of the battery is the positive one, on the side marked +.
    const [short, long] = all(p, "line").filter((l) => l.ink === 0 && l.at[0][0] === l.at[1]?.[0]);
    expect(long.at[1][1] - long.at[0][1]).toBeGreaterThan(short.at[1][1] - short.at[0][1]);
    expect(word(p, "+").x).toBeGreaterThan(long.at[0][0]);
    fits(p, c.electrolyticCell("Cu²⁺", "SO₄²⁻", "Cu", "O₂"));
  });
  it("orders potentials highest first, even when they crowd", () => {
    const p = c.potentialLadder(["Zn²⁺/Zn", -0.76], ["Cu²⁺/Cu", 0.34], ["H⁺/H₂", 0]);
    expect(word(p, "+0.34 V").y).toBeLessThan(word(p, "−0.76 V").y);
    fits(p, c.potentialLadder(["Li⁺/Li", -3.05], ["Zn²⁺/Zn", -0.76], ["Fe²⁺/Fe", -0.44], ["Ni²⁺/Ni", -0.25], ["H⁺/H₂", 0], ["Cu²⁺/Cu", 0.34], ["Ag⁺/Ag", 0.8], ["F₂/F⁻", 2.87]));
  });
});

describe("electrons and orbitals", () => {
  const arrows = (p: FigurePicture) => all(p, "line").filter((l) => l.at.length === 3 && l.ink !== undefined);
  it("fills boxes by Hund's rule, on one row or more", () => {
    const p = c.electronBoxes([["3d", 6], ["4s", 2]], { before: "[Ar]" });
    expect(arrows(p)).toHaveLength(8);
    fits(p, c.electronBoxes([["4f", 14], ["5d", 1], ["6s", 2]], { before: "[Xe]" }), c.electronBoxes([["3d", 10], ["4s", 2], ["4p", 6]], { bracket: [5, 8, "sp³"] }), c.electronBoxes([["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6], ["3d", 10], ["4s", 2], ["4p", 6]]));
    expect(() => c.electronBoxes([["2p", 7]])).toThrow();
  });
  it("fills 4s before 3d", () => {
    const p = c.fillingOrder("4p", ["4s", "3d"]);
    expect(said(p).indexOf("4s")).toBeLessThan(said(p).indexOf("3d"));
    fits(p, c.fillingOrder(), c.fillingOrder("7s"));
  });
  it("splits d orbitals and pairs first only in a strong field", () => {
    expect(said(c.crystalField("octahedral", 6, "strong"))).toContain("d⁶: 0 unpaired");
    expect(said(c.crystalField("octahedral", 6, "weak"))).toContain("d⁶: 4 unpaired");
    expect(said(c.crystalField("tetrahedral", 7))).toContain("d⁷: 3 unpaired");
    for (let d = 1; d <= 10; d++) fits(c.crystalField("octahedral", d, "strong"), c.crystalField("octahedral", d), c.crystalField("tetrahedral", d));
  });
  it("gives bond order and unpaired electrons from the molecular orbital ladder", () => {
    expect(said(c.moLadder("O₂", 16))).toEqual(expect.arrayContaining(["bond order 2", "2 unpaired"]));
    expect(said(c.moLadder("N₂", 14))).toEqual(expect.arrayContaining(["bond order 3", "0 unpaired"]));
    expect(said(c.moLadder("H₂⁺", 1))).toContain("bond order 0.5");
    fits(c.moLadder("O₂", 16), c.moLadder("C₂", 12), c.moLadder("Ne₂", 20), c.moLadder("He₂⁺", 3));
    expect(() => c.moLadder("Li₂", 6)).toThrow();
  });
  it("draws orbital and hybrid shapes with the right number of lobes", () => {
    expect(all(c.orbitals("dxy"), "poly")).toHaveLength(4);
    fits(c.orbitals("s", "px", "py", "pz"), c.orbitals("dxy", "dx²−y²", "dz²", "dyz"), c.orbitals("dxz"));
    expect(() => c.orbitals()).toThrow();
    for (const [kind, n] of [["sp", 2], ["sp2", 3], ["sp3", 4], ["dsp2", 4], ["sp3d", 5], ["sp3d2", 6]] as const) {
      expect(all(c.hybrid(kind, "Xe"), "poly")).toHaveLength(n);
      fits(c.hybrid(kind, "Xe"), c.hybrid(kind));
    }
  });
});

describe("solids", () => {
  it("draws the atoms of each cell", () => {
    expect(all(c.unitCell("sc"), "circle")).toHaveLength(8);
    expect(all(c.unitCell("bcc"), "circle")).toHaveLength(9);
    expect(all(c.unitCell("fcc"), "circle")).toHaveLength(14);
    for (const k of ["sc", "bcc", "fcc"] as const) fits(c.unitCell(k), c.unitCell(k, false));
  });
  it("puts 8 tetrahedral and 13 octahedral sites in the cube", () => {
    expect(all(c.holes("tetrahedral"), "circle")).toHaveLength(14 + 8);
    expect(all(c.holes("octahedral"), "circle")).toHaveLength(14 + 13);
    fits(c.holes("tetrahedral"), c.holes("octahedral"));
  });
  it("packs layers and marks defects", () => {
    for (const k of ["square", "hexagonal", "AB", "ABC"] as const) fits(c.packing(k));
    for (const k of ["perfect", "schottky", "frenkel"] as const) fits(c.defect(k));
    const missing = (k: "schottky" | "frenkel") => all(c.defect(k), "circle").filter((s) => s.dashed).length;
    expect([missing("schottky"), missing("frenkel")]).toEqual([2, 1]);
  });
});

describe("liquids, acids and colloids", () => {
  it("draws particles one for one", () => {
    const p = c.particles(["before", [["N₂", 3], ["H₂", 9]]], ["after", [["NH₃", 6]]]);
    expect(all(p, "circle")).toHaveLength(3 + 9 + 6 + 3);
    fits(p, c.particles(["solution", [["water", 36], ["sugar", 4]]]));
    expect(() => c.particles(["a", [["x", 41]]])).toThrow();
  });
  it("raises the level on the solution side", () => {
    const p = c.osmosis("pure water", "sugar solution");
    const [left, right] = all(p, "poly").filter((s) => s.fill === 0);
    expect(right.at[0][1]).toBeLessThan(left.at[0][1]);
    fits(p, c.osmosis());
  });
  it("places pH marks in order, crowded ones on other rows", () => {
    const p = c.phLine([12.5, "bleach"], [1.2, "stomach"], [7, "water"], [2.2, "lemon"], [7.4, "blood"]);
    expect(all(p, "circle").map((s) => s.x)).toEqual([...all(p, "circle").map((s) => s.x)].sort((a, b) => a - b));
    fits(p, c.phLine([0, "acid"], [14, "alkali"]), c.phLine());
  });
  it("draws a buffer, soap and light", () => {
    fits(c.buffer("CH₃COOH", "CH₃COO⁻"), c.buffer("NH₄⁺", "NH₃"), c.micelle(), c.tyndall());
  });
});

describe("tables, bars and enthalpy", () => {
  it("outlines the periodic table with every element's square", () => {
    const p = c.periodicTable();
    expect(all(p, "poly")).toHaveLength(90 + 28);
    fits(p, c.periodicTable({ shade: [{ groups: [17], says: "halogens" }, { block: "d", says: "d block" }, { block: "f", says: "f block" }], across: "radius falls", down: "radius grows" }));
  });
  it("draws columns to scale, negative ones downwards", () => {
    const p = c.propertyBars("ionisation enthalpy, kJ/mol", [["Li", 520], ["Na", 496], ["K", 260]]);
    const tall = all(p, "poly").map((q) => q.at[2][1] - q.at[0][1]);
    expect(tall[2] / tall[0]).toBeCloseTo(0.5, 6);
    fits(p, c.propertyBars("electron gain enthalpy, kJ/mol", [["F", -328], ["Cl", -349], ["Br", -325], ["I", -295]]), c.propertyBars("radius, pm", [["Li", 152], ["Be", 111], ["B", 88], ["C", 77], ["N", 74], ["O", 66], ["F", 64]]));
  });
  it("closes Hess's cycle and stacks the steps in order of height", () => {
    fits(c.hessCycle(["C + O₂", "CO₂", "CO + ½O₂"], ["ΔH = −393", "ΔH₁ = −110", "ΔH₂ = −283"]));
    const p = c.enthalpySteps("Na(s) + ½Cl₂(g)", ["sublimation", "Na(g) + ½Cl₂(g)", 108], ["½ bond", "Na(g) + Cl(g)", 121], ["ionisation", "Na⁺(g) + Cl(g)", 496], ["e⁻ gain", "Na⁺(g) + Cl⁻(g)", -349], ["lattice", "NaCl(s)", -787]);
    expect(word(p, "NaCl(s)").y).toBeGreaterThan(word(p, "Na(s) + ½Cl₂(g)").y);
    expect(word(p, "Na⁺(g) + Cl(g)").y).toBeLessThan(word(p, "Na⁺(g) + Cl⁻(g)").y);
    fits(p);
  });
});
