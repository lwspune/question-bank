import { describe, expect, it } from "vitest";
import * as m from "@/lib/lessons/moleculeFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((w) => w.text);
/** Labels that a line (or the edge of a wedge or lobe) runs through. */
const struck = (p: FigurePicture) =>
  all(p, "words")
    .filter((w) => {
      const half = Math.max(3, [...w.text].reduce((s, c) => s + (/[₀-₉⁺⁻²³]/.test(c) ? 7 : /[A-Z]/.test(c) ? 15 : 10), 0) / 2 - 1);
      const x = w.side === "start" ? w.x + half : w.side === "end" ? w.x - half : w.x;
      return p.shapes.some((s) => {
        if (s.type !== "line" && s.type !== "poly") return false;
        const pts = s.type === "poly" ? [...s.at, s.at[0]] : s.at;
        return pts.slice(1).some((b, i) => {
          const a = pts[i];
          return Array.from({ length: 101 }, (_, k) => k / 100).some((t) => Math.abs(a[0] + (b[0] - a[0]) * t - x) < half && Math.abs(a[1] + (b[1] - a[1]) * t - w.y) < 8);
        });
      });
    })
    .map((w) => w.text);
const fits = (...ps: FigurePicture[]) => ps.forEach((p) => expect([p.alt, labelsThatDoNotFit(p), struck(p)]).toEqual([p.alt, [], []]));
const at = (p: FigurePicture, text: string) => all(p, "words").find((w) => w.text === text)!;

