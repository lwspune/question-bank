import { electronBoxes, periodicTable, propertyBars } from "../chemistryFigures";
import { box, circle, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/**
 * A window of the periodic table: the groups and periods named, the elements in their cells.
 * `mark` shades cells one after another; `across` and `down` put an arrow with what changes that way.
 */
function corner(groups: number[], periods: number[], cells: [symbol: string, group: number, period: number, says?: string][], o: { mark?: string[]; across?: string; down?: string } = {}): FigurePicture {
  const wide = Math.min(110, 360 / groups.length);
  const tall = 48;
  const left = 280 - (wide * groups.length) / 2 + 20;
  const top = o.across ? 82 : 42;
  const x = (g: number) => left + groups.indexOf(g) * wide;
  const y = (p: number) => top + periods.indexOf(p) * tall;
  const foot = top + periods.length * tall;
  const marks = o.mark ?? [];
  return figure(
    `Part of the periodic table: ${cells.map(([s, g, p, says]) => `${s} in group ${g}, period ${p}${says ? `, ${says}` : ""}`).join("; ")}.${o.across ? ` To the right: ${o.across}.` : ""}${o.down ? ` Downwards: ${o.down}.` : ""}`,
    foot + (o.down ? 40 : 8),
    groups.map((g) => words(x(g) + wide / 2, top - 18, `${g}`, { bold: true })),
    periods.map((p) => words(left - 14, y(p) + tall / 2, `period ${p}`, { side: "end" })),
    cells.flatMap(([s, g, p, says]): Shape[] => {
      const k = marks.indexOf(s);
      return [
        box(x(g) + 2, y(p) + 2, wide - 4, tall - 4, k < 0 ? {} : { fill: 0, step: k + 1 }),
        words(x(g) + wide / 2, y(p) + tall / 2, says ? `${s} ${says}` : s, { bold: true }),
      ];
    }),
    o.across
      ? [
          line([left, 40], [left + wide * groups.length, 40], { ink: 0, step: 1 }),
          line([left + wide * groups.length - 12, 33], [left + wide * groups.length, 40], { ink: 0, step: 1 }),
          line([left + wide * groups.length - 12, 47], [left + wide * groups.length, 40], { ink: 0, step: 1 }),
          words(left + (wide * groups.length) / 2, 18, o.across, { bold: true, step: 1 }),
        ]
      : [],
    o.down
      ? [words(280, foot + 24, `going down: ${o.down}`, { bold: true, step: 2 })]
      : []
  );
}

/** Atoms as circles, their radii to one scale (pm). */
function sizes(list: [name: string, radius: number][]): FigurePicture {
  const most = Math.max(...list.map(([, rad]) => rad));
  const slot = 560 / list.length;
  const big = Math.min(90, slot / 2 - 10);
  return figure(
    `Atoms drawn to scale: ${list.map(([n, rad]) => `${n} ${rad} pm`).join(", ")}.`,
    big * 2 + 48,
    list.flatMap(([n, rad], i): Shape[] => {
      const middle = slot * (i + 0.5);
      return [
        circle(middle, big + 4, (rad / most) * big, { fill: i % 2, step: i + 1 }),
        words(middle, big * 2 + 30, `${n}, ${rad} pm`, { bold: true, step: i + 1 }),
      ];
    })
  );
}

/** Group 2 down the table, period by period. */
const groupTwo = corner([1, 2], [2, 3, 4, 5, 6], [
  ["Li", 1, 2], ["Na", 1, 3], ["K", 1, 4], ["Rb", 1, 5], ["Cs", 1, 6],
  ["Be", 2, 2], ["Mg", 2, 3], ["Ca", 2, 4], ["Sr", 2, 5], ["Ba", 2, 6],
], { mark: ["Ba"] });

/** MHT-CET Modern Periodic Table. From the notes on the chapter and the past questions. */
export const CET_CHEMISTRY_MODERN_PERIODIC_TABLE = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Modern Periodic Table", slug: "cet-chemistry-modern-periodic-table" },
  [
    {
      title: "Address and trends",
      goal: "Find an element's group and period, and compare size and the pull on electrons.",
      recall: [
        ask("Shells of sodium", r`Sodium has $Z = 11$. Write its electrons shell by shell.`, "2, 8, 1. Three shells, one outer electron.", undefined, after(electronBoxes([["3s", 1]], { before: "[Ne]" }))),
      ],
      basic: [
        ask("Where does it live?", r`An element is $[\text{Ar}]\,4s^2$. Which period and which group?`, "Period 4, group 2. It is calcium.", undefined, after(corner([1, 2], [3, 4], [["Na", 1, 3], ["Mg", 2, 3], ["K", 1, 4], ["Ca", 2, 4]], { mark: ["Ca"] }))),
        idea("Period and group", undefined, [
          r`Period = highest shell number $n$.`,
          "s block: group = number of s electrons (helium is in 18).",
          "p block: group = 10 + outer s and p electrons.",
          r`d block: group = $(n-1)d$ + $ns$ electrons.`,
        ], periodicTable({ shade: [{ block: "s", says: "s block" }, { block: "p", says: "p block" }, { block: "d", says: "d block" }] })),
        q("2d238326-138e-44ae-a249-2b63f0242111", after(electronBoxes([["3d", 10], ["4s", 1]], { before: "[Ar]" })), { trap: "3d is not the outer shell. The highest n is 4, so copper is in period 4, not 3." }),
        q("644a8b3f-54d2-4712-b63e-908226ddb856", after(groupTwo), { faster: "Recite group 2 from period 2: Be, Mg, Ca, Sr, Ba. The fifth name sits in period 6." }),
      ],
      build: [
        ask("Who is bigger?", "Sodium and chlorine are both in period 3. Which atom is bigger?", "Sodium. Chlorine has more protons pulling the same shell in.", undefined, after(sizes([["Na", 186], ["Cl", 99]]))),
        idea("Atomic size", undefined, [
          "Across a period: same shell, more protons, so smaller.",
          "Down a group: a new shell, so bigger.",
          "Same group, same charge: the ions follow the same order.",
        ], periodicTable({ across: "size falls", down: "size grows" })),
        q("ead075ba-ad41-4dbd-8cf2-cc5bc1cb818c", after(corner([1, 2], [3, 4, 5], [["Na", 1, 3], ["Mg", 2, 3], ["K", 1, 4], ["Ca", 2, 4], ["Rb", 1, 5], ["Sr", 2, 5]], { mark: ["Mg", "Na", "K", "Rb"] })), { faster: "Rb is the largest: only A and B end with it. K is below Na, so Na is smaller: B." }),
        q("f6717b3a-e1b9-42bd-bfe8-fedb0b8a64c0", after(corner([16, 17], [3, 4], [["S", 16, 3, "(A)"], ["Cl", 17, 3, "(B)"], ["Se", 16, 4, "(C)"], ["Br", 17, 4, "(D)"]], { mark: ["Se"] })), { faster: "Largest means lowest and most to the left. Period 4, then 4p⁴ before 4p⁵." }),
        q("eede16c3-05b8-40ba-b98e-7a3d905b8061", after(propertyBars("atomic radius in period 3, pm", [["Na", 186], ["Mg", 160], ["Al", 143], ["Si", 117], ["P", 110], ["S", 104], ["Cl", 99]])), { trap: "Group 18 looks right. But noble gas radius is measured between atoms that are not bonded, so it comes out large." }),
      ],
      exam: [
        ask("Strongest pull", "Which element pulls a shared pair of electrons hardest of all?", "Fluorine. Small atom, high nuclear pull.", undefined, after(corner([15, 16, 17], [2, 3], [["N", 15, 2], ["O", 16, 2], ["F", 17, 2], ["P", 15, 3], ["S", 16, 3], ["Cl", 17, 3]], { mark: ["F"] }))),
        idea("Electronegativity and ionisation", undefined, [
          "Both rise across a period, mostly fall down a group.",
          "Small atom: it holds and pulls electrons strongly.",
          "Ionisation enthalpy: energy to remove one electron.",
          "Electron gain enthalpy: energy change on adding one. Negative: released.",
        ], periodicTable({ across: "both rise", down: "both fall" })),
        q("011bd4c1-8573-4c8f-b84d-f99ef3b67805", after(corner([16, 17], [2, 3], [["O", 16, 2, "3.5"], ["F", 17, 2, "4.0"], ["S", 16, 3, "2.5"], ["Cl", 17, 3, "3.0"]], { mark: ["S"] })), { faster: "Lowest means furthest from fluorine: down and to the left." }),
        q("449988a6-e031-43cb-b5b9-7e3663f06ef1", after(propertyBars("electronegativity in group 1", [["Li", 1.0], ["Na", 0.9], ["K", 0.8], ["Rb", 0.8]])), { trap: "Rb is the most reactive, so it sounds strongest. But a reactive metal gives electrons away: it pulls least." }),
        q("7d7ad493-b146-4990-a832-a8a83b815e7e", after(propertyBars("electron gain enthalpy, kJ/mol", [["F", -328], ["Cl", -349], ["Br", -325], ["I", -295]])), { trap: "Fluorine is the most electronegative, but it is so small that the added electron is pushed away. Chlorine releases more." }),
        challenge("c9c89ae6-5721-49dd-8a12-ff66c0fb4b2d", after(propertyBars("first ionisation enthalpy, kJ/mol", [["Ne", 2081], ["Ar", 1521], ["Cl", 1251], ["S", 1000]])), { faster: "Neon tops this list, so check B and C only. C puts S above Cl, but ionisation enthalpy rises from S to Cl." }),
      ],
      close: [
        wrong("Fluorine tops everything?", "Fluorine releases the most energy on gaining an electron.", "Chlorine does. Fluorine tops electronegativity. Noble gases have positive electron gain enthalpy.", after(propertyBars("electron gain enthalpy, kJ/mol", [["F", -328], ["Cl", -349], ["Ne", 116]]))),
        recap("Period: highest n. Group: count outer electrons.", "Size falls across, grows down.", "Electronegativity and ionisation: rise across, fall down.", "Electron gain: Cl most negative, noble gases positive."),
        ...homework("698148e5-b2be-496d-b0a4-29960acfb341", "34e5d444-ae94-4c23-8f47-0c254eaa36e8", "71f45866-4788-4564-9e3c-f9eb7f4c7208", "e3868eb6-f355-410e-ad7d-756944fddb5b", "d07b5548-1898-4f8d-9d37-0281ad0bc823", "d3d4766a-b8d3-44ee-8010-09e55614f4d5"),
      ],
    },
  ]
);
