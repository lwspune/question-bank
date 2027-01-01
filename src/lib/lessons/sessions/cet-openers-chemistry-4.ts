import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-chemistry/_data/matrix.generated";
import { particles, reactionChain } from "../chemistryFigures";
import { alkene, benzene, condensed as chain, ring, vsepr } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_LOGARITHMS } from "./cds-logarithms";
import { CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS } from "./cet-chemistry-alcohols-phenols-and-ethers";
import { CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS } from "./cet-chemistry-aldehydes-ketones-and-carboxylic-acids";
import { CET_CHEMISTRY_ALKANES } from "./cet-chemistry-alkanes";
import { CET_CHEMISTRY_ALKENES } from "./cet-chemistry-alkenes";
import { CET_CHEMISTRY_AMINES } from "./cet-chemistry-amines";
import { CET_CHEMISTRY_AROMATIC_COMPOUNDS } from "./cet-chemistry-aromatic-compounds";
import { CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY } from "./cet-chemistry-basic-principles-of-organic-chemistry";
import { CET_CHEMISTRY_BIOMOLECULES } from "./cet-chemistry-biomolecules";
import { CET_CHEMISTRY_CHEMICAL_BONDING } from "./cet-chemistry-chemical-bonding";
import { CET_CHEMISTRY_CHEMICAL_KINETICS } from "./cet-chemistry-chemical-kinetics";
import { CET_CHEMISTRY_GREEN_CHEMISTRY_AND_NANOCHEMISTRY } from "./cet-chemistry-green-chemistry-and-nanochemistry";
import { CET_CHEMISTRY_HALOGEN_DERIVATIVES } from "./cet-chemistry-halogen-derivatives";
import { CET_CHEMISTRY_IONIC_EQUILIBRIA } from "./cet-chemistry-ionic-equilibria";
import { CET_CHEMISTRY_INTRODUCTION_TO_POLYMER_CHEMISTRY } from "./cet-chemistry-introduction-to-polymer-chemistry";
import { CET_CHEMISTRY_REDOX_REACTIONS } from "./cet-chemistry-redox-reactions";
import { CET_CHEMISTRY_SOME_BASIC_CONCEPTS } from "./cet-chemistry-some-basic-concepts";
import { CET_CHEMISTRY_STATES_OF_MATTER } from "./cet-chemistry-states-of-matter";
import { CET_CHEMISTRY_SURFACE_CHEMISTRY } from "./cet-chemistry-surface-chemistry";
import { cetMatters } from "./cetMatters";

const r = String.raw;

/** The shared drawing, with plain hyphens in its description. */
const condensed = (...mols: Parameters<typeof chain>) => {
  const p = chain(...mols);
  return { ...p, alt: p.alt.replace(/[\u2013\u2014]/g, "-") };
};

