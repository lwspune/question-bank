import { crystalField, electronBoxes, fillingOrder, reactionChain } from "../chemistryFigures";
import { box, circle, columns, figure, line, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

const SERIES: [string, string[]][] = [
  ["3d", ["Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn"]],
  ["4d", ["Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd"]],
  ["5d", ["La", "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg"]],
  ["6d", ["Ac", "Rf", "Db", "Sg", "Bh", "Hs", "Mt", "Ds", "Rg", "Cn"]],
];
/** The d-block as four rows of ten; each group of marked symbols takes the next colour and the next step. */
function dBlock(...marked: string[][]): FigurePicture {
  const shapes: Shape[] = Array.from({ length: 10 }, (_, i) => words(70 + i * 51, 14, `${i + 3}`));
  SERIES.forEach(([name, row], y) => {
    shapes.push(words(2, 52 + y * 44, name, { side: "start", bold: true }));
    row.forEach((symbol, x) => {
      const g = marked.findIndex((m) => m.includes(symbol));
      const step = g < 0 ? undefined : g + 1;
      shapes.push(box(46 + x * 51, 32 + y * 44, 48, 40, g < 0 ? {} : { fill: g, step }), words(70 + x * 51, 52 + y * 44, symbol));
    });
  });
  return figure("The d-block: rows 3d, 4d, 5d and 6d, groups 3 to 12.", 212, shapes);
}

const LN = ["La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu"];
const AN = ["Ac", "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr"];
/** The two f-block series, each broken after its eighth element so the symbols have room. */
function fBlock(...marked: string[][]): FigurePicture {
  const shapes: Shape[] = [];
  [LN, AN].forEach((row, y) => {
    const top = 34 + y * 126;
    shapes.push(words(2, top - 18, y ? "actinoids (5f), Z 89 to 103" : "lanthanoids (4f), Z 57 to 71", { side: "start", bold: true }));
    row.forEach((symbol, x) => {
      const g = marked.findIndex((m) => m.includes(symbol));
      const left = 2 + (x % 8) * 69;
      const up = top + Math.floor(x / 8) * 42;
      shapes.push(box(left, up, 66, 40, g < 0 ? {} : { fill: g, step: g + 1 }), words(left + 33, up + 20, symbol));
    });
  });
  return figure("The lanthanoid series La to Lu and the actinoid series Ac to Lr.", 244, shapes);
}

/** One electron as a half-headed arrow. */
const arrowAt = (x: number, y: number, up: boolean, step: number): Shape => ({
  type: "line",
  at: up ? [[x, y + 12], [x, y - 12], [x - 6, y - 4]] : [[x, y - 12], [x, y + 12], [x + 6, y + 4]],
  ink: up ? 0 : 1,
  step,
});
/** Ions one under another: [name, electrons, what to write after the boxes]. Five d boxes, or seven f boxes. */
function ions(list: [string, number, string][], boxes = 5): FigurePicture {
  const shapes = list.flatMap(([name, n, says], row): Shape[] => {
    const y = 8 + row * 52;
    const step = row + 1;
    return [
      words(2, y + 20, name, { side: "start", bold: true, step }),
      ...Array.from({ length: boxes }, (_, k): Shape[] => {
        const x = 108 + k * 36;
        const count = (n > k ? 1 : 0) + (n > boxes + k ? 1 : 0);
        return [box(x, y, 36, 40, { step }), ...(count === 2 ? [arrowAt(x + 12, y + 20, true, step), arrowAt(x + 24, y + 20, false, step)] : count ? [arrowAt(x + 18, y + 20, true, step)] : [])];
      }).flat(),
      words(120 + boxes * 36, y + 20, says, { side: "start", step }),
    ];
  });
  return figure(`Electrons in the ${boxes === 5 ? "d" : "f"} boxes: ${list.map(([name, n, says]) => `${name} has ${n}, ${says}`).join("; ")}.`, list.length * 52 + 8, shapes);
}

/** The oxidation states of the 3d metals, one dot each. */
function states(mark: string[] = []): FigurePicture {
  const shown: [string, number[]][] = [
    ["Sc", [2, 3]], ["Ti", [2, 3, 4]], ["V", [2, 3, 4, 5]], ["Cr", [2, 3, 4, 5, 6]], ["Mn", [2, 3, 4, 5, 6, 7]],
    ["Fe", [2, 3, 4, 5, 6]], ["Co", [2, 3, 4, 5]], ["Ni", [2, 3, 4]], ["Cu", [1, 2]], ["Zn", [2]],
  ];
  const y = (v: number) => 238 - v * 30;
  const shapes: Shape[] = Array.from({ length: 7 }, (_, i) => words(2, y(i + 1), `+${i + 1}`, { side: "start" }));
  shown.forEach(([name, list], i) => {
    const x = 74 + i * 51;
    const g = mark.indexOf(name);
    list.forEach((v) => shapes.push(circle(x, y(v), 9, { fill: g < 0 ? 0 : 1, step: i + 1 })));
    shapes.push(words(x, 240, name, { bold: true }));
  });
  return figure("Oxidation states of the 3d metals from Sc to Zn, one dot for each state.", 256, shapes);
}

/** Boxes side by side, each a heading and its lines. */
function cards(...list: [string, ...string[]][]): FigurePicture {
  const wide = 552 / list.length;
  const tall = 44 + Math.max(...list.map((c) => c.length - 1)) * 32;
  const shapes = list.flatMap(([head, ...rest], i): Shape[] => {
    const x = 4 + i * wide;
    const step = i + 1;
    return [
      box(x + 3, 4, wide - 6, tall, { step }),
      words(x + wide / 2, 26, head, { bold: true, step }),
      line([x + 12, 42], [x + wide - 12, 42], { step }),
      ...rest.map((t, k) => words(x + wide / 2, 60 + k * 32, t, { step })),
    ];
  });
  return figure(list.map(([head, ...rest]) => `${head}: ${rest.join(", ")}.`).join(" "), tall + 10, shapes);
}

/** First ionisation enthalpy in kJ per mole, to one scale. */
const ionisation = () =>
  columns(
    ...([["Sc", 633], ["Ti", 658], ["V", 650], ["Cr", 653], ["Mn", 717], ["Fe", 762], ["Co", 760], ["Ni", 737], ["Cu", 745], ["Zn", 906]] as [string, number][]).map(
      ([name, n]): [string, [number, string][]] => [name, [[n, `${n}`]]],
    ),
  );

/** Ln³⁺ ions as circles whose radii follow the ionic radii. */
function shrinking(...list: [string, number][]): FigurePicture {
  const slot = 560 / list.length;
  const shapes = list.flatMap(([name, pm], i): Shape[] => {
    const x = slot * (i + 0.5);
    return [circle(x, 60, pm * 0.5, { fill: 0, step: i + 1 }), words(x, 132, name, { bold: true, step: i + 1 })];
  });
  return figure(`Ions drawn to scale of their radius, getting smaller: ${list.map(([n]) => n).join(", ")}.`, 150, shapes);
}

/** MHT-CET Transition and Inner Transition Elements. From /notes/mht-cet-chemistry and the past questions. */
export const CET_CHEMISTRY_TRANSITION_AND_INNER_TRANSITION_ELEMENTS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Transition and Inner Transition Elements", slug: "cet-chemistry-transition-and-inner-transition-elements" },
  [
    {
      title: "The d-block and its electrons",
      goal: "Place the four d series, write 3d configurations, and say which elements are not transition elements.",
      recall: [
        ask("Which fills first?", "After argon, which fills first: 3d or 4s?", "4s. Then 3d.", undefined, after(fillingOrder("4p", ["4s", "3d"]))),
      ],
      basic: [
        ask("Find the row", "Sc to Zn fill 3d. Which period is that?", "Period 4. The d shell is one behind the period.", undefined, after(dBlock(["Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn"]))),
        idea("Four series of ten", r`(n-1)d^{1-10}\; ns^{0-2}`, ["Groups 3 to 12: 3d, 4d, 5d, 6d, ten in each.", "3d ends at Zn, 4d at Cd, 5d at Hg, 6d at Cn.", "5d is La, then Hf to Hg.", "H, C, N fit in metal voids: interstitial compounds."], dBlock(["Zn", "Cd", "Hg", "Cn"])),
        q("6ab38e88-ecd5-4dd1-8250-6a90514b679b", after(dBlock(["Sc", "Zn"])), { trap: "Period 3 looks right because of 3d. The outer shell is 4s, so the period is 4." }),
        q("0281078c-7146-4deb-9163-92352d0388aa", after(dBlock(["Co"], ["Mo"]))),
        q("f56b0511-8d5d-4077-b968-c3efba0d6a55", { faster: "2nd series is 4d, so the noble gas before it is Kr. Only one option starts [Kr] with 5s." }),
      ],
      build: [
        idea("Two 3d atoms break the rule", r`\text{Cr}: 3d^5\,4s^1 \qquad \text{Cu}: 3d^{10}\,4s^1`, ["Half filled and fully filled d are extra stable.", "So one 4s electron moves to 3d.", "In ions, 4s electrons leave first."], ions([["Cr atom", 5, "and 4s¹"], ["Cu atom", 10, "and 4s¹"]])),
        q("0914d463-a736-4389-af5c-b62c01438bb6", after(electronBoxes([["3d", 5], ["4s", 1]], { before: "[Ar]" })), { faster: "Six unpaired needs five in 3d and one in 4s. Only Cr." }),
        q("4d36ec28-266e-444b-a2f1-5d11ee10633b", after(ions([["Cr (24)", 5, "4s¹"], ["Cu (29)", 10, "4s¹"]])), { trap: "“Only 24” or “only 29” forgets that both atoms end in 4s¹." }),
        q("b2c32283-398e-4e06-bab8-07b6c93ad101", after(ions([["Co²⁺", 7, "d⁷"]])), { trap: "5 comes from taking both electrons out of 3d. They leave from 4s.", faster: "For a 3d ion: d electrons = Z − 18 − charge. 27 − 18 − 2 = 7." }),
      ],
      exam: [
        idea("Transition or not?", undefined, ["A transition element has d partly filled in the atom or a common ion.", "Zn, Cd, Hg stay d¹⁰ both ways: not transition.", "Cu counts, because Cu²⁺ is d⁹.", "Ag counts too, because Ag²⁺ is d⁹."], ions([["Zn²⁺", 10, "full"], ["Cu²⁺", 9, "one gap"]])),
        q("5cb3064e-a664-47c8-aff0-8dd2b2a922cf", after(dBlock(["Zn", "Cd", "Hg"])), { trap: "Ag is also d¹⁰ in the atom, but its +2 state has a gap." }),
        q("2afe6b19-ab7f-4b78-afbb-03d73d338a31", { trap: "Ag and Au are d¹⁰ as atoms, so A or B can look right. Ag²⁺ and Au³⁺ have a d gap, so both count." }),
        idea("First ionisation enthalpy", r`\text{Sc (lowest)} < \text{Cr} < \text{Fe} < \text{Zn (highest)}`, ["Only a slow rise across 3d, not a steady one.", "Zn is far above: full 3d and full 4s.", "Cr is close to Sc, below Fe.", "Values are in kJ per mole."], ionisation()),
        q("19eb92a8-7544-44bf-9414-853ea9a17848", after(ionisation()), { faster: "Decreasing order must start with Zn and end with Sc. Only one option does." }),
        challenge("1f6ae264-3eb0-49a0-a601-27b3ac1d4d1a", after(dBlock(["La", "Hg"], ["Hf"])), { trap: "La to Hg sounds like the 5d series, but Ce to Lu in between are f-block." }),
      ],
      close: [
        wrong("Taking 3d out first", r`$\text{Fe}^{2+}$ is $3d^4\,4s^2$.`, r`$\text{Fe}^{2+}$ is $3d^6$. The $4s$ electrons leave first.`, ions([["Fe²⁺", 6, "3d⁶"]])),
        recap("Groups 3 to 12, four series of ten.", "Cr and Cu have one 4s electron.", "Zn, Cd, Hg are not transition elements.", "In 3d, Zn has the highest ionisation enthalpy."),
        ...homework("e07efd8f-b306-423a-aca6-a076a907507c", "e9a462e0-3c62-422b-9c24-694317781a98", "4171d70e-c04d-4df1-aafe-18cb710c9edf", "5714de42-612f-4c09-9082-e63c3c9ada7e", "1e316c35-c243-4e2a-afbb-c8fdc3fbb925", "49244a6f-058e-41aa-bf09-508695486695"),
      ],
    },
    {
      title: "Oxidation states and uses",
      goal: "Find oxidation states, and know the catalysts, alloys and ores the paper asks.",
      recall: [
        ask("Rule of oxygen", r`In $\text{MnO}_2$, each O is −2. What is Mn?`, "+4, so the total is 0.", undefined, after(cards(["Mn", "+4"], ["O", "−2"], ["O", "−2"]))),
      ],
      basic: [
        ask("How high?", r`$\text{V}$ has $3d^3\,4s^2$. What is the most it can give?`, "+5, all five electrons.", undefined, after(electronBoxes([["3d", 3], ["4s", 2]], { before: "[Ar]" }))),
        idea("Which states show up", r`\text{highest} = (4s) + (3d) \text{ electrons, up to Mn}`, ["4s and 3d have close energies, so both can be used.", "Sc +3, Ti +4, V +5, Cr +6, Mn +7.", "After Mn the electrons pair and the range shrinks.", "Zn shows only +2."], states()),
        q("32bbb227-a64c-4e12-93af-2527d8b83906", after(states(["Mn"])), { trap: "Zn has the most d electrons here, but its full 3d gives only one state." }),
        q("700b6f3e-2884-44b3-892f-6a4c49536a01", after(ions([["Zn²⁺", 10, "3d¹⁰"]]))),
        q("b85b4a3d-e208-40f2-9774-dabbb4d7e5e9", after(states(["Sc"]))),
      ],
      build: [
        idea("Finding a state", r`\text{sum of oxidation states} = \text{charge of the species}`, ["Here O is −2, Cl and F are −1, CN is −1.", "Put x for the metal and solve.", "Stock notation writes it in Roman numbers."], cards(["Cr₂O₃", "2x − 6 = 0", "x = +3"], ["MnO₄⁻", "x − 8 = −1", "x = +7"])),
        q("38df9961-6192-49f0-b6a5-e4407cea3b82", after(cards(["MnO₂", "x − 4 = 0", "x = +4"]))),
        q("5b90d194-7199-4c31-9858-df355daf67af", after(cards(["CrO₂Cl₂", "x − 4 − 2 = 0", "x = +6"])), { faster: "Spot the known ones: MnO₄⁻ is +7, Cr₂O₃ and [Cr(CN)₆]³⁻ are +3. Only CrO₂Cl₂ is left." }),
        q("094a56b2-b84f-4b1c-9ce1-7e01798f596c", after(reactionChain("Cr₂O₇²⁻", ["I⁻, H⁺", "", "Cr³⁺"])), { trap: "+6 is chromium before the reaction. Dichromate oxidises iodide and is itself reduced to +3.", faster: "Acidified dichromate as an oxidiser always ends as green Cr³⁺, whatever it oxidises." }),
        q("5827f231-03fe-4089-b0fd-f746333c9f07", after(cards(["OsO₄", "x − 8 = 0", "x = +8"])), { trap: "+7 is the 3d record (Mn). The third row is 5d, where Os reaches +8." }),
      ],
      exam: [
        idea("Catalysts", undefined, ["Transition metals change state easily, so they help reactions.", "Contact process: vanadium pentoxide.", "Fischer Tropsch gasoline: Co and Th.", "Haber process: iron."], cards(["Contact", "V₂O₅"], ["Gasoline", "Co, Th"], ["Haber", "Fe"])),
        idea("Alloys and ores", undefined, ["Nichrome (Ni, Cr): heating wire, gas turbine engines.", "Stainless steel: aircraft outer body. Brass: Cu, Zn.", "Copper pyrites CuFeS₂. Calamine ZnCO₃."], cards(["Nichrome", "Ni, Cr"], ["Brass", "Cu, Zn"], ["Bronze", "Cu, Sn"])),
        q("bb995de1-8369-4df1-a1de-7a97984273c5", { trap: "Stainless steel is for the aircraft body. The engine is nichrome." }),
        q("c3ade310-a174-4661-87bd-4ee35d33ac37", after(cards(["CuFeS₂", "Cu, Fe, S"]))),
        challenge("f8f3fb2f-b939-4dd5-825c-a73875631af4", after(cards(["Cast iron", "about 4% C", "hard, brittle"]))),
      ],
      close: [
        wrong("Most d electrons, most states", "Zn has ten d electrons, so it shows the most states.", "Zn shows only +2. The widest range is Mn, +2 to +7.", states(["Mn", "Zn"])),
        recap("Mn has the most states, up to +7.", "Zn only +2. Sc shows +2 and +3.", "Os gives the highest state, +8.", "V₂O₅ contact process, Co and Th for gasoline."),
        ...homework("f5dcd262-a0fa-4e6a-adeb-6d8533ef03ec", "393dc1cf-5500-4086-9887-381851797c26", "5535780a-7eec-4e72-8e56-654ab43ec1ba", "9cf77b37-f462-482c-9cd0-7a5ef97afded", "72a2fae3-fde0-43da-b39d-6f89cc161c8c", "8a5263e7-fa59-4cf5-9c90-f2be8344584b", "1d652258-cf44-47fc-b7b4-d2260fc3f617"),
      ],
    },
    {
      title: "Colour and magnetic moment",
      goal: "Count unpaired electrons in an ion, then say its colour and magnetic moment.",
      recall: [
        ask("Make the ion", r`How many $3d$ electrons in $\text{Fe}^{3+}$? (Fe = 26)`, "5.", undefined, after(ions([["Fe³⁺", 5, "d⁵"]]))),
        ask("Pairing", "Six electrons go into five d boxes. How many stay single?", "4. One box gets a pair.", undefined, after(ions([["d⁶", 6, "4 single"]]))),
      ],
      basic: [
        ask("Any gap to jump to?", r`$\text{Sc}^{3+}$ has no d electron. Can one jump from a d level to a higher d level?`, "No. There is nothing to jump, so no d-d colour.", undefined, after(ions([["Sc³⁺", 0, "d⁰"]]))),
        idea("Where colour comes from", r`d^{1} \text{ to } d^{9}: d\text{-}d \text{ colour} \qquad d^0,\ d^{10}: \text{no } d\text{-}d`, ["Near ligands, the d orbitals split into two levels.", "An electron jumps up: a d-d transition.", "It takes one colour from white light. We see the rest."], crystalField("octahedral", 1)),
        q("46ede3ab-2a87-4fe0-964d-f9dc3293c7e3", after(ions([["Fe²⁺", 6, "coloured"], ["Zn²⁺", 10, "no"], ["Cu⁺", 10, "no"], ["Sc³⁺", 0, "no"]]))),
        q("8e7d920a-d262-4628-b1c8-08c30cf23b9a", after(ions([["Cu⁺", 10, "colourless"], ["Cu²⁺", 9, "blue"]])), { trap: "Copper salts look blue, so Cu⁺ seems coloured. Cu⁺ is d¹⁰." }),
      ],
      build: [
        ask("Count singles", r`How many unpaired electrons in $\text{Cr}^{3+}$? (Cr = 24)`, "3.", undefined, after(ions([["Cr³⁺", 3, "n = 3"]]))),
        idea("Spin only moment", r`\mu = \sqrt{n(n+2)}\ \text{BM}`, ["n is the number of unpaired electrons.", "Simple ions, d¹ to d⁵: n = d count.", "d⁶ to d¹⁰: n = 10 − d count.", "n = 0: diamagnetic. n above 0: paramagnetic."], columns(["n=1", [[1.73, "1.73"]]], ["n=2", [[2.83, "2.83"]]], ["n=3", [[3.87, "3.87"]]], ["n=4", [[4.9, "4.90"]]], ["n=5", [[5.92, "5.92"]]])),
        q("68912d48-b2ad-449e-a1d6-1bcd37fe80d2", after(ions([["Mn²⁺", 5, "n = 5"]])), { faster: "The value is a little under n + 1: 5 unpaired gives 5.92." }),
        q("08fabe1c-4e8c-47e8-9a5c-edad4dc11261", after(ions([["Ni²⁺", 8, "n = 2"], ["Zn²⁺", 10, "n = 0"], ["Fe³⁺", 5, "n = 5"], ["Sc²⁺", 1, "n = 1"]]))),
      ],
      exam: [
        idea("Compare without the root", undefined, ["More unpaired electrons means a bigger moment.", "So just count n. No need for √.", "d⁵ is the top, d⁰ and d¹⁰ are zero.", "d⁴ and d⁶ both give 4."], ions([["d⁴", 4, "n = 4"], ["d⁶", 6, "n = 4"]])),
        q("16885b2b-d4c9-4493-8791-70d6d0c96196", after(ions([["Cu²⁺", 9, "n = 1"], ["Cr³⁺", 3, "n = 3"], ["Co²⁺", 7, "n = 3"], ["Fe²⁺", 6, "n = 4"]]))),
        q("278bc850-e7dd-473d-a4a4-b0abe6ec5210", after(ions([["Fe²⁺", 6, "n = 4"], ["Cr²⁺", 4, "n = 4"]])), { faster: "A pair matches if the d counts add to 10, like d⁶ and d⁴." }),
        q("0465d946-0fe7-4034-ab98-0f03f3ebf807", { faster: "Throw out any set that has Sc³⁺, Ti⁴⁺ or Zn²⁺. Only one set is left." }),
        q("b0e5265a-bb00-4a3d-b1e8-f27825d864b5", { trap: "Cr has unpaired electrons, so it is paramagnetic. Among these, only Fe, Co and Ni are ferromagnetic." }),
        challenge("d07f3533-e9b5-4b1a-ba87-ef0675e18624", after(cards(["MnO₄⁻", "Mn +7", "d⁰"], ["MnO₄²⁻", "Mn +6", "d¹"])), { trap: "MnO₄⁻ is deep purple, but it has no d electron. Its colour is not a d-d jump." }),
      ],
      close: [
        wrong("All d electrons unpaired", r`$\text{Cu}^{2+}$ is $d^9$, so $n = 9$.`, r`Only one is single: $n = 1$, $\mu = 1.73$ BM.`, ions([["Cu²⁺", 9, "n = 1"]])),
        recap("d⁰ and d¹⁰ ions have no d-d colour.", "Write the ion, then count singles.", "μ = √(n(n + 2)).", "In 3d, only Fe, Co, Ni are ferromagnetic."),
        ...homework("5a12d1c0-4e43-4b38-a276-62c8d24c35cb", "da2d2a37-8734-4a6c-9ae7-360e7fe2ce31", "5bdd39ff-7568-4889-86b6-0484d8a046aa", "6e108ffc-5302-4536-bef1-d1aa6972027c", "38e39fc7-019d-4142-8ee4-a60063792941", "9d60808a-a884-40fb-ac31-25a85f9d8b85"),
      ],
    },
    {
      title: "Lanthanoids and actinoids",
      goal: "Know the two f series, their 4f configurations and the lanthanoid contraction.",
      recall: [
        ask("Last d step", r`La is $[\text{Xe}]\,5d^1\,6s^2$. Which subshell fills after it, from Ce?`, "4f.", undefined, after(fillingOrder("5d", ["4f"]))),
      ],
      basic: [
        ask("Which row?", "Uranium and neodymium: which is a lanthanoid?", "Neodymium (Nd). Uranium is an actinoid.", undefined, after(fBlock(["Nd"], ["U"]))),
        idea("Two inner transition series", undefined, ["Lanthanoids: La to Lu, 4f, rare earths.", "Actinoids: Ac to Lr, 5f, all radioactive. Pm, a lanthanoid, is too.", "After Lr comes Rf (104), a d-block element.", "Er is doped into optical fibre amplifiers."], fBlock(["La", "Lu"], ["Ac", "Lr"])),
        q("c26744ad-4abd-4f4a-bfb6-d907c3fdf016", after(fBlock(["Eu"], ["Cm", "Am", "Np"])), { trap: "Am sits just below Eu in the table, but that lower row is the actinoids." }),
        q("08ff9317-5a91-45df-987b-025e9a9a0489", after(fBlock(["Ce"], ["No"]))),
        q("34a25bc0-2f55-4ab4-9f95-cddeaaccb729", after(fBlock(["Ac", "Lu", "Ho"]))),
      ],
      build: [
        idea("4f filling", r`\text{Ln}^{3+}: \; f \text{ electrons} = Z - 57`, ["f⁰ La³⁺, f⁷ Gd³⁺, f¹⁴ Lu³⁺.", "Eu is f⁷ and Yb is f¹⁴ as atoms.", "Gd atom: 4f⁷ 5d¹ 6s². Lu: 4f¹⁴ 5d¹ 6s².", "Extra states: Ce⁴⁺ f⁰, Tb⁴⁺ f⁷."], ions([["La³⁺", 0, "f⁰"], ["Gd³⁺", 7, "f⁷"], ["Lu³⁺", 14, "f¹⁴"]], 7)),
        q("6fa4e840-e969-43b0-bf1d-6d4f7bd75753", after(ions([["Gd", 7, "4f⁷"]], 7)), { faster: "Half filled 4f: remember Eu and Gd. Only Gd is offered." }),
        q("88e9de74-9e1f-47b2-b432-23b6696b8b9a", after(ions([["Ce⁴⁺", 0, "f⁰"]], 7)), { faster: "At +4 the f count is Z − 58. For f⁰, Z = 58: Ce." }),
        q("a9cb7145-f3ec-43a5-85a2-78a9c2492966", after(ions([["Lu³⁺", 14, "0 single"]], 7)), { trap: "7 is the number of f orbitals. Here all seven hold pairs, so none is unpaired." }),
      ],
      exam: [
        idea("Lanthanoid contraction", r`\text{La}^{3+} > \ldots > \text{Lu}^{3+}`, ["The nucleus gains charge, 4f shields it poorly.", "So the ions shrink from La to Lu.", "Hydroxides get less basic: Lu(OH)₃ weakest.", "Actinoids shrink more: 5f shields worse."], shrinking(["La³⁺", 103], ["Nd³⁺", 98], ["Gd³⁺", 94], ["Ho³⁺", 90], ["Lu³⁺", 86])),
        q("a06b9f2a-63f7-4c5e-9a6c-b29463283f3c", after(shrinking(["La³⁺", 103], ["Nd³⁺", 98], ["Dy³⁺", 91], ["Lu³⁺", 86]))),
        q("892cbac5-3573-4179-bf97-5d43cb213cdf", { faster: "Smaller ion, weaker base. Lu³⁺ is the smallest ion here." }),
        q("6bc92fe9-68ca-487d-9456-39ebdb1f609a", after(cards(["with O₂", "Ln₂O₃"], ["with water", "Ln(OH)₃"], ["with C, heat", "LnC₂"])), { trap: "LnC₃ copies the +3 of the other compounds. The carbide is LnC₂." }),
        q("58dd6914-e7b9-4de9-9b60-aa0b28067313", { trap: "Most lanthanoids are stable, but Pm is not, so “all” is false." }),
        challenge("6d3245aa-f78f-45db-a892-2376c112d407", { faster: "Contraction comes from poor shielding. Look for the option that says 5f shields worse than 4f." }),
      ],
      close: [
        wrong("Smallest ion", "Yb³⁺ is near the end, so it is the smallest.", "Lu comes after Yb. Lu³⁺ is the smallest."),
        recap("4f: La to Lu. 5f: Ac to Lr.", "f electrons in Ln³⁺: Z − 57.", "Ions and basic strength fall from La to Lu.", "Ln(OH)₃, Ln₂O₃, LnC₂."),
        ...homework("ae277f6c-c21b-4a25-80f6-75f6483777c9", "e66064cf-f7de-4195-abe7-f426b34c7798", "1ba8b80e-88d6-4910-9e68-b2c3a8ba576d", "46f17a19-4923-4386-8479-60e25564cc2e", "4281fa05-1213-4195-b2a0-449b8f192065", "893dde7b-9a93-4998-9717-221fe0291825"),
      ],
    },
  ],
);
