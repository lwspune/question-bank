import { reactionBranch, reactionChain } from "../chemistryFigures";
import { box, figure, line, poly, words } from "../figures";
import { benzene, condensed as chain, hydrogenBonds, scheme, vsepr } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** Bars to one scale, one a row: [name, value, what is written after it]. The rows in `mark` are the ones that matter. */
const bars = (alt: string, rows: [string, number, string][], mark: number[] = []) => {
  const top = Math.max(...rows.map((row) => row[1]));
  return figure(
    alt,
    rows.length * 46 + 8,
    rows.flatMap(([name, value, says], i): Shape[] => {
      const y = 12 + i * 46;
      const wide = (value / top) * 230;
      return [
        words(196, y + 13, name, { side: "end", step: i + 1 }),
        box(208, y, wide, 28, { fill: mark.includes(i) ? 1 : 0, step: i + 1 }),
        words(218 + wide, y + 13, says, { side: "start", step: i + 1 }),
      ];
    }),
  );
};

/** One reaction a row: [what goes in, what is on the arrow, what comes out]. */
const roads = (alt: string, ...rows: [string, string, string][]) =>
  figure(
    alt,
    rows.length * 74 + 6,
    rows.flatMap(([from, via, to], i): Shape[] => {
      const y = 44 + i * 74;
      const s = i + 1;
      return [
        words(80, y, from, { bold: true, step: s }),
        line([166, y], [370, y], { ink: 0, step: s }),
        poly([[370, y], [356, y - 7], [356, y + 7]], { fill: 0, step: s }),
        words(266, y - 22, via, { step: s }),
        words(466, y, to, { bold: true, step: s }),
      ];
    }),
  );

/** The shared drawing, with plain hyphens in its description. */
const condensed = (...mols: Parameters<typeof chain>) => {
  const p = chain(...mols);
  return { ...p, alt: p.alt.replace(/[\u2013\u2014]/g, "-") };
};

const amine = (atoms: string[], more: { up?: Record<number, string>; down?: Record<number, string>; bonds?: number[]; mark?: number[]; numbers?: boolean | "reverse"; name?: string } = {}) => ({ atoms, ...more });

