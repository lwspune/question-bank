import { potentialLadder } from "../chemistryFigures";
import { box, circle, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

/** One card for each element: its name and count, what one atom has, what all of them have. The shaded card is the unknown. */
function tally(groups: [atoms: string, each: string, all: string, unknown?: boolean][], total: string): FigurePicture {
  const wide = 552 / groups.length;
  return figure(
    `Oxidation numbers added up: ${groups.map(([a, each, all]) => `${a}: ${each}, together ${all}`).join("; ")}. ${total}.`,
    192,
    groups.flatMap(([atoms, each, all, unknown], i): Shape[] => {
      const mid = 4 + wide * (i + 0.5);
      const step = unknown ? groups.length + 1 : i + 1;
      return [
        box(mid - wide / 2 + 5, 6, wide - 10, 124, unknown ? { fill: 0, step } : { step }),
        words(mid, 30, atoms, { bold: true, step }),
        words(mid, 68, each, { step }),
        words(mid, 106, all, { step }),
      ];
    }),
    words(280, 166, total, { bold: true, step: groups.length + 1 })
  );
}

/** A line of oxidation numbers; each row moves one element from its old number to its new one. */
function moves(list: [says: string, from: number, to: number][], lo = -4, hi = 7): FigurePicture {
  const x = (n: number) => 30 + ((n - lo) * 500) / (hi - lo);
  const base = 24 + list.length * 58;
  return figure(
    `A line of oxidation numbers. ${list.map(([says, a, b]) => `${says}: ${sign(a)} to ${sign(b)}`).join("; ")}.`,
    base + 46,
    line([20, base], [540, base]),
    Array.from({ length: hi - lo + 1 }, (_, i): Shape[] => [line([x(lo + i), base - 5], [x(lo + i), base + 5]), words(x(lo + i), base + 26, sign(lo + i))]).flat(),
    list.flatMap(([says, from, to], i): Shape[] => {
      const y = 48 + i * 58;
      const step = i + 1;
      const way = to > from ? 1 : -1;
      const mid = Math.max(150, Math.min(410, (x(from) + x(to)) / 2));
      return [
        words(mid, y - 24, says, { bold: true, step }),
        circle(x(from), y, 7, { fill: i, step }),
        ...(from === to
          ? []
          : [line([x(from), y], [x(to), y], { ink: i % 2, step }), line([x(to), y], [x(to) - way * 14, y - 8], { ink: i % 2, step }), line([x(to), y], [x(to) - way * 14, y + 8], { ink: i % 2, step })]),
      ];
    })
  );
}

/** Rows of atoms, each atom holding its electrons as dots, so two totals can be seen to match. */
function dots(rows: [says: string, groups: number, each: number, name: string][]): FigurePicture {
  return figure(
    `Electrons counted atom by atom: ${rows.map(([says]) => says).join("; ")}.`,
    rows.length * 108,
    rows.flatMap(([says, groups, each, name], i): Shape[] => {
      const top = i * 108;
      const step = i + 1;
      const pitch = Math.min(150, 552 / groups);
      return [
        words(280, top + 18, says, { bold: true, step }),
        ...Array.from({ length: groups }, (_, g): Shape[] => {
          const left = 280 - (groups * pitch) / 2 + g * pitch + 10;
          const mid = left + pitch / 2 - 10;
          return [
            box(left, top + 38, pitch - 20, 62, { step }),
            words(mid, top + 56, name, { step }),
            ...Array.from({ length: each }, (_, k) => circle(mid + (k - (each - 1) / 2) * 24, top + 84, 8, { fill: i, step })),
          ];
        }).flat(),
      ];
    })
  );
}

/** Atoms joined by bonds, each with its oxidation number under it. Atoms of shade 0 are the ones to watch. */
function joined(
  says: string,
  height: number,
  atoms: [name: string, x: number, y: number, value: string, watch?: boolean, below?: boolean][],
  bonds: [from: number, to: number, double?: boolean][]
): FigurePicture {
  return figure(
    says,
    height,
    bonds.flatMap(([a, b, double]): Shape[] => {
      const [, x1, y1] = atoms[a];
      const [, x2, y2] = atoms[b];
      const d = Math.hypot(x2 - x1, y2 - y1);
      const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
      return (double ? [-5, 5] : [0]).map((off) =>
        line([x1 + ux * 25 - uy * off, y1 + uy * 25 + ux * off], [x2 - ux * 25 - uy * off, y2 - uy * 25 + ux * off])
      );
    }),
    atoms.flatMap(([name, x, y, value, watch, below]): Shape[] => [
      circle(x, y, 22, watch ? { fill: 0 } : {}),
      words(x, y, name, { bold: true }),
      ...(value ? [words(below ? x : x + 30, y + (below ? 44 : 30), value, { step: watch ? 2 : 1 })] : []),
    ])
  );
}

/** Boxes in a row: a heading and short lines under it. */
function lists(...list: [name: string, ...lines: string[]][]): FigurePicture {
  const wide = 552 / list.length;
  const rows = Math.max(...list.map((c) => c.length - 1));
  return figure(
    `Side by side: ${list.map(([name, ...l]) => `${name}: ${l.join(", ")}`).join("; ")}.`,
    60 + rows * 38,
    list.flatMap(([name, ...lines], i): Shape[] => {
      const mid = 4 + wide * (i + 0.5);
      const step = i + 1;
      return [
        box(mid - wide / 2 + 5, 6, wide - 10, 46 + rows * 38, { step }),
        words(mid, 28, name, { bold: true, step }),
        ...lines.map((says, j) => words(mid, 70 + j * 38, says, { step })),
      ];
    })
  );
}

/** MHT-CET Redox Reactions. From /notes and the past questions. */
export const CET_CHEMISTRY_REDOX_REACTIONS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Redox Reactions", slug: "cet-chemistry-redox-reactions" },
  [
    {
      title: "Finding oxidation numbers",
      goal: "Find the oxidation number of any atom, and spot the cases where the usual rules change.",
      recall: [
        ask("Charge on an ion", "What charge does each carry: sodium ion, oxide ion, sulphate ion?", r`$\text{Na}^+$, $\text{O}^{2-}$, $\text{SO}_4^{2-}$.`),
        ask("Add them up", r`In $\text{H}_2\text{O}$, H is $+1$ and O is $-2$. What do all three atoms add up to?`, "2(+1) + (−2) = 0.", undefined, after(tally([["H × 2", "each +1", "+2"], ["O × 1", "each −2", "−2"]], "+2 − 2 = 0"))),
      ],
      basic: [
        q("09711948-f9e5-44b7-8a54-a02ef5885cad", after(tally([["Mn × 1", "each x", "x = +7", true], ["O × 4", "each −2", "−8"]], "x − 8 = −1")), { trap: "The sum is −1, the charge on MnO₄⁻. Using −2, the charge on manganate MnO₄²⁻, gives +6: option C." }),
        idea("The sum rule", r`\text{sum of all oxidation numbers} = \text{charge}`, ["Element on its own: 0.", "F is −1. Group 1 is +1, group 2 is +2.", "H is usually +1, O is usually −2.", "Fill the known ones. Solve for the unknown."], lists(["Always", "F: −1", "Na, K: +1", "Mg, Ca: +2"], ["Usually", "H: +1", "O: −2", ""], ["Alone", "O₂: 0", "Zn: 0", "Cl₂: 0"])),
        q("9f92e313-2349-4251-8740-4857de3052bc", after(tally([["S in SO₂", "x = +4", "x − 4 = 0", true], ["S in SO₄²⁻", "y = +6", "y − 8 = −2", true]], "O is −2 in both")), { faster: "SO₄²⁻ is the sulphate ion of H₂SO₄: S is +6. Only one option has +6 second." }),
        q("f9edd568-e52e-46ae-a9c7-0b60a6a6051b", after(tally([["CrO₄²⁻", "x − 8 = −2", "x = +6"], ["K₂Cr₂O₇", "2 + 2y − 14 = 0", "y = +6"]], "Both are +6")), { trap: "CrO₄²⁻ has charge −2. A sum of 0 gives +8, the first number in D." }),
      ],
      build: [
        q("9639e6f3-01e5-4459-a881-dbfa48ee6b50", after(tally([["P × 1", "each x", "x = +5", true], ["O × 4", "each −2", "−8"]], "x − 8 = −3")), { faster: "Phosphate is PO₄³⁻: x − 8 = −3, so x = +5. Calcium is not needed." }),
        idea("Count every atom", r`\text{Ca}_3(\text{PO}_4)_2:\ 3(+2) + 2x + 8(-2) = 0`, ["Multiply by the small number after each atom.", "A bracket multiplies everything inside it.", "Carbon can be 0, or even negative."], tally([["Ca × 3", "each +2", "+6"], ["P × 2", "each x", "2x", true], ["O × 8", "each −2", "−16"]], "6 + 2x − 16 = 0")),
        q("bdbbd212-4c53-4052-b14a-3de7d849326a", after(tally([["H × 1", "each +1", "+1"], ["Cl × 1", "each x", "x = +5", true], ["O × 3", "each −2", "−6"]], "1 + x − 6 = 0")), { trap: "HOClO₂ is HClO₃: count all three O atoms, not two." }),
        q("42258c8b-cf8c-4824-833e-1eb7c4772b76", after(joined("Oxalic acid: two COOH groups joined, each carbon +3.", 180, [["C", 220, 84, "+3", true, true], ["C", 340, 84, "+3", true, true], ["O", 165, 30, ""], ["OH", 165, 138, ""], ["O", 395, 30, ""], ["OH", 395, 138, ""]], [[0, 1], [0, 2, true], [0, 3], [1, 4, true], [1, 5]])), { faster: "(COOH)₂: each COOH is neutral. C + (−2) + (−2) + (+1) = 0, so C = +3." }),
        q("8fbe663d-bf67-47bb-9a75-7565e428166d", after(tally([["Xe × 1", "each x", "x = +6", true], ["O × 1", "each −2", "−2"], ["F × 4", "each −1", "−4"]], "x − 2 − 4 = 0")), { trap: "−6 is what O and F add up to. Xe must balance them, so it is +6." }),
      ],
      exam: [
        ask("Something is odd", r`In $\text{H}_2\text{O}_2$, H is $+1$. What must each O be?`, "2(+1) + 2x = 0, so x = −1.", undefined, after(joined("Hydrogen peroxide H-O-O-H, each oxygen −1.", 100, [["H", 130, 40, "+1"], ["O", 230, 40, "−1", true], ["O", 330, 40, "−1", true], ["H", 430, 40, "+1"]], [[0, 1], [1, 2], [2, 3]]))),
        q("a85bb1ae-a519-4817-9fe2-5b6f3f9ae84e", after(moves([["O in OF₂: +2", 0, 2], ["O in KO₂: −1/2", 0, -0.5]], -2, 3)), { trap: "F is more electronegative than O, so in OF₂ the oxygen is positive." }),
        idea("When oxygen is not −2", undefined, [r`Peroxide, O−O bond: $-1$ ($\text{H}_2\text{O}_2$).`, r`Superoxide: $-\frac12$ ($\text{KO}_2$).`, r`With fluorine: positive, $+2$ in $\text{OF}_2$.`, r`In these, K, H and F keep their values. O changes.`], lists(["K₂O", "oxide", "O: −2"], ["H₂O₂", "peroxide", "O: −1"], ["KO₂", "superoxide", "O: −1/2"], ["OF₂", "with F", "O: +2"])),
        q("62f20abc-45c7-434a-9cac-a5db85daa916", after(joined("H2SO5: one peroxide O-O link, three other oxygens, sulphur +6.", 232, [["H", 55, 104, ""], ["O", 140, 104, "−1", true], ["O", 225, 104, "−1", true], ["S", 325, 104, "+6"], ["O", 325, 30, "−2"], ["O", 325, 178, "−2"], ["O", 420, 104, "−2"], ["H", 505, 104, ""]], [[0, 1], [1, 2], [2, 3], [3, 4, true], [3, 5, true], [3, 6], [6, 7]])), { trap: "Taking all five O as −2 gives +8. Sulphur cannot go above +6." }),
        challenge("b0e6164a-17e2-4725-9597-586bf09a0c39", after(tally([["Xe × 1", "each x", "x = +6", true], ["F × 6", "each −1", "−6"]], "0.4 : 2.4 = 1 : 6, so XeF₆")), { faster: "2.4 ÷ 0.4 = 6 fluorines, each −1. So Xe is +6." }),
      ],
      close: [
        wrong("Forgetting the charge", r`$\text{MnO}_4^-$: $x - 8 = 0$, so $+8$.`, r`$x - 8 = -1$, so $x = +7$.`, tally([["Mn × 1", "each x", "+7", true], ["O × 4", "each −2", "−8"]], "sum = −1, not 0")),
        recap("Sum = charge on the species.", "Multiply by the number of atoms.", "Peroxide −1, superoxide −1/2, OF₂ +2.", "S never above +6."),
        ...homework("1df02d68-f50c-46ed-be3f-0d46af2e5f5e", "63e1f2fa-b6be-48b9-bbf6-64dbaebfc29d", "2440467e-e0eb-41cd-b0ea-307a4f5fa8bf", "0db67882-be95-4818-969e-fcc6d255d7c3", "bd551d78-ae8a-4e19-865a-158021d8a8e0", "ce1338f6-aeb5-4e17-aab5-acc05cdbdadd"),
      ],
    },
    {
      title: "Oxidised, reduced and balancing",
      goal: "Say what is oxidised and reduced, count the electrons, balance, and compare agents and oxides.",
      recall: [
        ask("Quick number", r`What is the oxidation number of Cr in $\text{Cr}_2\text{O}_7^{2-}$?`, "2x − 14 = −2, so x = +6.", undefined, after(tally([["Cr × 2", "each x", "x = +6", true], ["O × 7", "each −2", "−14"]], "2x − 14 = −2"))),
      ],
      basic: [
        q("64b53991-bc1e-47c4-8968-efbb64c59170", after(moves([["Sn: +2 → +4", 2, 4], ["Fe: +3 → +2", 3, 2]], 0, 5)), { trap: "Fe³⁺ takes electrons. It does the oxidising, and is itself reduced." }),
        idea("Up or down", undefined, ["Number goes up: oxidised, loses electrons.", "Number goes down: reduced, gains electrons.", "What is oxidised is the reducing agent.", "What is reduced is the oxidising agent."], moves([["oxidised: up (Zn)", 0, 2], ["reduced: down (Cu)", 2, 0]], -1, 4)),
        q("c78454df-08fc-4e56-84ab-31093d0b3772", after(lists(["H", "before: +1", "after: +1"], ["Cl", "before: −1", "after: −1"], ["O", "before: −2", "after: −2"])), { faster: "In A, B and C a free element gets combined or set free: redox. In D only H⁺ moves." }),
      ],
      build: [
        idea("Counting electrons", r`e^- = \text{change in number} \times \text{atoms changed}`, [r`$\text{MnO}_4^- \rightarrow \text{Mn}^{2+}$: 5.`, r`$\text{Cr}_2\text{O}_7^{2-} \rightarrow 2\text{Cr}^{3+}$: $3 \times 2 = 6$.`, r`$\text{NO}_3^- \rightarrow \text{NH}_4^+$: 8.`], moves([["Mn: 5 down", 7, 2], ["N: 8 down", 5, -3]])),
        q("965d2909-858b-4abc-900a-53a3b1292f23", after(moves([["Br: +5 → −1 (oxidising agent)", 5, -1], ["As: +3 → +5", 3, 5]], -2, 6)), { trap: "As goes +3 to +5, but As is the reducing agent. The question wants Br." }),
        q("21ebc561-673f-4115-8b00-4f21bde358da", after(moves([["Mn: +7 → +3, takes 4", 7, 3]], 0, 7)), { trap: "5 is for Mn²⁺. Here the product is Mn₂O₃, with Mn at +3." }),
        q("f69155dc-b26d-4495-a7a0-3cf91552ee87", after(moves([["Cl: +5 → −1", 5, -1], ["I: 0 → +1 (in ICl)", 0, 1], ["I: 0 → +5 (in KIO₃)", 0, 5]], -2, 6)), { trap: "In ICl, Cl is the more electronegative one: it is −1, and I is +1." }),
      ],
      exam: [
        q("02e62bcd-7a9b-4f66-ae8b-519772fdd60d", { faster: "N₂ needs 2 NH₃, so y = 2. Their 6 H make 3 H₂O, so x = 3." }),
        idea("Balance by electrons", r`\text{electrons lost} = \text{electrons gained}`, ["Find the change for each element.", "Choose coefficients so the totals match.", "Then check atoms and charge."], dots([["2 N give 3 each: 6 lost", 2, 3, "N"], ["3 Cu take 2 each: 6 gained", 3, 2, "Cu"]])),
        q("6c63994e-3bfa-473b-a7f2-3c623fe9da10", after(dots([["1 Mn gives 2 electrons", 1, 2, "+2 → +4"], ["2 Cl take 1 each", 2, 1, "+5 → +4"]])), { faster: "Count O only: 3x = 2 + 2x, so x = 2." }),
        q("5200b128-4e58-4c4d-9d28-18a8a2c20c39", { trap: "F₂ is the strongest oxidising agent: the exact opposite of what is asked." }),
        idea("Who gives, who takes", undefined, ["Li: lowest E°, strongest reducing agent.", "F₂: highest E°, strongest oxidising agent.", "A metal reduces what lies above it in E°."], potentialLadder(["F₂/F⁻", 2.87], ["I₂/I⁻", 0.54], ["H⁺/H₂", 0], ["Sn²⁺/Sn", -0.14], ["Li⁺/Li", -3.05])),
        q("dcdb2833-1dec-4b3f-bcb6-bd8bc4985f44", { faster: "CO, NO and N₂O are neutral. The statement calling them amphoteric is the wrong one." }),
        idea("Four kinds of oxide", undefined, ["Metal oxides are mostly basic.", "Non-metal oxides are mostly acidic.", "Al₂O₃ and ZnO react with both: amphoteric.", "CO, NO and N₂O are neutral."], lists(["Basic", "Na₂O", "CaO", "MgO"], ["Both", "Al₂O₃", "ZnO", ""], ["Acidic", "CO₂", "SO₃", "N₂O₅"], ["Neutral", "CO", "NO", "N₂O"])),
        challenge("ec4aad5e-97f1-4522-891a-6fc946c12c8b", after(dots([["2 Mn take 5 each: 10", 2, 5, "Mn"], ["5 oxalates give 2 each: 10", 5, 2, "C₂O₄²⁻"]])), { faster: "Mn takes 5, oxalate gives 2: ratio 2 : 5. Then the charge gives 16 H⁺." }),
      ],
      close: [
        wrong("Naming the agent", "The species that is oxidised is the oxidising agent.", "It is the reducing agent: it gives electrons to the other.", moves([["reducing agent goes up", 0, 2], ["oxidising agent goes down", 1, 0]], -1, 4)),
        recap("Up: oxidised. Down: reduced.", "No number changes: not redox.", "Electrons: change × atoms.", "Lost = gained."),
        ...homework("b549ea24-95f0-4c10-9611-09fe682ed0a5", "5769f99b-87de-41ef-8544-11d8b6ff8df6", "7f49d25c-6e77-4ec5-b3d0-655b4296d908", "e14be3c6-ebb0-4d42-8b0d-724de012d948", "b1c56657-646b-4b31-8c77-267f50ee28f7", "fd6b88bf-9487-4951-9026-11d1ef0596f8"),
      ],
    },
  ]
);
