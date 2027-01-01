import { box, circle, columns, figure, line, words } from "../figures";
import { complex, vsepr } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const wide = (text: string) => text.length * 13 + 22;

/** Lists under headings, side by side, one list a step. `on` colours the entries that carry the point. */
function lists(cols: [head: string, items: string[]][], on: string[] = []) {
  const slot = 560 / cols.length;
  const most = Math.max(...cols.map(([, items]) => items.length));
  return figure(
    cols.map(([head, items]) => `${head}: ${items.join(", ")}.`).join(" "),
    52 + most * 46,
    cols.flatMap(([head, items], c) => {
      const middle = slot * (c + 0.5);
      return [
        words(middle, 20, head, { bold: true, step: c + 1 }),
        ...items.flatMap((item, i): Shape[] => [box(middle - slot / 2 + 10, 44 + i * 46, slot - 20, 38, on.includes(item) ? { fill: 1, step: c + 1 } : { step: c + 1 }), words(middle, 63 + i * 46, item, { step: c + 1 })]),
      ];
    }),
  );
}

/** Pieces in a row, each in its box with a short note under it, joined in order. */
function pieces(alt: string, items: [text: string, under?: string][], join = "") {
  const widths = items.map(([text, under = ""]) => Math.max(wide(text), under.length * 13 + 6));
  const gap = join ? 30 : 8;
  // A long row gives up padding inside its boxes so nothing leaves the picture.
  const over = widths.reduce((a, b) => a + b, 0) + gap * (items.length - 1) - 552;
  if (over > 0) widths.forEach((w, i) => (widths[i] = w - Math.ceil(over / items.length)));
  let x = (560 - widths.reduce((a, b) => a + b, 0) - gap * (items.length - 1)) / 2;
  return figure(
    alt,
    104,
    items.flatMap(([text, under], i): Shape[] => {
      const [left, w] = [x, widths[i]];
      x += w + gap;
      return [
        box(left, 16, w, 44, { fill: i % 2, step: i + 1 }),
        words(left + w / 2, 38, text, { step: i + 1 }),
        ...(under ? [words(left + w / 2, 84, under, { step: i + 1 })] : []),
        ...(join && i ? [words(left - gap / 2, 38, join, { bold: true, step: i + 1 })] : []),
      ];
    }),
  );
}

type Sphere = { name: string; inside: string; outside: string[] };
/** Each compound as what is held inside the bracket and what swims outside it. */
function spheres(...list: Sphere[]) {
  return figure(
    list.map((s) => `${s.name}: inside ${s.inside}, outside ${s.outside.join(" and ")}.`).join(" "),
    list.length * 96 + 20,
    words(190, 14, "inside [ ]", { bold: true }),
    words(450, 14, "outside", { bold: true }),
    list.flatMap((s, i): Shape[] => {
      const y = 40 + i * 96;
      const step = i + 1;
      const each = 170 / Math.max(2, s.outside.length);
      return [
        words(190, y + 6, s.name, { step }),
        box(40, y + 24, 300, 46, { fill: 0, step }),
        words(190, y + 47, s.inside, { step }),
        ...s.outside.flatMap((ion, j): Shape[] => [box(365 + j * each, y + 24, each - 6, 46, { fill: 1, step }), words(365 + j * each + (each - 6) / 2, y + 47, ion, { step })]),
      ];
    }),
  );
}

/** A beaker: the ion that stays whole, and the free chloride ions that silver can take down as AgCl. */
function beaker(ion: string, free: number, held: string) {
  const xs = Array.from({ length: free }, (_, i) => 210 + (i - (free - 1) / 2) * 90);
  return figure(
    `A beaker. ${ion} stays whole (${held}). ${free} free chloride ion${free > 1 ? "s" : ""} meet Ag⁺ and settle as ${free} AgCl.`,
    250,
    line([60, 20], [60, 236]),
    line([60, 236], [360, 236]),
    line([360, 236], [360, 20]),
    line([60, 44], [360, 44], { dashed: true }),
    box(210 - wide(ion) / 2, 60, wide(ion), 44, { fill: 0, step: 1 }),
    words(210, 82, ion, { step: 1 }),
    words(376, 82, held, { side: "start", step: 1 }),
    xs.flatMap((x): Shape[] => [circle(x, 140, 25, { step: 2 }), words(x, 140, "Cl⁻", { step: 2 })]),
    words(376, 140, `${free} free`, { side: "start", step: 2 }),
    xs.flatMap((x): Shape[] => [box(x - 38, 190, 76, 40, { fill: 1, step: 3 }), words(x, 210, "AgCl", { step: 3 })]),
    words(376, 210, "settles", { side: "start", step: 3 }),
  );
}

type Orbitals = { label: string; d: string; s?: string; p?: string; outer?: string; used?: number[]; note?: string };
const PAIRS: Record<string, string> = { "2": "↑↓", "1": "↑", "0": "", L: "••" };
/**
 * Boxes for 3d, 4s, 4p and two of 4d. A letter a box: 2 paired, 1 single, 0 empty, L a ligand pair.
 * `used` colours the boxes mixed into the hybrid set, counted from the first d box.
 */
