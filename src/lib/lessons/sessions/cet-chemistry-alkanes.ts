import { reactionBranch, reactionChain } from "../chemistryFigures";
import { columns } from "../figures";
import { condensed, scheme, zigzag } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Condensed structures, with plain hyphens in the picture's description. */
const chains = (...mols: Parameters<typeof condensed>) => {
  const picture = condensed(...mols);
  return { ...picture, alt: picture.alt.replace(/\u2013/g, "-") };
};

const propane = { atoms: ["CH₃", "CH₂", "CH₃"] };
const ethane = { atoms: ["CH₃", "CH₃"] };
const butane = { atoms: ["CH₃", "CH₂", "CH₂", "CH₃"] };
const isobutane = { atoms: ["CH₃", "CH", "CH₃"], down: { 2: "CH₃" } };
const pentane = { carbons: 5 };
const methylbutane = { carbons: 4, subs: { 2: "CH₃" } };
const dimethylpropane = { carbons: 3, subs: { 2: ["CH₃", "CH₃"] } };
/** Boiling points in °C, as columns on one scale. */
const boiling = (...list: [string, number][]) => columns(...list.map(([name, t]): [string, [number, string][]] => [name, [[t, `${t} °C`]]]));

/** MHT-CET Chemistry, Alkanes. From the past questions and the chapter notes. */
export const CET_CHEMISTRY_ALKANES = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Alkanes", slug: "cet-chemistry-alkanes" },
  [
    {
      title: "Names, isomers and halogens",
      goal: "Name and count alkanes, compare boiling points, and pick the bromination product.",
      recall: [
        ask("Only single bonds", "Carbon forms 4 bonds. How many H atoms are on each carbon of ethane?", r`3 on each. Ethane is $\text{C}_2\text{H}_6$.`, undefined, after(chains({ ...ethane, name: "ethane" }))),
        ask("Add one carbon", r`Methane is $\text{CH}_4$, ethane is $\text{C}_2\text{H}_6$. What comes next?`, r`Propane, $\text{C}_3\text{H}_8$. It has one more $\text{CH}_2$.`, undefined, after(chains({ ...propane, name: "propane" }))),
      ],
      basic: [
        ask("Find the mass", r`What is the molar mass of butane, $\text{C}_4\text{H}_{10}$?`, "4 × 12 + 10 × 1 = 58 g/mol.", undefined, after(chains({ ...butane, name: "butane, 58" }))),
        idea("One family, one step", r`\mathrm{C_nH_{2n+2}}, \qquad M = 14n + 2`, ["Next member: one more CH₂, so 14 g/mol more.", "This step of 14 holds in every homologous series.", "Count members from the first one: methane, ethane, propane."], columns(["methane", [[16, "16"]]], ["ethane", [[30, "30"]]], ["propane", [[44, "44"]]], ["butane", [[58, "58"]]])),
        q("cfeaa87c-ebe5-4fe2-bf16-f7c4145df254", after(columns(["1st", [[16, "16"]]], ["2nd", [[30, "30"]]], ["3rd", [[44, "44"]]])), { trap: "58 is butane, the fourth. 46 is ethanol, not an alkane.", faster: "First member 16, then add 14 twice." }),
        idea("Isomers", undefined, ["Same formula, different chain.", r`$\text{C}_4\text{H}_{10}$ has 2, $\text{C}_5\text{H}_{12}$ has 3, $\text{C}_6\text{H}_{14}$ has 5.`, r`$\text{C}_1$ to $\text{C}_3$ have only one each.`, "Start with the straight chain, then shorten it and branch."], zigzag({ ...pentane, name: "pentane" }, { ...methylbutane, name: "2-methylbutane" }, { ...dimethylpropane, name: "2,2-dimethylpropane" })),
        q("ec04572e-d2f1-449b-b873-c05ce73e851f", after(zigzag({ carbons: 6 }, { carbons: 5, subs: { 2: "CH₃" } }, { carbons: 5, subs: { 3: "CH₃" } }, { carbons: 4, subs: { 2: "CH₃", 3: "CH₃" } }, { carbons: 4, subs: { 2: ["CH₃", "CH₃"] } })), { faster: "Learn 2, 3, 5 for 4, 5 and 6 carbons." }),
        q("b4cb8a88-45b5-4198-96f9-8921806c50a8", { trap: "5n takes the number of isomers as the number of carbons. Five isomers means hexane." }),
      ],
      build: [
        idea("Four kinds of carbon", undefined, ["1° is joined to one carbon, 2° to two.", "3° is joined to three carbons, 4° to four.", "Count the carbon neighbours, never the hydrogens."], chains({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "CH₃" }, numbers: true, name: "2-methylbutane" })),
        q("885cc58e-fe83-4758-9d0d-869cc0b97580", after(chains({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "CH₃" }, mark: [3], name: "isopentane: one 2° carbon" })), { trap: "Carbon 2 has three carbon neighbours, so it is 3°, not 2°.", faster: "Only a CH₂ between two carbons counts here." }),
        idea("Boiling points", undefined, ["Longer chain: more surface, higher boiling point.", "Same formula: more branching, lower boiling point.", "Size decides use: alkanes with over 35 carbons surface roads."], boiling(["n-pentane", 36], ["isopentane", 28], ["neopentane", 10])),
        q("93cdf258-28b7-4f1e-80d5-ad2d4c3ed9fb", after(boiling(["n-hex", 69], ["2-Me", 60], ["3-Me", 63], ["2,2-Me", 50])), { faster: "Same formula in all four: the one with no branch wins." }),
      ],
      exam: [
        idea("Halogens and radicals", r`\text{Reactivity: } \mathrm{F_2 > Cl_2 > Br_2 > I_2}`, ["Light splits the halogen into two radicals.", "A radical takes H, then the carbon radical takes a halogen.", "Radical stability: 3° > 2° > 1° > methyl.", "Bromine is choosy: it takes the H that leaves the most stable radical."], reactionChain("Br₂", ["light", "", "2 Br•"], ["R-H", "", "R•\n+ HBr"], ["Br₂", "", "R-Br\n+ Br•"])),
        q("194bdba5-ce96-4357-bc4f-7061faaef489", after(reactionChain("Cl•", ["CH₄", "", "CH₃•\n+ HCl"], ["Cl₂", "", "CH₃Cl\n+ Cl•"])), { trap: "Two radicals joining ends the chain. Propagation uses one radical and gives one." }),
        q("a7ed044f-b828-4175-b26c-745cf87bb71d", after(reactionChain("(CH₃)₃CH", ["Br₂", "light", "(CH₃)₃CBr"])), { trap: "Nine H atoms are 1° and only one is 3°. Bromine still takes the 3° one.", faster: "Bromine: go to the C with the fewest H, but at least one." }),
        q("68558951-4f0d-4d1d-b7d5-ec5afbb938cf", after(reactionBranch("propane\n+ Br₂, light", ["2° H", "major", "2-bromopropane"], ["1° H", "minor", "1-bromopropane"])), { trap: "Six H atoms give 1-bromopropane, but the 2° radical is more stable." }),
      ],
      close: [
        wrong("Counting the hydrogens", "Isobutane has 9 primary H, so the 1-bromo compound is major.", "Rank the radicals first. The 3° radical wins: 2-bromo-2-methylpropane.", chains({ ...isobutane, mark: [2], name: "one 3° H" })),
        recap("Mass = 14n + 2, each CH₂ adds 14.", "Isomers: 2, 3, 5 for C₄, C₅, C₆.", "Branching lowers the boiling point.", "Bromine picks the 3°, then the 2° carbon."),
        ...homework("9070014e-50e1-4803-a85b-865e9f0b0d2e", "b3566767-437c-4e89-9fde-f8066163d0f4", "e427c50f-da5b-4a1a-b4fc-84734f764a00", "c54b2f5c-17cc-4525-9de8-1117a36dbc2b", "2b1da072-cc4f-4f2b-9175-e147947a975a", "fe39a114-50dc-4099-a233-603cc9026920"),
      ],
    },
    {
      title: "Making alkanes",
      goal: "Predict the alkane from a Grignard reagent, a Wurtz reaction or soda lime.",
      recall: [
        ask("Name it", r`Name $(\text{CH}_3)_2\text{CH}-\text{CH}(\text{CH}_3)_2$.`, "2,3-dimethylbutane.", undefined, after(chains({ atoms: ["CH₃", "CH", "CH", "CH₃"], down: { 2: "CH₃", 3: "CH₃" }, numbers: true, name: "2,3-dimethylbutane" }))),
      ],
      basic: [
        ask("Water meets it", r`In $\text{CH}_3\text{MgI}$ the carbon is rich in electrons. What does it take from water?`, r`An $\text{H}^+$. It leaves as $\text{CH}_4$.`, undefined, after(reactionChain("CH₃MgI", ["H₂O", "", "CH₄ + Mg(OH)I"]))),
        idea("Grignard plus active H", r`\mathrm{R{-}MgX + H{-}Z \rightarrow R{-}H + Mg(Z)X}`, ["Made from RX and Mg in dry ether.", "H-Z may be water, an alcohol or ammonia.", "With an alkyl group R, the product is the alkane R-H.", "1 mol R-MgX needs 1 mol H-Z."], reactionBranch("R-MgX", ["H₂O", "", "R-H"], ["R′OH", "", "R-H"], ["NH₃", "", "R-H"])),
        q("35eb5202-5846-49ce-90f9-d1a1bd6511c9", after(reactionChain("CH₃MgI", ["1 H₂O", "", "1 CH₄"])), { faster: "One Mg takes one OH, so the ratio is 1 : 1." }),
        q("fe928045-426b-4848-9e65-17b7f153c650", after(reactionChain("C₂H₅Br", ["Mg", "dry ether", "C₂H₅MgBr"], ["CH₃OH", "", "C₂H₆"])), { trap: "The ether and alcohol options join oxygen to ethyl. Methanol only gives its H." }),
        q("20878929-62f2-4262-87c1-6ed0f2c2e859", after(reactionChain("C₂H₅OH", ["SOCl₂", "", "C₂H₅Cl"], ["Mg", "ether", "C₂H₅MgCl"], ["NH₃", "", "C₂H₆"])), { trap: "Ethyl amine looks right because NH₃ is used. It only gives a proton." }),
      ],
      build: [
        idea("Wurtz reaction", r`\mathrm{2R{-}X + 2Na \xrightarrow{\text{dry ether}} R{-}R + 2NaX}`, ["Two halide molecules give one alkane.", "The alkyl group joins to itself at the C that held X.", "2 mol halide give 1 mol alkane.", "A 3° halide hardly couples. It mainly loses HX."], scheme("Two methyl bromide molecules with sodium give ethane.", chains({ atoms: ["CH₃", "Br"] }), "+", chains({ atoms: ["Br", "CH₃"] }), { over: "2 Na" }, chains(ethane))),
        q("40b2b50b-ccdb-4b8a-a2b3-d990e6e86514", after(scheme("Two moles of methyl bromide give one mole of ethane, 30 g per mole.", chains({ atoms: ["CH₃", "Br"], name: "2 mol" }), { over: "Na", under: "ether" }, chains({ ...ethane, name: "1 mol, M = 30" }))), { trap: "15 is the mass of one methyl group. Two groups join." }),
        q("8455ce30-d795-4a19-b862-7793a76d0836", after(zigzag({ carbons: 4, subs: { 2: "CH₃", 3: "CH₃" }, mark: [2, 3], name: "the new bond is orange" })), { faster: "Draw the halide twice and join the two C atoms that held Br." }),
        q("9f80d2f9-e4dc-4926-bb0f-c19662256e41", after(zigzag({ carbons: 6, subs: { 2: ["CH₃", "CH₃"], 5: ["CH₃", "CH₃"] }, mark: [3, 4] })), { faster: "Cut the product in the middle. Each half is neopentyl." }),
      ],
      exam: [
        idea("Mixed halides", r`\mathrm{RX + R'X \rightarrow R{-}R,\; R{-}R',\; R'{-}R'}`, ["Each halide couples with itself and with the other.", "So three alkanes form, not one.", "Add the carbon counts to find which are possible."], reactionBranch("C₂H₅X\n+ C₃H₇X", ["C₂ + C₂", "", "butane"], ["C₂ + C₃", "", "pentane"], ["C₃ + C₃", "", "hexane"])),
        q("35e9d7ab-fbd1-43cf-bc19-fa6869cff54c", after(columns(["2+2", [[4, "C₄"]]], ["2+3", [[5, "C₅"]]], ["3+3", [[6, "C₆"]]])), { trap: "Butane and hexane do form: each halide also couples with itself.", faster: "The smallest possible is C₄, so propane cannot form." }),
        q("d44ea9f8-2a67-44d2-b1d7-9984ae90b5de", after(reactionBranch("CH₃Br\n+ C₂H₅Br", ["1 + 1", "", "ethane"], ["1 + 2", "", "propane"], ["2 + 2", "", "n-butane"])), { trap: "2-Methylpropane has 4 carbons too, but coupling gives the straight chain here." }),
        idea("Two more routes", r`\mathrm{RCOONa + NaOH \xrightarrow{\text{soda lime},\,\Delta} R{-}H + Na_2CO_3}`, ["Decarboxylation: the chain loses one carbon.", r`$\text{CO} + 3\text{H}_2$ over Ni gives $\text{CH}_4$ and water.`], reactionChain("R-COONa", ["soda lime", "heat", "R-H"])),
        q("7692fb49-a012-4954-a1a3-92fe5012adaa", after(reactionChain("C₂H₅COONa", ["soda lime", "heat", "C₂H₆"])), { trap: "Propane keeps the carbon that leaves as carbonate.", faster: "Count the carbons of the salt and take away 1." }),
        challenge("0d566f89-b1af-469f-ac82-796f3473841b", after(chains({ atoms: ["CH₃", "C", "Cl"], up: { 2: "CH₃" }, down: { 2: "CH₃" }, name: "3° halide" })), { faster: "Look for the halogen on a carbon with three carbon neighbours." }),
      ],
      close: [
        wrong("Keeping every carbon", "Sodium propanoate with soda lime gives propane.", "One carbon leaves in sodium carbonate, so it gives ethane.", reactionChain("CH₃CH₂COONa", ["NaOH, CaO", "heat", "CH₃CH₃"])),
        recap("Grignard + any active H gives R-H.", "Wurtz: the two alkyl groups join.", "Mixed halides give three alkanes.", "Soda lime removes one carbon."),
        ...homework("16401e9b-62b8-42ed-856c-342a809f705a", "c1c9de60-cf3e-46a9-93c9-cff12fe67d05", "21dfaee3-fc3e-466e-94d0-552d1d6cc877", "44b5d23a-0644-4ca7-96ff-f10968dcfcf2", "8e59d619-47c7-40a9-8411-f6c9e0d72281", "06680819-fb53-470d-a001-1e5144861db4"),
      ],
    },
  ]
);
