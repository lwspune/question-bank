import { reactionBranch } from "../chemistryFigures";
import { box, circle, columns, figure, line, poly, words } from "../figures";
import { condensed, hydrogenBonds, vsepr } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** A condensed chain; its spoken label gets plain hyphens. */
function chain(c: Parameters<typeof condensed>[0]): FigurePicture {
  const p = condensed(c);
  return "alt" in p ? { ...p, alt: p.alt.replaceAll("\u2013", "-") } : p;
}

/** A corner of the periodic table: groups 16 and 17, with one cell or more shaded. */
function corner(alt: string, marked: string[]): FigurePicture {
  const rows = [["O", "F"], ["S", "Cl"], ["Se", "Br"], ["Te", "I"], ["Po", "At"]];
  const cells: Shape[] = rows.flatMap((row, i) =>
    row.flatMap((name, j) => {
      const [x, y] = [180 + j * 110, 44 + i * 40];
      return [box(x, y, 90, 34, { fill: marked.includes(name) ? j : undefined }), words(x + 45, y + 17, name, { bold: marked.includes(name) })];
    }),
  );
  return figure(alt, 250, words(225, 20, "group 16", { bold: true }), words(335, 20, "group 17", { bold: true }), cells);
}

/** Outer s and p boxes: arrows for the electrons. */
function orbitals(p: number): FigurePicture {
  const pairs = p - 3;
  const arrows = (x: number, n: number, step: number): Shape[] => [words(x + 27, 60, n === 2 ? "↑↓" : "↑", { step })];
  return figure(
    `Outer orbitals: s box with a pair, three p boxes holding ${p} electrons.`,
    130,
    words(107, 105, "ns", { bold: true }),
    words(330, 105, "np", { bold: true }),
    box(80, 35, 55, 50),
    arrows(80, 2, 1),
    [0, 1, 2].flatMap((i) => [box(247 + i * 55, 35, 55, 50, i >= pairs ? { fill: 1, step: 3 } : {}), ...arrows(247 + i * 55, i < pairs ? 2 : 1, 2)]),
  );
}

/** Three boxes side by side, each with a name and what goes in it. */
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

/** The puckered S₈ crown, seen a little from above. */
function crown(): FigurePicture {
  const at = Array.from({ length: 8 }, (_, i): [number, number] => {
    const a = (i * Math.PI) / 4;
    return [280 + 150 * Math.cos(a), 110 + 50 * Math.sin(a) + (i % 2 ? 26 : -26)];
  });
  return figure(
    "Eight sulphur atoms in a puckered ring, S₈, angle 107 degrees.",
    230,
    at.map((p, i) => line(p, at[(i + 1) % 8], { step: 1 })),
    at.flatMap((p) => [circle(p[0], p[1], 15, { fill: "yellow" }), words(p[0], p[1], "S", { bold: true })]),
    words(280, 212, "S₈ crown, ∠SSS = 107°", { bold: true, step: 2 }),
  );
}

/** 2O₃ lies above 3O₂: heat goes in. */
function uphill(): FigurePicture {
  return figure(
    "Two energy levels: 2O₃ lies 285 kJ above 3O₂, so the change is endothermic.",
    230,
    line([90, 180], [230, 180], { ink: 0, step: 1 }),
    words(160, 205, "3O₂", { bold: true, step: 1 }),
    line([330, 60], [470, 60], { ink: 1, step: 2 }),
    words(400, 36, "2O₃", { bold: true, step: 2 }),
    line([230, 180], [330, 180], { dashed: true, step: 2 }),
    line([280, 180], [280, 60], { step: 3 }),
    poly([[280, 60], [272, 78], [288, 78]], { fill: 1, step: 3 }),
    words(296, 122, "ΔH = +285 kJ", { side: "start", bold: true, step: 3 }),
  );
}

