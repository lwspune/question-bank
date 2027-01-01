import { columns, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { benzene, condensed, orthoBond, ring } from "../moleculeFigures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/* ---- small drawings for this chapter only ---- */

type Branch = [at: number, text: string, side?: "up" | "down"];
type ChainLook = { double?: number[]; branches?: Branch[]; numbers?: boolean; mark?: number; name?: string };
/** A condensed chain; `double`, `branches` and `mark` count the groups from 0. */
const chain = (alt: string, atoms: string[], { double = [], branches = [], numbers, mark, name }: ChainLook = {}): FigurePicture => {
  const side = (way: "up" | "down") => Object.fromEntries(branches.filter((x) => (x[2] ?? "up") === way).map(([at, text]) => [at + 1, text]));
  const bonds = atoms.slice(1).map((_, i) => (double.includes(i) ? 2 : 1));
  return { ...condensed({ atoms, bonds, up: side("up"), down: side("down"), numbers, mark: mark === undefined ? undefined : [mark + 1], name }), alt };
};

type Loop = { name: string; subs: [number, string | string[], number?][]; n?: number; aromatic?: boolean; numbers?: boolean };
/** Rings side by side, each named below; positions count from 0 at the top, then clockwise. */
const rings = (alt: string, ...list: Loop[]): FigurePicture => ({
  ...ring(...list.map((x) => ({ size: x.n ?? 6, aromatic: x.aromatic ?? true, numbers: x.numbers, name: x.name, subs: Object.fromEntries(x.subs.map(([i, text]) => [i + 1, text])) }))),
  alt,
});

/** Reactions, one to a row: what goes in, what does it (above the arrow), what comes out. */
const flow = (alt: string, ...rows: [from: string, by: string, to: string][]): FigurePicture => {
  /* Capitals are wider than small letters; digits and brackets narrower. */
  const long = (t: string) => [...t].reduce((n, c) => n + (/[A-Z]/.test(c) ? 17 : /[₀-₉()., -]/.test(c) ? 9 : 12.5), 0);
  const wide = (k: 0 | 2) => Math.max(...rows.map((x) => long(x[k])));
  const [a, b] = [14 + wide(0) + 10, 546 - wide(2) - 10];
  return figure(
    alt,
    rows.length * 64 + 8,
    rows.flatMap(([from, by, to], i): Shape[] => {
      const y = 46 + i * 64;
      const step = i + 1;
      return [
        words(a - 10, y, from, { side: "end", step }),
        line([a, y], [b, y], { ink: 0, step }),
        poly([[b, y], [b - 12, y - 7], [b - 12, y + 7]], { fill: 0, step }),
        words((a + b) / 2, y - 22, by, { step }),
        words(b + 10, y, to, { side: "start", bold: true, step }),
      ];
    }),
  );
};

/** Boxes in one row or column of text, largest first, with > between them. */
const order = (alt: string, says: string, ...list: [name: string, note: string][]): FigurePicture =>
  figure(
    alt,
    52 + list.length * 40,
    words(280, 18, says, { bold: true }),
    list.flatMap(([name, note], i): Shape[] => {
      const y = 62 + i * 40;
      const step = i + 1;
      return [
        words(30, y, `${i + 1}.`, { side: "start", step }),
        words(70, y, name, { side: "start", bold: true, step }),
        words(330, y, note, { side: "start", step }),
      ];
    }),
  );

/** Groups under their headings, side by side. */
const sorted = (alt: string, ...cols: [head: string, ...items: string[]][]): FigurePicture =>
  figure(
    alt,
    52 + 38 * Math.max(...cols.map((c) => c.length - 1)),
    cols.flatMap(([head, ...items], i): Shape[] => {
      const wide = 560 / cols.length;
      const x = wide * (i + 0.5);
      return [
        words(x, 18, head, { bold: true, step: i + 1 }),
        line([x - wide / 2 + 14, 36], [x + wide / 2 - 14, 36], { ink: i % 2, step: i + 1 }),
        ...items.map((t, k) => words(x, 60 + k * 38, t, { step: i + 1 })),
      ];
    }),
  );

export const CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Alcohols, Phenols and Ethers", slug: "cet-chemistry-alcohols-phenols-and-ethers" },
  [
    {
      title: "Which family, which kind",
      goal: "Tell alcohols, phenols and ethers apart, count the OH groups, and class the carbon that holds OH.",
      recall: [
        ask("Find the group", "What is the functional group in $\\text{CH}_3\\text{CH}_2\\text{OH}$?", "The hydroxyl group, OH: it is an alcohol.", undefined, chain("Ethanol: CH₃, CH₂ and OH in a row.", ["CH₃", "CH₂", "OH"], { mark: 2 })),
        ask("How many carbons next door?", "In $(\\text{CH}_3)_3\\text{C-OH}$, how many carbons are joined to the carbon that holds OH?", "Three. So it is a tertiary (3°) carbon.", undefined, after(chain("A carbon with OH and three methyl groups.", ["CH₃", "C", "OH"], { mark: 1, branches: [[1, "CH₃"], [1, "CH₃", "down"]] }))),
      ],
      basic: [
        ask("Which is which?", "$\\text{CH}_3\\text{OCH}_3$, $\\text{C}_6\\text{H}_5\\text{OH}$, $\\text{C}_2\\text{H}_5\\text{OH}$: name the family of each.", "Ether, phenol, alcohol.", undefined, after(sorted("Alcohol: OH on a saturated carbon. Phenol: OH on a benzene ring. Ether: O between two carbon groups.", ["Alcohol", "R−OH"], ["Phenol", "Ar−OH"], ["Ether", "R−O−R′"]))),
        idea("Count the OH groups", undefined, ["One OH: monohydric. Two: dihydric. Three: trihydric.", "Glycol has 2. Glycerol has 3.", "Catechol, resorcinol, quinol are dihydric phenols.", "Pyrogallol and phloroglucinol are trihydric phenols."], sorted("Dihydric: glycol, catechol, resorcinol, quinol. Trihydric: glycerol, pyrogallol, phloroglucinol.", ["2 OH", "glycol", "catechol", "resorcinol", "quinol"], ["3 OH", "glycerol", "pyrogallol", "phloroglucinol"])),
        q("8e0cf70e-823a-4c22-8651-5de7c181056d", after(chain("Ethylene glycol: HO, CH₂, CH₂, OH.", ["HO", "CH₂", "CH₂", "OH"])), { faster: "Glycol is the 2 OH one. Glycerol has 3, sorbitol 6, methanol 1." }),
        q("a056563d-6a28-4ae8-9758-4dc0d8919daf", after(rings("Quinol has two OH opposite; phloroglucinol has three OH on alternate carbons.", { name: "quinol: 2", subs: [[0, "OH"], [3, "OH"]] }, { name: "phloroglucinol: 3", subs: [[0, "OH"], [2, "OH"], [4, "OH"]] })), { trap: "The “-ol” ending does not count the OH groups: phloroglucinol has three." }),
        q("770572ff-3b85-42bd-b0bf-07d53abe3b0b", after(chain("Crotonyl alcohol, but-2-en-1-ol: one OH.", ["CH₃", "CH", "CH", "CH₂", "OH"], { double: [1] }))),
      ],
      build: [
        ask("Next to what?", "In $\\text{CH}_2\\text{=CH-CH}_2\\text{OH}$, does the OH carbon have a double bond itself?", "No. Its neighbour has it. Such a carbon is called allylic.", undefined, after(chain("Prop-2-en-1-ol: the OH carbon sits next to a C=C.", ["CH₂", "CH", "CH₂", "OH"], { double: [0], mark: 2 }))),
        idea("Where does the OH carbon sit?", undefined, ["Allylic: next to a C=C.", "Benzylic: next to a benzene ring.", "Vinylic: the OH carbon is itself in the C=C.", "Then 1°, 2° or 3°: count carbons on the OH carbon."], sorted("Allylic: C=C−C−OH. Vinylic: C=C−OH. Benzylic: ring−C−OH.", ["allylic", "C=C−C−OH"], ["vinylic", "C=C−OH"], ["benzylic", "Ar−C−OH"])),
        q("600dde4c-2c65-45b5-99bf-1f318c20c552", after(chain("But-2-en-1-ol: the OH carbon is next to the C=C.", ["CH₃", "CH", "CH", "CH₂", "OH"], { double: [1], mark: 3 })), { trap: "But-3-en-1-ol is not allylic: a CH₂ stands between its OH carbon and the C=C." }),
        q("b894b5e3-c75c-439f-870b-b00e0e0bb963", after(chain("But-2-en-2-ol: the OH carbon is part of the double bond.", ["CH₃", "C", "CH", "CH₃"], { double: [1], mark: 1, branches: [[1, "OH"]] })), { faster: "In the name, OH and “en” share a number (en-2-ol on 2-ene): vinylic." }),
        q("3b991829-5ab6-400c-9f0c-ccc35235a662", after(chain("2-Methylbut-3-en-2-ol: a carbon with OH, two methyls and a vinyl group.", ["CH₃", "C", "CH", "CH₂"], { double: [2], mark: 1, branches: [[1, "OH"], [1, "CH₃", "down"]] }))),
      ],
      exam: [
        ask("Two questions, in order", "For $\\text{C}_6\\text{H}_5\\text{CH(CH}_3)\\text{OH}$: what is it next to, and what degree?", "Next to a ring: benzylic. Two carbons on it: secondary.", undefined, after(chain("A benzylic carbon with a methyl group and OH.", ["C₆H₅", "CH", "OH"], { mark: 1, branches: [[1, "CH₃"]] }))),
        idea("Phenol or aromatic alcohol?", undefined, ["OH directly ON the ring: a phenol.", "OH on a side chain carbon: an aromatic alcohol.", "No benzene ring at all: not a phenol."], rings("Phenol has OH on the ring. Benzyl alcohol has OH on CH₂ outside the ring.", { name: "phenol", subs: [[1, "OH"]] }, { name: "benzyl alcohol", subs: [[1, "CH₂OH"]] })),
        q("893f726c-01b7-412c-8801-10beb2250d3d", after(chain("Benzyl alcohol: ring, CH₂, OH.", ["C₆H₅", "CH₂", "OH"], { mark: 1 })), { trap: "(b) is benzylic too, but secondary: its carbon also carries CH₃." }),
        q("ac158a55-b0ba-48e7-91b5-355dfec679aa", after(chain("Prop-2-en-1-ol: primary allylic.", ["H₂C", "CH", "CH₂", "OH"], { double: [0], mark: 2 })), { faster: "Primary allylic: the OH carbon must read CH₂. Only one option has C=C−CH₂OH." }),
        q("977bbc58-ed7e-4bee-9ced-f9e82eed7382", after(sorted("Curcumin, eugenol and gallic acid have OH on a benzene ring. Ascorbic acid has no benzene ring.", ["ring with OH", "curcumin", "eugenol", "gallic acid"], ["no benzene ring", "ascorbic acid"]))),
        challenge("6dd458ee-9491-47f4-8d7c-e7f58e0cbe65", { trap: "“Aromatic alcohol” is not “any OH near a ring”: OH on the ring itself makes a phenol." }),
      ],
      close: [
        wrong("One carbon too far", "$\\text{CH}_2\\text{=CH-CH}_2\\text{CH}_2\\text{OH}$ is allylic.", "Allylic needs the OH carbon joined directly to the C=C carbon. This one is not.", chain("But-3-en-1-ol: two carbons between OH and the double bond.", ["CH₂", "CH", "CH₂", "CH₂", "OH"], { double: [0], mark: 3 })),
        recap("Count OH: mono, di, trihydric.", "Allylic, benzylic: one step away. Vinylic: on the C=C.", "Degree: carbons joined to the OH carbon.", "OH on the ring: phenol."),
        ...homework("20301185-90cb-4b49-bd00-fbc45acaad88", "88779427-f18f-4d48-911f-0b9a93cf3d35", "5edfadfc-71fd-40b4-962a-54fd04c27a8b", "5b09e0e5-32b3-4de9-b44c-c82776b99d88", "c0d440c0-5c8c-4207-bd05-12f089a63523", "e3d923dd-3d6e-4b11-92b6-77a410c39b8f"),
      ],
    },
    {
      title: "Names: common, carbinol and IUPAC",
      goal: "Name alcohols, phenols and ethers in all three systems and read a drawn structure.",
      recall: [
        ask("Numbering", "In an IUPAC name, which carbon of an alcohol gets the lower number?", "The one that holds OH.", undefined, after(chain("Propan-2-ol numbered 1 2 3.", ["CH₃", "CH", "CH₃"], { branches: [[1, "OH"]], numbers: true }))),
        ask("How many OH?", "What do you expect in “benzene-1,2-diol”?", "A benzene ring with two OH on neighbouring carbons.", undefined, after(rings("Catechol: two OH side by side.", { name: "catechol", subs: [[0, "OH"], [1, "OH"]] }))),
      ],
      basic: [
        ask("Three diols", "Two OH on a ring can be 1,2 or 1,3 or 1,4. Give the common names.", "Catechol, resorcinol, quinol.", undefined, after(rings("Catechol 1,2. Resorcinol 1,3. Quinol 1,4.", { name: "catechol", subs: [[0, "OH"], [1, "OH"]] }, { name: "resorcinol", subs: [[0, "OH"], [2, "OH"]] }, { name: "quinol", subs: [[0, "OH"], [3, "OH"]] }))),
        idea("Triols, glycerol and o-cresol", undefined, ["Pyrogallol: benzene-1,2,3-triol.", "Phloroglucinol: benzene-1,3,5-triol.", "Glycerol: propane-1,2,3-triol.", "o-Cresol: 2-methylphenol."], rings("Pyrogallol has three OH in a row. Phloroglucinol has them on alternate carbons.", { name: "pyrogallol", subs: [[0, "OH"], [1, "OH"], [2, "OH"]] }, { name: "phloroglucinol", subs: [[0, "OH"], [2, "OH"], [4, "OH"]] })),
        q("bebf50bd-4de1-4095-816a-8f85a7ef2010", after(rings("Catechol: benzene-1,2-diol.", { name: "catechol", subs: [[0, "OH"], [1, "OH"]], numbers: true })), { faster: "C, R, Q in order: catechol 1,2; resorcinol 1,3; quinol 1,4." }),
        q("717b2255-b33f-4d9b-ad2b-22e291aad1aa", after(chain("Glycerol: three carbons, each with one OH.", ["CH₂", "CH", "CH₂"], { branches: [[0, "OH"], [1, "OH"], [2, "OH"]]})), { trap: "Propene-1,2,3-triol has a double bond. Glycerol has none, so the parent is propane." }),
        q("682567f6-d45d-4fa8-9129-1d00eae1bb96", { faster: "Phloroglucinol is the symmetric one: OH on every other carbon." }),
      ],
      build: [
        ask("Carbinol", "Methanol is “carbinol”. What is $(\\text{CH}_3)_2\\text{CHOH}$ in this system?", "Dimethyl carbinol: two methyls on the carbinol carbon.", undefined, after(chain("Propan-2-ol: the OH carbon carries two methyls.", ["CH₃", "CH", "CH₃"], { mark: 1, branches: [[1, "OH"]] }))),
        idea("Carbinol names", undefined, ["Circle the carbon that holds OH.", "Name the groups hanging on it, then add “carbinol”.", "tert-Butyl alcohol: trimethyl carbinol.", "sec-Butyl alcohol: ethyl methyl carbinol."], chain("tert-Butyl alcohol: the circled carbon has three methyl groups.", ["CH₃", "C", "OH"], { mark: 1, branches: [[1, "CH₃"], [1, "CH₃", "down"]], name: "trimethyl carbinol" })),
        q("bf665004-48e4-4f4b-9d07-88b838d6fc9e", after(chain("Isobutyl alcohol: the CH₂OH carbon carries an isopropyl group.", ["CH₃", "CH", "CH₂", "OH"], { mark: 2, branches: [[1, "CH₃"]] })), { trap: "The carbon of CH₂OH is the carbinol. What hangs on it is isopropyl, not isobutyl." }),
        q("ef353716-ec34-4e0b-84d6-e954b009b8d1", after(rings("4-Bromophenol: OH at C1, Br opposite at C4.", { name: "4-bromophenol", subs: [[0, "OH"], [3, "Br"]], numbers: true }))),
        q("b3fc2d38-80f0-4229-b2b2-605af05ab848", after(rings("3-Ethyl-5-hydroxybenzoic acid: COOH at C1, ethyl at C3, OH at C5.", { name: "benzoic acid is the parent", subs: [[0, "COOH"], [2, "C₂H₅"], [4, "OH"]], numbers: true })), { trap: "“Phenol” options put OH first. The acid outranks OH, so the parent is benzoic acid." }),
      ],
      exam: [
        ask("Which comes first?", "A ring has OH at C1, and ethyl and methyl on the two carbons beside it. Which gets number 2?", "Ethyl: same numbers both ways, so alphabetical order decides.", undefined, after(rings("A five carbon ring: OH at C1, ethyl at C2, methyl at C5.", { name: "ethyl before methyl", n: 5, aromatic: false, subs: [[0, "OH"], [1, "C₂H₅"], [4, "CH₃"]], numbers: true }))),
        idea("IUPAC in four moves", undefined, ["Longest chain or ring holding the OH (and the C=C).", "Number from the end nearer to OH.", "Substituents: lowest set of numbers, then alphabetical.", "Ether: the smaller group becomes alkoxy."], chain("1-Methoxypropane: methoxy on C1 of propane.", ["CH₃", "O", "CH₂", "CH₂", "CH₃"], { mark: 1, name: "1-methoxypropane" })),
        q("2ae9c884-fd97-484a-9a85-63344ef96135", after(chain("6-Methyloct-4-en-3-ol: eight carbons, OH on C3, double bond 4 to 5, methyl on C6.", ["C", "C", "C", "C", "C", "C", "C", "C"], { double: [3], branches: [[2, "OH"], [5, "CH₃"]], numbers: true })), { trap: "Numbering from the other end gives OH the number 6. OH must get the smaller number." }),
        q("7dc2c6b3-6946-4e9d-9302-af902789da23", { faster: "OH carbon is C1. Then ethyl takes 2 (alphabetical), and methyl, also next to the OH carbon, is 5 and not 3." }),
        q("733acb6c-11c6-4dfa-a96b-1d8e215eea46", after(rings("A four carbon ring: two methyls on C1, methoxy on C3.", { name: "1,1 then 3", n: 4, aromatic: false, subs: [[0, ["CH₃", "CH₃"]], [2, "OCH₃"]], numbers: true })), { trap: "1-Methoxy-3,3- gives the set 1,3,3. The set 1,1,3 is lower, so the methyls take 1,1." }),
        challenge("f3eaa196-42a6-40b3-99af-e91a1061548c", after(chain("3,7-Dimethylnon-5-en-4-ol: nine carbons.", ["C", "C", "C", "C", "C", "C", "C", "C", "C"], { double: [4], branches: [[2, "CH₃"], [3, "OH"], [6, "CH₃"]], numbers: true })), { trap: "Do not stop at the drawn ethyl groups: the longest chain runs through them, 9 carbons." }),
      ],
      close: [
        wrong("Parent chosen wrongly", "COOH and OH on a ring: name it as a phenol.", "The acid is the higher group. Name it as benzoic acid, with “hydroxy” in front.", rings("COOH at C1 and OH at C3 of a benzene ring.", { name: "3-hydroxybenzoic acid", subs: [[0, "COOH"], [2, "OH"]], numbers: true })),
        recap("1,2 catechol; 1,3 resorcinol; 1,4 quinol.", "Carbinol: name what hangs on the OH carbon.", "OH gets the lowest number; ties go alphabetically.", "Ethers: alkoxy alkane."),
        ...homework("d285c43a-11e8-4d76-a62d-3439aff62cf5", "3bab02c8-535d-4ad0-ba73-cd85beb4d026", "fdface61-5e48-4dd3-a2be-ea1c815070a4", "91aaaab1-3e1c-4ae1-acbf-5f08cbc26cdc", "65899801-fdaf-4d28-adb5-d917c3b1051d", "f49d3ae2-d7da-4979-ba67-e7a2ba0d39fa"),
      ],
    },
    {
      title: "Boiling, dissolving and acidity",
      goal: "Order boiling points, melting points, water solubility and acid strength, with the reason.",
      recall: [
        ask("Which bond?", "Which molecules can form hydrogen bonds with each other: $\\text{C}_2\\text{H}_5\\text{OH}$ or $\\text{CH}_3\\text{OCH}_3$?", "Ethanol only. The ether has no H on oxygen.", undefined, after(sorted("Ethanol has an O−H bond. Dimethyl ether does not.", ["ethanol", "has O−H", "H-bonds: yes"], ["ether", "C−O−C", "H-bonds: no"]))),
        ask("Surface area", "Which boils higher: butane or 2-methylpropane?", "Butane. A straight chain touches its neighbours over a larger area."),
      ],
      basic: [
        ask("Same mass, different glue", "Butane, ethyl methyl ether, propan-1-ol: which boils highest?", "Propan-1-ol, because of hydrogen bonds.", undefined, after(columns(["butane", [[1, "0 °C"]]], ["ether", [[8, "8 °C"]]], ["propan-1-ol", [[97, "97 °C"]]]))),
        idea("Comparing families", undefined, ["Near equal mass: alkane < ether < alcohol < acid.", "Hydrogen bonds between molecules raise the boiling point.", "More OH groups, more hydrogen bonds.", "Longer chain, higher boiling point."], columns(["butane", [[1, "0 °C"]]], ["ether", [[8, "8 °C"]]], ["propanol", [[97, "97 °C"]]], ["acid", [[118, "118 °C"]]])),
        q("5793f3ee-1e3c-4ec3-98da-dc3536820967", after(sorted("Acid and alcohol form hydrogen bonds; ether is polar; alkane has only weak forces.", ["H-bonds", "acid", "alcohol"], ["polar", "ether"], ["weak only", "butane"])), { faster: "Near equal masses, lowest boiling: look for the alkane first. No O at all." }),
        q("6010f82f-ae3d-4414-8b89-54d5a98c44fd", after(columns(["MeOEt", [[8, "8 °C"]]], ["EtOEt", [[35, "35 °C"]]], ["MeOPr", [[39, "39 °C"]]], ["EtOPr", [[64, "64 °C"]]])), { faster: "A gas at room temperature: pick the smallest ether here, methoxyethane (C₃)." }),
        q("3669c330-1a3c-47b5-a21c-0d0713c17cee", after(columns(["methanol", [[65, "65 °C"]]], ["ethanol", [[78, "78 °C"]]], ["propanol", [[97, "97 °C"]]], ["butanol", [[118, "118 °C"]]])), { faster: "Same family: the shortest chain boils lowest." }),
      ],
      build: [
        ask("Branching", "Of the $\\text{C}_4\\text{H}_9\\text{OH}$ alcohols, which has the most branched shape?", "tert-Butyl alcohol. So it boils lowest.", undefined, after(chain("2-Methylpropan-2-ol: the most branched shape.", ["CH₃", "C", "CH₃"], { branches: [[1, "OH"], [1, "CH₃", "down"]], mark: 1 }))),
        idea("Melting and dissolving", undefined, ["p-Nitrophenol: H-bonds between molecules, high melting point.", "o-Nitrophenol: H-bond inside the molecule, so it melts low.", "In water: a small OH compound dissolves best.", "The bigger the water-hating part, the less dissolves."], orthoBond("NO₂")),
        q("4eb08ae1-5b19-491c-aa43-92831578c7dc", after(columns(["n-butyl", [[118, "118 °C"]]], ["isobutyl", [[108, "108 °C"]]], ["sec-butyl", [[100, "100 °C"]]], ["tert-butyl", [[83, "83 °C"]]]))),
        q("ec872841-add6-4d6e-b31a-e6a388acaaa6", after(columns(["C", [[82, "82 °C"]]], ["A", [[97, "97 °C"]]], ["D", [[108, "108 °C"]]], ["B", [[118, "118 °C"]]])), { faster: "Lowest is C (3 carbons, branched); highest is B (4 carbons, straight)." }),
        q("a59eff9b-922c-49cd-a8e3-45ff57a91cad", after(columns(["phenol", [[41, "41 °C"]]], ["p-cresol", [[35, "35 °C"]]], ["o-nitro", [[45, "45 °C"]]], ["p-nitro", [[114, "114 °C"]]])), { trap: "o-Nitrophenol has the same formula, but its H-bond is used up inside the molecule." }),
        q("0caeff7c-db3d-4c42-a004-fc7854d866df", after(sorted("Phenol has no extra group; p-cresol and the nitrophenols carry more.", ["most soluble", "phenol"], ["less soluble", "p-cresol", "o-nitrophenol", "p-nitrophenol"]))),
      ],
      exam: [
        ask("Who gives H⁺ more easily?", "Phenol or ethanol? Why?", "Phenol: the phenoxide ion spreads its charge over the ring.", undefined, after(rings("Phenoxide ion: the negative charge moves to the ortho and para carbons.", { name: "phenoxide ion", subs: [[0, "O⁻"], [1, "δ−", 1], [3, "δ−", 2], [5, "δ−", 1]] }))),
        idea("Acid strength", undefined, ["Stable anion means stronger acid.", "Order: p-nitrophenol > phenol > water > alcohol.", "−NO₂ and −Cl pull electrons: stronger. −CH₃ pushes: weaker.", "Alcohols: CH₃OH > 1° > 2° > 3°."], order("Acid strength, strongest first: p-nitrophenol, phenol, methanol, ethanol, tert-butyl alcohol.", "stronger acid on top", ["p-nitrophenol", "NO₂ pulls"], ["phenol", "ring spreads"], ["methanol", "smallest alkyl"], ["ethanol", "longer alkyl"], ["tert-butanol", "three alkyls"])),
        q("1d2f4ad1-0229-4bea-9ead-994e3769d68f", after(order("d, c, a, b.", "d > c > a > b", ["d: p-nitrophenol", "NO₂"], ["c: phenol", "ring"], ["a: ethanol", "1°"], ["b: t-butanol", "3°"])), { faster: "Only one option starts with d > c." }),
        q("ac65cf2e-4596-4d19-afd8-18d11524f8bb", after(order("iv, iii, i, ii.", "iv > iii > i > ii", ["iv: p-nitrophenol", "NO₂"], ["iii: phenol", "ring"], ["i: CH₃OH", "methanol"], ["ii: t-butanol", "3°"])), { trap: "(b) puts t-butanol above methanol. Three methyls push charge and make it weaker." }),
        challenge("0e7887b6-ffcc-4e65-8989-ce35313dcf18", after(order("III, I, II, IV.", "III > I > II > IV", ["III: p-nitro", "pulls hard"], ["I: p-chloro", "pulls"], ["II: p-cresol", "pushes"], ["IV: p-methoxy", "pushes more"])), { faster: "III (nitro) first and IV (methoxy) last: only one option does both." }),
      ],
      close: [
        wrong("Ortho or para?", "o-Nitrophenol and p-nitrophenol melt about the same.", "o- bonds inside itself and melts low (45 °C). p- bonds to neighbours and melts high (114 °C).", columns(["o-nitrophenol", [[45, "45 °C"]]], ["p-nitrophenol", [[114, "114 °C"]]])),
        recap("Alkane < ether < alcohol < acid.", "Branching lowers the boiling point.", "p-Nitrophenol: highest melting, and most acidic here.", "Electron pull raises acidity, push lowers it."),
        ...homework("f90a9557-11f8-4ed4-b552-42ba2aee97d2", "85ce39ca-b85f-4d26-bd4e-2cbc4746fc33", "9ce0f5bf-e9df-4a68-b1e3-a7f7e31e6075", "21213566-2c01-4647-acfe-32ff118b5fbf", "8ef731eb-94c8-4a9d-96a6-36ff2c9f1798", "57e6e03b-57d9-4a5a-bb71-e34ec92bc465"),
      ],
    },
    {
      title: "Making alcohols and their reactions",
      goal: "Choose the reagent that makes an alcohol, and say what an alcohol gives on reaction.",
      recall: [
        ask("Add water", "Propene $+ \\text{H}_2\\text{O}$ (acid): where does OH go?", "On C2: propan-2-ol (Markovnikov).", undefined, after(flow("Propene and water in acid give propan-2-ol.", ["propene", "H⁺, H₂O", "propan-2-ol"]))),
        ask("Degree", "What degree is the OH carbon in 2-methylpropan-2-ol?", "Tertiary.", undefined, after(chain("2-Methylpropan-2-ol.", ["CH₃", "C", "CH₃"], { mark: 1, branches: [[1, "OH"], [1, "CH₃", "down"]] }))),
      ],
      basic: [
        ask("Two routes", "But-1-ene gives butan-2-ol with acid water. How do you get butan-1-ol?", "Hydroboration then H₂O₂/OH⁻.", undefined, after(flow("Acid water gives butan-2-ol; hydroboration gives butan-1-ol.", ["but-1-ene", "H⁺, H₂O", "butan-2-ol"], ["but-1-ene", "B₂H₆, H₂O₂", "butan-1-ol"]))),
        idea("Grignard routes", undefined, ["Methanal + RMgX, then water: a 1° alcohol.", "Other aldehyde: a 2° alcohol.", "Ketone: a 3° alcohol.", "Any alcohol OH + RMgX gives the alkane R−H."], flow("Grignard reagent with methanal, aldehyde or ketone.", ["HCHO", "RMgX", "1° alcohol"], ["RCHO", "R′MgX", "2° alcohol"], ["R₂CO", "R′MgX", "3° alcohol"])),
        q("1288a043-4110-4c2f-bbbe-d0030d34b19c", after(flow("Hydroboration puts OH on the end carbon.", ["CH₃CH₂CH=CH₂", "B₂H₆, H₂O₂", "butan-1-ol"])), { trap: "Butan-2-ol is the acid hydration product. Hydroboration goes the other way." }),
        q("aebaae45-a2cc-4634-af2f-8d87ba396ec3", after(flow("Butanone with ethylmagnesium bromide gives 3-methylpentan-3-ol.", ["butanone", "C₂H₅MgBr", "3-methylpentan-3-ol"])), { faster: "A 3° alcohol needs a ketone. Take one ethyl off the product: 4 carbons are left." }),
        q("51b0edf6-f0fb-48c6-b7a9-1fae85b21b72", after(order("Lucas test: 3° turns cloudy at once, 2° in minutes, 1° not at room temperature.", "Lucas test: how fast cloudy?", ["3° alcohol", "at once"], ["2° alcohol", "minutes"], ["1° alcohol", "no change"]))),
      ],
      build: [
        ask("Which bond breaks?", "Alcohol + Na gives H₂. Alcohol + PCl₃ gives R−Cl. Which bond breaks in each?", "Na: O−H. PCl₃: C−O.", undefined, after(chain("R, O and H: sodium breaks O−H; PCl₃ breaks C−O.", ["R", "O", "H"], { name: "C−O: PCl₃, HX. O−H: Na, acids" }))),
        idea("Dehydration", undefined, ["Conc. H₂SO₄ and heat: water leaves, an alkene forms.", "3° leaves fastest, then 2°, then 1°.", "The carbocation may shift H or CH₃ to become 3°.", "Saytzeff: the more substituted alkene is major."], flow("Alcohol to carbocation to alkene.", ["alcohol", "H⁺", "carbocation"], ["carbocation", "H or CH₃ shift", "3° cation"], ["3° cation", "−H⁺", "alkene"])),
        q("105bd1b9-abe5-4122-a0d3-43eece3ff902", after(sorted("Esters keep the alcohol's oxygen; PCl₃ removes it.", ["O−H breaks", "acids", "anhydride", "acyl chloride"], ["C−O breaks", "PCl₃"])), { trap: "Esterification feels like “OH goes”, but the alcohol keeps its O in the ester." }),
        q("4e8dec50-9f48-4f26-a098-ee6a6ab1dde0", after(flow("2-Methylbutan-2-ol loses water to 2-methylbut-2-ene.", ["3° alcohol", "H₂SO₄, heat", "2-methylbut-2-ene"]))),
        q("1d604daf-f8d1-46d0-a018-3c7bc39b4523", after(chain("A methyl group shifts, then the double bond forms between C2 and C3.", ["CH₃", "C", "C", "CH₃"], { double: [1], branches: [[1, "CH₃"], [2, "CH₃", "down"]], name: "2,3-dimethylbut-2-ene" })), { trap: "3,3-Dimethylbut-1-ene comes from no shift. The 2° cation shifts a methyl first." }),
      ],
      exam: [
        ask("How far does it go?", "Ethanol with PCC, and with acidified K₂Cr₂O₇: what forms?", "PCC: ethanal. K₂Cr₂O₇: ethanoic acid.", undefined, after(flow("PCC stops at the aldehyde; dichromate goes to the acid.", ["ethanol", "PCC", "ethanal"], ["ethanol", "K₂Cr₂O₇, H⁺", "ethanoic acid"]))),
        idea("Oxidation by degree", undefined, ["1°: aldehyde (PCC), then acid (strong oxidant).", "2°: ketone.", "3°: hard to oxidise.", "Hot Cu, 573 K: 1° aldehyde, 2° ketone, 3° alkene."], flow("Vapours over hot copper.", ["1° alcohol", "Cu, 573 K", "aldehyde"], ["2° alcohol", "Cu, 573 K", "ketone"], ["3° alcohol", "Cu, 573 K", "alkene"])),
        q("e5b73fc0-790d-423b-bac5-9401d7a679ed", after(flow("PCC stops at RCHO.", ["RCH₂OH", "PCC", "RCHO"])), { faster: "PCC is the only mild, dry one in the list." }),
        q("33765484-bc9d-463e-8e89-8d8fc24d38e8", after(flow("Propan-1-ol with PCl₃ and with PCC.", ["propan-1-ol", "PCl₃", "C₃H₇Cl"], ["propan-1-ol", "PCC", "C₃H₆O"])), { faster: "An aldehyde from PCC means a 1° alcohol with 3 carbons." }),
        q("8ce4e015-c45b-4c2a-bac6-c66404bd7971", after(flow("A tertiary alcohol over copper loses water.", ["(CH₃)₃COH", "hot Cu", "2-methylpropene"])), { trap: "A tertiary alcohol has no H on the OH carbon, so it cannot give a ketone. It dehydrates." }),
        challenge("bcf43f61-d52e-4a0f-8ac3-8bd32143649b", after(flow("Dehydrate then hydrate: back to tert-butyl alcohol.", ["(CH₃)₃COH", "20% H₂SO₄", "2-methylpropene"], ["2-methylpropene", "H₂O, H⁺", "(CH₃)₃COH"])), { faster: "Dehydrate, then add water back by Markovnikov: a 3° alcohol returns to itself." }),
      ],
      close: [
        wrong("A 3° alcohol over copper", "2-Methylpropan-2-ol over hot copper gives a ketone.", "No H on the OH carbon, so it cannot be oxidised. It loses water: 2-methylpropene.", chain("The tertiary carbon carries no hydrogen.", ["CH₃", "C", "OH"], { mark: 1, branches: [[1, "CH₃"], [1, "CH₃", "down"]] })),
        recap("Hydroboration: OH on the less substituted carbon.", "Lucas: 3° > 2° > 1°.", "Dehydration: shift first, then the bigger alkene.", "PCC stops at the aldehyde."),
        ...homework("d7c0aa74-04f3-4402-af9c-524fc243a0fd", "434ba9c7-9583-44ed-8ed5-825838c280a5", "8b9bcbf3-57f9-4661-8897-bad6fccb362a", "e701dcb5-38a9-43d9-a02d-b3844200a67b", "822dcfc5-80e4-4a84-9203-97d949592a3b", "d0eb9f1b-615c-46fd-b05a-3bc21d8a3fe5"),
      ],
    },
    {
      title: "Making phenol and its reactions",
      goal: "Give the reagent and product for each named reaction of phenol.",
      recall: [
        ask("What is special?", "Where does an OH group on benzene send a new group?", "To the ortho and para positions.", undefined, after(benzene({ groups: { 1: "OH" }, positions: true, mark: [2, 4, 6], name: "ortho and para" }))),
        ask("Cumene", "Which hydrocarbon is cumene?", "Isopropylbenzene.", undefined, after(chain("Isopropylbenzene: a ring joined to a CH with two methyls.", ["C₆H₅", "CH", "CH₃"], { branches: [[1, "CH₃"]] }))),
      ],
      basic: [
        ask("From cumene", "Cumene is oxidised by air, then treated with dilute acid. Two products?", "Phenol and acetone.", undefined, after(flow("Cumene, then its hydroperoxide, then phenol and acetone.", ["cumene", "O₂", "hydroperoxide"], ["hydroperoxide", "dil. H⁺", "phenol + acetone"]))),
        idea("Two industrial routes", undefined, ["Cumene + O₂ (Co naphthenate), then dilute acid.", "Chlorobenzene + NaOH, 623 K, 150 atm, then H₃O⁺.", "Cumene with KMnO₄/KOH instead gives benzoic acid."], flow("Dow process and cumene process.", ["cumene", "O₂, then H⁺", "phenol"], ["C₆H₅Cl", "NaOH, 623 K", "phenol"])),
        q("dcf0bfc9-b1a6-4a98-ba9e-dc1cfc1d1e60", after(flow("Cumene to phenol and acetone.", ["cumene", "O₂, H⁺", "phenol + acetone"])), { trap: "Cumene hydroperoxide is only the halfway stage. The acid step breaks it." }),
        q("2d4f9825-d0c5-474f-a2fc-ff132b877a01", after(flow("Cumene with alkaline permanganate, then acid.", ["cumene", "KMnO₄, KOH", "benzoate salt"], ["benzoate salt", "H₃O⁺", "benzoic acid"])), { trap: "Phenol comes from cumene with air, not with KMnO₄." }),
        q("ac7409ee-fe9f-496c-bdc6-e01344973ffe", after(rings("2,4,6-Tribromophenol, a white solid.", { name: "white precipitate", subs: [[0, "OH"], [1, "Br"], [5, "Br"], [3, "Br"]] })), { faster: "Bromine water + phenol: the brown colour goes and a white solid appears." }),
      ],
      build: [
        ask("Water or CS₂?", "Br₂ in water gives three Br. In CS₂ at low temperature?", "Only one: o- and p-bromophenol.", undefined, after(flow("The solvent sets how many bromine atoms enter.", ["phenol", "Br₂ in water", "2,4,6-tribromo"], ["phenol", "Br₂ in CS₂", "o- and p-bromo"]))),
        idea("Nitration, and zinc dust", undefined, ["Dilute HNO₃, low temperature: o- and p-nitrophenol.", "Conc. HNO₃ + conc. H₂SO₄: picric acid.", "Picric acid is 2,4,6-trinitrophenol.", "Zinc dust and heat: phenol gives benzene."], rings("2,4,6-Trinitrophenol, picric acid.", { name: "picric acid", subs: [[0, "OH"], [1, "NO₂"], [5, "NO₂"], [3, "NO₂"]] })),
        q("3039e9d0-f7db-4f0e-a2e3-16e172452353", after(rings("o- and p-nitrophenol.", { name: "ortho", subs: [[0, "OH"], [1, "NO₂"]] }, { name: "para", subs: [[0, "OH"], [3, "NO₂"]] })), { trap: "Dilute acid cannot put three NO₂ groups. Trinitrophenol needs the mixed acid." }),
        q("871b03f6-c422-4eca-94aa-5572acd0c26c", after(flow("Concentrated nitric and sulphuric acid give picric acid.", ["phenol", "conc. HNO₃ + H₂SO₄", "picric acid"]))),
        q("713f031e-3793-462d-ac88-145ccecca72a", after(flow("In water all three positions are brominated.", ["phenol", "Br₂ water", "tribromophenol"])), { faster: "Three Br need water. The other three are low polarity solvents and give one Br." }),
      ],
      exam: [
        ask("Two named reactions", "Sodium phenoxide with CO₂; phenol with CHCl₃ and NaOH. Name each.", "Kolbe; Reimer-Tiemann.", undefined, after(flow("Kolbe gives salicylic acid; Reimer-Tiemann gives salicylaldehyde.", ["PhONa", "CO₂, H₃O⁺", "salicylic acid"], ["phenol", "CHCl₃, NaOH", "salicylaldehyde"]))),
        idea("Kolbe, Reimer-Tiemann, oxidation", undefined, ["Kolbe: sodium phenoxide + CO₂, 398 K, 6 atm, then H₃O⁺.", "Reimer-Tiemann: CHCl₃, aq. NaOH, then H₃O⁺: CHO at ortho.", "CrO₃ or Na₂Cr₂O₇/H₂SO₄: p-benzoquinone.", "Neutral FeCl₃: violet colour."], rings("Salicylic acid has COOH ortho to OH; salicylaldehyde has CHO ortho to OH.", { name: "salicylic acid", subs: [[0, "OH"], [1, "COOH"]] }, { name: "salicylaldehyde", subs: [[0, "OH"], [1, "CHO"]] })),
        q("38b1c733-f3b2-45e0-a4fa-e3a137215cb7", after(flow("Sodium phenoxide with carbon dioxide, then acid.", ["PhONa", "CO₂, 398 K, 6 atm", "salicylate"], ["salicylate", "H₃O⁺", "salicylic acid"])), { trap: "Salicylaldehyde needs CHCl₃ and NaOH. CO₂ gives the acid." }),
        q("07537668-fb6d-4bf9-9a87-03e807be5b85", after(flow("CHCl₃ with aqueous NaOH puts CHO ortho.", ["phenol", "CHCl₃, NaOH", "salicylaldehyde"])), { faster: "Chloroform with NaOH: Reimer-Tiemann. CO₂: Kolbe." }),
        q("7e5d7114-43eb-4948-84e6-8396cabe35d5"),
        challenge("a12a968d-0d4b-4852-873f-d58e4dc1efdf", after(sorted("NaOH, FeCl₃ and bromine water all point to phenol.", ["dissolves", "in NaOH"], ["colour", "neutral FeCl₃"], ["tribromo", "bromine water"]))),
      ],
      close: [
        wrong("Starting Kolbe from phenol", "Phenol + CO₂ under pressure gives salicylic acid.", "The starting substance is sodium phenoxide; H₃O⁺ then frees the acid.", flow("Phenol, then NaOH, then CO₂.", ["phenol", "NaOH", "PhONa"], ["PhONa", "CO₂, H₃O⁺", "salicylic acid"])),
        recap("Cumene gives phenol + acetone.", "Br₂ water: tribromophenol. Dil. HNO₃: o and p.", "Conc. nitrating mixture: picric acid.", "CHCl₃/NaOH: CHO. CO₂: COOH. Zn: benzene."),
        ...homework("2958b0e1-3ebc-4b76-80b4-d794ef9f61c9", "688aacea-b84f-478f-b20e-8c7bd7e4bfc5", "4f8d6041-5abb-45a3-804b-27df235ab85c", "bf27ad58-b7c9-407d-b494-9084d9022fd5", "c38b5652-2438-400d-8045-f401bfbd1a12", "e439324e-46a4-4498-85cc-b2317641ec60"),
      ],
    },
    {
      title: "Ethers: making and breaking",
      goal: "Choose the right Williamson pair and predict what HI, acid and substitution give.",
      recall: [
        ask("Name it", "$\\text{CH}_3\\text{-O-C}_2\\text{H}_5$: IUPAC name?", "Methoxyethane.", undefined, after(chain("Methoxyethane.", ["CH₃", "O", "CH₂", "CH₃"], { mark: 1 }))),
        ask("SN2", "Which halide reacts best by SN2: methyl, secondary or tertiary?", "Methyl. It is the least crowded.", undefined, after(order("Fastest SN2 first.", "SN2: easiest first", ["methyl", "open"], ["1°", "open"], ["2°", "crowded"], ["3°", "blocked"]))),
      ],
      basic: [
        ask("Make an ether", "Sodium ethoxide + ethyl chloride gives what?", "Diethyl ether and NaCl.", undefined, after(flow("Williamson synthesis.", ["C₂H₅ONa", "C₂H₅Cl", "C₂H₅−O−C₂H₅"]))),
        idea("Williamson synthesis", r`\text{R-ONa} + \text{R'X} \to \text{R-O-R'} + \text{NaX}`, ["SN2: the halide R′X should be methyl or 1°.", "A 3° halide gives an alkene instead.", "Aryl halides do not react.", "Both simple and mixed ethers can be made."], flow("A primary halide works; a tertiary halide eliminates; an aryl halide does not react.", ["1° halide", "RO⁻", "ether"], ["3° halide", "RO⁻", "alkene"], ["C₆H₅Cl", "RO⁻", "no reaction"])),
        q("4125ba1a-ae85-48a4-956d-ed75cc7e3f9f", after(flow("Aryl halide does not undergo SN2.", ["C₆H₅Cl", "RO⁻", "no reaction"])), { faster: "Spot the halogen joined to a benzene ring." }),
        q("93299543-c21a-425e-962d-7c6250b2bb39", after(flow("Methyl bromide is attacked by the bulky alkoxide.", ["(CH₃)₃CONa", "CH₃Br", "(CH₃)₃C−O−CH₃"])), { trap: "Elimination needs an H next door on the HALIDE. Methyl bromide has none." }),
        q("85cbad9d-a423-4156-ae08-b13a7ec8ac02", after(flow("An ether gains a proton in cold concentrated acid.", ["R−O−R", "cold H₂SO₄", "oxonium salt"]))),
      ],
      build: [
        ask("Which pair?", "For tert-butyl methyl ether, which part should be the halide?", "Methyl: CH₃Br with sodium tert-butoxide.", undefined, after(flow("The crowded part is the alkoxide, the small part the halide.", ["t-BuO⁻", "CH₃Br", "ether: yes"], ["CH₃O⁻", "t-BuBr", "alkene: no"]))),
        idea("Breaking with HI", undefined, ["Cold HI: the smaller alkyl becomes iodide. A 3° alkyl takes the iodine instead.", "Aryl alkyl ether: phenol + alkyl iodide, never aryl iodide.", "Excess hot HI on dialkyl ether: two iodides and water.", "Dilute H₂SO₄ and heat: back to alcohols (or phenol)."], flow("Anisole with HI gives phenol and methyl iodide.", ["C₆H₅−O−CH₃", "HI", "C₆H₅OH + CH₃I"], ["R−O−R", "2 HI, heat", "2 RI + H₂O"])),
        q("cf966f63-dc79-41fc-9aed-c2c0c7baac96", after(flow("Bulk on the alkoxide side.", ["t-BuONa", "CH₃Br", "t-BuOCH₃"])), { trap: "(a) swaps them. A tertiary bromide with an alkoxide gives alkene, not ether." }),
        q("84033488-6cec-4790-a9f2-19364e53e82f", after(chain("Di-tert-butyl ether would need a tertiary halide.", ["(CH₃)₃C", "O", "C(CH₃)₃"], { name: "both sides 3°" })), { faster: "Williamson needs one side to come from a methyl or 1° halide. Find the ether with none." }),
        q("763079c7-42fb-48d7-8438-2f6e0ae7b9a1", after(rings("Anisole: the ring keeps the oxygen.", { name: "anisole → phenol", subs: [[0, "OCH₃"]] })), { trap: "Iodobenzene is wrong: the ring to oxygen bond is stronger and does not break." }),
        q("c8fd88af-c64b-42ba-b995-f4c7c607b320", after(flow("Ethoxybenzene gives phenol and ethyl iodide.", ["C₆H₅OC₂H₅", "HI, heat", "C₆H₅OH + C₂H₅I"]))),
      ],
      exam: [
        ask("Where does it go?", "Anisole is nitrated. Which product is major?", "p-Nitroanisole. The ortho place is crowded.", undefined, after(benzene({ groups: { 1: "OCH₃" }, positions: true, mark: [2, 4, 6], name: "ortho and para" }))),
        idea("Anisole and air", undefined, ["OCH₃ gives its lone pair to the ring (+R).", "So it is ortho, para directing; para is major.", "The O to ring bond has part double bond character.", "Ethers left in air form peroxides."], rings("p-Nitroanisole and p-bromoanisole.", { name: "nitration", subs: [[0, "OCH₃"], [3, "NO₂"]] }, { name: "bromination", subs: [[0, "OCH₃"], [3, "Br"]] })),
        q("36fde0d9-8598-4146-ae3f-3c98bc1c64eb", after(flow("Excess hot HI breaks both bonds.", ["C₃H₇OC₃H₇", "2 HI, heat", "2 C₃H₇I + H₂O"])), { trap: "C₃H₇I and C₃H₇OH is the one mole answer. “Excess” HI converts the alcohol too." }),
        q("821375e5-d3ed-466e-95ba-7f07ace9c7f3", after(rings("p-Nitroanisole is the major product.", { name: "4-nitroanisole", subs: [[0, "OCH₃"], [3, "NO₂"]], numbers: true })), { faster: "OCH₃ stays, so drop the two nitrophenols. Then take para, not ortho." }),
        challenge("9060bd4e-f92f-47f6-af44-ea56af03b4e4", after(rings("The O to ring bond is shorter and stronger.", { name: "O−ring bond is short", subs: [[0, "OCH₃", 1]] })), { trap: "The false one says “weaker and longer”. Resonance makes that bond stronger and shorter." }),
      ],
      close: [
        wrong("Iodobenzene from anisole", "Anisole + HI gives iodobenzene and methanol.", "The O to ring bond does not break. It gives phenol and CH₃I.", flow("Only the alkyl to oxygen bond breaks.", ["anisole", "HI", "phenol + CH₃I"])),
        recap("Williamson: halide must be methyl or 1°.", "HI keeps oxygen on the ring side.", "Cold conc. H₂SO₄ gives an oxonium salt.", "Anisole: ortho and para, para major."),
        ...homework("79655919-ef5d-4425-9905-cc9e5f2ca665", "a2aa4110-4996-45fb-a3c6-f864f17c84c3", "ffc9b17f-db7c-478a-b7e1-f0fa8a2be7e7", "a7f68716-1876-4810-b388-5c70fa1ff20c", "f696fb2a-7bb5-405c-b489-e64955d1428c", "d5814e65-dd82-4548-840e-efc3d8a48d5e"),
      ],
    },
  ]
);
