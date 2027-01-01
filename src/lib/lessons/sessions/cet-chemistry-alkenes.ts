import { reactionBranch, reactionChain } from "../chemistryFigures";
import { columns } from "../figures";
import { alkene, condensed, ring, scheme, zigzag } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Condensed structures, with plain hyphens in the picture's description. */
const chains = (...mols: Parameters<typeof condensed>) => {
  const picture = condensed(...mols);
  return { ...picture, alt: picture.alt.replace(/\u2013/g, "-") };
};

const propene = { atoms: ["CH₃", "CH", "CH₂"], bonds: [1, 2] };
const ethanal = { atoms: ["CH₃", "CH", "O"], bonds: [1, 2] };
const methanal = { atoms: ["H", "CH", "O"], bonds: [1, 2] };
const methylbutene = { atoms: ["CH₃", "C", "CH", "CH₃"], bonds: [1, 2, 1], down: { 2: "CH₃" } };
const tetra: [string, string] = ["CH₃", "CH₃"];

/** MHT-CET Chemistry, Alkenes. From the past questions and the chapter notes. */
export const CET_CHEMISTRY_ALKENES = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Alkenes", slug: "cet-chemistry-alkenes" },
  [
    {
      title: "Names, stability and making alkenes",
      goal: "Name a substituted alkene, rank alkene stability and pick the elimination product.",
      recall: [
        ask("Around one carbon", r`In ethene, $\text{CH}_2{=}\text{CH}_2$, what is the hybridisation of each carbon?`, r`$\text{sp}^2$. Three neighbours, flat, about $120^\circ$.`, undefined, after(alkene({ left: ["H", "H"], right: ["H", "H"], name: "ethene" }))),
        ask("Name the parent", r`How many carbons are in the longest chain of $\text{CH}_3\text{CH}(\text{CH}_3)\text{CH}_2\text{CH}_3$?`, "Four, so the parent is butane.", undefined, after(chains({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "CH₃" }, numbers: true }))),
      ],
      basic: [
        ask("Which carbons are flat?", r`In propene, $\text{CH}_3\text{CH}{=}\text{CH}_2$, which carbon is not $\text{sp}^2$?`, r`The $\text{CH}_3$ carbon. It has only single bonds, so it is $\text{sp}^3$.`, undefined, after(chains({ ...propene, name: "propene" }))),
        idea("Hybridisation in an alkene", undefined, [r`The two carbons of C=C are $\text{sp}^2$.`, r`A carbon with only single bonds is $\text{sp}^3$.`, "One mole of molecules: count the moles of each kind of carbon."], chains({ ...propene, mark: [2, 3], name: "sp² pair in orange" })),
        q("066fc1cf-e973-48d5-9d9a-0033215f3bcd", after(chains({ ...methylbutene, mark: [2, 3], name: "three CH₃ carbons are sp³" })), { trap: r`The $=\text{CH}$ carbon has one H, but it sits on the double bond, so it is $\text{sp}^2$.`, faster: "5 carbons, take away the 2 on the C=C." }),
        idea("Naming: double bond first", undefined, ["Longest chain that holds the C=C.", "Number so the C=C gets the lowest number.", "Then give low numbers to the groups; a tie goes by alphabet.", "Write groups in alphabetical order: bromo, chloro, methyl."], chains({ atoms: ["CH₃", "CH", "CH", "CH", "CH₃"], bonds: [1, 2, 1, 1], up: { 4: "CH₃" }, numbers: true, name: "4-methylpent-2-ene" })),
        q("48132ccb-4e10-445d-baa4-64838a0d869b", after(chains({ atoms: ["CH₃", "CH", "C", "CH", "CH₃"], bonds: [1, 2, 1, 1], up: { 3: "CH₃", 4: "Cl" }, numbers: true, name: "4-chloro-3-methylpent-2-ene" })), { trap: "A name ending in 3-ene has counted from the wrong end." }),
        q("4f60cf46-1a61-4639-a93c-5800a96fc218", after(chains({ atoms: ["CH₃", "CH₂", "C", "C", "CH₂", "CH₃"], bonds: [1, 1, 2, 1, 1], up: { 3: "Br", 4: "CH₃" }, numbers: true, name: "3-bromo-4-methylhex-3-ene" })), { trap: "The but-3-ene names leave an ethyl branch: the chain can go on.", faster: "Hex-3-ene ties from both ends, so bromo takes 3." }),
      ],
      build: [
        idea("Isomers and cis-trans", undefined, ["Same formula: move the double bond, then branch the chain.", "Cis and trans need two different groups on EACH C of C=C.", "A =CH₂ end has two same groups: no cis or trans."], alkene({ left: ["CH₃", "H"], right: ["CH₃", "H"], name: "cis" }, { left: ["CH₃", "H"], right: ["H", "CH₃"], name: "trans" })),
        q("769877c2-1a63-4d5e-bb74-7205f0d72775", after(zigzag({ carbons: 5, bonds: { 1: 2 }, name: "pent-1-ene" }, { carbons: 5, bonds: { 2: 2 }, name: "pent-2-ene" }, { carbons: 4, bonds: { 1: 2 }, subs: { 2: "CH₃" }, name: "2-methylbut-1-ene" }, { carbons: 4, bonds: { 1: 2 }, subs: { 3: "CH₃" }, name: "3-methylbut-1-ene" }, { carbons: 4, bonds: { 2: 2 }, subs: { 2: "CH₃" }, name: "2-methylbut-2-ene" })), { trap: "Stopping at pent-1-ene and pent-2-ene gives 2. Count the branched ones too." }),
        q("3cd0406b-380f-491f-aee1-12ff30c2cfbe", after(alkene({ left: ["H", "H"], right: ["C₂H₅", "H"], name: "but-1-ene" })), { faster: "Look for the =CH₂ end first." }),
        idea("Stability of alkenes", r`\mathrm{R_2C{=}CR_2 > R_2C{=}CHR > R_2C{=}CH_2 \approx RCH{=}CHR > RCH{=}CH_2}`, ["More alkyl groups on the C=C, more stable.", "The reason is hyperconjugation.", "Count the groups on the two C of C=C."], columns(["CH₂=CH₂", [[1, "0"]]], ["1 R", [[2, "1"]]], ["2 R", [[3, "2"]]], ["3 R", [[4, "3"]]], ["4 R", [[5, "4"]]])),
        q("8c8167bb-fda9-4f40-94db-5a5b44242449", after(columns(["R₂C=CH₂", [[2, "2 R"]]], ["R₂C=CHR", [[3, "3 R"]]], ["R₂C=CR₂", [[4, "4 R"]]]))),
        q("0e1b2d6e-2bcb-4758-a6ff-93041dbcdac3", after(alkene({ left: tetra, right: tetra, name: "I: 4" }, { left: tetra, right: ["CH₃", "H"], name: "III: 3" }, { left: tetra, right: ["H", "H"], name: "II: 2" })), { faster: "Count the CH₃ on the C=C: 4, 2, 3. Order them by that." }),
      ],
      exam: [
        ask("Take out H and Br", r`2-Bromopropane is heated with alcoholic KOH. What forms?`, r`Propene, with KBr and $\text{H}_2\text{O}$.`, undefined, after(reactionChain("CH₃CHBrCH₃", ["alc. KOH", "heat", "CH₃CH=CH₂"]))),
        idea("Elimination: alcoholic KOH", r`\text{R-X} \xrightarrow{\text{alc. KOH},\ \Delta} \text{alkene}`, ["H leaves from the carbon next to C-X.", "Saytzeff: the more substituted alkene is the major one.", "Aqueous KOH gives an alcohol instead."], reactionBranch("2-bromobutane", ["alc. KOH", "major", "but-2-ene"], ["alc. KOH", "minor", "but-1-ene"])),
        q("517133b2-8687-48e9-808e-3ac6a6db885f", after(scheme("3-Bromo-2-methylpentane loses HBr to give 2-methylpent-2-ene.", chains({ atoms: ["CH₃", "CH", "CH", "CH₂", "CH₃"], down: { 2: "CH₃", 3: "Br" } }), { over: "alc. KOH", under: "heat" }, chains({ atoms: ["CH₃", "C", "CH", "CH₂", "CH₃"], bonds: [1, 2, 1, 1], down: { 2: "CH₃" } }))), { trap: "The two alcohols are what aqueous KOH would give.", faster: "Strike both alcohols. Pent-3-ene is wrong numbering, so 2-methylpent-2-ene is left." }),
        challenge("69923015-15fe-4004-baf6-d3e1df8d57aa", after(chains({ atoms: ["CH₃", "CH", "CH", "C", "CH", "CH₂", "CH₃"], bonds: [1, 1, 2, 1, 1, 1], up: { 2: "Br", 4: "CH₃", 5: "CH₃" }, numbers: true })), { trap: "A name with an ethyl group has not followed the longest chain." }),
      ],
      close: [
        wrong("Skipping the double bond chain", "Pick the chain that looks straight and call the rest ethyl.", "Find the longest chain that holds the C=C. Here it is 6 or 7 carbons.", zigzag({ carbons: 6, bonds: { 3: 2 }, subs: { 3: "Br", 4: "CH₃" }, mark: [1, 2, 3, 4, 5, 6], name: "a hexene, not a butene" })),
        recap("C=C carbons are sp², single bonded carbons sp³.", "Name: C=C gets the lowest number.", "More alkyl groups, more stable alkene.", "Alcoholic KOH: the more substituted alkene."),
        ...homework("4333e93c-530c-407d-9ddd-c97a5e54947a", "be823bfc-df90-46f7-a2c5-dfc082bb6413", "4ce60f8d-b8c9-4b49-b9dd-beb7db8041c0", "33714ecd-c1b2-4eef-a720-0b44ce8d654c", "e9e9a669-b9fd-4285-8e2a-ebb8433c8f2d", "1d0f6075-cee4-4fa3-a5f5-e79bc1db67b4"),
      ],
    },
    {
      title: "Adding to and cutting the double bond",
      goal: "Predict addition products, KMnO₄ oxidation and ozonolysis products.",
      recall: [
        ask("Which has more H?", r`In propene, which carbon of the C=C holds more H atoms?`, r`The end carbon, $=\text{CH}_2$.`, undefined, after(chains({ ...propene, mark: [3], name: "2 H on the end" }))),
        ask("Which cation is best?", r`Which is most stable: $1^\circ$, $2^\circ$ or $3^\circ$ carbocation?`, r`$3^\circ$. Alkyl groups push electrons to it.`, undefined, after(columns(["1°", [[1, "1 R"]]], ["2°", [[2, "2 R"]]], ["3°", [[3, "3 R"]]]))),
      ],
      basic: [
        ask("Where does H go?", "Propene takes HBr. Which carbon gets Br?", "The middle carbon: 2-bromopropane.", undefined, after(reactionChain("CH₃CH=CH₂", ["HBr", "", "CH₃CHBrCH₃"]))),
        idea("Markovnikov's rule", undefined, ["H goes to the carbon that already has more H.", "The halogen goes to the more substituted carbon.", "Reason: the more stable carbocation forms first.", "With acid and water, a 3° alcohol forms most easily: 3° > 2° > 1°."], reactionBranch("propene\n+ HBr", ["2° C⁺", "major", "2-bromopropane"], ["1° C⁺", "minor", "1-bromopropane"])),
        q("13f2f5db-db60-460e-ad2e-7adf64d3fb0a", after(reactionChain("(CH₃)₂C=CHCH₃", ["HCl", "", "(CH₃)₂CClCH₂CH₃"])), { trap: "3-Chloro-2-methylbutane puts Cl on the carbon with fewer groups." }),
        idea("Peroxide turns it round", r`\mathrm{CH_3CH_2CH{=}CH_2 + HBr \xrightarrow{\text{peroxide}} CH_3CH_2CH_2CH_2Br}`, ["Only HBr does this. HCl and HI do not.", "Br goes to the carbon with more H."], reactionBranch("but-1-ene\n+ HBr", ["no peroxide", "", "2-bromobutane"], ["peroxide", "", "1-bromobutane"])),
        q("a1000bc6-e2fc-48f0-b640-35b76654e903", after(reactionChain("CH₃CH=CH₂", ["HBr", "peroxide", "CH₃CH₂CH₂Br"])), { trap: "2-Bromopropane is right only when there is no peroxide.", faster: "1-alkene, HBr, peroxide: the C=C goes and Br takes the end carbon." }),
      ],
      build: [
        idea("Hydroboration-oxidation", r`\mathrm{3RCH{=}CH_2 \xrightarrow{B_2H_6} (RCH_2CH_2)_3B \xrightarrow{H_2O_2,\ OH^-} 3RCH_2CH_2OH}`, ["Adds water the opposite way to Markovnikov.", "OH ends on the carbon with more H.", "A 1-alkene gives a 1° alcohol."], reactionChain("C₂H₅CH=CH₂", ["B₂H₆", "", "borane"], ["H₂O₂", "OH⁻", "C₂H₅CH₂CH₂OH"])),
        q("f43f7cbe-75f1-47fb-a8e4-7939eb3d6fea", after(reactionChain("CH₃CH=CH₂", ["B₂H₆", "", "borane"], ["H₂O₂", "OH⁻", "propan-1-ol"])), { trap: "The borane is only the halfway compound. Peroxide turns it into the alcohol.", faster: "Hydroboration: OH on the end carbon." }),
        idea("Bromine: add or swap", undefined, ["Br₂ at room temperature adds: one Br on each C of C=C.", "At high temperature Br replaces an H next to the C=C.", "Propene gives 3-bromopropene, called allyl bromide."], reactionBranch("propene\n+ Br₂", ["room temp", "", "1,2-dibromopropane"], ["hot", "", "3-bromopropene"])),
        q("aa4123ab-aca2-435b-9664-daadae93dd36", after(chains({ atoms: ["CH₃", "C", "CH", "CH₃"], down: { 2: "CH₃" }, up: { 2: "Br", 3: "Br" }, numbers: true, name: "2,3-dibromo-2-methylbutane" })), { faster: "Keep the skeleton. Put one Br on each C of the old C=C." }),
      ],
      exam: [
        idea("KMnO₄: gentle or strong", undefined, ["Cold, dilute, alkaline: a glycol, two OH groups.", "Dilute H₂SO₄ with KMnO₄: the C=C is cut.", "=CHR gives an acid, =CH₂ gives CO₂, =CR₂ gives a ketone."], reactionBranch("RCH=CHR", ["cold, OH⁻", "", "glycol"], ["H⁺", "", "2 RCOOH"])),
        q("7f2d4a08-9af8-4a8e-9dd8-8a6b2359dd01", after(reactionChain("CH₂=CH₂", ["KMnO₄", "cold, OH⁻", "HOCH₂CH₂OH"]))),
        q("78e4fc23-6d56-43b3-9950-a1328d89a830", after(scheme("Propene is cut into ethanoic acid and carbon dioxide.", chains(propene), { over: "KMnO₄", under: "H⁺" }, chains({ atoms: ["CH₃", "COOH"] }), "+", chains({ atoms: ["CO₂"] }))), { trap: "Propanoic acid keeps all three carbons. The =CH₂ end leaves as CO₂." }),
        q("30893168-37e6-405f-8779-bcf5fad5b7cd", after(scheme("The six carbon ring of cyclohexene opens to a chain with an acid at each end.", ring({ size: 6, double: [1], name: "cyclohexene" }), { over: "KMnO₄", under: "H⁺" }, chains({ atoms: ["HOOC", "(CH₂)₄", "COOH"] }))), { faster: "One H on each C=C carbon: the ring opens once, 6 carbons, 2 acid groups." }),
        idea("Ozonolysis", r`\mathrm{R_2C{=}CR'_2 \xrightarrow{O_3,\ Zn/H_2O} R_2C{=}O + O{=}CR'_2}`, ["Cut the C=C and put =O on both ends.", "Only aldehydes and ketones form.", "Count carbons: none is lost."], scheme("2-Methylbut-2-ene is cut into propanone and ethanal.", chains(methylbutene), { over: "O₃", under: "Zn, H₂O" }, chains({ atoms: ["CH₃", "C", "O"], bonds: [1, 2], down: { 2: "CH₃" } }), "+", chains(ethanal))),
        q("4e6b801f-de22-4006-96e6-e209ca823c59", after(scheme("Propene is cut into methanal and ethanal.", chains(methanal), "+", chains(ethanal))), { trap: "Alcohols look close, but ozonolysis with Zn stops at C=O.", faster: "Split 3 carbons as 1 + 2. Both cut carbons hold H, so pick two aldehydes." }),
        challenge("d355ebc0-4029-4325-a159-eb0e86e3036d", after(scheme("Phenylethene is cut to benzoic acid.", ring({ aromatic: true, subs: { 1: "CH=CH₂" } }), { over: "KMnO₄", under: "H⁺" }, ring({ aromatic: true, subs: { 1: "COOH" } }))), { trap: r`$\text{C}_6\text{H}_5\text{CH}_2\text{COOH}$ keeps both side chain carbons. The $=\text{CH}_2$ leaves.` }),
      ],
      close: [
        wrong("Peroxide with every acid", "Peroxide reverses HCl too.", r`Only HBr reverses. $\text{HCl}$ still follows Markovnikov.`, reactionBranch("propene\n+ peroxide", ["HBr", "", "1-bromopropane"], ["HCl", "", "2-chloropropane"])),
        recap("Markovnikov: H to the carbon with more H.", "HBr with peroxide and hydroboration go the other way.", "Hot acidic KMnO₄ cuts to acids or ketones.", "Ozonolysis gives aldehydes and ketones."),
        ...homework("348655e8-c9ce-4a51-b980-d12a5fbd9ba7", "2578e996-b428-48a8-93ec-5a1a6a35840e", "752ae970-817c-45d6-bf73-f799a8f3219f", "427934c9-a75a-4bc2-ba4e-54a01ceefc40", "883e0346-a55d-4017-8efa-0c4cbe649056", "d0394807-34a6-43c7-a02f-d813a687a54f"),
      ],
    },
  ]
);
