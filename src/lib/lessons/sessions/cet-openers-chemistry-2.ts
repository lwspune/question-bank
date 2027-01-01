import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-chemistry/_data/matrix.generated";
import { electronBoxes } from "../chemistryFigures";
import { rightAngle } from "../figures";
import { shape } from "../geometry";
import { graph } from "../graphFigures";
import { alkene, condensed, hydrogenBonds, vsepr } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_TRIANGLES } from "./cds-triangles";
import { CET_CHEMISTRY_ALKANES } from "./cet-chemistry-alkanes";
import { CET_CHEMISTRY_ALKENES } from "./cet-chemistry-alkenes";
import { CET_CHEMISTRY_ALKYNES } from "./cet-chemistry-alkynes";
import { CET_CHEMISTRY_AROMATIC_COMPOUNDS } from "./cet-chemistry-aromatic-compounds";
import { CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY } from "./cet-chemistry-basic-principles-of-organic-chemistry";
import { CET_CHEMISTRY_CHEMICAL_BONDING } from "./cet-chemistry-chemical-bonding";
import { CET_CHEMISTRY_MODERN_PERIODIC_TABLE } from "./cet-chemistry-modern-periodic-table";
import { CET_CHEMISTRY_REDOX_REACTIONS } from "./cet-chemistry-redox-reactions";
import { CET_CHEMISTRY_SOLID_STATE } from "./cet-chemistry-solid-state";
import { CET_CHEMISTRY_SOLUTIONS } from "./cet-chemistry-solutions";
import { CET_CHEMISTRY_SOME_BASIC_CONCEPTS } from "./cet-chemistry-some-basic-concepts";
import { CET_CHEMISTRY_STATES_OF_MATTER } from "./cet-chemistry-states-of-matter";
import { CET_CHEMISTRY_STRUCTURE_OF_ATOM } from "./cet-chemistry-structure-of-atom";
import { CET_CHEMISTRY_SURFACE_CHEMISTRY } from "./cet-chemistry-surface-chemistry";
import { CET_MATHS_STRAIGHT_LINE } from "./cet-maths-straight-line";
import { cetMatters } from "./cetMatters";
import { NDA_LOGARITHMS } from "./nda-logarithms";

const r = String.raw;
/** The condensed drawing, its spoken name without the long dashes of the shared kit. */
const chains = (...mols: Parameters<typeof condensed>) => {
  const p = condensed(...mols);
  return { ...p, alt: p.alt.replaceAll("–", "-") };
};