/** `label` is the homework plan's own name for the type. */
export const ASKED: Record<string, Asked[]> = {
  "Halogen Derivatives of Alkanes": [
    { says: "Finkelstein and Swartz halogen exchange", papers: 11, session: 2, label: "Halogen exchange: Finkelstein and Swartz reactions" },
    { says: "Alkyl halide with KCN, AgCN or nitrites", papers: 10, session: 3, label: "Alkyl halide with KCN, AgCN, KNO2 or AgNO2: reagent or product (nitrile, isocyanide, nitrite, nitroalkane)" },
    { says: "Wurtz and Fittig reactions with sodium", papers: 9, session: 2, label: "Wurtz, Fittig and Wurtz-Fittig reactions with sodium in dry ether" },
    { says: "Boiling point order of halomethanes", papers: 8, session: 1, label: "Boiling point order of halomethanes" },
  ],
  "Alcohols, Phenols and Ethers": [
    { says: "IUPAC name from a structure", papers: 17, session: 2, label: "IUPAC name of a given alcohol, phenol or ether structure" },
    { says: "Which kind of alcohol: 1°, allylic and so on", papers: 15, session: 1, label: "Classify an alcohol as primary, secondary or tertiary allylic, benzylic or vinylic" },
    { says: "Names of the dihydric and trihydric phenols", papers: 11, session: 2, label: "Common and IUPAC names of catechol, resorcinol, quinol, pyrogallol and phloroglucinol" },
    { says: "Williamson synthesis of ethers", papers: 10, session: 6, label: "Williamson ether synthesis: which halide and alkoxide work and which ether forms" },
  ],
  "Aldehydes, Ketones and Carboxylic Acids": [
    { says: "Clemmensen and Wolff-Kishner reductions", papers: 12, session: 3, label: "Clemmensen and Wolff-Kishner reductions of C=O to CH2" },
    { says: "Stephen reduction of a nitrile", papers: 8, session: 2, label: "Stephen reduction of a nitrile to an aldehyde" },
    { says: "Acids with one, two or three COOH", papers: 8, session: 1, label: "Classify carboxylic acids as mono-, di- or tricarboxylic" },
    { says: "Rosenmund reduction", papers: 8, session: 2, label: "Rosenmund reduction: reagent, substrate or product" },
  ],
  "Amines": [
    { says: "Which base is stronger, by pKb", papers: 14, session: 3, label: "Compare basic strength or pKb of amines and ammonia" },
    { says: "Is the amine 1°, 2° or 3°?", papers: 11, session: 1, label: "Classify an amine as primary, secondary or tertiary (simple or mixed, aliphatic or aromatic)" },
    { says: "The carbylamine test", papers: 10, session: 4, label: "Carbylamine test: which amine gives it and the product" },
    { says: "Replacing the diazo group", papers: 9, session: 4, label: "Replacing the diazo group of benzenediazonium chloride (Sandmeyer, Gattermann, KI, HBF4, ethanol)" },
  ],
  "Biomolecules": [
    { says: "The glycosidic link in a sugar", papers: 16, session: 2, label: "Glycosidic linkage in a given disaccharide or polysaccharide" },
    { says: "Globular or fibrous protein", papers: 9, session: 4, label: "Classify proteins as globular or fibrous" },
    { says: "Sugar units released on hydrolysis", papers: 8, session: 2, label: "Sugar units obtained on hydrolysis of a disaccharide or oligosaccharide" },
    { says: "Acidic, basic or neutral amino acid", papers: 7, session: 3, label: "Classify amino acids as acidic, basic or neutral" },
  ],
  "Introduction to Polymer Chemistry": [
    { says: "Monomers of a polymer, and the other way", papers: 32, session: 3, label: "Monomers of a given polymer, or the polymer made from given monomers" },
    { says: "What a polymer is used for", papers: 18, session: 2, label: "Use of a given polymer, or the polymer used for a given purpose" },
    { says: "Elastomer, fibre or plastic", papers: 18, session: 1, label: "Classify a polymer by intermolecular forces: elastomer, fibre, thermoplastic or thermosetting" },
    { says: "Ester link or amide link", papers: 12, session: 3, label: "Ester or amide linkage in a polymer (polyesters and polyamides)" },
  ],
  "Green Chemistry and Nanochemistry": [
    { says: "0-D, 1-D or 2-D nanostructure", papers: 13, session: 2, label: "Classify a nanostructure by its dimensions (zero, one or two dimensional)" },
    { says: "Percentage atom economy", papers: 6, session: 1, label: "Percent atom economy: calculate it, or find a formula weight from it" },
    { says: "Plant compounds and what they do", papers: 6, session: 1, label: "Medicinal property or plant source of a natural compound (curcumin, methyl salicylate, cinnamaldehyde)" },
    { says: "Which instrument tells what", papers: 5, session: 2, label: "Which characterisation technique gives which information about nanomaterials (UV-visible, FTIR, XRD, SEM, TEM)" },
  ],
};

const matters = (sessions: readonly LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);

