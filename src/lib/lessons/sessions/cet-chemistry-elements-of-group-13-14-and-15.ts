import { electronBoxes, periodicTable, reactionBranch } from "../chemistryFigures";
import { box, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** Boxes side by side, each with a name and what goes in it. */
function sorted(alt: string, ...cols: [string, string[]][]): FigurePicture {
  const wide = 560 / cols.length;
  const most = Math.max(...cols.map(([, list]) => list.length));
  return figure(
    alt,
    70 + most * 34,
    cols.flatMap(([name, list], c): Shape[] => {
      const middle = wide * (c + 0.5);
      return [
        box(wide * c + 8, 8, wide - 16, 40, { fill: c % 3, step: c + 1 }),
        words(middle, 28, name, { bold: true, step: c + 1 }),
        ...list.map((t, i) => words(middle, 74 + i * 34, t, { step: c + 1 })),
      ];
    }),
  );
}

/** Each part of a formula in its own box, its share of the charge under it, and the total. */
function tally(alt: string, ...rows: { parts: [string, string][]; total: string }[]): FigurePicture {
  return figure(
    alt,
    rows.length * 128,
    rows.flatMap(({ parts, total }, k): Shape[] => {
      const y = 8 + k * 128;
      const left = 295 - parts.length * 85;
      return [
        ...parts.flatMap(([name, share], i): Shape[] => [
          box(left + i * 170, y, 140, 40, { fill: i % 3, step: k * 2 + 1 }),
          words(left + 70 + i * 170, y + 20, name, { bold: true, step: k * 2 + 1 }),
          words(left + 70 + i * 170, y + 66, share, { step: k * 2 + 1 }),
        ]),
        line([40, y + 84], [520, y + 84], { step: k * 2 + 2 }),
        words(280, y + 104, total, { bold: true, step: k * 2 + 2 }),
      ];
    }),
  );
}

/** The charges of tin and oxygen swap places to give the formula. */
const tinOxide = figure(
  "Tin has charge 4 plus and oxygen 2 minus. Two oxygen ions balance one tin ion: SnO₂.",
  180,
  box(110, 10, 100, 50, { fill: 0 }),
  words(160, 35, "Sn⁴⁺", { bold: true }),
  [300, 420].flatMap((x): Shape[] => [box(x, 10, 100, 50, { fill: 1, step: 1 }), words(x + 50, 35, "O²⁻", { bold: true, step: 1 })]),
  words(160, 95, "+4", { step: 2 }),
  words(410, 95, "2 × (−2) = −4", { step: 2 }),
  words(280, 150, "total 0, so SnO₂", { bold: true, step: 3 }),
);

const groups = periodicTable({ shade: [{ groups: [13], says: "group 13" }, { groups: [14], says: "group 14" }, { groups: [15], says: "group 15" }] });
const states = sorted(
  "Common oxidation states: group 13 has plus 3 and plus 1, group 14 plus 4 and plus 2, group 15 plus 5 and plus 3.",
  ["13: B to Tl", ["+3", "+1"]],
  ["14: C to Pb", ["+4", "+2"]],
  ["15: N to Bi", ["+5", "+3"]],
);
const oxides = sorted(
  "Oxides of group 13: boron oxide acidic, aluminium and gallium oxides amphoteric, indium and thallium oxides basic.",
  ["acidic", ["B₂O₃"]],
  ["amphoteric", ["Al₂O₃", "Ga₂O₃"]],
  ["basic", ["In₂O₃", "Tl₂O₃"]],
);
const alumina = reactionBranch("Al₂O₃", ["HCl", "acid", "AlCl₃"], ["NaOH", "alkali", "Na[Al(OH)₄]"]);
const forms = sorted(
  "Carbon has diamond, graphite and fullerene. Silica has quartz, cristobalite and tridymite.",
  ["carbon", ["diamond", "graphite", "fullerene"]],
  ["silica, SiO₂", ["quartz", "cristobalite", "tridymite"]],
);
const silica = sorted(
  "Alpha quartz, beta quartz and cristobalite are silica. Calcite and aragonite are calcium carbonate.",
  ["SiO₂", ["α-quartz", "β-quartz", "cristobalite"]],
  ["CaCO₃", ["calcite", "aragonite"]],
);
const uses = sorted(
  "Apatite is a calcium phosphate mineral. Salvarsan is an arsenic drug.",
  ["apatite", ["a mineral", "Ca, P, O", "and F, Cl or OH"]],
  ["salvarsan", ["a medicine", "has arsenic", "for syphilis"]],
);

/** MHT-CET Elements of Group 13, 14 and 15. From the past questions. */
export const CET_CHEMISTRY_ELEMENTS_OF_GROUP_13_14_AND_15 = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Elements of Group 13, 14 and 15", slug: "cet-chemistry-elements-of-group-13-14-and-15" },
  [
    {
      title: "Oxidation states, oxides and key facts",
      goal: "Find oxidation states, tell the nature of oxides and recall the named compounds.",
      recall: [
        ask("Outer electrons", "How many outer electrons do atoms of groups 13, 14 and 15 have?", "3, 4 and 5.", r`$ns^2np^1$, $ns^2np^2$, $ns^2np^3$.`, after(groups)),
      ],
      basic: [
        ask("Two ways for tin", r`Tin ends in $5s^2 5p^2$. What charge does it get if it loses only the p electrons? And if it loses all four?`, "+2 and +4.", undefined, after(electronBoxes([["5s", 2], ["5p", 2]], { before: "[Kr] 4d¹⁰" }))),
        idea("Two common states", undefined, ["The top state is the number of outer electrons: +3, +4, +5.", "The other state is 2 less: the $ns^2$ pair stays.", "This is the inert pair effect.", "It grows down the group: Tl⁺, Pb²⁺, Bi³⁺ are the stable ones."], states),
        q("b669bc64-0e58-4e77-b774-c71f8aeb6942", after(tinOxide), { trap: "SnO is also an oxide of tin, but it is tin(II). The IV fixes the formula." }),
        idea("Finding an oxidation state", r`\text{sum of all oxidation states} = \text{charge on the species}`, ["O is usually −2, H is usually +1.", "Group 1 is +1, group 2 is +2.", "Compound: the sum is 0. Ion: the sum is its charge.", "Share the total equally between equal atoms."], tally("In aluminium oxide, two aluminium give plus 6 and three oxygen give minus 6, total 0.", { parts: [["2 Al", "2 × (+3)"], ["3 O", "3 × (−2)"]], total: "+6 − 6 = 0" })),
        q("136fe2d6-211b-4115-b7b4-cf9423ea00a8", after(tally("Phosphate ion: x for phosphorus, minus 8 for four oxygen, total minus 3, so x is plus 5.", { parts: [["P", "x"], ["4 O", "4 × (−2)"]], total: "x − 8 = −3, so x = +5" })), { trap: "+3 is a common state of P too, but that is phosphite, with three O. Phosphate has four O.", faster: "Phosphate has P in its top state. P has 5 outer electrons, so the top is +5." }),
      ],
      build: [
        ask("A pair with one charge", r`$\text{CaC}_2$ is made of $\text{Ca}^{2+}$ and one $\text{C}_2$ unit. What is the charge on the $\text{C}_2$ unit?`, r`$-2$, so it is $\text{C}_2^{2-}$.`, "The whole compound has no charge.", after(tally("Calcium carbide: plus 2 from calcium and minus 2 from the C2 unit.", { parts: [["Ca", "+2"], ["C₂", "−2"]], total: "total 0" }))),
        q("8c9c16ea-064a-432c-b9b8-a98b17cc4e56", after(tally("Calcium carbide: each carbon is minus 1. Potassium oxalate: each carbon is plus 3.", { parts: [["Ca", "+2"], ["2 C", "2 × (−1)"]], total: "CaC₂: C is −1" }, { parts: [["2 K", "+2"], ["2 C", "2 × (+3)"], ["4 O", "−8"]], total: "K₂C₂O₄: C is +3" })), { trap: "−2 and +6 are totals for two C atoms. Divide each by 2.", faster: "Do CaC₂ first: −1. Only one option starts with −1." }),
        idea("Nature of oxides", undefined, ["Mostly, non-metal oxides are acidic and metal oxides are basic.", "Down a group the oxides become less acidic and more basic.", "Amphoteric means it reacts with an acid and with a base.", r`Group 14: $\text{CO}_2$, $\text{SiO}_2$ acidic; $\text{SnO}_2$, $\text{PbO}_2$ amphoteric.`], oxides),
        ask("Acid or base?", r`$\text{CO}_2$ dissolves in $\text{NaOH}$ solution. So is $\text{CO}_2$ acidic or basic?`, "Acidic: it reacts with a base.", r`$\text{CO}_2 + 2\text{NaOH} \rightarrow \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}$`, after(reactionBranch("CO₂", ["NaOH", "base", "Na₂CO₃"]))),
        q("06879187-a62a-426a-b37e-c77109b4aed2", after(alumina), { trap: "Al is a metal, so Basic looks right. But Al₂O₃ dissolves in alkali too." }),
      ],
      exam: [
        ask("Which ion stays?", r`Thallium is at the bottom of group 13. Which is more stable, $\text{Tl}^{+}$ or $\text{Tl}^{3+}$?`, r`$\text{Tl}^{+}$, by the inert pair effect.`, r`The $6s^2$ pair is hard to remove.`, after(electronBoxes([["6s", 2], ["6p", 1]], { before: "Tl: [Xe] 4f¹⁴ 5d¹⁰" }))),
        idea("One substance, many forms", undefined, ["Allotropes: forms of one element, as in carbon.", "Polymorphs: crystal forms of one compound, as in silica.", "Silica: quartz, cristobalite, tridymite.", "Quartz has an α form and a β form."], forms),
        q("f09b3e92-88e0-4b43-93c2-a7fe86f4c234", after(silica), { trap: "Read the word NOT. Cristobalite and both quartz forms are silica, so none of them is the answer." }),
        idea("Two names to remember", undefined, ["Apatite: a mineral of calcium phosphate, a source of phosphorus.", "Salvarsan: an arsenic compound, an early drug for syphilis.", "The salvarsan molecule has C, H, N, O and As."], uses),
        ask("For the quick ones", r`$\text{NH}_4\text{NO}_3$ has two nitrogen atoms. Find the oxidation state of each.`, r`$-3$ in $\text{NH}_4^{+}$ and $+5$ in $\text{NO}_3^{-}$.`, r`$x + 4 = +1$ and $y - 6 = -1$. Split the salt into its ions first.`, after(tally("Ammonium ion: nitrogen is minus 3. Nitrate ion: nitrogen is plus 5.", { parts: [["N", "−3"], ["4 H", "4 × (+1)"]], total: "NH₄⁺: −3 + 4 = +1" }, { parts: [["N", "+5"], ["3 O", "3 × (−2)"]], total: "NO₃⁻: +5 − 6 = −1" }))),
      ],
      close: [
        wrong("Sum of an ion", r`In $\text{PO}_4^{3-}$: $x - 8 = 0$.`, r`$x - 8 = -3$, so $x = +5$. An ion's sum is its charge.`, tally("Phosphate: x minus 8 equals minus 3.", { parts: [["P", "+5"], ["4 O", "−8"]], total: "+5 − 8 = −3" })),
        recap("Common states: +3 or +1, +4 or +2, +5 or +3. Group 15 also shows −3.", "Oxidation states add up to the charge.", r`$\text{Al}_2\text{O}_3$ is amphoteric.`, "Aragonite is calcium carbonate, not silica."),
        ...homework("ea99c181-4eff-47f7-b95f-d725c8ca3b51", "ed7fabb1-2e3f-464e-a544-021d7632d733"),
      ],
    },
  ]
);