/** XeF₆: six bonds pushed out of shape by one lone pair. */
function squashed(): FigurePicture {
  const xe: [number, number] = [260, 130];
  const f: [number, number][] = [[238, 30], [262, 232], [132, 96], [150, 188], [380, 192], [398, 132]];
  return figure(
    "XeF₆: six Xe-F bonds bent away from one lone pair, a distorted octahedron.",
    300,
    f.map((p) => [line([xe[0] + (p[0] - xe[0]) * 0.2, xe[1] + (p[1] - xe[1]) * 0.2], [xe[0] + (p[0] - xe[0]) * 0.82, xe[1] + (p[1] - xe[1]) * 0.82], { step: 1 }), words(p[0], p[1], "F", { step: 1 })]).flat(),
    words(xe[0], xe[1], "Xe", { bold: true }),
    poly([[275, 115], [302, 66], [334, 52], [348, 66], [332, 96]], { fill: 1, step: 2 }),
    circle(317, 72, 4, { fill: "black", step: 2 }),
    circle(330, 82, 4, { fill: "black", step: 2 }),
    words(362, 52, "lone pair", { side: "start", step: 2 }),
    words(280, 276, "XeF₆: distorted octahedron", { bold: true, step: 2 }),
  );
}

/** Draws the bond to an outer O as a double bond, on a picture made by vsepr. */
function oxo(picture: FigurePicture, most = Infinity): FigurePicture {
  if (!("shapes" in picture)) return picture;
  let shapes: Shape[] = picture.shapes;
  const centres = shapes.filter((s) => s.type === "words" && s.bold && (s.text === "Xe" || s.text === "O"));
  const outers = shapes.filter((s) => s.type === "words" && !s.bold && s.text === "O").slice(0, most);
  for (const o of outers) {
    if (o.type !== "words") continue;
    const gap = (c: Shape) => (c.type === "words" ? Math.hypot(c.x - o.x, c.y - o.y) : Infinity);
    const c = [...centres].sort((a, b) => gap(a) - gap(b))[0];
    if (c?.type !== "words") continue;
    const d = gap(c);
    const [ux, uy] = [(o.x - c.x) / d, (o.y - c.y) / d];
    // Near the line from the centre to this O: the single bond, wedge or hash drawn there.
    const onBond = ([x, y]: [number, number]) => {
      const along = (x - c.x) * ux + (y - c.y) * uy;
      return along > 0 && along < d && Math.abs((y - c.y) * ux - (x - c.x) * uy) < 10;
    };
    shapes = shapes.filter((s) => !((s.type === "line" || s.type === "poly") && s.at.length <= 3 && s.at.every(onBond)));
    const end = (along: number, across: number): [number, number] => [c.x + ux * along - uy * across, c.y + uy * along + ux * across];
    shapes.push(...[-4.5, 4.5].map((a) => line(end(22, a), end(d - 18, a), { step: o.step })));
  }
  return { ...picture, shapes };
}

/** Two arrows down group 16: stability falls while acidity rises. */
function opposite(left: string, right: string): FigurePicture {
  return figure(
    `Down group 16 from H₂O to H₂Te: ${left} falls and ${right} rises.`,
    300,
    ["H₂O", "H₂S", "H₂Se", "H₂Te"].map((name, i) => words(280, 50 + i * 60, name, { bold: true })),
    line([160, 45], [160, 235], { ink: 0, step: 1 }),
    poly([[160, 250], [150, 230], [170, 230]], { fill: 0, step: 1 }),
    words(160, 278, `${left} falls`, { bold: true, step: 1 }),
    line([400, 45], [400, 235], { ink: 1, step: 2 }),
    poly([[400, 250], [390, 230], [410, 230]], { fill: 1, step: 2 }),
    words(400, 278, `${right} rises`, { bold: true, step: 2 }),
  );
}