/** Organic and inorganic drawings for the CET Chemistry slides. */
describe("molecule pictures", () => {
  it("writes a condensed chain with groups and numbers, from either end", () => {
    const p = m.condensed({ atoms: ["CH₃", "CH", "CH", "CH₃"], bonds: [1, 2, 1], down: { 2: "Cl" }, numbers: true, name: "2-chlorobut-2-ene" });
    expect(said(p)).toEqual(expect.arrayContaining(["CH₃", "Cl", "1", "4", "2-chlorobut-2-ene"]));
    expect(at(p, "1").x).toBeLessThan(at(p, "4").x);
    const back = m.condensed({ atoms: ["CH₃", "CH₂", "CHO"], numbers: "reverse" });
    expect(at(back, "1").x).toBeGreaterThan(at(back, "3").x);
    fits(p, back, m.condensed({ atoms: ["CH₃", "CH₂", "CH₂", "CH₂", "CH₂", "CH₂", "COOH"], numbers: true }));
    fits(m.condensed({ atoms: ["CH₃", "C", "CH₃"], up: { 2: "=O" } }, { atoms: ["CH₃", "CHO"] }));
  });
  it("draws zigzags, with straight runs at a triple bond", () => {
    const p = m.zigzag({ carbons: 5, bonds: { 2: 2 }, subs: { 4: "CH₃" }, numbers: true });
    expect(said(p)).toContain("CH₃");
    fits(p, m.zigzag({ carbons: 8, subs: { 2: ["CH₃", "CH₃"], 5: "OH" }, numbers: true }), m.zigzag({ carbons: 4, bonds: { 2: 3 } }, { carbons: 3, subs: { 1: "Br" } }));
  });
  it("draws rings and places ortho, meta and para round benzene", () => {
    const p = m.benzene({ groups: { 1: "OH", 2: "NO₂", 4: "Br" }, name: "benzene ring" });
    expect(at(p, "OH").y).toBeLessThan(at(p, "Br").y);
    expect(at(p, "NO₂").x).toBeGreaterThan(at(p, "OH").x);
    const omp = m.benzene({ groups: { 1: "CH₃" }, positions: true });
    expect(said(omp).sort()).toEqual(["CH₃", "m", "m", "o", "o", "p"]);
    fits(p, omp, m.benzene({ groups: { 1: "OH" }, name: "phenol" }, { groups: { 1: "NH₂" }, name: "aniline" }, { groups: { 1: "COOH", 4: "CH₃" } }));
    fits(m.ring({ size: 6 }, { size: 5, atoms: { 1: "O" } }, { size: 5, atoms: { 1: "NH" }, double: [2, 4] }));
    fits(m.ring({ size: 3 }, { size: 4, numbers: true }, { size: 8, double: [1] }), m.ring({ aromatic: "circle", subs: { 1: "Cl", 4: "Cl" } }));
  });
  it("draws sugar rings and open chains", () => {
    const glc = { size: 6 as const, up: { 1: "H", 2: "H", 3: "OH", 4: "H", 5: "CH₂OH" }, down: { 1: "OH", 2: "OH", 3: "H", 4: "OH", 5: "H" }, name: "α-D-glucose" };
    const fru = { size: 5 as const, up: { 1: "CH₂OH", 3: "OH", 4: "H", 5: "CH₂OH" }, down: { 1: "OH", 3: "H", 4: "OH", 5: "H" } };
    fits(m.haworth(glc), m.haworth(fru), m.haworth(glc, glc), m.glycoside(glc, glc, { name: "maltose" }), m.glycoside(glc, fru, { to: 2 }), m.glycoside(glc, { size: 5, up: { 1: "CH₂OH", 3: "OH", 4: "H" }, down: { 1: "OH", 3: "H", 4: "CH₂OH" } }, { to: 2, name: "sucrose" }));
    const f = m.fischer({ top: "CHO", rows: [["H", "OH"], ["HO", "H"], ["H", "OH"], ["H", "OH"]], bottom: "CH₂OH", name: "D-glucose", numbers: true });
    expect(at(f, "HO").x).toBeLessThan(at(f, "CHO").x);
    fits(f, m.fischer({ top: "CHO", rows: [["H", "OH"]], bottom: "CH₂OH" }, { top: "CHO", rows: [["HO", "H"]], bottom: "CH₂OH" }));
  });
  it("shows cis and trans, a carbon and its mirror image, and Newman forms", () => {
    const cis = m.alkene({ left: ["CH₃", "H"], right: ["CH₃", "H"], name: "cis" }, { left: ["CH₃", "H"], right: ["H", "CH₃"], name: "trans" });
    const mirror = m.tetrahedral({ groups: ["COOH", "H", "OH", "CH₃"], mirror: true });
    expect(said(mirror).filter((t) => t === "COOH")).toHaveLength(2);
    const h = ["H", "H", "H"] as [string, string, string];
    const n = m.newman({ front: h, back: h, angle: 60, name: "staggered" }, { front: h, back: h, angle: 0, name: "eclipsed" });
    fits(cis, mirror, n, m.tetrahedral({ groups: ["H", "H", "H", "H"] }), m.newman({ front: ["CH₃", "H", "H"], back: ["CH₃", "H", "H"], angle: 180 }));
  });
  it("draws every VSEPR shape with its lone pairs", () => {
    for (const shape of m.SHAPES) fits(m.vsepr({ shape, centre: "Xe", outer: "F", name: shape }));
    const two = m.vsepr({ shape: "bent", centre: "O", outer: "H" }, { shape: "pyramidal", centre: "N", outer: "H" });
    expect(said(two)).toEqual(expect.arrayContaining(["104.5°", "107°"]));
    fits(two, m.vsepr({ shape: "tetrahedral", centre: "C", outer: ["CH₃", "Cl", "Br", "H"] }));
  });
  it("draws complexes with chelate rings and isomers side by side", () => {
    const cis = m.complex({ shape: "square planar", metal: "Pt", ligands: ["NH₃", "NH₃", "Cl", "Cl"], name: "cis" }, { shape: "square planar", metal: "Pt", ligands: ["NH₃", "Cl", "NH₃", "Cl"], name: "trans" });
    const en = m.complex({ shape: "octahedral", metal: "Co", ligands: ["N", "N", "N", "N", "N", "N"], chelate: [[0, 5], [2, 3], [1, 4]], charge: "3+" });
    fits(cis, en, m.complex({ shape: "octahedral", metal: "Co", ligands: ["NH₃", "NH₃", "NH₃", "NH₃", "Cl", "Cl"], charge: "+" }), m.complex({ shape: "tetrahedral", metal: "Ni", ligands: ["CO", "CO", "CO", "CO"] }));
  });
  it("draws hydrogen bonds, polymers and peptides", () => {
    fits(m.hydrogenBonds({ atom: "O", tails: ["H", "H", "H"] }), m.hydrogenBonds({ atom: "F", tails: ["", "", "", ""] }), m.hydrogenBonds({ atom: "O", tails: ["C₂H₅", "C₂H₅", "C₂H₅"] }), m.acidDimer("CH₃"), m.orthoBond("NO₂"), m.orthoBond("CHO"));
    const p = m.polymer({ atoms: ["CH₂", "CH"], down: { 2: "Cl" } }, { repeat: 3, name: "PVC" });
    expect(said(p).filter((t) => t === "Cl")).toHaveLength(3);
    const one = m.polymer({ atoms: ["CF₂", "CF₂"] }, { name: "Teflon" });
    expect(said(one)).toContain("n");
    fits(p, one, m.polymer({ atoms: ["NH", "(CH₂)₆", "NH", "CO", "(CH₂)₄", "CO"] }, { name: "nylon 6,6" }), m.peptide(["H", "CH₃"]), m.peptide(["H", "CH₃", "CH₂OH"]));
  });
  it("puts pictures in a row with arrows, and shows mechanism steps", () => {
    const s = m.scheme("ethanol to ethanal", m.condensed({ atoms: ["CH₃", "CH₂OH"] }), { over: "PCC" }, m.condensed({ atoms: ["CH₃", "CHO"] }));
    expect(said(s)).toContain("PCC");
    const res = m.scheme("resonance", m.benzene({ groups: {} }), "↔", m.ring({ double: [2, 4, 6] }));
    const carb = m.carboxylate("CH₃");
    fits(s, res, carb, m.sn2({ nu: "OH⁻", leaving: "Br", groups: ["H", "H", "H"] }), m.sn1({ nu: "OH⁻", leaving: "Br", groups: ["CH₃", "CH₃", "CH₃"] }), m.e2({ base: "OH⁻", leaving: "Br" }));
  });
  it("joins two sugar rings with a bridge that runs one way to the oxygen", () => {
    const glc = { size: 6 as const, up: { 1: "H", 5: "CH₂OH" }, down: { 1: "OH", 4: "OH", 5: "H" } };
    for (const p of [m.glycoside(glc, glc), m.glycoside(glc, glc, { way: "up" })]) {
      const o = all(p, "words").filter((w) => w.text === "O" && w.bold)[0];
      const flat = all(p, "line").filter((l) => l.ink === 1 && l.at[0][1] === l.at[1][1]);
      expect(flat).toHaveLength(2);
      expect(flat[0].at[0][0]).toBeLessThan(flat[0].at[1][0]);
      expect(flat[0].at[1][0]).toBeLessThan(o.x);
      expect(flat[1].at[0][0]).toBeGreaterThan(o.x);
      expect(flat[1].at[1][0]).toBeGreaterThan(flat[1].at[0][0]);
    }
  });
  it("keeps chelate arcs off the ligand names, whichever cis places are joined", () => {
    const cis: [number, number][] = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [4, 5], [5, 2]];
    for (const pair of cis) fits(m.complex({ shape: "octahedral", metal: "Co", ligands: ["O", "O", "O", "O", "O", "O"], chelate: [pair] }));
    for (const pair of [[0, 1], [1, 2], [2, 3], [3, 0]] as [number, number][]) fits(m.complex({ shape: "square planar", metal: "Pt", ligands: ["N", "N", "N", "N"], chelate: [pair] }));
    expect(() => m.complex({ shape: "octahedral", metal: "Co", ligands: ["N", "N", "N", "N", "N", "N"], chelate: [[0, 1]] })).toThrow();
  });
  it("draws an electron-pair arrow from one point to another, bowed to one side", () => {
    const [path, tip] = m.curly([100, 100], [200, 100], 30) as Of<"line">[];
    expect(path.ink).toBe(1);
    expect(path.at[0]).toEqual([100, 100]);
    expect(path.at[path.at.length - 1]).toEqual([200, 100]);
    expect(path.at[8][1]).toBeLessThan(80);
    expect(tip.at[1]).toEqual([200, 100]);
  });
  it("draws no angle arc where it would run through lone pairs", () => {
    for (const shape of ["square planar", "linear, three lone pairs"] as const) {
      const p = m.vsepr({ shape, centre: "Xe", outer: "F" });
      expect(all(p, "line").filter((l) => l.ink === 1)).toEqual([]);
      expect(said(p).some((t) => t.endsWith("°"))).toBe(true);
    }
  });
});