function boxes(...rows: Orbitals[]) {
  const w = 34;
  const groups = (o: Orbitals) => [["3d", o.d, 104, 0], ["4s", o.s ?? "", 286, 5], ["4p", o.p ?? "", 332, 6], ["4d", o.outer ?? "", 446, 9]] as [string, string, number, number][];
  return figure(
    `Orbital boxes. ${rows.map((o) => `${o.label}: ${groups(o).filter(([, t]) => t).map(([n, t]) => `${n} ${[...t].map((c) => PAIRS[c] || "empty").join(" ")}`).join(", ")}${o.note ? `, ${o.note}` : ""}.`).join(" ")}`,
    rows.length * 98 + 6,
    rows.flatMap((o, i): Shape[] => {
      const y = 30 + i * 98;
      const step = i + 1;
      return [
        words(0, y + w / 2, o.label, { side: "start", bold: true, step }),
        ...groups(o).flatMap(([name, t, x, first]): Shape[] =>
          t
            ? [
                words(x + (t.length * w) / 2, y - 16, name, { step }),
                ...[...t].flatMap((c, k): Shape[] => [box(x + k * w, y, w, w, o.used?.includes(first + k) ? { fill: 0, step } : { step }), ...(PAIRS[c] ? [words(x + k * w + w / 2, y + w / 2, PAIRS[c], { step })] : [])]),
              ]
            : [],
        ),
        ...(o.note ? [words(104, y + 56, o.note, { side: "start", step })] : []),
      ];
    }),
  );
}

const SERIES = ["I⁻", "Br⁻", "Cl⁻", "F⁻", "OH⁻", "ox²⁻", "H₂O", "NH₃", "en", "CN⁻", "CO"];
/** The field strength line, weak on the left, with the ligands of one question coloured. */
function series(on: string[] = [], extra: [string, number][] = []) {
  const at = (i: number) => 30 + i * 50;
  const all: [string, number][] = [...SERIES.map((name, i): [string, number] => [name, i]), ...extra];
  return figure(
    `Ligands from weak field to strong field: ${all.sort((a, b) => a[1] - b[1]).map(([name]) => name).join(", ")}.${on.length ? ` Marked: ${on.join(", ")}.` : ""}`,
    196,
    line([10, 80], [550, 80]),
    line([550, 80], [536, 72]),
    line([550, 80], [536, 88]),
    all.flatMap(([name, i]): Shape[] => {
      const between = !Number.isInteger(i);
      const up = !between && i % 2 === 0;
      const marked = on.includes(name);
      return [circle(at(i), 80, marked ? 10 : 5, marked ? { fill: 1, step: 1 } : { fill: 0 }), line([at(i), up ? 70 : 90], [at(i), up ? 56 : between ? 136 : 104]), words(at(i), up ? 40 : between ? 152 : 120, name, { bold: marked })];
    }),
    words(10, 180, "weak field", { side: "start" }),
    words(550, 180, "strong field", { side: "end" }),
  );
}

/** Stability with one ligand, lowest to highest. Steps show the order only. */
function ladder(on: string[] = []) {
  const ions = ["Cd²⁺", "Mn²⁺", "Fe²⁺", "Co²⁺", "Ni²⁺", "Cu²⁺"];
  return figure(
    `Steps rising from the least stable complex to the most stable: ${ions.join(", ")}.`,
    240,
    ions.flatMap((ion, i): Shape[] => {
      const x = 20 + i * 88;
      const tall = 40 + i * 28;
      return [{ ...box(x, 200 - tall, 76, tall, { fill: on.includes(ion) ? 1 : 0, step: i + 1 }), grow: true } as Shape, words(x + 38, 220, ion, { step: i + 1, bold: on.includes(ion) })];
    }),
    words(20, 20, "complex more stable →", { side: "start" }),
  );
}

/** Ethylenediamine: the two nitrogen ends are the donor atoms. */
const en = pieces("Ethylenediamine: N H 2, C H 2, C H 2, N H 2, with a donor nitrogen at each end", [["H₂N", "donor"], ["CH₂"], ["CH₂"], ["NH₂", "donor"]]);
/** One oxalate ion: four oxygens, of which the two charged ones are the donor atoms. */
const ox = pieces("One oxalate ion, O minus, C O, C O, O minus: only the two charged oxygens are donor atoms", [["O⁻", "donor"], ["C=O"], ["C=O"], ["O⁻", "donor"]]);
/** The two ways NO₂⁻ can hold a metal. */
const nitro = (metal: string) =>
  figure(
    `${metal} bonded to NO₂ through nitrogen (nitro), and through oxygen (nitrito).`,
    130,
    ([[110, "NO₂", "nitro: N bonds"], [390, "ONO", "nitrito: O bonds"]] as const).flatMap(([left, group, says], i): Shape[] => {
      const step = i + 1;
      return [box(left - 70, 30, 60, 44, { fill: 0, step }), words(left - 40, 52, metal, { step }), line([left - 10, 52], [left + 24, 52], { step }), box(left + 24, 30, 76, 44, { fill: 1, step }), words(left + 62, 52, group, { step }), words(left + 15, 106, says, { step })];
    }),
  );