const radius = columns(["O", [[66, "66"]]], ["S", [[104, "104"]]], ["Se", [[117, "117"]]], ["Te", [[137, "137"]]]);
const ionisation = columns(["S", [[1000, "1000"]]], ["Se", [[941, "941"]]], ["Te", [[869, "869"]]], ["Po", [[813, "813"]]]);
const hydrideBond = columns(["H-O", [[463, "463"]]], ["H-S", [[347, "347"]]], ["H-Se", [[276, "276"]]], ["H-Te", [[238, "238"]]]);
const angles = columns(["H₂O", [[104.5, "104.5°"]]], ["H₂S", [[92, "92°"]]], ["H₂Se", [[91, "91°"]]], ["H₂Te", [[90, "90°"]]]);
const halogenBond = columns(["F₂", [[159, "159"]]], ["Cl₂", [[243, "243"]]], ["Br₂", [[193, "193"]]], ["I₂", [[151, "151"]]]);
const chlorineStates = columns(["HClO", [[1, "+1"]]], ["HClO₂", [[3, "+3"]]], ["HClO₃", [[5, "+5"]]], ["HClO₄", [[7, "+7"]]]);
const boiling = columns(["HF", [[293, "293 K"]]], ["HCl", [[189, "189 K"]]], ["HBr", [[206, "206 K"]]], ["HI", [[238, "238 K"]]]);
const ozone = vsepr({ shape: "bent, one lone pair", centre: "O", outer: "O", angle: "117°, O-O 128 pm", name: "O₃" });
const ozoneBonds = oxo(ozone, 1);
const states = sorted(
  "Interhalogens by state at 25 degrees Celsius: gases, liquids, solids.",
  ["gas", ["ClF", "BrF", "ClF₃", "IF₇"]],
  ["liquid", ["BrF₃", "BrF₅", "IF₅"]],
  ["solid", ["ICl", "IBr", "IF₃"]],
);