/** `label` is the homework plan's own name for the type. */
export const ASKED: Record<string, Asked[]> = {
  "Surface Chemistry": [
    { says: "What is spread in what in a colloid", papers: 8, session: 2, label: "Dispersed phase and dispersion medium of an everyday colloid (milk, fog, cheese, cloud)" },
    { says: "Which ion coagulates a sol best", papers: 8, session: 3, label: "Coagulating power of ions for a positive or negative sol (Hardy-Schulze rule)" },
    { says: "How physisorption behaves", papers: 6, session: 1, label: "Features of physisorption: effect of temperature, enthalpy, entropy and forces" },
    { says: "Which of three kinds a colloid is", papers: 6, session: 2, label: "Classify a colloid as multimolecular, macromolecular or associated" },
  ],
  "Basic Principles of Organic Chemistry": [
    { says: "Homologous series and homologues", papers: 7, session: 1, label: "Homologous series: definition, molar mass difference and homologues" },
    { says: "Which compound is chiral", papers: 7, session: 2, label: "Identify the chiral, optically active or optically inactive compound" },
    { says: "Name the type of structural isomerism", papers: 7, session: 2, label: "Identify the type of structural isomerism shown by compounds (chain, functional, metamerism, tautomerism)" },
    { says: "Which group gets the suffix", papers: 6, session: 1, label: "Priority of functional groups when naming a polyfunctional compound" },
  ],
  "Alkanes": [
    { says: "A Grignard reagent meets water or alcohol", papers: 8, session: 2, label: "Alkane formed when a Grignard reagent reacts with water, an alcohol or ammonia" },
    { says: "The Wurtz product of one halide", papers: 7, session: 2, label: "Product of Wurtz reaction of one alkyl halide, or the alkyl halide that gives a given alkane" },
    { says: "Wurtz with two different halides", papers: 7, session: 2, label: "Alkane NOT formed (or number of alkanes formed) in Wurtz reaction of a mixture of two alkyl halides" },
    { says: "How many isomers an alkane has", papers: 5, session: 1, label: "Number of structural isomers of an alkane, or the alkane with a given number of isomers" },
  ],
  "Alkenes": [
    { says: "What acidic KMnO₄ makes from an alkene", papers: 9, session: 2, label: "Product of oxidation of an alkene by KMnO4 in dilute H2SO4" },
    { says: "Which alkene is most stable", papers: 5, session: 1, label: "Stability of alkenes by the number of alkyl groups on the double bond" },
    { says: "Name a halogen-substituted alkene", papers: 5, session: 1, label: "IUPAC name of a halogen-substituted alkene from its structure" },
    { says: "The hydroboration-oxidation product", papers: 3, session: 2, label: "Product of hydroboration-oxidation of an alkene" },
  ],
  "Alkynes": [
    { says: "Which one is a haloalkyne", papers: 4, session: 1, label: "Which of the following is a haloalkyne" },
    { says: "Lindlar's catalyst gives a cis alkene", papers: 3, session: 1, label: "Partial hydrogenation of an alkyne with Lindlar's catalyst (Pd-C, quinoline) to a cis-alkene" },
  ],
  "Aromatic Compounds": [
    { says: "Toluene with chromyl chloride", papers: 5, session: 2, label: "Toluene with chromyl chloride, then hydrolysis: product (Etard reaction)" },
    { says: "Friedel-Crafts reactants and catalyst", papers: 4, session: 1, label: "Reactants, reagent and catalyst of a Friedel-Crafts alkylation or acylation" },
    { says: "Friedel-Crafts on chlorobenzene", papers: 4, session: 1, label: "Friedel-Crafts alkylation or acylation of chlorobenzene: substrate and products" },
    { says: "Oxidise a side chain to benzoic acid", papers: 4, session: 2, label: "Side-chain oxidation of an alkylbenzene or styrene to benzoic acid" },
  ],
  "Solid State": [
    { says: "Atom radius from the edge length", papers: 14, session: 2, label: "Radius of an atom from the edge length of a cubic unit cell" },
    { says: "Molar mass from density and cell data", papers: 13, session: 4, label: "Molar mass of an element (or mass of unit cells) from its density and unit cell data" },
    { says: "Volume filled by the particles", papers: 13, session: 3, label: "Volume occupied by the particles of a unit cell (from cell volume, edge length or radius)" },
    { says: "Empty volume of a unit cell", papers: 12, session: 3, label: "Void volume of a unit cell, or the cell volume from the void volume" },
  ],
  "Solutions and Colligative Properties": [
    { says: "Rank solutions using i × concentration", papers: 14, session: 5, label: "Rank solutions by a colligative property using van't Hoff factor times concentration" },
    { says: "Molality from freezing or boiling point", papers: 14, session: 3, label: "Molality from the depression in freezing point or elevation of boiling point" },
    { says: "Molar mass from freezing or boiling point", papers: 13, session: 3, label: "Molar mass of a solute from the depression in freezing point or elevation of boiling point" },
    { says: "Henry's law sums", papers: 13, session: 1, label: "Henry's law calculations: solubility, pressure and Henry's constant" },
  ],
};

const matters = (sessions: readonly LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);