/** MHT-CET Amines. From /notes/mht-cet-chemistry and the past papers. */
export const CET_CHEMISTRY_AMINES = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Amines", slug: "cet-chemistry-amines" },
  [
    {
      title: "Class, name and boiling point",
      goal: "Say whether an amine is 1°, 2° or 3°, name it, and rank boiling points.",
      recall: [
        ask("Swap one H", r`$\text{NH}_3$ has three H atoms on N. Put $\text{CH}_3$ in place of one. What do you get?`, r`$\text{CH}_3\text{NH}_2$, methylamine. Two H stay on N.`, undefined, after(scheme("Ammonia becomes methylamine.", condensed(amine(["NH₃"])), "→", condensed(amine(["CH₃", "NH₂"], { mark: [1] }))))),
        ask("Who can hydrogen bond?", "For hydrogen bonds between its own molecules, where must the H sit?", "On a small, strongly pulling atom: F, O or N.", undefined, after(hydrogenBonds({ atom: "O", tails: ["H", "H", "H"], name: "water" }))),
      ],
      basic: [
        ask("Primary or tertiary?", r`$(\text{CH}_3)_3\text{C}{-}\text{NH}_2$. Is it 1°, 2° or 3°?`, "1°. Only one carbon group sits on N.", undefined, condensed(amine(["CH₃", "C", "NH₂"], { up: { 2: "CH₃" }, down: { 2: "CH₃" } }))),
        idea("Count the carbon groups on N", undefined, ["1°: one group, $\\text{RNH}_2$. 2°: two, $\\text{R}_2\\text{NH}$. 3°: three, $\\text{R}_3\\text{N}$.", "The carbon's own type does not matter.", "Simple: all groups same. Mixed: different.", "Aromatic: a benzene ring sits directly on N."], condensed(amine(["CH₃", "NH₂"], { name: "1°" }), amine(["CH₃", "NH", "CH₃"], { name: "2°" }), amine(["CH₃", "N", "CH₃"], { down: { 2: "CH₃" }, name: "3°" }))),
        q("23ea4080-8ccc-4da8-809b-75d6de3a2ecb", { faster: "Item a is N,N, so 3°: drop options B and C. Item c ends in plain amine, NH₂, so 1°: drop D." }),
        q("6caa7451-b84f-4280-a4fe-8daeef195fea", condensed(amine(["C₆H₅", "N", "C₆H₅"], { down: { 2: "C₆H₅" }, mark: [2] })), { trap: "Three groups make it 3°. All three are the same, so it is simple, not mixed." }),
      ],
      build: [
        ask("Chain and place", r`$\text{CH}_3\text{CH}_2\text{NH}_2$ as a systematic name?`, "Ethanamine: ethane, with e changed to amine.", undefined, after(condensed(amine(["CH₃", "CH₂", "NH₂"], { mark: [1, 2] })))),
        idea("Naming an amine", undefined, ["Longest chain on N gives alkanamine.", "Number from the end nearer to $\\text{NH}_2$.", "Other groups on N: write N-alkyl, in A to Z order.", "Benzene with $\\text{NH}_2$ is benzenamine (aniline)."], condensed(amine(["CH₃", "CH", "CH₃"], { down: { 2: "NH₂" }, numbers: true, name: "propan-2-amine" }))),
        q("e4c63aa2-db28-4b07-b41c-d684781d5409", after(condensed(amine(["CH₂", "CH", "CH₂", "NH₂"], { bonds: [2, 1, 1], name: "C1 is the carbon holding NH₂" }))), { trap: "Prop-1-en-2-amine is wrong. Allyl puts NH₂ on an end carbon, away from the double bond." }),
        q("a8c278ea-ae2f-4265-b20f-e344794b400b", after(condensed(amine(["CH₃", "CH", "CH₃"], { down: { 2: "N(CH₃)C₂H₅" }, mark: [1, 2, 3], numbers: true }))), { trap: "Ethyl is not the parent. Isopropyl has the longer chain, three carbons." }),
        q("02f25a8b-8e8c-4b2d-b7b5-9cba7b49233c", after(condensed(amine(["CH₃", "CH", "CH", "CH", "CH₃"], { bonds: [1, 1, 2, 1], down: { 2: "NH₂" }, numbers: true }))), { faster: "Five carbons in a row, so pent. NH₂ gets 2, so the double bond starts at 3." }),
      ],
      exam: [
        ask("No H on N", r`Can two molecules of $(\text{CH}_3)_3\text{N}$ hydrogen bond to each other?`, "No. There is no H on N.", undefined, after(vsepr({ shape: "pyramidal", centre: "N", outer: "CH₃", angle: false }))),
        idea("Boiling point and solubility", r`1^\circ > 2^\circ > 3^\circ \quad (\text{isomers})`, ["More N-H, more hydrogen bonds, higher boiling point.", "Straight chain boils higher than branched.", "Same mass: amine < alcohol < acid.", "Solubility in water: alcohol > amine > alkane."], hydrogenBonds({ atom: "N", tails: ["R", "R", "R"], name: "a 1° amine (one H of each shown)" })),
        q("51d41000-f3c7-46bb-b54d-1792f34e399b", after(bars("Boiling points of the four isomers in degrees Celsius.", [["n-butyl (1°)", 78, "78 °C"], ["diethyl (2°)", 56, "56 °C"], ["tert-butyl (1°)", 46, "46 °C"], ["EtNMe₂ (3°)", 37, "37 °C"]], [0])), { trap: "tert-Butylamine is 1° too, but its ball shape gives less contact." }),
        q("5669287b-0fa4-4315-b0b4-b3e2d491a2a5", after(bars("Boiling points of an amine, an alcohol and an acid of about the same molar mass.", [["butanamine", 78, "78 °C"], ["butanol", 118, "118 °C"], ["propanoic acid", 141, "141 °C"]], [0])), { trap: "Amine is the stronger base, but O-H makes the stronger hydrogen bond." }),
        challenge("20155717-3749-427f-971b-c5104356dd55", after(condensed(amine(["C₂H₅", "NH", "C₂H₅"]), amine(["CH₃", "NH", "CH₂", "CH₂", "CH₃"]), amine(["CH₃", "NH", "CH", "CH₃"], { down: { 3: "CH₃" } }))), { faster: "Split 4 carbons between the two groups: 2+2, or 1+3. Propyl comes in two shapes." }),
      ],
      close: [
        wrong("Grading by the carbon", r`$(\text{CH}_3)_3\text{C}{-}\text{NH}_2$ is 3° because that carbon is 3°.`, "It is 1°. For amines, count the groups on N.", condensed(amine(["(CH₃)₃C", "NH₂"], { mark: [2] }))),
        recap("1°, 2°, 3°: count carbon groups on N.", "Name: longest chain, then N-prefixes.", "More N-H, higher boiling: 1° > 2° > 3° (isomers).", "Alcohol beats amine in boiling and dissolving."),
        ...homework("d74470bd-95a3-4949-8a91-a9fe1a7a2b5a", "1596fc09-1f4d-40a4-beb2-8928ce7b411a", "7642298a-b2a5-4300-b039-fabab20ff637", "6b33f740-56ff-47b5-9f90-1d4c8a772def", "0ea7a693-e8dd-4ddc-bfd1-d56ae4708e40", "4e43e1e6-7cd4-48f7-9d99-a13555d6ead0"),
      ],
    },
    {
      title: "Making amines",
      goal: "Pick the right way to make an amine, and count its carbons.",
      recall: [
        ask("Count the carbons", r`How many carbon atoms are in $\text{CH}_3\text{CN}$?`, "2. The CN carbon counts.", undefined, after(condensed(amine(["CH₃", "C", "N"], { bonds: [1, 3], mark: [1, 2] })))),
      ],
      basic: [
        ask("How many H?", r`$\text{RC}{\equiv}\text{N} \to \text{RCH}_2\text{NH}_2$. How many H atoms are added?`, "4: two on C and two on N.", undefined, after(scheme("A nitrile takes four hydrogen atoms.", condensed(amine(["R", "C", "N"], { bonds: [1, 3] })), { over: "4[H]" }, condensed(amine(["R", "CH₂", "NH₂"]))))),
        idea("Three reductions, all give RNH₂", undefined, ["Nitrile: 4 H (Na + ethanol is Mendius).", "Amide: 4 H (LiAlH₄ in ether). No carbon lost.", "Nitro: 6 H (Sn + HCl).", "KCN on RX first: one carbon is ADDED."], roads("A nitrile, an amide and a nitro compound each reduce to an amine.", ["R-CN", "4[H]", "R-CH₂NH₂"], ["R-CONH₂", "LiAlH₄", "R-CH₂NH₂"], ["R-NO₂", "Sn/HCl, 6[H]", "R-NH₂"])),
        q("03cb6831-a6fa-4623-81f8-2d54f80ee65f", after(reactionChain("CH₃Br", ["KCN", "", "CH₃CN"], ["Na", "C₂H₅OH", "CH₃CH₂NH₂"])), { faster: "Na in ethanol turns CN into CH₂NH₂. Only one option is an amine." }),
        q("e7c4745b-e055-4b48-a3b7-28fe4f9306ae", after(roads("Mendius reduction keeps every carbon.", ["R-CN", "Na, ethanol", "R-CH₂NH₂"])), { faster: "Mendius is a reduction, so no CO₂ can leave." }),
        q("5a565c47-3ce0-478f-a44f-6a8121ebfeb5", after(roads("Nitroethane takes six hydrogen atoms.", ["C₂H₅NO₂", "+ 6[H]", "C₂H₅NH₂"])), { trap: "4 is the count for a nitrile. Nitro also has two O to remove as water." }),
      ],
      build: [
        ask("Which carbon leaves?", r`$\text{CH}_3\text{CONH}_2$ loses its C=O. How many carbons are left?`, "1.", undefined, after(condensed(amine(["CH₃", "C", "NH₂"], { up: { 2: "=O" }, mark: [2] })))),
        idea("Hofmann bromamide degradation", r`\text{RCONH}_2 + \text{Br}_2 + 4\text{KOH} \to \text{RNH}_2 + \text{K}_2\text{CO}_3 + 2\text{KBr} + 2\text{H}_2\text{O}`, ["Amide to 1° amine with ONE carbon less.", "The C=O leaves as carbonate.", "The molecule loses 28 in molar mass (CO)."], scheme("The C=O of the amide is removed.", condensed(amine(["R", "C", "NH₂"], { up: { 2: "=O" }, mark: [2] })), { over: "Br₂, KOH" }, condensed(amine(["R", "NH₂"])))),
        q("7bd036fb-a73b-4f87-8940-9fc4c3609946", after(reactionChain("CH₃CONH₂", ["Br₂", "KOH", "CH₃NH₂"])), { trap: "Ethylamine keeps both carbons. That is what LiAlH₄ would give." }),
        q("ad548edb-90f2-401e-91a3-99b25417a032", after(bars("Molar mass of acetamide and of methylamine.", [["CH₃CONH₂", 59, "59"], ["CH₃NH₂", 31, "31"]], [1])), { faster: "Take any amide: 59 − 31 = 28." }),
        q("4cba5f19-93eb-4d49-be98-2c9293c67aa2", after(roads("Two ways from an amide to an amine.", ["RCONH₂", "Br₂, KOH", "RNH₂"], ["RCONH₂", "LiAlH₄", "RCH₂NH₂"])), { trap: "Turning C=O into CH₂ is the job of LiAlH₄, not of Hofmann." }),
      ],
      exam: [
        ask("Back-side attack", "Which halide resists SN2: ethyl chloride or chlorobenzene?", "Chlorobenzene. The ring blocks the attack.", undefined, after(benzene({ groups: { 1: "Cl" } }))),
        idea("Gabriel phthalimide synthesis", undefined, ["Phthalimide + KOH gives its potassium salt.", "Salt + R-X gives N-alkylphthalimide.", "NaOH(aq) frees a pure 1° amine.", "No 2° or 3° amine, and no aniline."], reactionChain("phthalimide", ["KOH", "", "K salt"], ["R-X", "", "N-alkyl\nphthalimide"], ["NaOH", "(aq)", "R-NH₂"])),
        q("cc620f23-1273-4116-bcbb-4397c2762d47", after(benzene({ groups: { 1: "NH₂" }, name: "aniline" })), { faster: "Gabriel needs an alkyl halide. The only aryl amine in the list is the answer." }),
        q("1265b768-6a83-4f60-8f25-40f87246fd0c", after(reactionChain("N-alkyl\nphthalimide", ["NaOH", "(aq)", "R-NH₂ +\nNa phthalate"])), { trap: "In alkali the acid is there only as its salt, sodium phthalate." }),
        challenge("3a669d8b-831c-48eb-85b6-bc0da8d75482", after(reactionChain("C₂H₅OH", ["SOCl₂", "", "C₂H₅Cl"], ["Mg", "ether", "C₂H₅MgCl"], ["NH₃", "", "C₂H₆"])), { trap: "Ethylamine tempts. A Grignard reagent takes H from NH₃ and gives the alkane." }),
      ],
      close: [
        wrong("Forgetting the new carbon", r`$\text{CH}_3\text{Br}$, KCN, then reduce: methylamine.`, r`Ethylamine. KCN adds one carbon.`, reactionChain("CH₃Br", ["KCN", "", "CH₃CN"], ["4[H]", "", "C₂H₅NH₂"])),
        recap("KCN route: one carbon more.", "Hofmann bromamide: one carbon less.", "H needed: nitrile 4, amide 4, nitro 6.", "Gabriel: only 1° alkyl amines."),
        ...homework("854e24ea-465e-4697-a2b5-f107ae2daf44", "92acfab1-e9ac-4494-adb6-326c9c8c675c", "128c0298-e586-4113-ba3d-9e03c181805e", "c00a595e-6958-44ef-8f7e-849a89ca48ef", "8c35b7f6-a863-4ae8-830f-89ab6be4bcd5", "d7b2b9d6-b6d0-4ae6-9a4c-2af51fb026e1"),
      ],
    },
    {
      title: "Basic strength, alkylation, elimination",
      goal: "Rank amines as bases, and follow the N lone pair to a quaternary salt and back.",
      recall: [
        ask("Small or big pKb?", r`A strong base has a large $K_b$. Is its $\text{p}K_b$ large or small?`, r`Small. $\text{p}K_b = -\log K_b$.`, undefined, after(bars("pKb of ammonia and aniline: the weaker base has the longer bar.", [["NH₃", 4.75, "pKb 4.75"], ["aniline", 9.38, "pKb 9.38"]], [1]))),
        ask("Why a base?", r`What on N lets $\text{NH}_3$ accept $\text{H}^+$?`, "Its lone pair.", undefined, after(vsepr({ shape: "pyramidal", centre: "N", outer: "H", name: "NH₃" }))),
      ],
      basic: [
        ask("Push or not", r`$\text{NH}_3$ or $\text{CH}_3\text{NH}_2$: which N is richer in electrons?`, r`$\text{CH}_3\text{NH}_2$. The methyl group pushes electrons to N.`, undefined, condensed(amine(["NH₃"]), amine(["CH₃", "NH₂"]))),
        idea("Alkyl pushes, ring pulls", undefined, ["+I of alkyl: lone pair easier to give.", "Benzene ring shares the lone pair: weak base.", "Pulling groups (F, Cl, NO₂) weaken the base.", "Nearer to N, stronger the effect."], scheme("An alkyl amine and aniline side by side.", condensed(amine(["CH₃", "NH₂"], { name: "alkyl pushes" })), benzene({ groups: { 1: "NH₂" }, name: "ring pulls" }))),
        q("0af4b498-2565-46f3-b954-f92c1777b2cf", after(bars("pKb values of the four compounds.", [["(CH₃)₂NH", 3.27, "pKb 3.27"], ["CH₃NH₂", 3.38, "pKb 3.38"], ["(CH₃)₃N", 4.22, "pKb 4.22"], ["C₆H₅NH₂", 9.38, "pKb 9.38"]], [3])), { faster: "One aromatic amine among alkyl ones: it is the weakest, so its pKb is highest." }),
        q("24e7dd08-1888-41c9-be6c-fca203925849", after(bars("Push on N rises with the number of alkyl groups.", [["NH₃", 0.3, "no R"], ["RNH₂", 1, "1 R"], ["R₂NH", 2, "2 R"], ["R₃N", 3, "3 R"]])), { trap: "In water the order changes. “Expected” here means count the +I push only." }),
        q("bf9dbe61-5762-4d96-a9b1-dd6b521d4fd6", after(condensed(amine(["CF₃", "CH₂", "NH₂"], { mark: [1], name: "F pulls, and is close" }))), { faster: "F pulls harder than Cl. With only one CH₂ in between, that pull is nearer to N." }),
      ],
      build: [
        ask("More is better?", r`Gas phase: $3^\circ$ is the strongest. Will water keep that order?`, "No. Water also has to hold the ion that forms.", undefined, after(bars("H atoms on the ion that water can hold.", [["RNH₃⁺", 3, "3 H"], ["R₂NH₂⁺", 2, "2 H"], ["R₃NH⁺", 1, "1 H"]]))),
        idea("The order in water", r`\text{methyl: } 2^\circ > 1^\circ > 3^\circ > \text{NH}_3`, ["Push favours 3°. Water holding favours 1°.", "2° gets both: strongest.", "Ethyl groups: 2° > 3° > 1° > NH₃.", "All are far stronger than aniline."], bars("Order of methylamines in water, drawn as strength.", [["(CH₃)₂NH", 4, "first"], ["CH₃NH₂", 3, "second"], ["(CH₃)₃N", 2, "third"], ["NH₃", 1, "last"]], [0])),
        q("00b57328-210b-491b-8f4a-b50887ae9cc8", after(bars("pKb values: a smaller value is a stronger base.", [["NH₃", 4.75, "pKb 4.75"], ["(CH₃)₃N", 4.22, "pKb 4.22"], ["CH₃NH₂", 3.38, "pKb 3.38"], ["(CH₃)₂NH", 3.27, "pKb 3.27"]], [3])), { faster: "Increasing order ends with (CH₃)₂NH. Only one option ends so." }),
        q("725c54c2-32cd-4fc5-94e2-2ea6f690d0ff", after(bars("pKb values of the four bases.", [["(CH₃)₂NH", 3.27, "pKb 3.27"], ["CH₃NH₂", 3.38, "pKb 3.38"], ["NH₃", 4.75, "pKb 4.75"], ["C₆H₅NH₂", 9.38, "pKb 9.38"]], [0])), { faster: "Decreasing order must end in aniline and start with (CH₃)₂NH." }),
      ],
      exam: [
        ask("What N still has", r`In $\text{CH}_3\text{NH}_2$, how many H atoms and how many lone pairs are on N?`, "Two H atoms and one lone pair.", undefined, condensed(amine(["CH₃", "NH₂"]))),
        idea("To the salt, then Hofmann elimination", r`\text{R}_4\text{N}^+\text{OH}^- \xrightarrow{\Delta} \text{alkene} + \text{R}_3\text{N} + \text{H}_2\text{O}`, ["Excess R-X climbs 1° to 2° to 3° to salt.", "Moist Ag₂O changes the halide to hydroxide.", "Heat: the LEAST substituted alkene leaves.", "So ethyl leaves as ethene before propyl."], reactionChain("RNH₂", ["RX", "", "R₂NH"], ["RX", "", "R₃N"], ["RX", "", "R₄N⁺X⁻"])),
        q("dd278a83-56c3-4979-b17d-57c0cd1c9c31", after(reactionChain("CH₃NH₂", ["CH₃I", "", "(CH₃)₂NH"], ["CH₃I", "", "(CH₃)₃N"], ["CH₃I", "", "(CH₃)₄N⁺I⁻"])), { trap: "Four counts the methyl that was already there." }),
        q("64a819f5-5521-4cb3-8f7c-a04fed916155", after(reactionChain("Et₃N⁺-Pr OH⁻", ["heat", "", "CH₂=CH₂ +\nEt₂N-Pr"])), { trap: "Ethyl leaves, but as ethene, not ethane. Elimination gives an alkene." }),
        challenge("4ed798a5-d357-47b4-a86d-90fefb67ecfd", after(bars("Each ion loses only one ethyl group.", [["salt", 1, "n mol"], ["ethene", 1, "n mol"]], [1])), { trap: "Three ethyl groups do not give 3n. One N loses one alkene." }),
      ],
      close: [
        wrong("Reading pKb backwards", r`Highest $\text{p}K_b$ means strongest base.`, r`It means weakest base. Strong base, small $\text{p}K_b$.`, bars("A longer pKb bar is a weaker base.", [["strongest", 3, "small pKb"], ["weakest", 9, "big pKb"]], [1])),
        recap("Water, methyl: 2° > 1° > 3° > NH₃.", "Aniline is far weaker: ring shares the pair.", "Small pKb, strong base.", "Hofmann elimination: least substituted alkene leaves."),
        ...homework("551c6a6b-363a-4ccd-be7b-11f14cbc5267", "5ab7dceb-b982-41b2-a6fb-76e75055a35d", "8aeab08a-a37c-4fde-a80f-5fd755ce61ed", "3cd18d97-5ca0-428e-8e77-e82b2a5fef72", "89eb0dd4-4173-4392-a09a-ab72dfd57e9d", "e9bbd9d6-a5ce-433e-95e4-25f2ead90fbc"),
      ],
    },
    {
      title: "Tests and diazonium salts",
      goal: "Tell the three classes apart, and turn aniline into other compounds.",
      recall: [
        ask("H left on N", r`How many H on N in $(\text{C}_2\text{H}_5)_2\text{NH}$, and in $(\text{C}_2\text{H}_5)_3\text{N}$?`, "One, and none.", undefined, condensed(amine(["C₂H₅", "NH", "C₂H₅"]), amine(["C₂H₅", "N", "C₂H₅"], { down: { 2: "C₂H₅" } }))),
        ask("Aromatic amine", "Draw aniline. Which group is on the ring?", r`$-\text{NH}_2$, directly on the ring.`, undefined, after(benzene({ groups: { 1: "NH₂" }, name: "aniline" }))),
      ],
      basic: [
        ask("Acetyl chloride", r`Acylation swaps an H on N for $\text{CH}_3\text{CO}$. Can $(\text{C}_2\text{H}_5)_3\text{N}$ do it?`, "No. It has no H on N.", undefined, vsepr({ shape: "pyramidal", centre: "N", outer: "C₂H₅", angle: false })),
        idea("Three tests", undefined, ["Carbylamine, $\\text{CHCl}_3$ + alc. KOH: only 1° gives a foul smell.", "Acylation: 1° and 2° react, 3° does not.", "Hinsberg, $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$: 1° product dissolves in alkali.", "2° product does not dissolve; 3° does not react."], roads("The carbylamine reaction turns a primary amine into an isocyanide.", ["R-NH₂", "CHCl₃, KOH", "R-NC"])),
        q("3f9caecf-d508-4679-a7c2-e2c1f417a259", after(reactionChain("C₂H₅NH₂", ["CHCl₃", "KOH, heat", "C₂H₅NC"])), { faster: "It needs two H on N. Only one option has an NH₂ group." }),
        q("c2571ba5-6388-4402-a37a-0a161925b445", after(benzene({ groups: { 1: "N(CH₃)₂" }, name: "no H on N" })), { trap: "Aniline has a ring, but it is still 1° and does give the smell." }),
        q("96a60115-942e-4866-bdf3-4518a978d0c9", after(roads("Hinsberg's reagent with each class.", ["1°", "C₆H₅SO₂Cl", "dissolves"], ["2°", "C₆H₅SO₂Cl", "solid stays"], ["3°", "C₆H₅SO₂Cl", "no change"]))),
      ],
      build: [
        ask("Cold nitrous acid", r`Aniline + $\text{NaNO}_2$ + HCl at 273 K gives which salt?`, r`Benzenediazonium chloride, $\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^-$. An alkyl amine gives an alcohol and $\text{N}_2$ instead.`, undefined, after(scheme("Aniline is turned into the diazonium salt.", benzene({ groups: { 1: "NH₂" } }), { over: "NaNO₂, HCl", under: "273 K" }, benzene({ groups: { 1: "N₂⁺Cl⁻" } })))),
        idea("Replace the N₂⁺ group", undefined, ["Sandmeyer: CuCl, CuBr or CuCN. Gattermann: Cu powder + HX.", "KI gives Ar-I. HBF₄ then heat gives Ar-F.", "Warm water gives phenol.", "$\\text{C}_2\\text{H}_5\\text{OH}$ or $\\text{H}_3\\text{PO}_2$ gives Ar-H."], reactionBranch("ArN₂⁺Cl⁻", ["CuCl", "", "Ar-Cl"], ["KI", "", "Ar-I"], ["HBF₄", "heat", "Ar-F"], ["H₂O", "warm", "Ar-OH"])),
        q("d9fed875-6ef1-4bf9-b6fd-1efc3b310267", after(reactionChain("aniline", ["NaNO₂, HCl", "273 K", "C₆H₅N₂⁺Cl⁻"], ["H₂O", "heat", "phenol"])), { trap: "The diazonium salt is A. The question asks for B." }),
        q("1ada5342-41f1-4aec-9114-870af6212a8f", after(reactionChain("ArN₂⁺Cl⁻", ["HBF₄", "", "ArN₂⁺BF₄⁻"], ["heat", "", "Ar-F"]))),
        q("54e5bffa-f811-4d6b-bc04-324cf47d3c6d", after(scheme("Ethanol replaces the diazonium group by H.", benzene({ groups: { 1: "N₂⁺Cl⁻" } }), { over: "C₂H₅OH" }, benzene({ groups: {} }))), { faster: "CH₃CHO is formed, so ethanol was oxidised and the ring got H." }),
      ],
      exam: [
        ask("Keep the nitrogen", r`Most reactions of $\text{ArN}_2^+$ lose $\text{N}_2$. What if both N stay?`, "Two rings joined by -N=N-: an azo dye.", undefined, after(condensed(amine(["Ar", "N", "N", "Ar′"], { bonds: [1, 2, 1], mark: [2, 3] })))),
        idea("Azo coupling", undefined, ["Diazonium salt + phenol, mild alkali, 273 to 278 K.", "Product: p-hydroxyazobenzene, orange.", "With aniline, mild acid: a yellow dye.", "Only 1° aromatic amines give this dye test."], scheme("Benzenediazonium chloride couples with phenol at the para position.", benzene({ groups: { 1: "N₂⁺Cl⁻" } }), "+", benzene({ groups: { 1: "OH" } }), { over: "OH⁻" }, condensed(amine(["C₆H₅", "N", "N", "C₆H₄OH"], { bonds: [1, 2, 1] })))),
        q("9bc0aff0-bfb6-4600-bbb0-6028a35a21f9", { trap: "Strong acid keeps phenol as phenol, too weak to attack." }),
        challenge("dc0156cd-1ea8-4d4e-b925-f247f25076f3", after(reactionChain("aniline", ["NaNO₂, HCl", "", "C₆H₅N₂⁺"], ["CuCN", "", "C₆H₅CN"], ["H₂", "Ni", "C₆H₅CH₂NH₂"], ["HNO₂", "", "C₆H₅CH₂OH"])), { trap: "Benzylamine is only compound C. Its NH₂ is on CH₂, so HNO₂ makes an alcohol." }),
      ],
      close: [
        wrong("Carbylamine for 2°", "A 2° amine also gives the foul smell.", "Only 1° amines do. It needs two H on N.", roads("Only a primary amine has the two H atoms needed.", ["R-NH₂", "CHCl₃, KOH", "R-NC"], ["R₂NH", "CHCl₃, KOH", "no smell"])),
        recap("Carbylamine: 1° only. Acylation: 1° and 2°.", "Hinsberg reagent: benzenesulphonyl chloride.", "Aniline, cold HNO₂: diazonium salt.", "Cu salt: Sandmeyer. Cu powder: Gattermann."),
        ...homework("6dbe413b-7bd2-4b79-9718-d9a5fc93c134", "71dd14d7-fce0-4745-b982-f4fcd574eb5b", "bd35f218-be61-427e-8c69-dbebb77e9300", "4af2259e-064f-4ad4-a830-da5a4698130b", "7320a0d8-1b9d-4b5c-920e-813081d4fa4d", "ceb9a6e6-e3b5-4037-b60f-04689cba76a2"),
      ],
    },
  ]
);