/** MHT-CET Elements of Group 16, 17 and 18. From /notes and the past questions. */
export const CET_CHEMISTRY_ELEMENTS_OF_GROUP_16_17_AND_18 = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Elements of Group 16, 17 and 18", slug: "cet-chemistry-elements-of-group-16-17-and-18" },
  [
    {
      title: "Group 16: the oxygen family",
      goal: "Use the group trends, the H₂E hydrides, ozone and the sulphur facts.",
      recall: [
        ask("Count the electrons", r`Oxygen has the outer shell $2s^2 2p^4$. How many unpaired electrons?`, "2 unpaired.", undefined, after(orbitals(4))),
      ],
      basic: [
        ask("Who is a chalcogen?", "Group 16 is called the chalcogens. Name its five elements.", "O, S, Se, Te, Po.", undefined, after(corner("Groups 16 and 17; the five chalcogens shaded.", ["O", "S", "Se", "Te", "Po"]))),
        idea("Going down group 16", undefined, ["Size and density go up.", "Ionisation enthalpy goes down: S > Se > Te > Po.", "Reactivity: O > S > Se > Te > Po.", "O to Te radius in pm is drawn here."], radius),
        q("67659c58-5435-4c54-bbb8-1f4125ccf3f5", after(corner("Astatine sits next to polonium, in group 17.", ["At"])), { trap: "At stands beside Po in the table, but it is a halogen." }),
        q("d05f2eda-6ae3-4ed9-9681-4bde105e16c6", after(ionisation), { faster: "Same group: the higher element holds its electrons tighter. The order must run S, Se, Te, Po." }),
        q("eaa9d3f8-d2d1-4521-a878-a557e7df61db", after(corner("S and Cl in period 3, Se and Br in period 4.", ["S", "Cl", "Se", "Br"])), { faster: "Period 4 (Se, Br) beats period 3; then the left one is bigger: Se." }),
      ],
      build: [
        ask("Which bond is weakest?", "In H₂O, H₂S, H₂Se and H₂Te, which bond to H breaks most easily?", "H-Te. Te is biggest, so the bond is longest and weakest.", undefined, after(hydrideBond)),
        idea("Hydrides of group 16", r`\text{H}_2\text{O},\ \text{H}_2\text{S},\ \text{H}_2\text{Se},\ \text{H}_2\text{Te}`, ["Central atom is $sp^3$; angle falls 104.5°, 92°, 91°, 90°.", "Weaker bond: less stable to heat.", "Weaker bond: gives H⁺ more easily, so more acidic.", "Stability falls; acidity and reducing power rise."], angles),
        q("1677f600-6b67-4ec9-a5e6-2d8402f6b458", after(hydrideBond), { faster: "H₂O is the most stable, so the order must end with H₂O. Only one option does." }),
        q("3ed2e3f1-8bca-45b0-aba5-9a1ae281dd8d", after(opposite("stability", "reducing power")), { trap: "H₂O is the most stable, so it is the weakest reducing agent, not the strongest." }),
      ],
      exam: [
        idea("Ozone", r`3\text{O}_2 \rightarrow 2\text{O}_3,\quad \Delta H > 0,\ \Delta S < 0`, ["Bent molecule, O-O is 128 pm.", "Diamagnetic; O₂ is paramagnetic.", "Strong oxidising agent, bleaching agent.", "Absorbs UV; NO and CFCs destroy it."], ozoneBonds),
        q("c6ed5580-eb9d-44c4-a21b-aa6d5c55973f", after(uphill()), { trap: "O₃ has no unpaired electron, so only O₂ is paramagnetic." }),
        q("5a01245a-836d-430f-8af1-ba1c9a6adf23", after(ozoneBonds)),
        idea("Sulphur: forms and acids", undefined, ["Sulphur has the most allotropes in the group.", "Common form: S₈ crown.", r`Oleum is $\text{H}_2\text{S}_2\text{O}_7$, from $\text{H}_2\text{SO}_4 + \text{SO}_3$.`, "Po has 2 metallic forms; Te has 2 forms."], crown()),
        q("8b040fca-04ee-4bd9-ac2c-f782b4c93d0f", after(chain({ atoms: ["HO", "S", "O", "S", "OH"], up: { 2: "=O", 4: "=O" }, down: { 2: "=O", 4: "=O" }, mark: [2], name: "H₂S₂O₇, look at one S" })), { trap: "Each S also has a single bond to the bridging O. Miss it and you pick C." }),
        challenge("eff58705-e497-45e7-9993-69bd8cf54d1e", after(orbitals(4)), { trap: "Oxygen has no d orbitals, so it cannot reach +4 or +6 the way S does." }),
      ],
      close: [
        wrong("Stability and acidity", "H₂O is the most stable, so it is also the most acidic.", "They run opposite. H₂Te is the least stable and the most acidic.", opposite("stability", "acidity")),
        recap("Down group 16: bigger, denser, lower ionisation enthalpy.", "H₂Te: least stable, most acidic, best reducer.", "O₃: bent, diamagnetic, oxidising.", r`Oleum is $\text{H}_2\text{S}_2\text{O}_7$.`),
        ...homework("93b00c69-6362-4d83-84b2-ba36b3d64e7d", "5347d5e1-aa4b-4c2f-9e52-526a0b3a100d", "c2a21f65-3b82-4d4e-ab76-1d4f88baa1cc", "37a6b0ee-0dc9-401e-b644-cfae03b83f6e", "0511fbb5-a54d-42b5-bb1c-9c0407cce512", "bfcaeeb5-f9c2-4c61-b5b9-8b4f1db874c2"),
      ],
    },
    {
      title: "Halogens and their acids",
      goal: "Compare the halogens and their hydrides, and name the oxoacids of chlorine.",
      recall: [
        ask("Outer shell", r`Halogens are $ns^2 np^5$. How many unpaired electrons, and which ion do they form?`, "1 unpaired. They gain one electron: X⁻.", undefined, after(orbitals(5))),
        ask("State at room temperature", r`$\text{Cl}_2$, $\text{Br}_2$, $\text{I}_2$: gas, liquid or solid?`, "Cl₂ gas, Br₂ liquid, I₂ solid.", undefined, after(sorted("Chlorine is a gas, bromine a liquid, iodine a solid.", ["gas", ["F₂", "Cl₂"]], ["liquid", ["Br₂"]], ["solid", ["I₂"]]))),
      ],
      basic: [
        ask("Hardest to break", r`$\text{F}_2, \text{Cl}_2, \text{Br}_2, \text{I}_2$: which has the strongest bond?`, r`$\text{Cl}_2$. In $\text{F}_2$ the lone pairs of two tiny atoms push each other.`, undefined, after(halogenBond)),
        idea("What makes fluorine odd", undefined, ["Bond enthalpy in kJ/mol: Cl₂ > Br₂ > F₂ > I₂.", "F: smallest, most electronegative, only −1.", "F has no d orbitals and only one oxoacid.", "Metal halides: ionic character MF > MCl > MBr > MI."], sorted("Oxoacids: fluorine has only HOF, chlorine has four.", ["F", ["HOF"]], ["Cl", ["HOCl", "HClO₂", "HClO₃", "HClO₄"]])),
        q("3361c987-392f-4a25-9f9f-e1ec71c64d84", after(halogenBond), { faster: "F₂ is not first and I₂ comes last. Only one option has both." }),
        q("da4c9ea9-ff28-44cd-be3d-62caeca1e086", after(corner("Fluorine at the top of group 17.", ["F"])), { trap: "F is the extreme in many things, but not in bond enthalpy." }),
      ],
      build: [
        ask("Oxidation state", r`Find the oxidation state of Cl in $\text{HClO}$ and in $\text{HClO}_4$.`, "+1 and +7.", r`$+1 + x - 2 = 0$ and $+1 + x - 8 = 0$.`, after(chlorineStates)),
        idea("Oxoacids of chlorine", r`\text{HOCl},\ \text{HClO}_2,\ \text{HClO}_3,\ \text{HClO}_4`, ["Hypochlorous +1, chlorous +3, chloric +5, perchloric +7.", "More O atoms means a stronger acid.", "Halous acid means the HXO₂ one.", "Chlorine forms four; fluorine only HOF."], sorted("Names of the chlorine oxoacids: hypochlorous, chlorous, chloric, perchloric.", ["HOCl", ["hypo-", "chlorous"]], ["HClO₂", ["chlorous"]], ["HClO₃", ["chloric"]], ["HClO₄", ["per-", "chloric"]])),
        q("15680c40-c9fb-4b5e-b176-8d93042f63a1", after(chain({ atoms: ["HO", "Cl", "O"], bonds: [1, 2], name: "HOClO, that is HClO₂" })), { trap: "HClO is hypochlorous. Chlorous has one more O: HOClO." }),
        q("54f381d4-14e9-4924-bffc-680764070f93", after(chain({ atoms: ["HO", "Cl", "O"], bonds: [1, 2], up: { 2: "=O" }, down: { 2: "=O" }, name: "HClO₄" }))),
        q("b22ac18b-d444-4761-9c6a-56f39c41dd7c", after(chain({ atoms: ["HO", "Cl", "O"], bonds: [1, 2], up: { 2: "=O" }, down: { 2: "=O" }, mark: [1, 2], name: "HClO₄" })), { faster: "+7 with one Cl-OH: the other 6 go into 3 double bonds." }),
      ],
      exam: [
        idea("Hydrogen halides", undefined, ["Thermal stability: HF > HCl > HBr > HI.", "Acid strength: HF < HCl < HBr < HI.", "Boiling point: HF > HI > HBr > HCl.", "HF molecules are joined by hydrogen bonds."], hydrogenBonds({ atom: "F", tails: ["", "", ""], name: "HF chain" })),
        q("f83f4a87-2be0-45b8-807a-7828ca29d960", after(boiling), { trap: "HI does not top the list: HF has hydrogen bonds. After HF, go by size." }),
        idea("Halogens with alkali", undefined, ["Cl, Br and I are oxidised and reduced at once: disproportionation.", "Cold dilute NaOH gives NaCl and NaOCl.", "Hot concentrated NaOH gives NaCl and NaClO₃.", "F cannot: it never takes a positive state."], reactionBranch("Cl₂", ["cold dilute", "NaOH", "NaCl, NaOCl"], ["hot conc.", "NaOH", "NaCl, NaClO₃"])),
        q("c6247653-219a-4f67-a10e-e239b26d6b74", after(reactionBranch("Cl₂", ["cold dilute", "NaOH", "NaCl, NaOCl"], ["hot conc.", "NaOH", "NaCl, NaClO₃"])), { trap: "NaOCl comes from cold dilute alkali. Here it is hot and concentrated." }),
        challenge("a48e4be4-baaa-486a-94e4-c73b551f0b8e", after(sorted("Oxidising power of perhalate ions: perbromate first, then periodate, then perchlorate.", ["1st", ["BrO₄⁻"]], ["2nd", ["IO₄⁻"]], ["3rd", ["ClO₄⁻"]])), { trap: "Oxidising power does not run straight down the group. Bromine sits on top." }),
      ],
      close: [
        wrong("Reading the names", "Halous acid is the lowest one, +1.", "Hypohalous (HOX) is +1. Halous is HXO₂, +3.", chlorineStates),
        recap("Bond enthalpy: Cl₂ > Br₂ > F₂ > I₂.", "Oxoacids: more O, stronger acid.", "Boiling point: HF > HI > HBr > HCl.", "Hot alkali gives chlorate, cold gives hypochlorite."),
        ...homework("b5c32d2e-cdff-4402-b689-f242b3598669", "2cd54b2b-ce5d-44bf-a3fb-b3d0eb1a9ea0", "6489fcab-90ff-44d4-98e2-063214c9e846", "e4a53b81-7492-437a-a2e3-e1252b953623", "63fd47f8-0ecc-4598-8d45-e3e3ed7db695", "3434a222-8402-4866-a386-d564bf046ad8"),
      ],
    },
    {
      title: "Interhalogens and noble gases",
      goal: "Learn the interhalogen facts, count lone pairs on xenon and match the noble gas uses.",
      recall: [
        ask("Who pulls harder?", "In ICl, which atom is bigger and which is more electronegative?", "I is bigger. Cl is more electronegative, so I is +1.", undefined, after(corner("Chlorine above iodine in group 17.", ["Cl", "I"]))),
        ask("Xenon's electrons", r`Xe has 8 outer electrons. In $\text{XeF}_2$, two are used in bonds. How many lone pairs stay?`, "6 electrons, so 3 lone pairs.", undefined, after(vsepr({ shape: "linear, three lone pairs", centre: "Xe", outer: "F", name: "XeF₂" }))),
      ],
      basic: [
        ask("Who sits in the middle?", r`In $\text{ClF}_3$, which atom is in the middle? Can F ever be there?`, "Cl, the bigger one. F is never central.", undefined, after(vsepr({ shape: "T-shape", centre: "Cl", outer: "F", angle: false, name: "ClF₃" }))),
        idea("Interhalogens", r`\text{XX}'_n,\quad n = 1, 3, 5, 7`, ["X is the bigger atom, X′ the more electronegative.", "Covalent, diamagnetic, volatile, not explosive.", "More reactive than halogens (except F₂); oxidisers.", "XX′₃ is T shaped, XX′₅ square pyramidal."], vsepr({ shape: "T-shape", centre: "Cl", outer: "F", angle: false, name: "ClF₃" }, { shape: "square pyramidal", centre: "Br", outer: "F", angle: false, name: "BrF₅" })),
        q("1ff1f3bf-01bb-4743-add2-f2e4d379a853", after(corner("Fluorine on top of group 17, smallest of all.", ["F"])), { faster: "The central atom is the less electronegative one. F beats all, so it is never central." }),
        q("1c70ab51-a86a-4e75-9aed-d73fe07e7db7", undefined, { trap: "They are very reactive, but as oxidising agents, not reducing agents." }),
      ],
      build: [
        ask("Gas or solid?", "ICl is a solid at 25 °C. Is ClF, a much smaller molecule, a gas or a solid?", "A gas: small molecules, weak forces.", undefined, after(sorted("ClF, molar mass 54.5, is a gas; ICl, molar mass 162.5, is a solid.", ["gas", ["ClF", "mass 54.5"]], ["solid", ["ICl", "mass 162.5"]]))),
        idea("State and stability", r`\text{ClF} > \text{ICl} > \text{IBr} > \text{BrCl}\ \text{(thermal stability)}`, ["Gases: ClF, BrF, ClF₃, IF₇.", "Liquids: BrF₃, BrF₅, IF₅.", "Solids: ICl, IBr, IF₃."], states),
        q("7489f6f0-4ae4-418b-b4bb-3d075b7c16ac", after(states), { trap: "Iodine compounds are not all solid: with more F, IF₅ is a liquid." }),
        q("c7562ded-60f9-4bdd-b8d0-9beaa4489054", after(sorted("Thermal stability, highest first: ClF, ICl, IBr, BrCl.", ["1st", ["ClF"]], ["2nd", ["ICl"]], ["3rd", ["IBr"]], ["4th", ["BrCl"]])), { faster: "ClF first and BrCl last: only one option has both." }),
      ],
      exam: [
        idea("Lone pairs on xenon", r`\text{lone pairs} = \dfrac{8 - n_{\text{Xe-F}} - 2\,n_{\text{Xe=O}}}{2}`, ["XeF₂: 3, linear. XeF₄: 2, square planar.", "XeF₆: 1, distorted octahedral.", "XeO₃: 1, pyramidal.", "XeOF₄: 1, square pyramidal."], oxo(vsepr({ shape: "square planar", centre: "Xe", outer: "F", name: "XeF₄" }, { shape: "square pyramidal", centre: "Xe", outer: ["O", "F", "F", "F", "F"], angle: false, name: "XeOF₄" }))),
        q("835fdab4-a18f-4c1f-a179-a26b779bfa25", after(oxo(vsepr({ shape: "square pyramidal", centre: "Xe", outer: ["O", "F", "F", "F", "F"], angle: false, name: "XeOF₄, 1 lone pair" }))), { trap: "An Xe=O bond uses two electrons, so XeOF₂ has 2 lone pairs." }),
        q("1e272274-a958-4e38-898b-1eba9c174662", after(squashed())),
        idea("Uses of noble gases", undefined, ["He: MRI cooling, balloons, wind tunnels.", "Ne: discharge signs.", "Ar: bulbs, welding.", "Xe: flash lamps. Rn: radiotherapy."], sorted("Helium, neon, argon and xenon with one use each.", ["He", ["MRI", "balloons"]], ["Ne", ["signs"]], ["Ar", ["welding"]], ["Xe", ["flash", "lamps"]])),
        q("0479bbc3-a2fa-41c6-8353-686c34255b97", after(sorted("Helium is used in MRI.", ["liquid He", ["boils at", "4 K"]], ["cools", ["MRI", "magnets"]])), { faster: "MRI magnets need the coldest liquid: helium." }),
        challenge("8075cf22-5a95-41f7-8890-a963fef9602c", after(oxo(vsepr({ shape: "square planar", centre: "Xe", outer: "F", name: "XeF₄" }, { shape: "pyramidal", centre: "Xe", outer: "O", angle: false, name: "XeO₃" }))), { faster: "XeF₄ is square planar and XeO₃ is pyramidal. That alone picks the option." }),
      ],
      close: [
        wrong("Counting lone pairs", "Only the F atoms use Xe electrons, so XeOF₂ has 3 lone pairs.", "Xe=O uses 2 electrons too. XeOF₂ has 2 lone pairs.", oxo(vsepr({ shape: "T-shape", centre: "Xe", outer: ["F", "F", "O"], angle: false, name: "XeOF₂" }))),
        recap("F is never the central atom.", "ClF > ICl > IBr > BrCl in stability.", "Solids: ICl, IBr, IF₃.", "Xe=O counts as two electrons."),
        ...homework("18069dbf-eabc-4e54-8700-82d143070aee", "da789126-1d20-4dff-ae96-3c9442e77a3b", "5e547466-a61c-4e8c-a5eb-6db5d3c70d1b", "757e98b6-596a-4cfb-b7e2-9a920fa6c34d", "8b2d546e-229c-43ca-afcc-e02c9d264662", "41b94ea8-bc57-4044-84cd-ec899ed95770"),
      ],
    },
  ]
);