/** Ten minutes before session 1. The checks are skills from other chapters. */
export const OPENERS: LessonSession[] = [
  opener(CET_CHEMISTRY_SURFACE_CHEMISTRY, matters(CET_CHEMISTRY_SURFACE_CHEMISTRY), [
    check("Charges on ions", "What is the charge on an aluminium ion, and on a phosphate ion?", r`$\text{Al}^{3+}$ and $\text{PO}_4^{3-}$.`, r`Al loses its 3 outer electrons. The phosphate group, $\text{PO}_4$, always carries 3−.`, CET_CHEMISTRY_REDOX_REACTIONS[0]),
    check("Critical temperature", "A gas is above its critical temperature. Can pressure alone turn it into a liquid?", "No.", "Above the critical temperature no pressure can liquefy a gas.", CET_CHEMISTRY_STATES_OF_MATTER[1]),
    check("Log of a product", r`Write $\log(kp^2)$ as a sum.`, r`$\log k + 2\log p$.`, "A product becomes a sum. A power comes down in front.", NDA_LOGARITHMS[0]),
    check("Slope of a line", r`What is the slope of the line $y = 2x + 3$?`, "2.", "In y = mx + c, m is the slope and c is where it cuts the y-axis.", CET_MATHS_STRAIGHT_LINE[0], after(graph("The line y = 2x + 3 rising 2 for every 1 across, cutting the y-axis at 3.", { from: -2, to: 3, low: -1, high: 9, curves: [{ f: (x) => 2 * x + 3 }], dots: [[-1, 1, "(−1, 1)"], [1, 5, "(1, 5)"]] }))),
  ]),
  opener(CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY, matters(CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY), [
    check("Sigma and pi", r`How many σ and π bonds are there in $\text{CO}_2$?`, "2 σ and 2 π.", "Every bond has one σ. Each extra line in it is a π.", CET_CHEMISTRY_CHEMICAL_BONDING[3], chains({ atoms: ["O", "C", "O"], bonds: [2, 2] })),
    check("Lone pairs", r`How many lone pairs are on the N of $\text{NH}_3$?`, "One.", "N has 5 outer electrons. Three go into bonds, two stay as a pair.", CET_CHEMISTRY_CHEMICAL_BONDING[1], after(vsepr({ shape: "pyramidal", centre: "N", outer: "H", name: "NH₃" }))),
    check("Who pulls harder?", "Put C, N and O in order of electronegativity, lowest first.", "C, then N, then O.", "It rises from left to right across a period.", CET_CHEMISTRY_MODERN_PERIODIC_TABLE[0]),
    check("Less than eight", r`How many electrons are round the boron in $\text{BF}_3$?`, "6.", "Three bonds hold 6 electrons. Boron is short of an octet, so it wants a pair.", CET_CHEMISTRY_CHEMICAL_BONDING[0], after(vsepr({ shape: "trigonal planar", centre: "B", outer: "F", angle: false, name: "BF₃" }))),
    check("Molar mass", r`What is the molar mass of $\text{CH}_3\text{OH}$? (C 12, H 1, O 16)`, "32 g/mol.", "Count every atom: 1 C, 4 H and 1 O give 12 + 4 + 16.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[1]),
  ]),
  opener(CET_CHEMISTRY_ALKANES, matters(CET_CHEMISTRY_ALKANES), [
    check("Position isomers", "Butan-1-ol and butan-2-ol: which kind of isomers are they?", "Position isomers.", "Same carbon chain and same group, but the group sits on a different carbon.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[1], chains({ atoms: ["CH₃", "CH₂", "CH₂", "CH₂"], down: { 4: "OH" }, name: "butan-1-ol" }, { atoms: ["CH₃", "CH₂", "CH", "CH₃"], down: { 3: "OH" }, name: "butan-2-ol" })),
    check("Unpaired electron", "A chlorine atom has 7 outer electrons. How many of them are unpaired?", "One.", "3s holds a pair. In 3p five electrons make two pairs and one single.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[3], after(electronBoxes([["3s", 2], ["3p", 5]]))),
    check("Forces with no poles", "Which force holds non-polar molecules together in a liquid?", "London (dispersion) force.", "It is always there, and it is the only one between non-polar molecules.", CET_CHEMISTRY_CHEMICAL_BONDING[2]),
    check("Who gets the electrons?", "In a bond between C and Mg, which atom pulls the shared electrons harder?", "Carbon.", "A non-metal pulls harder than a metal, so the carbon end is rich in electrons.", CET_CHEMISTRY_MODERN_PERIODIC_TABLE[0]),
    check("Mole ratio", r`$2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$. How many moles of $\text{O}_2$ burn 6 mol of $\text{H}_2$?`, "3 mol.", "The numbers in front count moles: 2 of hydrogen need 1 of oxygen.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[3]),
  ]),
  opener(CET_CHEMISTRY_ALKENES, matters(CET_CHEMISTRY_ALKENES), [
    check("Sigma and pi", "How many σ and π bonds are there in ethene?", "5 σ and 1 π.", "Four C to H bonds are σ. The double bond is one σ and one π.", CET_CHEMISTRY_CHEMICAL_BONDING[3], alkene({ left: ["H", "H"], right: ["H", "H"] })),
    check("Which reagent attacks?", "A C=C bond is rich in electrons. Does an electrophile or a nucleophile attack it?", "An electrophile.", "An electrophile is short of electrons, so it goes to where they are.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2]),
    check("Count the α-H", r`In propene, $\text{CH}_3\text{CH}{=}\text{CH}_2$, how many α-H atoms are there?`, "3.", "An α-H sits on the carbon next to the double bond.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2], after(chains({ atoms: ["CH₃", "CH", "CH₂"], bonds: [1, 2], mark: [1] }))),
    check("Name the group", r`Which is a ketone: $\text{CH}_3\text{CHO}$, $\text{CH}_3\text{COCH}_3$ or $\text{CH}_3\text{COOH}$?`, r`$\text{CH}_3\text{COCH}_3$.`, "CHO is an aldehyde. C=O between two carbons is a ketone. COOH is an acid.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[0]),
  ]),
  opener(CET_CHEMISTRY_ALKYNES, matters(CET_CHEMISTRY_ALKYNES), [
    check("Markovnikov", "HBr adds to but-1-ene. Which carbon gets the Br?", "The second carbon.", "H goes to the carbon that already has more H.", CET_CHEMISTRY_ALKENES[1], chains({ atoms: ["CH₂", "CH", "CH₂", "CH₃"], bonds: [2, 1, 1], numbers: true })),
    check("Alcoholic KOH", "What does alcoholic KOH take out of an alkyl halide?", "H and the halogen, as HX.", "They leave from two neighbouring carbons, and a π bond forms.", CET_CHEMISTRY_ALKENES[0]),
    check("Cis or trans?", "In cis-but-2-ene, where are the two CH₃ groups?", "On the same side of the double bond.", "Cis means same side. Trans means opposite sides.", CET_CHEMISTRY_ALKENES[0], after(alkene({ left: ["CH₃", "H"], right: ["CH₃", "H"], name: "cis" }))),
    check("Share of s", r`An $sp^3$ orbital is made from one s and three p. What percent of it is s?`, "25%.", "One part in four. Count the s and divide by all the orbitals mixed."),
  ]),
  opener(CET_CHEMISTRY_AROMATIC_COMPOUNDS, matters(CET_CHEMISTRY_AROMATIC_COMPOUNDS), [
    check("Resonance effect", "An OH group sits on a benzene ring. Is its resonance effect +R or −R?", "+R.", "Oxygen has lone pairs, and it gives them to the ring.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2]),
    check("Electrophile", r`Which is an electrophile: $\text{NO}_2^{+}$ or $\text{OH}^{-}$?`, r`$\text{NO}_2^{+}$.`, "A positive, electron poor species accepts a pair.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[2]),
    check("Wurtz reaction", r`What does $\text{CH}_3\text{Br}$ give with sodium in dry ether?`, "Ethane.", "The two alkyl groups join, and NaBr comes out.", CET_CHEMISTRY_ALKANES[1]),
    check("Ozonolysis", r`Ethene is treated with $\text{O}_3$, then Zn and water. What forms?`, "Two molecules of methanal.", "Cut the double bond and put =O on both ends.", CET_CHEMISTRY_ALKENES[1], after(alkene({ left: ["H", "H"], right: ["H", "H"], name: "cut the C=C" }))),
  ]),
  opener(CET_CHEMISTRY_SOLID_STATE, matters(CET_CHEMISTRY_SOLID_STATE), [
    check("Cube a power of ten", r`What is $(10^{-8})^3$?`, r`$10^{-24}$.`, "A power of a power: multiply the two powers.", AFCAT_INDICES[0]),
    check("Pythagoras with roots", r`The short sides of a right triangle are 1 and $\sqrt2$. How long is the longest side?`, r`$\sqrt3$.`, r`Add the squares: $1 + 2 = 3$, then take the root.`, CDS_TRIANGLES[1], shape("A right triangle with short sides root 2 and 1; the longest side is not known.", [[0, 0], [1.41, 0], [1.41, 1]], ["√2", "1", "?"], (at) => [rightAngle(at(1.41, 0), at(0, 0), at(1.41, 1))])),
    check("Grams to moles", "How many moles are in 54 g of aluminium? (Al = 27)", "2 mol.", "Moles = mass ÷ molar mass.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[1]),
    check("Standard form", r`Write $64 \times 10^{-24}$ as 6.4 times a power of ten.`, r`$6.4 \times 10^{-23}$.`, "64 is 10 times 6.4, so the power of ten goes up by 1."),
    check("Unpaired electrons", "A d subshell holds 6 electrons. How many are unpaired?", "4.", "Fill each of the five boxes once before pairing any.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[3], after(electronBoxes([["3d", 6]]))),
  ]),
  opener(CET_CHEMISTRY_SOLUTIONS, matters(CET_CHEMISTRY_SOLUTIONS), [
    check("To kelvin", "Write 47 °C in kelvin.", "320 K.", "Add 273 to the Celsius reading.", CET_CHEMISTRY_STATES_OF_MATTER[0]),
    check("Gas equation", r`From $PV = nRT$, what is $\frac{n}{V}$?`, r`$\frac{P}{RT}$.`, "Divide both sides by V and by RT. n/V is moles in each litre.", CET_CHEMISTRY_STATES_OF_MATTER[0]),
    check("Hydrogen bonds", "Which can form hydrogen bonds with water: ethanol or hexane?", "Ethanol.", "A hydrogen bond needs H on N, O or F. Ethanol has an OH.", CET_CHEMISTRY_CHEMICAL_BONDING[2], after(hydrogenBonds({ atom: "O", tails: ["H", "C₂H₅", "H"] }))),
    check("Molar mass", r`What is the molar mass of urea, $\text{NH}_2\text{CONH}_2$? (C 12, N 14, O 16, H 1)`, "60 g/mol.", "Count every atom: 2 N, 4 H, 1 C and 1 O.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[1]),
  ]),
];