export const OPENERS: LessonSession[] = [
  opener(CET_CHEMISTRY_HALOGEN_DERIVATIVES, matters(CET_CHEMISTRY_HALOGEN_DERIVATIVES), [
    check("Name a branched chain", r`What is the IUPAC name of $\text{CH}_3\text{CH}_2\text{CH(CH}_3)\text{CH}_2\text{CH}_3$?`, "3-Methylpentane.", "Take the longest chain, number it, then name the branch with its carbon number.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[0], condensed({ atoms: ["CH₃", "CH₂", "CH", "CH₂", "CH₃"], down: { 3: "CH₃" } })),
    check("Find the 3° carbon", r`In $(\text{CH}_3)_2\text{CHCH}_2\text{CH}_3$, which carbon is tertiary (3°)?`, "The CH that holds the methyl branch.", "Count carbon neighbours: one is 1°, two is 2°, three is 3°.", CET_CHEMISTRY_ALKANES[0], after(condensed({ atoms: ["CH₃", "CH", "CH₂", "CH₃"], down: { 2: "CH₃" }, mark: [2] }))),
    check("Who gives a pair?", r`Which is the nucleophile: $\text{BF}_3$ or $\text{NH}_3$?`, r`$\text{NH}_3$.`, "A nucleophile is electron rich and gives a pair. An electrophile takes one.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2]),
    check("What a nitro group does", r`Does an $-\text{NO}_2$ group push electrons to a ring or pull them away?`, "It pulls them away.", r`$\text{NO}_2$ shows $-I$ and $-R$: it takes electron density.`, CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2]),
    check("Places on a ring", "In chlorobenzene, which carbon numbers are ortho to Cl?", "2 and 6.", "Cl is on carbon 1. Ortho is next door, meta is one further, para is opposite.", CET_CHEMISTRY_AROMATIC_COMPOUNDS[0], after(benzene({ groups: { 1: "Cl" }, numbers: true, mark: [2, 6] }))),
  ]),
  opener(CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS, matters(CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS), [
    check("Take away one H⁺", r`What is the conjugate base of $\text{H}_2\text{O}$?`, r`$\text{OH}^-$.`, "Take one H⁺ away from an acid. What is left is its conjugate base.", CET_CHEMISTRY_IONIC_EQUILIBRIA[0]),
    check("Up or down?", r`Chromium changes from $+6$ to $+3$. Is it oxidised or reduced?`, "Reduced.", "Number goes down: gains electrons, reduced. So it is the oxidising agent.", CET_CHEMISTRY_REDOX_REACTIONS[1], after(reactionChain("Cr is +6", ["+ 3 e⁻", "", "Cr is +3"]))),
    check("Which alkene is steadier?", "Which is more stable: but-1-ene or but-2-ene?", "But-2-ene.", "More alkyl groups on the C=C carbons, more stable the alkene.", CET_CHEMISTRY_ALKENES[0], condensed({ atoms: ["CH₂", "CH", "CH₂", "CH₃"], bonds: [2], name: "but-1-ene" }, { atoms: ["CH₃", "CH", "CH", "CH₃"], bonds: [1, 2], name: "but-2-ene" })),
    check("Who takes a pair?", r`Which is an electrophile: $\text{NO}_2^+$ or $\text{NH}_3$?`, r`$\text{NO}_2^+$.`, "An electrophile is short of electrons. It goes where electrons are rich.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2]),
  ]),
  opener(CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS, matters(CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS), [
    check("Cut a double bond", r`Ozonolysis of but-2-ene, then $\text{Zn/H}_2\text{O}$, gives what?`, r`Two molecules of ethanal, $\text{CH}_3\text{CHO}$.`, "Cut the C=C and put =O on both cut ends.", CET_CHEMISTRY_ALKENES[1], after(reactionChain("CH₃CH=CHCH₃", ["O₃", "Zn, H₂O", "2 CH₃CHO"]))),
    check("Sigma and pi", r`How many σ and π bonds are in $\text{CH}_3\text{CHO}$?`, "6 σ and 1 π.", "Every single bond is σ. A double bond is one σ and one π.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[0], condensed({ atoms: ["CH₃", "CH"], up: { 2: "=O" }, name: "ethanal" })),
    check("Stop at the aldehyde", "Which reagent turns ethanol into ethanal and stops there?", "PCC (pyridinium chlorochromate).", "PCC is mild. Acidified K₂Cr₂O₇ goes on to the acid.", CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS[3], after(reactionChain("C₂H₅OH", ["PCC", "", "CH₃CHO"]))),
    check("Can they hydrogen bond?", "Can two propanone molecules form a hydrogen bond with each other?", "No.", "It needs H joined to F, O or N. In propanone every H is on carbon.", CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS[2], condensed({ atoms: ["CH₃", "C", "CH₃"], up: { 2: "=O" }, name: "propanone" })),
  ]),
  opener(CET_CHEMISTRY_AMINES, matters(CET_CHEMISTRY_AMINES), [
    check("Read the groups", r`Name the groups $-\text{CONH}_2$, $-\text{CN}$ and $-\text{NO}_2$.`, "Amide, nitrile and nitro.", "CONH₂ has C=O next to N. CN is C triple bond N. NO₂ is N with two O.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[0]),
    check("Hybrids of nitrogen", r`What is the hybridisation of N in $\text{NH}_3$?`, r`$sp^3$.`, "Three bond pairs and one lone pair make four pairs: sp³.", CET_CHEMISTRY_CHEMICAL_BONDING[1], after(vsepr({ shape: "pyramidal", centre: "N", outer: "H", angle: true, name: "NH₃" }))),
    check("Add one H⁺", r`What is the conjugate acid of $\text{NH}_3$?`, r`$\text{NH}_4^+$.`, "Add one H⁺ to a base. What you get is its conjugate acid.", CET_CHEMISTRY_IONIC_EQUILIBRIA[0]),
    check("Minus log", r`What is $-\log_{10}(10^{-4})$?`, "4.", r`$\log_{10} 10^n = n$. The minus sign in front turns −4 into 4.`, CDS_LOGARITHMS[0]),
    check("Kelvin to Celsius", r`Write 278 K in $^\circ$C.`, r`$5\,^\circ\text{C}$.`, "Subtract 273. Ice cold reactions run at about 273 to 278 K.", CET_CHEMISTRY_STATES_OF_MATTER[0]),
  ]),
  opener(CET_CHEMISTRY_BIOMOLECULES, matters(CET_CHEMISTRY_BIOMOLECULES), [
    check("A silver mirror", "Which gives a silver mirror with Tollens reagent: ethanal or propanone?", "Ethanal.", "An aldehyde has an H on the C=O carbon and is easily oxidised.", CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS[3], after(condensed({ atoms: ["CH₃", "CH"], up: { 2: "=O" }, name: "ethanal" }))),
    check("Split an ester", r`$\text{CH}_3\text{COOC}_2\text{H}_5$ is boiled with NaOH. What forms?`, r`$\text{CH}_3\text{COONa}$ and $\text{C}_2\text{H}_5\text{OH}$.`, "The ester breaks into the salt of the acid and the alcohol.", CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS[4]),
    check("A ring with another atom", "A ring has five carbons and one oxygen. Is it carbocyclic or heterocyclic?", "Heterocyclic.", "Any ring atom other than carbon makes it heterocyclic: O, N or S.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[0], ring({ size: 6, atoms: { 1: "O" } })),
    check("Where H bonds form", r`Which can form a hydrogen bond to O: an $\text{N-H}$ or a $\text{C-H}$?`, r`The $\text{N-H}$.`, "Hydrogen must be joined to F, O or N to form a hydrogen bond.", CET_CHEMISTRY_CHEMICAL_BONDING[2]),
    check("Bromine water test", "Which takes the colour out of bromine water: ethane or ethene?", "Ethene.", "Br₂ adds across a C=C, so the orange colour goes.", CET_CHEMISTRY_ALKENES[1], after(reactionChain("CH₂=CH₂", ["Br₂", "", "BrCH₂CH₂Br"]))),
  ]),
  opener(CET_CHEMISTRY_INTRODUCTION_TO_POLYMER_CHEMISTRY, matters(CET_CHEMISTRY_INTRODUCTION_TO_POLYMER_CHEMISTRY), [
    check("One electron each", r`Light splits $\text{Cl}_2$ and each Cl keeps one electron. What are they called?`, "Free radicals.", "A species with one unpaired electron is a radical. It is very reactive.", CET_CHEMISTRY_ALKANES[0], after(reactionChain("Cl₂", ["light", "", "2 Cl•"]))),
    check("Same side or not?", r`In cis-but-2-ene, are the two $\text{CH}_3$ groups on the same side?`, "Yes. In trans they are on opposite sides.", "Cis means same side of the C=C. Trans means across.", CET_CHEMISTRY_ALKENES[0], after(alkene({ left: ["CH₃", "H"], right: ["CH₃", "H"], name: "cis" }, { left: ["CH₃", "H"], right: ["H", "CH₃"], name: "trans" }))),
    check("Two OH groups", "How many OH groups do ethylene glycol and glycerol have?", "Glycol 2, glycerol 3.", "Glycol is dihydric, glycerol is trihydric.", CET_CHEMISTRY_ALCOHOLS_PHENOLS_AND_ETHERS[0]),
    check("Two acid groups", "How many COOH groups does adipic acid have?", "Two.", "Oxalic, malonic, succinic, glutaric, adipic and phthalic are dicarboxylic.", CET_CHEMISTRY_ALDEHYDES_KETONES_AND_CARBOXYLIC_ACIDS[0]),
    check("Opposite on the ring", "Two groups sit at positions 1 and 4 of a benzene ring. Is that ortho, meta or para?", "Para.", "1,2 is ortho, 1,3 is meta and 1,4 is para.", CET_CHEMISTRY_AROMATIC_COMPOUNDS[0], benzene({ groups: { 1: "X", 4: "X" }, numbers: true })),
  ]),
  opener(CET_CHEMISTRY_GREEN_CHEMISTRY_AND_NANOCHEMISTRY, matters(CET_CHEMISTRY_GREEN_CHEMISTRY_AND_NANOCHEMISTRY), [
    check("Balance first", r`Balance $\text{N}_2 + \text{H}_2 \to \text{NH}_3$.`, r`$\text{N}_2 + 3\,\text{H}_2 \to 2\,\text{NH}_3$.`, "Each element must have the same count on both sides.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[3], after(particles(["before", [["N₂", 1], ["H₂", 3]]], ["after", [["NH₃", 2]]]))),
    check("Compare tiny sizes", r`What is $10^{-6} \div 10^{-9}$?`, r`$10^{3}$.`, "Dividing powers of ten: subtract the powers, −6 − (−9) = 3.", AFCAT_INDICES[0]),
    check("What is in a gel", "In a gel such as jelly, what is spread in what?", "A liquid in a solid.", "Gel is liquid in solid. Sol is solid in liquid.", CET_CHEMISTRY_SURFACE_CHEMISTRY[1]),
    check("Is it used up?", "Is a catalyst used up by the end of a reaction?", "No. It comes back unchanged.", "A catalyst is used in one step and given back in a later step.", CET_CHEMISTRY_CHEMICAL_KINETICS[2]),
    check("Add up the molar mass", r`What is the molar mass of $\text{C}_2\text{H}_5\text{OH}$? (C 12, H 1, O 16)`, r`$46\ \text{g mol}^{-1}$.`, "Count every atom of each element, times its atomic mass, then add.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[1]),
  ]),
];
