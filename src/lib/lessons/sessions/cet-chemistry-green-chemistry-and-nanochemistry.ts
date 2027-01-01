import { reactionChain } from "../chemistryFigures";
import { box, circle, columns, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** Rows of "this gives that": a name, an arrow and what goes with it, one row a step. */
const pairs = (...rows: [string, string][]) =>
  figure(
    `Pairs: ${rows.map(([a, b]) => `${a}: ${b}`).join("; ")}.`,
    rows.length * 58 + 6,
    rows.flatMap(([a, b], i): Shape[] => {
      const y = 32 + i * 58;
      const step = i + 1;
      return [
        box(4, y - 24, 232, 48, { fill: 0, step }),
        words(120, y, a, { step }),
        line([244, y], [268, y], { ink: 1, step }),
        poly([[260, y - 7], [270, y], [260, y + 7]], { step }),
        box(278, y - 24, 278, 48, { step }),
        words(417, y, b, { step }),
      ];
    }),
  );

/** A made product, with or without something left over. */
const outcome = (left: string, made: string, by?: string) =>
  figure(
    `${left} gives ${made}${by ? ` and the by-product ${by}` : " and nothing else"}.`,
    150,
    box(4, 50, 230, 50, { step: 1 }),
    words(119, 75, left, { step: 1 }),
    line([240, 75], [290, 75], { ink: 0, step: 2 }),
    poly([[280, 67], [292, 75], [280, 83]], { step: 2 }),
    box(300, by ? 14 : 50, 252, 50, { fill: 0, step: 2 }),
    words(426, by ? 39 : 75, made, { step: 2 }),
    by ? [box(300, 86, 252, 50, { fill: 1, step: 3 }), words(426, 111, by, { step: 3 })] : [],
  );

/** Atom economy as columns: what goes in, and how much of it comes out as product. */
const economy = (total: number, made: number) =>
  columns(["reactants", [[total, `${total} u`]]], ["in the product", [[made, `${made} u`]]]);

/** Small in three, two or one directions: a dot, a wire and a sheet. */
const dimensions = (names = true) =>
  figure(
    "Three shapes: tiny dots are zero dimensional, a long thin wire is one dimensional, a thin wide sheet is two dimensional.",
    names ? 214 : 176,
    [60, 100, 130, 78, 118].map((x, i) => circle(x, [60, 90, 58, 118, 130][i], 11, { fill: 0, step: 1 })),
    box(206, 84, 148, 14, { fill: 1, step: 2 }),
    poly([[400, 128], [448, 58], [552, 58], [504, 128]], { fill: 2, step: 3 }),
    poly([[400, 128], [504, 128], [504, 136], [400, 136]], { fill: 2, step: 3 }),
    names
      ? [
          words(95, 168, "dot: 0-D", { step: 1 }),
          words(280, 168, "wire: 1-D", { step: 2 }),
          words(470, 168, "sheet: 2-D", { step: 3 }),
          words(95, 198, "3 sides small", { step: 1 }),
          words(280, 198, "2 sides small", { step: 2 }),
          words(470, 198, "1 side small", { step: 3 }),
        ]
      : [words(95, 162, "dots", { step: 1 }), words(280, 162, "wire", { step: 2 }), words(470, 162, "sheet", { step: 3 })],
  );

/** One thin film: long and wide, and small only in its thickness. */
const thinFilm = () =>
  figure(
    "A thin film: long and wide, with a thickness below 100 nm. One small side, so it is two dimensional.",
    214,
    poly([[90, 124], [180, 40], [440, 40], [350, 124]], { fill: 2, step: 1 }),
    poly([[90, 124], [350, 124], [350, 136], [90, 136]], { fill: 1, step: 2 }),
    words(310, 20, "long", { step: 1 }),
    words(418, 92, "wide", { side: "start", step: 1 }),
    words(220, 162, "thickness below 100 nm", { step: 2 }),
    words(280, 196, "1 small side: 2-D", { bold: true, step: 3 }),
  );

/** Sizes on a line where each mark is ten times the one before. */
const sizes = (...marks: [nm: number, name: string][]) => {
  const x = (nm: number) => 60 + (Math.log10(nm) + 1) * 88;
  return figure(
    `A size line in nanometres, each step ten times bigger: ${marks.map(([nm, n]) => `${n} about ${nm} nm`).join(", ")}.`,
    190,
    line([30, 100], [540, 100]),
    [0.1, 1, 10, 100, 1000, 10000].map((nm) => line([x(nm), 93], [x(nm), 107])),
    [1, 100].map((nm) => words(x(nm), 128, `${nm} nm`)),
    words(x(10000) - 10, 128, "10000 nm"),
    box(x(1), 88, x(100) - x(1), 12, { fill: 0 }),
    words((x(1) + x(100)) / 2, 168, "nanoscale"),
    marks.flatMap(([nm, name], i): Shape[] => {
      const y = i % 2 ? 28 : 62;
      return [line([x(nm), 100], [x(nm), y + 14], { ink: 1, step: i + 1 }), circle(x(nm), 100, 7, { fill: 1, step: i + 1 }), words(x(nm), y, name, { step: i + 1 })];
    }),
  );
};

/** MHT-CET Green Chemistry and Nanochemistry. From /notes and the past questions. */
export const CET_CHEMISTRY_GREEN_CHEMISTRY_AND_NANOCHEMISTRY = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Green Chemistry and Nanochemistry", slug: "cet-chemistry-green-chemistry-and-nanochemistry" },
  [
    {
      title: "Green chemistry",
      goal: "Name the principle, find atom economy, and pick the green solvent and the plant compound.",
      recall: [
        ask("Formula mass", r`What is the formula mass of ethanol, $\text{C}_2\text{H}_5\text{OH}$? (C = 12, H = 1, O = 16)`, "24 + 6 + 16 = 46 u.", undefined, after(columns(["ethanol", [[24, "C: 24"], [6, "H: 6"], [16, "O: 16"]]]))),
      ],
      basic: [
        ask("Anything left over?", r`$\text{C}_2\text{H}_4 + \text{H}_2 \rightarrow \text{C}_2\text{H}_6$. What is the by-product?`, "None. Every atom is in the product.", undefined, after(outcome("ethene + H₂", "ethane"))),
        idea("Make less waste", undefined, ["Prevent waste. Do not clean it up later.", "Keep most reactant atoms in the product.", "Use a catalyst.", "Spend less energy."], outcome("reactants", "product", "waste: keep small")),
        idea("Choose safer things", undefined, ["Safer solvents, and as little as possible.", "Renewable feedstock: from plants, not crude oil.", "Reduce derivatives: avoid protecting and deprotecting groups.", "Design for degradation: it breaks down after use."], pairs(["crude oil", "use plants"], ["protect, deprotect", "skip both steps"], ["stays for years", "breaks down"])),
        q("ded4096d-f5a5-4bdf-8ef1-2d762c0fc318", after(reactionChain("bottom ash", ["raw material", "", "cement, bricks"])), { trap: "Atom economy is about atoms inside one reaction. Here a waste is put to use." }),
        q("1847166e-6939-4395-86a7-a98174a284eb", after(pairs(["protect a group", "extra reagent"], ["deprotect it later", "extra waste"])), { faster: "Protection makes a derivative. Avoid it: reduce derivatives." }),
      ],
      build: [
        ask("How much is useful?", "Reactants weigh 100 u in all. The product you want weighs 60 u. What percent is useful?", "60%. The other 40% is by-product.", undefined, after(economy(100, 60))),
        idea("Percentage atom economy", r`\%\ \text{atom economy} = \frac{M_{\text{desired product}}}{\sum M_{\text{all reactants}}} \times 100`, ["Add every reactant, not only the main one.", "Addition reaction: 100%, the best.", "Product mass = (percent ÷ 100) × reactant mass."], columns(["reactants", [[100, "100 u"]]], ["where it goes", [[60, "product 60"], [40, "waste 40"]]])),
        q("194022a8-47cc-42e3-a86d-e0d2e674d157", economy(225, 175), { faster: "175 ⁄ 225 = 7 ⁄ 9 = 0.777…, so pick 77.7%." }),
        q("deaaf179-d59f-430b-9497-3c55c65b0b98", after(economy(274, 137)), { faster: "50% means half: 274 ⁄ 2 = 137. No other working." }),
        q("88c9fb29-61ab-4c6c-9bbc-38482bfaa4bd", after(outcome("ethene + H₂", "ethane")), { trap: "The others may be useful reactions, but each also throws away water, a salt or a gas." }),
      ],
      exam: [
        idea("Green solvents", undefined, ["Green: water and supercritical $\\text{CO}_2$.", "Avoid $\\text{CH}_2\\text{Cl}_2$, $\\text{CHCl}_3$ and $\\text{CCl}_4$.", "For dry cleaning: supercritical $\\text{CO}_2$."], pairs(["water", "green"], ["supercritical CO₂", "green"], ["CHCl₃, CCl₄", "avoid"])),
        q("8c81737c-10bf-4759-ae92-56c81f82183d", { faster: "Three options carry chlorine. The one without it is the answer." }),
        idea("Plants and medicines", undefined, ["Analgesic: relieves pain. Antipyretic: lowers fever.", "Aspirin is acetyl salicylic acid. Cinnamon gives cinnamaldehyde.", "Tocopherol (vitamin E) is a natural antioxidant, BHT a synthetic one.", "Enzymes turn glucose into adipic acid (Draths and Frost)."], pairs(["clove", "pain, microbes"], ["wintergreen", "analgesic"], ["cinnamon", "antimicrobial"], ["turmeric", "antiseptic"])),
        q("db52d806-e231-4db4-99f2-7e0f7ec44b20", { trap: "Turmeric is for its antiseptic curcumin. Wintergreen gives the pain reliever, methyl salicylate." }),
        challenge("0e1789dd-0aaa-4752-bc95-64ccb59c5a84", after(pairs(["good atom economy", "MOST atoms used"])), { trap: "Read every word: “very few” turns a true line into a false one." }),
      ],
      close: [
        wrong("Leaving out a reactant", r`Chloroethane and KOH give ethanol: $\frac{46}{64.5}$.`, r`Add both: $\frac{46}{64.5 + 56} \times 100 = 38.17\%$.`, columns(["reactants", [[64.5, "64.5"], [56, "KOH 56"]]], ["ethanol", [[46, "46"]]])),
        recap("Prevent waste, save atoms, use safer things.", "Atom economy: wanted product over all reactants.", "Water and supercritical CO₂ are green solvents.", "Clove, wintergreen, cinnamon, turmeric: know each use."),
        ...homework("545246c7-0563-41e4-b38f-c8b9bc804e11", "6866d0bd-6750-4b09-bf8a-fd16de197773", "e36dea44-7d6a-4581-85b0-2405ae7d42fa", "14e9387a-93e3-4433-bbe3-218530a7c1f8", "453e671a-f861-4d07-bff7-57a1df6d1db1", "935e8343-d02e-4c45-a5a0-c3ebc184e084"),
      ],
    },
    {
      title: "Nanochemistry",
      goal: "Classify nanostructures, order the sol-gel steps, and match each instrument with what it tells.",
      recall: [
        ask("How small?", "1 nm is what part of a metre?", r`$1 \text{ nm} = 10^{-9} \text{ m}$, one billionth.`, undefined, after(pairs(["1 m", "10⁹ nm"], ["1 nm", "10⁻⁹ m"]))),
      ],
      basic: [
        ask("Nano or not?", "A particle is 500 nm across on every side. Is it a nanomaterial?", "No. Nanomaterials have at least one side between 1 nm and 100 nm.", undefined, after(sizes([500, "particle"]))),
        idea("The nanoscale", r`1 \text{ nm to } 100 \text{ nm}`, ["Nanomaterial: at least one side in this range.", "Glucose is about 1 nm, a virus about 100 nm.", "Bacteria and cells are much bigger."], sizes([1, "glucose"], [100, "virus"], [1000, "bacteria"], [10000, "cell"])),
        q("bc70718d-510a-4346-8375-860fcdada979", after(sizes([10, "antibody"], [100, "virus"], [1000, "bacteria"], [10000, "cell"]))),
      ],
      build: [
        ask("Which sides are thin?", "A sheet of foil is wide and long. In how many directions is it very small?", "One: only its thickness.", undefined, after(dimensions(false))),
        idea("Count the small sides", r`\text{dimension} = 3 - (\text{sides below } 100 \text{ nm})`, ["0-D: nanoparticles, quantum dots, nano rings, nanoshells, microcapsules.", "1-D: nanowires, nanotubes, nanorods, fibres.", "2-D: thin films, layers, coatings."], dimensions()),
        q("8fb4d26d-9c3b-45ce-8339-71cc12262b40", after(pairs(["fibres", "2 small sides: 1-D"], ["thin films", "1 small side: 2-D"], ["quantum dots", "3 small sides: 0-D"], ["nanotubes", "2 small sides: 1-D"])), { faster: "All three sides small means 0-D. Find the 0-D one: here the quantum dot." }),
        q("2c992a3d-d3b8-4ef3-a6c3-2e49c261e9ba", after(pairs(["nano wires", "2 small sides: 1-D"], ["microcapsules", "3 small sides: 0-D"], ["quantum dots", "3 small sides: 0-D"], ["nano rings", "3 small sides: 0-D"])), { trap: "Rings look like bent wires, but the book puts nano rings in 0-D." }),
        q("399cb5c6-daad-4dce-9cb7-27d7eee421f7", after(thinFilm()), { trap: "One side below 100 nm is a sheet, which is 2-D, not 1-D." }),
      ],
      exam: [
        idea("Sol-gel: the order", undefined, ["Hydrolysis, then polycondensation.", "A network forms, joined by oxygen or alcohol bridges.", "The gel ages, then dries.", "Dehydration comes last."], reactionChain("solution", ["hydrolysis", "", "sol"], ["condense", "", "gel"], ["age, dry", "", "dry gel"], ["dehydrate", "", "product"])),
        q("b43fc2ab-3387-42ab-815d-bc11fb90d3fc", after(reactionChain("start", ["hydrolysis", "", "sol"], ["condense", "", "gel"])), { faster: "Water breaks first, then the pieces join." }),
        idea("Which instrument tells what", undefined, ["UV-visible: first proof that particles formed.", "FTIR: functional groups, how things are bound.", "XRD: crystal structure.", "SEM: surface shape. TEM: particle size."], pairs(["UV-visible", "particles formed?"], ["FTIR", "functional groups"], ["XRD", "crystal structure"], ["SEM", "surface shape"], ["TEM", "particle size"])),
        q("00370f4c-324f-4a48-a430-09183683a883", after(pairs(["SEM", "surface shape"], ["TEM", "particle size"])), { trap: "SEM shows the surface shape. For particle size, pick TEM." }),
        idea("Where they are used", undefined, ["Silver nanoparticles remove E. coli from water.", r`$\text{ZnO}$ and $\text{TiO}_2$ in sunscreens.`, "Scratch proof glass, self cleaning surfaces, electronics."], pairs(["Ag particles", "clean water"], ["ZnO, TiO₂", "sunscreen"], ["thin coatings", "scratch proof glass"])),
        q("f5f8ba19-fd86-4f3c-9713-47fa56e21264", { faster: "E. coli in water: silver, every time." }),
        challenge("6c31e7d9-8f2e-4f27-baf7-d8622c230416", after(reactionChain("gel", ["aging", "", "aged gel"], ["drying", "", "dry gel"], ["dehydration", "", "product"])), { trap: "Drying is near the end, but dehydration comes after it." }),
      ],
      close: [
        wrong("Naming the dimension", "A thin film has one small side, so it is 1-D.", "Small sides: 1. Dimension: 3 − 1 = 2. A thin film is 2-D.", pairs(["thin film", "1 small side"], ["3 − 1 = 2", "so it is 2-D"])),
        recap("Nanoscale: 1 to 100 nm.", "Dot 0-D, wire 1-D, film 2-D.", "Sol-gel: hydrolysis first, dehydration last.", "FTIR groups, XRD crystal, TEM size."),
        ...homework("9236e1b4-59a1-4adf-94dc-d3c3b92347f5", "b7ad624c-6a3b-4ba7-b0da-cba5457e8f6f", "7446138d-1587-400a-994b-a32ab8f941d0", "33c0739a-3827-4724-b6a0-a2a3e9aaa28b", "7e610d71-c13d-4613-8b30-bc94c7eda5a5", "94de0e61-a3d0-43d4-9cb9-e1a0de6d2980"),
      ],
    },
  ]
);
