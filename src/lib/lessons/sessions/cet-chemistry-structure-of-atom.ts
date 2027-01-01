import { box, circle, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** Columns of cards: a name on top and short lines under it. `mark` shades one row in every card, or one whole card. */
function cards(list: [name: string, ...lines: string[]][], mark: { row?: number; card?: number } = {}): FigurePicture {
  const wide = 552 / list.length;
  const rows = Math.max(...list.map((c) => c.length - 1));
  return figure(
    `Side by side: ${list.map(([name, ...l]) => `${name}: ${l.join(", ")}`).join("; ")}.`,
    60 + rows * 38,
    list.flatMap(([name, ...lines], i) => {
      const left = 4 + i * wide;
      const step = i + 1;
      return [
        box(left + 5, 6, wide - 10, 46 + rows * 38, mark.card === i ? { fill: 0, step } : { step }),
        words(left + wide / 2, 28, name, { bold: true, step }),
        ...lines.flatMap((says, j): Shape[] => [
          ...(mark.row === j ? [box(left + 12, 53 + j * 38, wide - 24, 34, { fill: 1, step: list.length + 1 })] : []),
          words(left + wide / 2, 70 + j * 38, says, { step }),
        ]),
      ];
    })
  );
}

/** A nucleus with its counts, and each shell with its electrons as dots. */
function atom(nucleus: string[], shells: number[], says: string[] = []): FigurePicture {
  const [cx, cy] = [140, 130];
  return figure(
    `An atom: nucleus ${nucleus.join(", ")}; electrons by shell ${shells.join(", ")}.`,
    260,
    circle(cx, cy, 40, { fill: 1 }),
    nucleus.map((t, i) => words(cx, cy + (i - (nucleus.length - 1) / 2) * 26, t, { bold: true })),
    shells.flatMap((n, i): Shape[] => {
      const radius = 54 + i * 24;
      return [
        circle(cx, cy, radius, { dashed: true, step: i + 1 }),
        ...Array.from({ length: n }, (_, k) => {
          const turn = (k / n) * 2 * Math.PI + i * 0.4;
          return circle(cx + radius * Math.sin(turn), cy - radius * Math.cos(turn), 7, { fill: 0, step: i + 1 });
        }),
      ];
    }),
    says.map((t, i) => words(300, 130 + (i - (says.length - 1) / 2) * 38, t, { side: "start", step: i + 1 }))
  );
}

/** Orbits round one nucleus, their radii to one scale. */
function orbits(list: [radius: number, says: string][]): FigurePicture {
  const most = Math.max(...list.map(([rad]) => rad));
  const [cx, cy, room] = [150, 134, 120];
  return figure(
    `Orbits drawn to scale: ${list.map(([, says]) => says).join(", ")}.`,
    268,
    circle(cx, cy, 6, { fill: 0 }),
    list.flatMap(([rad, says], i): Shape[] => {
      const R = (rad / most) * room;
      return [
        circle(cx, cy, R, { step: i + 1, ink: i % 2 }),
        line([cx, cy - R], [300, cy - R], { dashed: true, step: i + 1 }),
        words(308, cy - R, says, { side: "start", step: i + 1 }),
      ];
    })
  );
}

const head = (x: number, y: number, up: boolean, step: number): Shape[] => [
  line([x, y], [x - 7, y + (up ? 12 : -12)], { step, ink: 1 }),
  line([x, y], [x + 7, y + (up ? 12 : -12)], { step, ink: 1 }),
];

/** Levels n = 1 to `top`, evenly spaced (not to scale), with the electron falling along each arrow. */
function falls(top: number, jumps: [from: number, to: number, says: string][]): FigurePicture {
  const y = (n: number) => 236 - (n - 1) * (200 / (top - 1));
  const wide = 440 / jumps.length;
  return figure(
    `Energy levels, not to scale, with the jumps ${jumps.map(([a, b]) => `${a} to ${b}`).join(", ")}.`,
    290,
    Array.from({ length: top }, (_, i) => [line([90, y(i + 1)], [540, y(i + 1)]), words(78, y(i + 1), i + 1 === top && top > 6 ? "∞" : `n = ${i + 1}`, { side: "end" })]).flat(),
    jumps.flatMap(([from, to, says], i): Shape[] => {
      const x = 100 + wide * (i + 0.5);
      return [line([x, y(from)], [x, y(to)], { ink: 1, step: i + 1 }), ...head(x, y(to), false, i + 1), words(x, 268, says, { step: i + 1 })];
    })
  );
}

/** The levels of one electron to scale, E = −13.6 Z²/n² eV, for n = 1, 2, 3. */
function ladder(says: [string, string, string]): FigurePicture {
  const y = (n: number) => 20 + (13.6 / (n * n)) * 16;
  return figure(
    `Energy levels to scale, zero on top: ${says.join(", ")}.`,
    262,
    line([90, 20], [300, 20], { dashed: true }),
    words(310, 16, "E = 0", { side: "start" }),
    [1, 2, 3].flatMap((n): Shape[] => [
      line([90, y(n)], [300, y(n)], { ink: 0, step: n }),
      words(78, y(n), `n = ${n}`, { side: "end", step: n }),
      words(310, y(n) + (n === 3 ? 6 : 0), says[n - 1], { side: "start", step: n }),
    ])
  );
}

/** A wave with `count` full waves in the same length, and one wavelength marked. */
function waves(rows: [count: number, says: string][]): FigurePicture {
  return figure(
    `Waves in the same length: ${rows.map(([, s]) => s).join(", ")}.`,
    20 + rows.length * 110,
    rows.flatMap(([count, says], i): Shape[] => {
      const mid = 45 + i * 110;
      const at = Array.from({ length: 121 }, (_, k): [number, number] => [20 + k * 4.3, mid - 30 * Math.sin((k / 120) * count * 2 * Math.PI)]);
      const one = 516 / count;
      const crest = 20 + one / 4;
      return [
        ...at.slice(1).map((p, k) => line(at[k], p, { ink: i % 2, step: i + 1 })),
        line([crest, mid - 38], [crest + one, mid - 38], { step: i + 1 }),
        line([crest, mid - 44], [crest, mid - 32], { step: i + 1 }),
        line([crest + one, mid - 44], [crest + one, mid - 32], { step: i + 1 }),
        words(280, mid + 54, says, { step: i + 1 }),
      ];
    })
  );
}

/** The bands of light in order, energy rising to the right. */
function band(names: string[], mark: number[] = [], says = "energy and frequency rise"): FigurePicture {
  const wide = 552 / names.length;
  return figure(
    `A band in order, ${says}: ${names.join(", ")}.`,
    150,
    names.flatMap((name, i) => [box(4 + i * wide, 30, wide, 50, mark.includes(i) ? { fill: 0, step: i + 1 } : { step: i + 1 }), words(4 + wide * (i + 0.5), 55, name, { step: i + 1 })]),
    line([30, 108], [520, 108], { ink: 1 }),
    line([520, 108], [506, 100], { ink: 1 }),
    line([520, 108], [506, 116], { ink: 1 }),
    words(280, 132, says)
  );
}

/** A subshell as boxes, filled by Hund's rule: one in each first, then the pairs. */
function boxes(rows: [name: string, electrons: number, orbitals: number][]): FigurePicture {
  return figure(
    `Orbital boxes: ${rows.map(([n, e, o]) => `${n}: electrons ${e}, boxes ${o}`).join(", ")}.`,
    20 + rows.length * 64,
    rows.flatMap(([name, electrons, orbitals], i): Shape[] => {
      const top = 14 + i * 64;
      return [
        words(190, top + 24, name, { side: "end", step: i + 1 }),
        ...Array.from({ length: orbitals }, (_, k) => {
          const in1 = electrons > k;
          const in2 = electrons > orbitals + k;
          return [box(205 + k * 56, top, 56, 48, { step: i + 1 }), ...(in1 ? [words(233 + k * 56, top + 24, in2 ? "↑↓" : "↑", { bold: true, step: i + 1 })] : [])];
        }).flat(),
      ];
    })
  );
}

/** Orbitals stacked by their n + l value. */
function byNL(mark: string[]): FigurePicture {
  const groups: [number, string[]][] = [[1, ["1s"]], [2, ["2s"]], [3, ["2p", "3s"]], [4, ["3p", "4s"]], [5, ["3d", "4p", "5s"]]];
  return figure(
    `Orbitals in columns of equal n + l, lowest energy at the bottom left: ${groups.map(([s, l]) => `${s}: ${l.join(" then ")}`).join("; ")}.`,
    220,
    groups.flatMap(([sum, list], i): Shape[] => [
      ...list.flatMap((name, j): Shape[] => {
        const [x, y] = [30 + i * 104, 126 - j * 52];
        return [box(x, y, 84, 44, mark.includes(name) ? { fill: 0, step: i + 1 } : { step: i + 1 }), words(x + 42, y + 22, name, { bold: true, step: i + 1 })];
      }),
      words(72 + i * 104, 196, `${sum}`, { step: i + 1 }),
    ]),
    words(10, 196, "n+l", { side: "start" })
  );
}

/** A whole number of electron waves round an orbit. */
function standing(n: number, says: string[]): FigurePicture {
  const [cx, cy] = [140, 130];
  const at = Array.from({ length: 145 }, (_, k): [number, number] => {
    const t = (k / 144) * 2 * Math.PI;
    const R = 90 + 18 * Math.sin(n * t);
    return [cx + R * Math.sin(t), cy - R * Math.cos(t)];
  });
  return figure(
    n === 1 ? "1 whole wave fitted round one orbit." : `${n} whole waves fitted round one orbit.`,
    260,
    circle(cx, cy, 6, { fill: 0 }),
    circle(cx, cy, 90, { dashed: true }),
    at.slice(1).map((p, k) => line(at[k], p, { ink: 0, step: 1 })),
    says.map((t, i) => words(290, 130 + (i - (says.length - 1) / 2) * 40, t, { side: "start", step: i + 2 }))
  );
}

/** MHT-CET Structure of Atom. From /notes and the past questions. */
export const CET_CHEMISTRY_STRUCTURE_OF_ATOM = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Structure of Atom", slug: "cet-chemistry-structure-of-atom" },
  [
    {
      title: "Counting what is inside an atom",
      goal: "Count protons, neutrons and electrons, and compare two species.",
      recall: [
        ask("Where is the mass?", "Which part of an atom holds nearly all of its mass?", "The nucleus: protons and neutrons.", undefined, after(atom(["p + n"], [2, 8], ["nucleus: heavy", "electrons: light"]))),
        ask("Three particles", "What is the charge on a proton, a neutron and an electron?", "+1, 0 and −1.", undefined, after(cards([["proton", "+1", "1 u"], ["neutron", "0", "1 u"], ["electron", "−1", "0.00055 u"]]))),
      ],
      basic: [
        ask("Count one", "Sodium has Z = 11 and A = 23. How many protons and neutrons?", "11 protons and 12 neutrons.", undefined, after(atom(["11 p", "12 n"], [2, 8, 1], ["Na atom", "23 − 11 = 12"]))),
        idea("Reading the symbol", r`{}^{A}_{Z}\text{X}: \quad \text{neutrons} = A - Z`, ["Z is the number of protons.", "A is protons plus neutrons.", "Electrons $= Z - \\text{charge}$.", "A minus ion has extra electrons."], atom(["8 p", "8 n"], [2, 8], ["O²⁻ ion", "Z = 8, A = 16", "10 electrons"])),
        q("bb6dc789-2692-492d-9ba6-52267e630d5d", after(atom(["+"], [1], ["Rutherford:", "a nucleus,", "moving electrons,", "no energy levels"])), { trap: "The other three are what Rutherford did say, or did miss. Energies of electrons came with Bohr." }),
        q("586d4499-b632-4d66-8117-5ae2ef72f0b9", after(atom(["15 p", "16 n"], [2, 8, 8], ["P³⁻", "31 − 15 = 16", "15 + 3 = 18"])), { trap: "3− means three electrons MORE than protons, not three fewer." }),
        q("b559d09d-a133-414e-9a44-31aebdcf5b08", after(atom(["19 p", "21 n"], [2, 8, 8, 1], ["40 − 21 = 19", "protons = 19"])), { faster: "Bottom number = 40 − 21. Only one option has it." }),
      ],
      build: [
        idea("Isotopes, isobars, isotones", undefined, ["IsotoPes: same Protons, Z.", "IsobArs: same mass number, A.", "IsotoNes: same Neutrons, A − Z.", "Isotopes are one element: same chemistry."], cards([["isotopes", "same Z", "H, D, T"], ["isobars", "same A", "Ar-40, Ca-40"], ["isotones", "same n", "Si-30, P-31"]])),
        q("f56839c3-b9bb-44c0-a0b6-2b6b22dff6a0", after(cards([["H", "1 p", "0 n"], ["D", "1 p", "1 n"], ["T", "1 p", "2 n"]], { row: 0 })), { faster: "Isotopes differ only in neutrons. Find the line that says neutrons are equal." }),
        q("5294ff04-3587-45e9-a64f-d6d849e6ce52", after(cards([["C-14", "6 p", "8 n"], ["O-16", "8 p", "8 n"]], { row: 1 })), { faster: "Subtract top minus bottom for both: 8 and 8." }),
        q("52920d6b-4df3-464e-83eb-1d34b6ca8aef", after(cards([["K-40", "19 p", "A = 40"], ["Ca-40", "20 p", "A = 40"]], { row: 1 })), { trap: "The two He and the two Mg pairs look alike, but they are isotopes: same number of protons." }),
      ],
      exam: [
        idea("Isoelectronic: same electrons", r`e^- = Z - \text{charge}`, ["Count electrons, not protons.", "Ten: O²⁻, F⁻, Ne, Na⁺, Mg²⁺, Al³⁺.", "Eighteen: P³⁻, S²⁻, Cl⁻, Ar.", "Molecules: add the Z of every atom."], cards([["O²⁻", "Z = 8", "e = 10"], ["Ne", "Z = 10", "e = 10"], ["Mg²⁺", "Z = 12", "e = 10"]], { row: 1 })),
        q("559c830c-f871-4d1b-b9f7-2a220d8f72fc", after(cards([["Ne", "10"], ["O²⁻", "10"], ["Na", "11"], ["Na⁺", "10"]], { card: 2 })), { trap: "Na and Na⁺ look alike. Only the ion has lost an electron." }),
        q("8ce50cd7-afa4-4a8a-adec-a7bb978b9cb1", after(cards([["Ca²⁺", "20 − 2", "18"], ["Ar", "18", "18"], ["K⁺", "19 − 1", "18"], ["Cl⁻", "17 + 1", "18"]], { row: 1 })), { faster: "O⁻ has 9 electrons and Na⁺ has 10, so A and C go. N₂O and N₂O₄ cannot be equal, so B goes." }),
        q("fd923ba7-e924-4404-8680-a14613016bc1", after(cards([["Mg", "24 − 12", "12"], ["Al", "27 − 13", "14"], ["Be", "9 − 4", "5"], ["C", "12 − 6", "6"]], { row: 1 })), { faster: "Be has 5: C goes with I, two options left. Mg has 12: A goes with II." }),
        challenge("ccd2a327-eb0a-4655-bd7f-e1b2bdcbe5b5", after(cards([["Cl-35", "3 parts", "105"], ["Cl-37", "1 part", "37"], ["average", "142 ÷ 4", "35.5"]], { card: 2 })), { faster: "35.5 is 0.5 from 35 and 1.5 from 37. The ratio is the distances swapped: 3 : 1." }),
      ],
      close: [
        wrong("Charge the wrong way", "A 2+ ion has two more electrons.", "A plus ion has LOST electrons. Mg²⁺ has 12 − 2 = 10.", atom(["12 p", "12 n"], [2, 8], ["Mg²⁺", "10 electrons"])),
        recap("Neutrons $= A - Z$.", "Electrons $= Z - \\text{charge}$.", "P: protons same. A: mass same. N: neutrons same.", "Isoelectronic means equal electrons."),
        ...homework("7e3dab7c-b858-4557-959d-935a97ecea7e", "4fe48b2f-8140-4cca-89cb-5745101e0180", "55fa8942-cef5-4ee5-87ac-a8630e412820", "9e2c3198-425a-42ea-a3a7-fedec8cbb987", "c5e9b1f7-a099-4ec6-809e-498e7f02e7ac", "cad9ab08-6922-4b01-8486-306e81556857"),
      ],
    },
    {
      title: "Bohr's orbits: momentum, radius, energy",
      goal: "Find the angular momentum, radius and energy in any orbit of a one-electron atom.",
      recall: [
        ask("One electron only", r`How many electrons are in He$^+$ and in Li$^{2+}$?`, "One each.", undefined, after(cards([["H", "Z = 1", "1 e"], ["He⁺", "Z = 2", "1 e"], ["Li²⁺", "Z = 3", "1 e"]], { row: 1 }))),
        ask("n squared over Z", r`What is $\frac{n^2}{Z}$ for $n = 4$, $Z = 2$?`, "16 ÷ 2 = 8.", undefined, after(cards([["n = 4", "n² = 16"], ["Z = 2", "16 ÷ 2"], ["n²/Z", "8"]], { card: 2 }))),
      ],
      basic: [
        ask("Which orbit is bigger?", "Is the orbit n = 2 bigger or smaller than n = 1?", "Bigger: four times the radius.", undefined, after(orbits([[1, "n = 1"], [4, "n = 2"]]))),
        idea("Bohr's postulates", r`mvr = \frac{nh}{2\pi}`, ["The electron stays in fixed orbits.", "In an orbit it gives out no energy.", "Energy moves only when it jumps.", "mvr has no Z: same for H and He⁺."], standing(3, ["n = 3:", "3 waves fit", "the orbit"])),
        q("e02e08ee-c03f-46b1-8394-4dcc2667e8ab", after(cards([["He", "2 e"], ["He⁺", "1 e"], ["Li²⁺", "1 e"], ["Be³⁺", "1 e"]], { card: 0 })), { faster: "Count electrons: Z minus the charge. Bohr's formulas need exactly one." }),
        q("85a82175-0126-478e-ac11-6cee5a805ab5", after(cards([["n = 1", "h/2π"], ["n = 2", "2h/2π"], ["n = 3", "3h/2π"]], { row: 0 })), { trap: "B and D turn the fraction over. In mvr, h is on top and 2π underneath." }),
        q("eac7e894-4649-419b-889e-9bfa7e8a7dfb", after(standing(4, ["n = 4", "mvr = 4h/2π", "= 2h/π"])), { faster: "n ÷ 2 gives the number before h/π. Here 4 ÷ 2 = 2." }),
        q("ea93e2c4-5a71-48aa-9374-ace137e47111", after(cards([["Bohr can", "H lines", "H-like ions"], ["cannot", "Zeeman", "bonds"]], { card: 1 }))),
      ],
      build: [
        idea("Radius of an orbit", r`r_n = 52.9 \times \frac{n^2}{Z}\ \text{pm}`, ["Bigger orbit number: much bigger orbit.", "Bigger nuclear charge: smaller orbit.", "n = 1, 2, 3 go as 1 : 4 : 9.", "100 pm = 1 Å."], orbits([[1, "n = 1: 53 pm"], [4, "n = 2: 212 pm"], [9, "n = 3: 476 pm"]])),
        q("bd16653c-cb8e-4ac8-9d59-aba383c216ea", after(orbits([[1, "n = 1: 53 pm"], [9, "n = 3: 476 pm"], [16, "n = 4: 846 pm"]])), { trap: "211.6 pm is 4 × 52.9. The fourth orbit needs 4² = 16 times." }),
        q("5c5820e8-205c-48b2-bf0a-66349b942090", after(orbits([[4.5, "He⁺: 238 pm"], [9, "H: 476 pm"]])), { faster: "9 ÷ 2 = 4.5 times 52.9, a little under 5 × 52.9 = 264." }),
        q("a737ac25-90ee-4e97-bfe4-0c0fdf82fbec", after(orbits([[3, "H: 52.9 pm"], [1, "Li²⁺: 17.6 pm"]])), { trap: "158.7 multiplies by Z. A stronger nucleus pulls the electron in, so divide." }),
      ],
      exam: [
        idea("Energy of an orbit", r`E_n = -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\ \text{J}`, ["Minus: the electron is held by the nucleus.", "Lowest in n = 1, rising to 0 far away.", "Also −13.6 Z²/n² eV.", "Speed goes as Z/n."], ladder(["−13.6 eV", "−3.4 eV", "−1.51 eV"])),
        q("0e6c46e5-a1ba-4fcd-8bb5-f5ac59a56c26", after(ladder(["−E", "−E/4", "−E/9"])), { faster: "Divide the ground state by n². No constant needed." }),
        q("338e8e1b-c196-4339-846a-c8d27be50ffc", after(cards([["H, n = 1", "Z² = 1", "−2.18"], ["He⁺, n = 1", "Z² = 4", "−8.72"]], { row: 1 })), { trap: "−4.36 uses Z. The energy needs Z², so 4 times." }),
        challenge("48b1e4cd-8e70-4306-8832-eb621bd2a59a", after(cards([["Z² = 4", "on top"], ["n² = 9", "below"], ["4/9", "× −21.8", "× 10⁻¹⁹ J"]], { card: 2 })), { faster: "4/9 of 21.8 is a little less than its half, 10.9. Only 9.69 is that close." }),
      ],
      close: [
        wrong("Z in the wrong place", "He⁺ has twice the charge, so its orbit is twice as wide.", r`$r \propto \frac{n^2}{Z}$ shrinks with Z. $E \propto \frac{Z^2}{n^2}$ grows with $Z^2$.`, orbits([[2, "H: 52.9 pm"], [1, "He⁺: 26.5 pm"]])),
        recap(r`$mvr = \frac{nh}{2\pi}$, with no Z.`, r`Radius $\propto \frac{n^2}{Z}$.`, r`Energy $\propto -\frac{Z^2}{n^2}$.`, "Only for one-electron species."),
        ...homework("a56b7ce4-bbfd-4336-a0a7-e85acf7fccbf", "a0d2ef80-61f3-4ca7-bc83-d7f449ec6cf2", "78f2e4e3-053e-447e-9c12-1c0f3a908c2b", "a196a713-785a-4972-9393-68066b6dd26c", "322ec37c-7664-4e8a-a792-5d33a9af9eea", "8938837a-5695-4130-a4c8-08d908881152"),
      ],
    },
    {
      title: "Light and the hydrogen spectrum",
      goal: "Change wavelength to frequency and energy, and find any hydrogen line with Rydberg's equation.",
      recall: [
        ask("Nano to metre", "Write 400 nm in metres.", r`$4 \times 10^{-7}$ m.`, undefined, waves([[3, "one wavelength = 400 nm"]])),
        ask("Two fractions", r`Work out $\frac{1}{4} - \frac{1}{9}$.`, r`$\frac{5}{36}$.`, undefined, after(falls(3, [[3, 2, "1/4 − 1/9"]]))),
      ],
      basic: [
        ask("More waves", "Two waves travel at one speed. One is shorter. Which has more waves each second?", "The shorter one.", undefined, after(waves([[2, "longer wave"], [5, "shorter wave"]]))),
        idea("Wave to energy", r`c = \nu\lambda, \quad E = h\nu = \frac{hc}{\lambda}, \quad \bar{\nu} = \frac{1}{\lambda}`, ["ν: waves passing a point each second.", "Wavenumber: waves in one unit length.", "Short wave: high frequency, high energy.", r`$c = 3 \times 10^8$ m/s for all light in vacuum.`], waves([[2, "long λ, low ν"], [5, "short λ, high ν"]])),
        q("89435f38-94b9-42c1-b6b7-224d3cc56364", after(waves([[4, "λ = 0.25 × 10⁻⁶ m"]])), { faster: r`1 ÷ 0.25 = 4 per micrometre, so $4 \times 10^6$ per metre.` }),
        q("b5b5ba3c-148d-4bf3-9c47-f443fc56bcdf", after(waves([[3, "λ = 440 nm"]])), { faster: r`With λ in nm: $\nu = \frac{3 \times 10^{17}}{\lambda}$. $3000 \div 440 = 6.82$.` }),
        q("82765daf-9e92-45e2-8d34-de68bd7a154c", after(band(["750", "580", "470", "410"], [3], "nm: energy rises as λ falls")), { trap: "The longest wavelength looks the strongest. It has the least energy." }),
      ],
      build: [
        idea("Rydberg's equation", r`\bar{\nu} = R_H Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)`, [r`The electron falls from $n_2$ to $n_1$.`, "Lyman 1 (UV), Balmer 2 (visible).", "Paschen 3, Brackett 4, Pfund 5 (infrared).", r`$R_H = 109677\ \text{cm}^{-1}$.`], falls(5, [[2, 1, "Lyman"], [3, 2, "Balmer"], [4, 3, "Paschen"], [5, 4, "Brackett"]])),
        q("9d5a49f5-be1a-44d4-98e0-c296a5b2de91", after(band(["Lyman", "Balmer", "Paschen", "Brackett"], [1], "the series, from UV to infrared")), { trap: "Lyman comes first in the list, but it is ultraviolet." }),
        q("6745260b-b9db-4d73-83d0-4b84ab296644", after(falls(5, [[5, 2, "1/4 − 1/25"]])), { faster: r`$\frac{21}{100}$ of about 110000 is about 23000.` }),
        q("2dc01b38-28ef-4204-a775-a9379ecd9d99", after(falls(3, [[2, 1, "1 − 1/4 = 3/4"]])), { faster: r`Three quarters of $R_H$: a little over 82000.` }),
      ],
      exam: [
        idea("Longest and shortest", undefined, ["Lowest transition: from the very next orbit.", "It has the longest wavelength.", "Series limit: from ∞, the shortest wavelength.", r`For H, then $\bar{\nu} = \frac{R_H}{n_1^2}$.`], falls(7, [[3, 2, "longest λ"], [7, 2, "limit"]])),
        q("1039a2c7-89a7-40e7-8cec-7af9be9f92ad", after(falls(4, [[4, 3, "1/9 − 1/16"]])), { trap: "The answer is a wavenumber, so the fraction is not turned over." }),
        q("9d9419db-9b0d-4157-b6b0-eef28b416e51", after(falls(3, [[2, 1, "longest λ"]])), { faster: r`$\frac{1}{R_H}$ is 912 Å. The first Lyman line is $\frac{4}{3}$ of it: 1216 Å, or $1.216 \times 10^{-5}$ cm.` }),
        q("ab55dd57-8e26-4a6f-bbc5-46a27b1b404a", after(falls(7, [[7, 1, "∞ to 1"]])), { faster: r`Shortest Lyman wave is just $\frac{1}{R_H}$: 912 Å.` }),
        challenge("d40e3b3e-9bfd-40ae-b528-c16be759291e", after(falls(4, [[4, 2, "486 nm"]])), { trap: "656 nm is 3 → 2 and 434 nm is 5 → 2. Check which jump is asked." }),
      ],
      close: [
        wrong("Longest from the biggest jump", "Longest wavelength of a series: put n₂ = ∞.", "A big jump gives big energy and a SHORT wave. Longest is the next orbit up.", falls(7, [[3, 2, "small jump"], [7, 2, "big jump"]])),
        recap(r`$E = h\nu = \frac{hc}{\lambda}$.`, "Lyman UV, Balmer visible, the rest infrared.", r`Lower orbit first: $\frac{1}{n_1^2} - \frac{1}{n_2^2}$.`, "Longest wave: next orbit. Shortest: from ∞."),
        ...homework("8b658591-6686-484e-b482-31648d955100", "910cf142-6615-435c-8105-9a7c3ecfac5b", "63ea3baf-b1d6-446e-974f-505508ed4bde", "8c623195-4200-4729-980e-fe7a0d8db13d", "3104d1cc-8d28-4c15-b477-f016b2664c8b", "745641d7-455b-41cb-8a82-f27f073bbe86"),
      ],
    },
    {
      title: "Electron waves, quantum numbers and filling",
      goal: "Use de Broglie and Heisenberg, check quantum numbers, and fill orbitals.",
      recall: [
        ask("Energy order", "In hydrogen, which has more energy: the electron in n = 1 or n = 2?", "n = 2.", undefined, after(ladder(["lowest", "higher", "higher still"]))),
        ask("Seats in a subshell", "How many electrons can a p subshell hold?", "6, in three orbitals.", undefined, after(boxes([["p", 6, 3]]))),
      ],
      basic: [
        ask("Heavy and light", "A ball and an electron move at one speed. Which has more momentum?", "The ball: it has far more mass.", undefined, after(cards([["ball", "big m", "big mv"], ["electron", "tiny m", "tiny mv"]], { row: 1 }))),
        idea("The electron is a wave too", r`\lambda = \frac{h}{mv}, \qquad \Delta x \cdot m\,\Delta v \ge \frac{h}{4\pi}`, ["de Broglie: faster or heavier means shorter λ.", "Momentum $p = \\frac{h}{\\lambda}$.", "Heisenberg: position and momentum cannot both be exact.", "Seen only for very small particles."], standing(5, ["n = 5:", "5 waves fit", "the orbit"])),
        q("89e79fde-736f-4ade-a582-e43719588388", after(waves([[2, "λ = 6.0 Å = 6 × 10⁻¹⁰ m"]])), { faster: r`$6.63 \div 6 \approx 1.1$, and the power is $10^{-34+10} = 10^{-24}$.` }),
        q("1fc87c44-f588-4e31-a87e-9b3c7d9ba870", after(standing(1, ["one wave =", "2π × 0.529 Å", "= 3.32 Å"])), { faster: "In orbit 1 one wave fits exactly, so λ = 2πr₁ = 2π × 0.529 Å, about 3.3 × 10⁻¹⁰ m." }),
      ],
      build: [
        idea("Four quantum numbers", r`l = 0 \ldots n-1, \quad m = -l \ldots +l, \quad s = \pm\tfrac12`, ["n: the shell.", "l: the shape. 0 s, 1 p, 2 d, 3 f.", "m: which way it points.", "Shell n has n² orbitals."], cards([["n = 1", "1s"], ["n = 2", "2s, 2p"], ["n = 3", "3s 3p 3d"]])),
        q("394bb0d3-fee0-4149-9869-fc2ea1dea091", after(cards([["n = 2", "l = 0", "l = 1"], ["l = 2?", "needs", "n ≥ 3"]], { card: 1 })), { faster: "Check only l < n first. One set breaks it." }),
        q("dc8eb761-54d2-4ab9-98ff-02cc517fa6d9", after(cards([["3p", "n = 3", "l = 1"], ["m", "−1, 0, +1"], ["s", "+½ or −½"]]))),
        idea("Which orbital fills first?", r`\text{lower } (n + l) \text{ first; tie: lower } n`, ["Add n and l.", "Smaller total: lower energy.", "Equal totals: smaller n is lower.", "So 4s before 3d, then 4p."], byNL([])),
        q("cc705056-2db7-47cd-b47f-950088080a63", after(byNL(["3d", "4p"])), { trap: "3s and 3p share n, not n + l. Their totals are 3 and 4." }),
      ],
      exam: [
        idea("Three rules for filling", undefined, ["Aufbau: lowest energy first.", "Pauli: no two electrons with all four numbers equal.", "Hund: one in each orbital before pairing.", "Half filled and full d are extra stable."], boxes([["N 2p³", 3, 3], ["O 2p⁴", 4, 3]])),
        q("0a605e9c-c53f-4733-bb9d-de8927b13a28", boxes([["one each", 3, 3], ["then pair", 4, 3]]), { faster: "Pairing only after singles: that is Hund. Four quantum numbers: Pauli." }),
        q("3029fafb-5ea9-4096-91d2-00d357fe913e", after(boxes([["Si 3p²", 2, 3], ["Cr 3d⁵", 5, 5], ["Cr 4s¹", 1, 1]])), { trap: "4 for Cr comes from 3d⁴4s². Chromium is 3d⁵4s¹, so 6." }),
        q("1d855d8d-a6e3-4027-9d1e-ac49a836ca68", after(boxes([["Cu²⁺ 3d⁹", 9, 5], ["Fe³⁺ 3d⁵", 5, 5]])), { trap: "Taking from 3d first leaves Fe³⁺ with only 3 unpaired. 4s leaves first." }),
        challenge("5e576b5a-9cbc-420f-946d-b0360f4e2e6a", after(cards([["Δx", "50 pm", "5 × 10⁻¹¹ m"], ["h/4πm", "5.8 × 10⁻⁵"], ["Δv", "1.16 × 10⁶"]], { card: 2 })), { faster: r`For an electron, $\Delta v = \frac{5.8 \times 10^{-5}}{\Delta x}$, with $\Delta x$ in metres.` }),
      ],
      close: [
        wrong("Taking 3d before 4s", "An ion of iron loses its 3d electrons first.", "The 4s electrons leave first. Fe³⁺ is 3d⁵, with 5 unpaired.", boxes([["3d", 5, 5], ["4s", 0, 1]])),
        recap(r`$\lambda = \frac{h}{mv}$.`, "l is less than n, and m runs from −l to +l.", "Fill by n + l, then by n.", "Cr and Cu keep one electron in 4s."),
        ...homework("05c4b0ea-4e8d-442c-a50c-936a71cf1d4b", "940a25ee-21ca-4130-852b-f6161deb249a", "bdc646b9-15ca-4644-be84-f5e9116e3813", "7359938b-b0cb-47ee-b0b5-242a3ba7908f", "9fbaecef-59f6-4664-9933-a1e294c85b69", "9ce7cb45-adce-4fa8-993a-3d3444a7993f"),
      ],
    },
  ]
);