const six = (metal: string, ligand: string, charge?: string) => complex({ shape: "octahedral", metal, ligands: Array(6).fill(ligand), charge });
const cis = { shape: "square planar" as const, metal: "Pt", ligands: ["NH₃", "NH₃", "Cl", "Cl"], name: "cis" };
const trans = { shape: "square planar" as const, metal: "Pt", ligands: ["NH₃", "Cl", "NH₃", "Cl"], name: "trans" };
const edta = complex({ shape: "octahedral", metal: "M", ligands: ["O", "O", "N", "O", "O", "N"], chelate: [[5, 2], [0, 5], [5, 4], [2, 1], [2, 3]] });

/** MHT-CET Coordination Compounds. From /notes/mht-cet-chemistry/coordination-compounds and the past questions. */
export const CET_CHEMISTRY_COORDINATION_COMPOUNDS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Coordination Compounds", slug: "cet-chemistry-coordination-compounds" },
  [
    {
      title: "Ligands and donor atoms",
      goal: "Name a ligand as neutral or anionic, count its donor atoms and spot an ambidentate one.",
      recall: [
        ask("A spare pair", "In NH₃, what does nitrogen still have to give away?", "One lone pair of electrons.", undefined, after(vsepr({ shape: "pyramidal", centre: "N", outer: "H", name: "NH₃", angle: false }))),
        ask("Who gives both?", "In a coordinate bond, how many of the two atoms give the electrons?", "One atom gives both. The other only accepts.", undefined, after(pieces("A donor gives a lone pair to an acceptor", [["donor", "gives 2 e⁻"], ["→", ""], ["acceptor", "empty orbital"]]))),
      ],
      basic: [
        ask("Give or take?", r`Six NH₃ hold one $\text{Co}^{3+}$. Who accepts the electron pairs?`, r`$\text{Co}^{3+}$. It is a Lewis acid. NH₃ is a Lewis base.`, undefined, after(six("Co", "NH₃", "3+"))),
        idea("Centre and ligands", r`\big[\text{Co(NH}_3)_6\big]^{3+}\ \text{Cl}^-_3`, ["The metal accepts pairs: Lewis acid.", "A ligand gives a pair: Lewis base.", "Inside [ ] is the coordination sphere.", "Outside are the counter ions."], spheres({ name: "one compound", inside: "[Co(NH₃)₆]³⁺", outside: ["Cl⁻", "Cl⁻", "Cl⁻"] })),
        q("dfd51628-a1bf-4167-a6a6-2e2f8ee80693", after(six("Fe", "CN", "4−")), { trap: "The metal takes the pairs. Lewis base is the word for the ligands." }),
        idea("Neutral or negative", undefined, ["Neutral: ammine, aqua, carbonyl, en.", "Negative names end in o or ato: chloro, cyano, sulphato.", "Carbonyl is CO. Carbonato is CO₃²⁻."], lists([["neutral", ["ammine NH₃", "aqua H₂O", "carbonyl CO", "en"]], ["negative", ["chloro Cl⁻", "cyano CN⁻", "nitrato NO₃⁻", "oxalato C₂O₄²⁻"]]])),
        q("1960891e-7ded-4acb-9ca3-2f2c592b5bb8", { faster: "Three names end in o. Only ammine does not." }),
      ],
      build: [
        ask("Two hands", r`Ethylenediamine is $\text{H}_2\text{NCH}_2\text{CH}_2\text{NH}_2$. How many atoms can give a pair?`, "Two: both nitrogens. It is bidentate.", undefined, after(en)),
        idea("Denticity", r`\text{donor atoms} = \text{number of ligands} \times \text{denticity}`, ["Monodentate: one donor atom.", "Bidentate: en (2 N), oxalate (2 O).", "Hexadentate: EDTA (2 N and 4 O)."], edta),
        q("83af6095-8aad-49ab-b48b-5e5b90e05032", after(edta)),
        q("d0b6f96c-e4f6-4583-b96b-cc9e98aa5414", after(ox), { trap: "Oxalate has four O atoms, but only two bond to the metal." }),
        q("4214ad88-a8f8-4237-9b79-165b7e7539e4", after(complex({ shape: "octahedral", metal: "Co", ligands: ["H₂O", "NH₃", "NH₃", "NH₃", "NH₃", "NH₃"], charge: "3+", mark: [0] })), { trap: "9 counts the three I⁻ too. They are outside the bracket and give nothing.", faster: "All ligands here are monodentate: 1 + 5 = 6." }),
      ],
      exam: [
        idea("Two doors, one used", undefined, ["Ambidentate: two possible donor atoms.", "Only one of them bonds at a time.", "NO₂⁻: through N (nitro) or O (nitrito).", "SCN⁻: through S or N."], nitro("M")),
        q("88b44ecb-ec6c-491f-9779-dcb98e492a85", after(nitro("M")), { trap: "Ethylenediamine has two donor atoms too, but it uses both together." }),
        q("aac06e05-c1c3-484a-a2ae-79b353fe0e43", after(lists([["ambident", ["NO₂⁻", "NCS⁻"]], ["not", ["C₂O₄²⁻", "en", "H₂O", "EDTA⁴⁻"]]])), { faster: "Strike out every set with NO₂⁻ or NCS⁻. One set is left." }),
        challenge("a525a9a2-8437-4831-a3a6-ae2ff47b8236", after(lists([["monodentate", ["(a) CN⁻", "(b) F⁻", "(c) NH₃"]], ["bidentate", ["(d) oxalate"]]])), { trap: "4 counts oxalate too. It holds with two atoms." }),
      ],
      close: [
        wrong("Counting ligands, not atoms", "en is one ligand, so it gives one pair.", "en has two N atoms. It gives two pairs.", en),
        recap("Metal: Lewis acid. Ligand: Lewis base.", "Negative ligand names end in o or ato.", "en and oxalate give 2, EDTA gives 6.", "NO₂⁻ and SCN⁻ are ambidentate."),
        ...homework("523780a8-944d-4707-9eb0-47f0c3771d07", "ecb44929-38a3-4849-bb7f-41ac19833db2", "15af82c8-b8a1-4336-8154-b2c754735029", "cca3d078-6ff8-48d9-babb-d267abd95730", "ee1d8878-29ef-49b6-ba15-fab601c11831", "16e461d7-3911-4057-a1aa-2d709ac7f9ad"),
      ],
    },
    {
      title: "Oxidation state, EAN and names",
      goal: "Find the oxidation state, coordination number and EAN, write names and sort complexes.",
      recall: [
        ask("Ligand charges", "What is the charge on NH₃, Cl⁻, CN⁻ and oxalate?", "0, −1, −1 and −2.", undefined, after(lists([["0", ["NH₃", "H₂O", "CO"]], ["−1", ["Cl⁻", "CN⁻", "NO₂⁻"]], ["−2", ["C₂O₄²⁻", "SO₄²⁻", "CO₃²⁻"]]]))),
        ask("Count the bonds", r`How many bonds does the metal make in $[\text{Co(en)}_3]^{3+}$?`, "3 × 2 = 6. This is the coordination number.", undefined, after(complex({ shape: "octahedral", metal: "Co", ligands: ["N", "N", "N", "N", "N", "N"], chelate: [[0, 5], [1, 2], [3, 4]], charge: "3+" }))),
      ],
      basic: [
        ask("Find x", r`In $[\text{PtCl}_6]^{2-}$, what is the charge on Pt?`, r`$x + 6(-1) = -2$, so $x = +4$.`, undefined, after(pieces("x and six times minus one make minus two", [["x", "Pt"], ["6(−1)", "six Cl⁻"], ["−2", "sphere"]]))),
        idea("Oxidation state", r`x + \text{(ligand charges)} = \text{charge on the sphere}`, ["Take the sphere charge from the counter ions.", "Neutral ligands add nothing.", "CN = number of bonds from ligands to metal."], pieces("In Na₃ of AlF₆ the sphere is 3 minus: three Na plus outside", [["Na₃", "+3 outside"], ["[AlF₆]", "so 3−"]])),
        q("4f6be062-bebe-432c-beac-46dd526d5ff5", after(pieces("x and six times minus one make minus four", [["x", "Fe"], ["6(−1)", "six CN⁻"], ["−4", "sphere"]])), { trap: "−4 is the charge on the whole ion, not on the iron." }),
        idea("Effective atomic number", r`\text{EAN} = Z - x + 2 \times \text{CN}`, ["Z − x: electrons left on the metal ion.", "2 × CN: each bond brings a pair.", "36 is the count of krypton."], columns(["[Co(NH₃)₆]³⁺", [[24, "24 of Co³⁺"], [12, "+12"]]], ["Kr", [[36, "36"]]])),
        q("23ecba9b-3f94-4948-9ea5-368c36d31014", after(columns(["[Cu(NH₃)₄]²⁺", [[27, "27 of Cu²⁺"], [8, "+8"]]], ["Kr", [[36, "36"]]])), { trap: "Many complexes reach 36, so it is tempting. This Cu²⁺ complex stops at 35." }),
        q("c5e0fe60-4ae8-401a-9778-620e51d9a702", after(columns(["[Cr(C₂O₄)₃]³⁻", [[21, "21 of Cr³⁺"], [12, "+12"]]]))),
      ],
      build: [
        ask("Name the pieces", r`In $[\text{Co(H}_2\text{O)}_2(\text{NH}_3)_4]\text{Cl}_3$, which ligand is named first: aqua or ammine?`, "Ammine. The letters decide: am comes before aq.", undefined, after(pieces("The name in order: tetraammine, diaqua, cobalt III, chloride", [["tetraammine"], ["diaqua"], ["cobalt(III)"]]))),
        idea("Writing the name", undefined, ["Positive ion first, then negative ion.", "Ligands in a to z order. Ignore di, tri, tetra.", "Then the metal and its oxidation state.", "Negative sphere: the metal ends in ate."], pieces("Name of Na3 AlF6: sodium, hexafluoro, aluminate, III", [["sodium", "cation"], ["hexafluoro", "ligands"], ["aluminate", "metal"], ["(III)", "state"]])),
        q("3d1b079c-c389-4ab5-8c40-51a86e660da6", after(pieces("tetraammine, diaqua, cobalt III chloride", [["tetraammine"], ["diaqua"], ["cobalt(III)"], ["chloride"]])), { faster: "Co is +3 (not II), ligands come before cobalt, and am comes before aq: one option." }),
        q("ed69c92c-b796-4eec-952d-40b6220bf01b", after(complex({ shape: "octahedral", metal: "Fe", ligands: ["NCS", "H₂O", "H₂O", "H₂O", "H₂O", "H₂O"], charge: "2+", mark: [0] })), { faster: "Fe(III) and one −1 ligand: the charge must be 2+. Iso means N bonds: NCS." }),
        q("8d7dc464-4bae-4584-9807-9577b8d7527a", { trap: "en is bidentate and so is oxalate: CN is 6, not 3." }),
      ],
      exam: [
        idea("Sort the sphere", undefined, ["Cationic: sphere charge is positive.", "Anionic: sphere charge is negative.", "Neutral: sphere has no charge.", "Homoleptic: one kind of ligand. Heteroleptic: more."], spheres({ name: "cationic", inside: "[Cu(NH₃)₄]²⁺", outside: ["SO₄²⁻"] }, { name: "anionic", inside: "[Fe(CN)₆]⁴⁻", outside: ["4 K⁺"] }, { name: "neutral", inside: "[Ni(CO)₄]", outside: ["none"] })),
        q("33b5f7c8-fe58-4e4c-962f-06b5de9fd4d4", after(pieces("three minus one ligands on cobalt plus three", [["Co³⁺", "+3"], ["3 NO₂⁻", "−3"], ["3 NH₃", "0"]], "+")), { faster: "Neutral complex: nothing is written outside the bracket, and no charge." }),
        q("df78af22-ac08-41b6-811e-f6821a88aa17", after(spheres({ name: "potassium hexacyanoferrate(II)", inside: "[Fe(CN)₆]⁴⁻", outside: ["4 K⁺"] })), { faster: "Look for a metal name ending in ate." }),
        q("582c55e2-d453-4ef8-afe5-ba9956d55e7b", after(complex({ shape: "octahedral", metal: "Co", ligands: ["H₂O", "NH₃", "NH₃", "NH₃", "NH₃", "NH₃"], charge: "3+", mark: [0] })), { faster: "Look for two different ligand names inside one bracket." }),
        challenge("80e87c56-9c71-4c91-aa68-a2f91aad35d3", after(columns(["Fe(CN)₆³⁻", [[23, "23"], [12, "+12"]]], ["Fe(CN)₆⁴⁻", [[24, "24"], [12, "+12"]]])), { faster: "Fe(II) gives 36, so Fe(III) with the same six ligands gives 35." }),
      ],
      close: [
        wrong("Counting ligands for CN", r`$[\text{Fe(C}_2\text{O}_4)_3]^{3-}$ has CN 3.`, "Each oxalate gives two bonds. CN is 6.", complex({ shape: "octahedral", metal: "Fe", ligands: ["O", "O", "O", "O", "O", "O"], chelate: [[0, 5], [1, 2], [3, 4]], charge: "3−" })),
        recap("Find x from the sphere charge.", "EAN = Z − x + 2 × CN.", "Names: ligands a to z, ate for a negative sphere.", "Sort by the charge on the sphere only."),
        ...homework("9bf861ba-3af2-4942-92c9-9152090763d7", "4fdf8018-ddbc-47f0-b4d7-0551dd9c368a", "104f4c8e-6ef2-4359-a036-7f06d1532907", "5d8c470c-4020-42e3-84ab-c91ab2ce7c6d", "4be92551-7a43-4e81-b11b-182184ff8351", "eb0afce1-f7b7-451e-8521-ea8aa47db190"),
      ],
    },
    {
      title: "Isomers and stability",
      goal: "Count the free ions, name the type of isomerism and compare stability.",
      recall: [
        ask("Which ions come off?", r`$[\text{Co(NH}_3)_6]\text{Cl}_3$ in water. How many ions form?`, r`4: one $[\text{Co(NH}_3)_6]^{3+}$ and three $\text{Cl}^-$.`, undefined, after(spheres({ name: "in water", inside: "[Co(NH₃)₆]³⁺", outside: ["Cl⁻", "Cl⁻", "Cl⁻"] }))),
        ask("Same atoms", "Two compounds have the same formula but differ in arrangement. What are they called?", "Isomers.", undefined, after(complex(cis, trans))),
      ],
      basic: [
        ask("Add silver nitrate", r`$[\text{Co(NH}_3)_5\text{Cl}]\text{Cl}_2$ gets excess $\text{AgNO}_3$. How many moles of AgCl from one mole?`, "2. Only the two Cl⁻ outside react.", undefined, after(beaker("[Co(NH₃)₅Cl]²⁺", 2, "1 Cl held"))),
        idea("Only outside reacts", r`n(\text{AgCl}) = n(\text{Cl}^- \text{ outside the bracket})`, ["Cl inside the bracket is held by the metal.", "It gives no precipitate.", "Read the name: chloride at the end is outside."], beaker("[Co(NH₃)₄Cl₂]⁺", 1, "2 Cl held")),
        q("b5227809-485b-48b1-9625-4d1befcd8c84", after(beaker("[Co(NH₃)₅CO₃]⁺", 1, "carbonate held")), { trap: "3 comes from cobalt(III). Carbonate inside takes 2 of those charges, so one Cl⁻ is left." }),
        idea("Four structural isomers", undefined, ["Ionisation: two anions swap places.", "Solvate: water moves in or out.", "Linkage: NO₂ or SCN bonds by another atom.", "Coordination: ligands swap between two metals."], spheres({ name: "ionisation pair, one", inside: "[Co(NH₃)₅SO₄]⁺", outside: ["Br⁻"] }, { name: "ionisation pair, two", inside: "[Co(NH₃)₅Br]²⁺", outside: ["SO₄²⁻"] })),
        q("b4d6cc84-8cbe-43ba-a76e-e366e6615af1", after(nitro("Co")), { faster: "NO₂ written as ONO: it is linkage." }),
        q("e84b212b-3318-4b3b-95bf-389c473a81ac", after(spheres({ name: "first", inside: "[Cr(H₂O)₆]³⁺", outside: ["3 Cl⁻"] }, { name: "second", inside: "[Cr(H₂O)₅Cl]²⁺", outside: ["2 Cl⁻", "H₂O"] })), { trap: "A Cl⁻ moves too, but it is the water moving that names the pair: solvate." }),
      ],
      build: [
        q("800068b6-7040-4501-864c-703dc454b8ec", after(spheres({ name: "given", inside: "[Cr(H₂O)₄Cl(NO₂)]⁺", outside: ["Cl⁻"] }, { name: "isomer", inside: "[Cr(H₂O)₄Cl₂]⁺", outside: ["NO₂⁻"] })), { trap: "The ONO option is a linkage isomer. Ionisation needs a different ion outside.", faster: "Look only outside the bracket for a new ion. Only one option has NO₂ there." }),
        idea("Cis and trans", r`\text{Square: MA}_4,\ \text{MA}_3\text{B}: \text{none} \qquad \text{MA}_2\text{B}_2,\ \text{MA}_2\text{BC}: 2`, ["Square planar and octahedral can show it.", "Cis: like ligands side by side.", "Trans: like ligands opposite.", "Tetrahedral: never."], complex(cis, trans)),
        q("ea511e0b-32b4-4dc2-bdcc-a789678ea844", after(complex(cis, trans)), { faster: "Three options have only one kind of monodentate ligand. That can never give cis and trans." }),
        q("299b2ec1-0b5b-4313-aa68-3b9ee83541bb", after(complex({ shape: "square planar", metal: "Pt", ligands: ["Cl", "Cl", "NH₃", "H₂O"], name: "cis" }, { shape: "square planar", metal: "Pt", ligands: ["Cl", "NH₃", "Cl", "H₂O"], name: "trans" })), { trap: "Pt(NH₃)₂Cl₂ has cis and trans too, but it is MA₂B₂: two pairs." }),
        q("8d91258b-be1d-49af-934b-9d8daca839c3", after(complex({ shape: "octahedral", metal: "Pt", ligands: ["Cl", "Br", "NH₃", "NH₃", "NH₃", "NH₃"], charge: "2+", mark: [0, 1], name: "trans" })), { faster: "MA₄BC: four the same, then two different. Count the letters." }),
      ],
      exam: [
        idea("Which complex is most stable?", r`\text{Cu}^{2+} > \text{Ni}^{2+} > \text{Co}^{2+} > \text{Fe}^{2+} > \text{Mn}^{2+} > \text{Cd}^{2+}`, ["This is for the same ligand.", "Higher metal charge: more stable.", "Ring forming ligands like en: more stable."], ladder()),
        q("cead3c17-3402-477b-b891-39cc255919aa", after(ladder(["Cu²⁺"]))),
        q("a78f1d14-6a12-4114-8fcc-ca8ac1a69430", after(ladder(["Cu²⁺", "Mn²⁺", "Cd²⁺"])), { trap: "Cd²⁺ is the heaviest of the three, but its complex is the weakest.", faster: "Decreasing order must start with Cu²⁺ and end with Cd²⁺." }),
        challenge("65585cc3-2299-4e20-889f-baecd6c490f9", after(spheres({ name: "first", inside: "[Cr(H₂O)₆]³⁺", outside: ["3 Cl⁻"] }, { name: "second", inside: "[Cr(H₂O)₅Cl]²⁺", outside: ["2 Cl⁻", "H₂O"] })), { faster: "Solvate: look for water written outside the bracket." }),
      ],
      close: [
        wrong("Counting every chlorine", r`$[\text{Co(NH}_3)_5\text{Cl}]\text{Cl}_2$ gives 3 AgCl.`, "It gives 2. The Cl inside the bracket stays with cobalt.", beaker("[Co(NH₃)₅Cl]²⁺", 2, "1 Cl held")),
        recap("Only ions outside the bracket react.", "Water moves: solvate. Anions swap: ionisation.", "Square MA₂B₂ and MA₂BC: cis and trans.", "Cu²⁺ complexes are the most stable, Cd²⁺ the least."),
        ...homework("080213be-ab92-41bd-a62e-ed822701a417", "6df27f2a-f4d5-44ec-abb0-100ed9a00271", "7b3b67e3-fdc2-444d-8a5b-b87714a96d24", "22184f6a-ee0a-44c6-bb53-dc656b166e2e", "155fac17-768e-40b8-b654-57bef8ab037e", "139fd0f3-d777-48d7-bf4f-189fcb61c05c"),
      ],
    },
    {
      title: "Field strength, shape and magnetism",
      goal: "Use the ligand series to get hybridisation, shape and unpaired electrons.",
      recall: [
        ask("Five boxes", r`$\text{Co}^{3+}$ has 6 electrons in 3d. Fill them by Hund's rule. How many are unpaired?`, "4. One pair and four singles.", undefined, after(boxes({ label: "Co³⁺", d: "21111" }))),
        ask("Shape and CN", "Which shapes can four ligands make around a metal?", "Tetrahedron or square.", undefined, after(complex({ shape: "tetrahedral", metal: "M", ligands: ["L", "L", "L", "L"], name: "tetrahedral" }, { shape: "square planar", metal: "M", ligands: ["L", "L", "L", "L"], name: "square planar" }))),
      ],
      basic: [
        ask("Push or not?", "CN⁻ is a strong ligand. What may it do to single electrons in 3d?", "Force them to pair up and leave d boxes empty.", undefined, after(boxes({ label: "free", d: "21111", note: "4 unpaired" }, { label: "strong", d: "22200", note: "0 unpaired, 2 boxes empty" }))),
        idea("The field series", r`\text{I}^- < \text{Br}^- < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{ox}^{2-} < \text{H}_2\text{O} < \text{NH}_3 < \text{en} < \text{CN}^- < \text{CO}`, ["Halide ions are weak.", "CN⁻ and CO are strongest: they bond through C.", "The charge on a ligand does not decide it."], series()),
        q("d5c87ac2-38d7-4330-bb78-027a7d469911", after(series(["Br⁻", "OH⁻", "en", "H₂O"])), { faster: "A halide ion in the list is usually the weakest." }),
        q("765065a6-9866-46b6-ac0e-e53dc1753b1a", after(series(["ox²⁻", "H₂O", "en"], [["EDTA", 6.5]])), { trap: "Oxalate has charge 2−, yet it is weaker than neutral water.", faster: "ox is the weakest of the four and en the strongest. Only one option starts with ox and ends with en." }),
        idea("Hybrid and shape", r`\text{CN }4:\ sp^3,\ dsp^2 \qquad \text{CN }6:\ d^2sp^3,\ sp^3d^2`, ["sp³: tetrahedron. dsp²: square.", "d²sp³ and sp³d²: both octahedron.", "d²sp³ uses inner 3d. sp³d² uses outer 4d.", "Five ligands: Fe(CO)₅ is dsp³."], boxes({ label: "d²sp³", d: "000LL", s: "L", p: "LLL", used: [3, 4, 5, 6, 7, 8], note: "inner: two 3d boxes are mixed in" }, { label: "sp³d²", d: "00000", s: "L", p: "LLL", outer: "LL", used: [5, 6, 7, 8, 9, 10], note: "outer: 4d is used, 3d is left alone" })),
        q("ff56e808-76d1-4c98-842c-c913fdd97849", after(boxes({ label: "Co³⁺", d: "222LL", s: "L", p: "LLL", used: [3, 4, 5, 6, 7, 8] })), { faster: "NH₃ with Co³⁺ pairs the electrons, so the inner d is used: d²sp³." }),
        q("575869da-5555-4f2c-80d8-8cbad825f5ac", after(boxes({ label: "Co³⁺", d: "21111", s: "L", p: "LLL", outer: "LL", used: [5, 6, 7, 8, 9, 10], note: "3d stays as it was" })), { trap: "For Co³⁺, d²sp³ needs a strong ligand. F⁻ is weak, so the outer 4d is used." }),
      ],
      build: [
        ask("Eight electrons", r`$\text{Ni}^{2+}$ is $3d^8$. With CN⁻ the two singles pair. How many 3d boxes become empty?`, "One. So it can do dsp².", undefined, after(boxes({ label: "free", d: "22211" }, { label: "CN⁻", d: "22220" }))),
        idea("The two d⁸ cases", undefined, ["Ni²⁺ with CN⁻: pairs up, dsp², square.", "Ni²⁺ with Cl⁻: no pairing, sp³, tetrahedron.", "Pt(II) with four ligands is square."], boxes({ label: "CN⁻", d: "2222L", s: "L", p: "LL0", used: [4, 5, 6, 7], note: "dsp², diamagnetic" }, { label: "Cl⁻", d: "22211", s: "L", p: "LLL", used: [5, 6, 7, 8], note: "sp³, 2 unpaired" })),
        q("a4ea60df-34bc-47f7-8236-15461d0197b0", after(boxes({ label: "Ni²⁺", d: "2222L", s: "L", p: "LL0", used: [4, 5, 6, 7] })), { faster: "The stem says square planar: that is dsp²." }),
        q("28a2f4e6-0804-43f3-8f98-6e8738c30dba", after(complex({ shape: "tetrahedral", metal: "Ni", ligands: ["Cl", "Cl", "Cl", "Cl"], charge: "2−" })), { trap: "Square planar is the answer for the CN⁻ complex, not for the Cl⁻ one." }),
      ],
      exam: [
        idea("Unpaired electrons", r`\mu = \sqrt{n(n+2)}\ \text{BM}`, ["n = 0: diamagnetic. Otherwise paramagnetic.", "n = 1 gives 1.73 BM.", "Count after the ligand has acted."], boxes({ label: "CoF₆³⁻", d: "21111", note: "weak F⁻: n = 4, high spin" }, { label: "Co(NH₃)₆", d: "222LL", note: "NH₃: n = 0, low spin" })),
        q("7db3e103-4c1c-4fc3-be28-2a0ff24017cb", after(boxes({ label: "CoF₆³⁻", d: "21111", note: "n = 4" }, { label: "NiCl₄²⁻", d: "22211", note: "n = 2" }, { label: "Co(NH₃)₆", d: "22200", note: "n = 0, as Ni(CN)₄²⁻" })), { faster: "Here only F⁻ and Cl⁻ are weak. Weak d⁶ keeps 4 singles, d⁸ only 2." }),
        q("f93bb5dd-f4d3-4012-9264-de99dfb262cd", after(boxes({ label: "CoF₆³⁻", d: "21111", s: "L", p: "LLL", outer: "LL", used: [5, 6, 7, 8, 9, 10], note: "4 unpaired" }))),
        q("ee59e17b-663a-4c29-9285-a8e3df89dc27", after(boxes({ label: "Mn³⁺", d: "211LL", s: "L", p: "LLL", used: [3, 4, 5, 6, 7, 8], note: "d⁴ pairs once" })), { faster: "Six ligands: octahedral. CN⁻ is strong: d²sp³." }),
        challenge("86939b27-eea8-4285-a646-37aa3d7c1a94", after(boxes({ label: "free Co³⁺", d: "21111", note: "4 unpaired" }, { label: "with NH₃", d: "222LL", note: "0 unpaired" })), { trap: "Four unpaired is true only before the ligands come. In the complex it is low spin." }),
      ],
      close: [
        wrong("Using the free ion count", r`$[\text{Co(NH}_3)_6]^{3+}$ has 4 unpaired electrons.`, "NH₃ pairs them first. It has 0.", boxes({ label: "free", d: "21111" }, { label: "NH₃", d: "222LL" })),
        recap("Decide strong or weak before counting.", "d⁴ to d⁶ with CN 6: strong d²sp³, weak sp³d².", "Ni(CN)₄²⁻ is square, NiCl₄²⁻ is tetrahedral.", "n = 0 means diamagnetic."),
        ...homework("2930138f-f7bd-4c8c-ad94-b882234b1fbb", "d7221a76-124b-47ec-8ef9-5f79f59b271a", "ce2623ef-7c59-43e8-8115-a2ede1770c04", "65fdb1b0-7b47-4169-b9a8-fe0d0ef437d9", "594ce0a1-eaed-408c-bed3-7eaa2df83f1d", "d17ac3e7-2c10-4872-a235-637bc71559f7", "a2c3513c-1d27-4e3d-83b9-0d5fef921710", "1acaa15b-3e19-47bf-8b15-f1dd449628d6", "203800f7-2eae-4575-b698-302e0a72fd56"),
      ],
    },
  ]
);
