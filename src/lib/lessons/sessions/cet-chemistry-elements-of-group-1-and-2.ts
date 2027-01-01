import { electronBoxes, propertyBars, reactionBranch, reactionChain, reactionCycle } from "../chemistryFigures";
import { box, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** Boxes side by side, each with a name on top and what belongs under it. */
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

/** The top of groups 1, 2 and 13, with the two diagonal pairs joined. */
function diagonal(): FigurePicture {
  const cells: [string, number, number][] = [["Li", 0, 0], ["Be", 1, 0], ["B", 2, 0], ["Na", 0, 1], ["Mg", 1, 1], ["Al", 2, 1]];
  const [x, y] = [(c: number) => 130 + c * 120, (rw: number) => 52 + rw * 90];
  return figure(
    "Groups 1, 2 and 13: a diagonal line joins Li with Mg, and another joins Be with Al.",
    190,
    words(x(0) + 30, 20, "group 1", { bold: true }),
    words(x(1) + 30, 20, "2", { bold: true }),
    words(x(2) + 30, 20, "13", { bold: true }),
    cells.flatMap(([name, c, rw]): Shape[] => [box(x(c), y(rw), 60, 40), words(x(c) + 30, y(rw) + 20, name, { bold: true })]),
    line([x(0) + 60, y(0) + 40], [x(1), y(1)], { ink: 0, step: 1 }),
    line([x(1) + 60, y(0) + 40], [x(2), y(1)], { ink: 1, step: 2 }),
  );
}

const families = sorted(
  "Group 1, the alkali metals: Li, Na, K, Rb, Cs, Fr. Group 2, the alkaline earth metals: Be, Mg, Ca, Sr, Ba, Ra.",
  ["group 1: alkali", ["Li", "Na", "K", "Rb", "Cs", "Fr"]],
  ["group 2: alkaline earth", ["Be", "Mg", "Ca", "Sr", "Ba", "Ra"]],
);
const melting = propertyBars("melting point of group 1 (kelvin)", [["Li", 454], ["Na", 371], ["K", 336], ["Rb", 312], ["Cs", 302]]);
const oxygen = sorted(
  "What each alkali metal gives with excess oxygen: lithium an oxide, sodium a peroxide, potassium, rubidium and caesium a superoxide.",
  ["Li", ["oxide", "Li₂O", "O²⁻"]],
  ["Na", ["peroxide", "Na₂O₂", "O₂²⁻"]],
  ["K, Rb, Cs", ["superoxide", "KO₂", "O₂⁻"]],
);
const carbonates = propertyBars("carbonate breaks up at (kelvin)", [["MgCO₃", 813], ["CaCO₃", 1173], ["SrCO₃", 1563], ["BaCO₃", 1633]]);
const water = sorted(
  "Group 2 metals and water: beryllium does not react, magnesium reacts with hot water, calcium, strontium and barium react with cold water.",
  ["Be", ["no reaction", "even hot"]],
  ["Mg", ["hot water", "slow"]],
  ["Ca, Sr, Ba", ["cold water", "hydroxide + H₂"]],
);
const ammonia = sorted(
  "Colour in liquid ammonia: alkali metals deep blue, alkaline earth metals deep blue black.",
  ["group 1", ["deep blue", "concentrated:", "bronze"]],
  ["group 2", ["deep blue black"]],
);
const beryllium = reactionBranch("BeO", ["HCl", "", "BeCl₂"], ["NaOH", "", "Na₂BeO₂"]);
const lime = reactionCycle(["CaCO₃", "CaO", "Ca(OH)₂"], [["heat", "− CO₂"], ["H₂O", ""], ["CO₂", "− H₂O"]]);
const bleach = reactionChain("Ca(OH)₂", ["Cl₂", "dry", "CaOCl₂"]);
const solvay = reactionChain("NaCl + NH₃\n+ CO₂ + H₂O", ["", "", "NaHCO₃"], ["heat", "", "Na₂CO₃"]);
const recovery = reactionChain("NH₄Cl", ["Ca(OH)₂", "", "NH₃ + CaCl₂"]);
const shift = reactionChain("CO + H₂O", ["Fe-Cr", "500 °C", "CO₂ + H₂"]);
const haber = reactionChain("N₂ + 3H₂", ["Fe", "Mo or Al₂O₃", "2NH₃"]);
const uses = sorted(
  "Uses of s block elements: caesium in photoelectric cells, radium for cancer, beryllium as a moderator, barium sulphate as barium meal.",
  ["Cs", ["photo", "cells"]],
  ["Ra", ["cancer", "treatment"]],
  ["Be", ["reactor", "moderator"]],
  ["BaSO₄", ["barium meal", "for X-ray"]],
);

/** MHT-CET Elements of Group 1 and 2. From /notes and the past questions. */
export const CET_CHEMISTRY_ELEMENTS_OF_GROUP_1_AND_2 = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Elements of Group 1 and 2", slug: "cet-chemistry-elements-of-group-1-and-2" },
  [
    {
      title: "Group 1 and 2 metals: trends and reactions",
      goal: "Name the two families, and predict what they give with oxygen, heat, water and ammonia.",
      recall: [
        ask("Outer electrons", r`How many outer electrons has Na? Has Mg? What charge does each ion take?`, r`Na has 1 and gives $\text{Na}^+$. Mg has 2 and gives $\text{Mg}^{2+}$.`, undefined, after(electronBoxes([["3s", 1]], { before: "Na: [Ne]" }))),
      ],
      basic: [
        ask("Which family?", "Li, Be, K, Sr, Cs. Which belong to group 2?", "Be and Sr. Li, K and Cs are in group 1.", undefined, after(families)),
        idea("Two families", undefined, ["Group 1: Li, Na, K, Rb, Cs, Fr. Always +1.", "Group 2: Be, Mg, Ca, Sr, Ba, Ra. Always +2.", "Group 1 metals are the most electropositive.", "Melting point falls down group 1."], melting),
        q("ea7a74e0-0a46-4ef3-84db-ef87f02397a1", { trap: "Density of K less than Na sounds wrong, but it is the one break in the rising trend." }),
        q("8bb6a07c-4379-4c47-951c-4ccbea1a12c8", after(electronBoxes([["2s", 2], ["2p", 6]], { before: "Na⁺: [He]" })), { faster: "An M⁺ ion has no unpaired electron, so it cannot be paramagnetic." }),
      ],
      build: [
        ask("Burn it", "Sodium burns in plenty of oxygen. Is the product Na₂O?", r`Mostly $\text{Na}_2\text{O}_2$, sodium peroxide.`),
        idea("Oxygen: bigger metal, richer oxide", r`\text{Li}_2\text{O},\quad \text{Na}_2\text{O}_2,\quad \text{KO}_2`, ["Li gives an oxide.", "Na gives a peroxide.", "K, Rb and Cs give a superoxide."], oxygen),
        q("6fb6aaaf-fa0b-452b-b152-11e330fdabfc", { trap: "Na is tempting, but sodium stops at the peroxide." }),
        idea("Heating carbonates and nitrates", r`\text{Li}_2\text{CO}_3 \rightarrow \text{Li}_2\text{O} + \text{CO}_2`, ["Other group 1 carbonates are stable to heat.", "Group 2 carbonates break up, Mg before Ba.", r`$\text{LiNO}_3$ gives $\text{NO}_2$. $\text{NaNO}_3$ gives $\text{NaNO}_2$ and $\text{O}_2$.`], carbonates),
        q("f98c6b09-7a6a-40ce-a5a6-1d6b8e7dae60", { faster: "Smaller ion, easier to break. Take the metal highest up group 2." }),
        q("af9ba780-e447-464a-a7de-bb0eb8ed4c80", { faster: "Li behaves like Mg. In group 1, only its nitrate gives the brown gas." }),
      ],
      exam: [
        ask("Drop it in water", "Which group 2 metal does nothing even in hot water?", "Beryllium. It has a protective oxide film.", undefined, after(water)),
        idea("Water, hydrogen and ammonia", undefined, ["Water: Ca, Sr, Ba react cold; Mg hot; Be not.", r`Heated with $\text{H}_2$, group 1 gives MH hydrides.`, "Liquid ammonia: deep blue with group 1.", "Deep blue black with group 2."], ammonia),
        q("9cd7a4a7-57f8-40ea-9735-3baaed3cbe82", { faster: "Reaction with water gets stronger down the group, so look at the top: Be." }),
        q("2bb46db8-683c-4ce4-a67d-02aebe8730ea", { trap: "Violet is the flame colour of potassium, not the colour in ammonia." }),
        challenge("fef6974e-de4c-4b20-8195-24e5ecedba28", { trap: r`Mg is slow with water, so it looks likely. But heated Mg does take hydrogen.` }),
      ],
      close: [
        wrong("Magnesium in air", "Magnesium burns in air and gives MgO only.", r`It gives MgO and $\text{Mg}_3\text{N}_2$. Air is mostly nitrogen.`, after(reactionBranch("Mg", ["O₂", "", "MgO"], ["N₂", "", "Mg₃N₂"]))),
        recap("Group 1 is +1, group 2 is +2.", "Oxygen: Li oxide, Na peroxide, K superoxide.", "Small ion carbonates break easily; LiNO₃ gives NO₂.", "Be does not react with water."),
        ...homework("cc9c9612-87bc-41e4-bdba-4d6d290b2690", "c66abf31-ec03-40a9-908e-134adf19d0ed", "ea441288-13c6-4355-ab56-a310361e626e", "00c2465d-e68a-443d-a546-0758de67f7ce", "eb8b9994-1818-4cd0-ad53-11dd86a6f9bc", "82ec674f-3ca1-4433-8814-eedfdb5f7780"),
      ],
    },
    {
      title: "Beryllium, lime and industry",
      goal: "Treat beryllium as the odd one, follow the lime and Solvay reactions, and recall the catalysts and uses.",
      recall: [
        ask("Heat limestone", r`$\text{CaCO}_3$ is strongly heated. What is left?`, "CaO, quicklime. Carbon dioxide leaves.", undefined, after(reactionChain("CaCO₃", ["heat", "", "CaO + CO₂"]))),
      ],
      basic: [
        ask("Acid and base", "BeO is put in HCl, and another piece in NaOH. Does it react with both?", "Yes. It is amphoteric.", undefined, after(beryllium)),
        idea("Beryllium, the odd one", undefined, ["BeO and Be(OH)₂ react with acid and base.", r`With NaOH it gives $\text{Na}_2\text{BeO}_2$.`, r`$\text{BeF}_2$ dissolves very well in water.`, "Be resembles Al: a diagonal relationship."], diagonal()),
        q("8aa87205-defd-4c64-b3b5-da0d6a8ad705", { trap: r`$\text{Na}_2\text{BeO}_4$ looks like sulphate but cannot balance: Be is +2.` }),
        q("82dce3d0-31e1-4c3e-835e-bb9e7e9ed010", { trap: "Mg is just below Be in the same group. The diagonal partner is down and across: Al." }),
      ],
      build: [
        idea("The lime cycle", r`\text{Ca(OH)}_2 + \text{CO}_2 \rightarrow \text{CaCO}_3 + \text{H}_2\text{O}`, ["Limestone heated gives quicklime, CaO.", "CaO with water gives slaked lime.", "CO₂ brings it back to CaCO₃."], lime),
        q("404bd562-ac0c-4d3a-a66b-4434976fba83", { faster: "Carbon dioxide with a hydroxide gives a carbonate. Excess CO₂ would go on to Ca(HCO₃)₂." }),
        q("60390316-97b8-4824-8958-ccbfafb9d277", after(bleach), { trap: r`$\text{CaCl}_2$ has no hypochlorite. Bleaching powder is $\text{CaOCl}_2$.` }),
        idea("Solvay process", r`\text{NaCl} + \text{NH}_3 + \text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{NaHCO}_3 + \text{NH}_4\text{Cl}`, [r`Heat $\text{NaHCO}_3$ to get $\text{Na}_2\text{CO}_3$.`, r`$\text{NH}_4\text{Cl}$ with lime gives back $\text{NH}_3$.`, r`The by-product is $\text{CaCl}_2$.`], solvay),
        q("d878161b-5d48-43de-b615-6d04907c5340", after(recovery), { trap: r`$\text{NH}_4\text{Cl}$ forms, but lime turns it back into ammonia. $\text{CaCl}_2$ is left over.` }),
      ],
      exam: [
        idea("Catalysts to remember", undefined, [r`Haber: Fe catalyst, Mo or $\text{Al}_2\text{O}_3$ promoter.`, r`Water gas is $\text{CO} + \text{H}_2$.`, "Water gas shift: iron chromate (Fe-Cr).", "A promoter makes the catalyst work better."], haber),
        q("57cecff1-aa50-4665-aa87-4edd30d4cd9d", after(shift), { faster: "CO to CO₂ with steam means iron chromate, Fe-Cr." }),
        q("6f8f3418-ae9b-43f4-be09-31058c65973d", { trap: r`The catalyst is iron. $\text{Al}_2\text{O}_3$ only helps it, so it is a promoter.` }),
        idea("Uses the paper asks", undefined, ["Cs: photoelectric cells.", "Ra: cancer treatment.", "Be: moderator in nuclear reactors.", r`$\text{BaSO}_4$: barium meal for X-ray.`], uses),
        q("d7169a5f-0286-4856-9685-a3e17480916f", { trap: r`$\text{BaCl}_2$ dissolves and is poisonous. $\text{BaSO}_4$ does not dissolve.` }),
        challenge("7890214d-dcbe-46c7-bf97-c4d4cab95fbe", { faster: "H₂O₂ forms hydrogen bonds with water, as water does. So it cannot be immiscible." }),
      ],
      close: [
        wrong("Brass or bronze", "Bronze is copper and zinc.", "Brass is copper and zinc. Bronze is copper and tin.", after(sorted("Brass is copper and zinc; bronze is copper and tin.", ["brass", ["Cu + Zn"]], ["bronze", ["Cu + Sn", "trophies"]]))),
        recap("Be is amphoteric and resembles Al.", "Lime cycle: CaCO₃, CaO, Ca(OH)₂.", "Solvay by-product: CaCl₂.", "Fe for Haber; Fe-Cr for the shift."),
        ...homework("d3a979f5-bf98-447d-bad1-7802784dd5cb", "7c7689fe-caa7-4700-85da-13be0557033f", "9a4f5eb2-88b1-460a-ac9a-243d4aa074b0", "52e9a91a-6fb7-42e0-b8f3-4b56593393d0", "7146108c-fc73-4090-a351-1b79a4aaed2d", "b10717e1-1cba-4b23-b825-63fb044db27d"),
      ],
    },
  ],
);
