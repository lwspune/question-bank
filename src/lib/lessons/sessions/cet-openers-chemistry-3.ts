import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-chemistry/_data/matrix.generated";
import { electronBoxes, energyProfile, hybrid, particles, propertyBars, reactionChain } from "../chemistryFigures";
import { numberLine } from "../figures";
import { graph } from "../graphFigures";
import { hydrogenBonds, tetrahedral, vsepr } from "../moleculeFigures";
import { withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_LOGARITHMS } from "./cds-logarithms";
import { CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY } from "./cet-chemistry-basic-principles-of-organic-chemistry";
import { CET_CHEMISTRY_CHEMICAL_BONDING } from "./cet-chemistry-chemical-bonding";
import { CET_CHEMISTRY_CHEMICAL_KINETICS } from "./cet-chemistry-chemical-kinetics";
import { CET_CHEMISTRY_CHEMICAL_THERMODYNAMICS } from "./cet-chemistry-chemical-thermodynamics";
import { CET_CHEMISTRY_COORDINATION_COMPOUNDS } from "./cet-chemistry-coordination-compounds";
import { CET_CHEMISTRY_ELECTROCHEMISTRY } from "./cet-chemistry-electrochemistry";
import { CET_CHEMISTRY_ELEMENTS_OF_GROUP_16_17_AND_18 } from "./cet-chemistry-elements-of-group-16-17-and-18";
import { CET_CHEMISTRY_IONIC_EQUILIBRIA } from "./cet-chemistry-ionic-equilibria";
import { CET_CHEMISTRY_MODERN_PERIODIC_TABLE } from "./cet-chemistry-modern-periodic-table";
import { CET_CHEMISTRY_REDOX_REACTIONS } from "./cet-chemistry-redox-reactions";
import { CET_CHEMISTRY_SOME_BASIC_CONCEPTS } from "./cet-chemistry-some-basic-concepts";
import { CET_CHEMISTRY_STATES_OF_MATTER } from "./cet-chemistry-states-of-matter";
import { CET_CHEMISTRY_STRUCTURE_OF_ATOM } from "./cet-chemistry-structure-of-atom";
import { CET_CHEMISTRY_TRANSITION_AND_INNER_TRANSITION_ELEMENTS } from "./cet-chemistry-transition-and-inner-transition-elements";
import { CET_MATHS_STRAIGHT_LINE } from "./cet-maths-straight-line";
import { cetMatters } from "./cetMatters";
import { NDA_LOGARITHMS } from "./nda-logarithms";

const r = String.raw;

/** `label` is the homework plan's own name for the type. */
export const ASKED: Record<string, Asked[]> = {
  "Ionic Equilibria": [
    { says: "Weak acid or base: Ka, α or concentration", papers: 26, session: 2, label: "Ostwald dilution law: Ka, Kb, degree of dissociation or concentration of a weak acid or base" },
    { says: "Solubility from the solubility product", papers: 20, session: 6, label: "Solubility of a sparingly soluble salt from its solubility product" },
    { says: "Is a salt solution acidic or basic?", papers: 19, session: 4, label: "Is a salt solution acidic, basic or neutral (salt hydrolysis)" },
    { says: "pH of an acidic buffer", papers: 16, session: 5, label: "pH of an acidic buffer from Ka or pKa and the salt and acid concentrations (Henderson equation)" },
  ],
  "Chemical Thermodynamics and Energetics": [
    { says: "Change in internal energy, ΔU = q + W", papers: 24, session: 1, label: "Change in internal energy from the first law (delta U = q + W)" },
    { says: "Work against a constant pressure", papers: 17, session: 2, label: "Work, pressure or volume for a gas against a constant external pressure (W = -P delta V)" },
    { says: "Using ΔG = ΔH − TΔS", papers: 13, session: 6, label: "Use delta G = delta H - T delta S to find delta G, delta H or a temperature" },
    { says: "Work in reversible isothermal change", papers: 13, session: 3, label: "Work in reversible isothermal expansion or compression of an ideal gas" },
  ],
  "Electrochemistry": [
    { says: "Molar conductivity and concentration", papers: 19, session: 2, label: "Molar conductivity, conductivity or concentration from molar conductivity = 1000 x conductivity / C" },
    { says: "Cell constant from resistance", papers: 15, session: 1, label: "Cell constant or conductivity of a conductivity cell from resistance (conductivity = cell constant / R)" },
    { says: "Standard emf from two electrodes", papers: 15, session: 4, label: "Standard emf of a cell, or one electrode potential, from E cell = E cathode - E anode" },
    { says: "Faraday: mass, time, current or charge", papers: 14, session: 3, label: "Faraday's first law: mass deposited, time, current or charge for an electrode product" },
  ],
  "Chemical Kinetics": [
    { says: "Rates of species from the coefficients", papers: 18, session: 1, label: "Rate of formation or consumption of one species from that of another, using the coefficients" },
    { says: "Rate law with two reactants", papers: 16, session: 2, label: "Rate, rate constant or concentration from a rate law with two reactants" },
    { says: "First order k from the fraction reacted", papers: 16, session: 4, label: "Rate constant of a first order reaction from the fraction reacted or left after a given time" },
    { says: "First order half-life and k", papers: 12, session: 4, label: "Half-life of a first order reaction from its rate constant, or the rate constant from its half-life" },
  ],
  "Elements of Group 16, 17 and 18": [
    { says: "Oxoacids of chlorine", papers: 8, session: 2, label: "Names, formulas, oxidation states and acid strength of the oxoacids of chlorine" },
    { says: "Hydrides from H₂O to H₂Te", papers: 6, session: 1, label: "Acidic strength, thermal stability and reducing nature of group 16 hydrides (H2O to H2Te)" },
    { says: "Ozone: its bonds and reactions", papers: 5, session: 1, label: "Properties and reactions of ozone (bond length, stability, oxidising nature)" },
    { says: "Trends down group 16", papers: 5, session: 1, label: "Periodic trends down group 16 (reactivity, atomic size, ionisation enthalpy, density)" },
  ],
  "Transition and Inner Transition Elements": [
    { says: "Compare magnetic moments of 3d ions", papers: 13, session: 3, label: "Compare 3d ions by unpaired electrons or magnetic moment (highest, lowest, zero, equal pair)" },
    { says: "4f filling of a lanthanoid", papers: 10, session: 4, label: "4f configuration of a lanthanoid or its ion (filled, half-filled, f0, f7, f14)" },
    { says: "The d-block series and configuration", papers: 8, session: 1, label: "d-block series: position, number of elements and general configuration" },
    { says: "Spot the lanthanoid or actinoid", papers: 8, session: 4, label: "Identify a lanthanoid, actinoid or inner transition element from symbols" },
  ],
  "Coordination Compounds": [
    { says: "Effective atomic number of the metal", papers: 12, session: 2, label: "Effective atomic number (EAN) of the central metal in a given complex" },
    { says: "Strong or weak field ligand", papers: 10, session: 4, label: "Strongest or weakest field ligand, or order of field strength, from the spectrochemical series" },
    { says: "Hybridisation of the metal", papers: 10, session: 4, label: "Hybridisation of the central metal in a given complex (valence bond theory)" },
    { says: "Cationic, anionic or neutral complex", papers: 9, session: 2, label: "Identify a cationic, anionic or neutral complex from its name or formula" },
  ],
};

const matters = (sessions: readonly LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);

export const OPENERS: LessonSession[] = [
  opener(CET_CHEMISTRY_IONIC_EQUILIBRIA, matters(CET_CHEMISTRY_IONIC_EQUILIBRIA), [
    check("Multiply powers of ten", r`What is $(2 \times 10^{-3}) \times (4 \times 10^{-5})$?`, r`$8 \times 10^{-8}$.`, "Multiply the front numbers, add the powers: −3 and −5 make −8.", AFCAT_INDICES[0]),
    check("Log of a small number", r`$\log 2 = 0.30$. What is $\log(2 \times 10^{-4})$?`, r`$-3.70$.`, "The log of a product adds: 0.30 and −4.", CDS_LOGARITHMS[0]),
    check("Balance the charges", r`Write the formula of the salt made from $\text{Ca}^{2+}$ and $\text{PO}_4^{3-}$.`, r`$\text{Ca}_3(\text{PO}_4)_2$.`, "Total charge is zero: three of 2+ balance two of 3−.", CET_CHEMISTRY_CHEMICAL_BONDING[0], after(particles(["one unit", [["Ca²⁺", 3], ["PO₄³⁻", 2]]]))),
    check("A pair to give", r`Which has a lone pair on its central atom: $\text{NH}_3$ or $\text{CH}_4$?`, r`$\text{NH}_3$.`, "N has 5 outer electrons and uses 3 in bonds. One pair is left over.", CET_CHEMISTRY_CHEMICAL_BONDING[1], after(vsepr({ shape: "pyramidal", centre: "N", outer: "H", name: "NH₃" }, { shape: "tetrahedral", centre: "C", outer: "H", name: "CH₄" }))),
    check("Write K for a balance", r`Write $K_c$ for $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$.`, r`$K_c = \dfrac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}$.`, "Products on top, reactants below. Each is raised to its number in the equation."),
  ]),
  opener(CET_CHEMISTRY_CHEMICAL_THERMODYNAMICS, matters(CET_CHEMISTRY_CHEMICAL_THERMODYNAMICS), [
    check("Gas equation", r`For 2 mol of an ideal gas at 300 K, write $PV$ as a number times $R$.`, r`$PV = 600R$.`, r`$PV = nRT$: multiply the moles by the kelvin temperature.`, CET_CHEMISTRY_STATES_OF_MATTER[0], after(reactionChain("2 mol, 300 K", ["n × T", "", "PV = 600R"]))),
    check("Balance a burning", r`Balance $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.`, r`$\text{C}_3\text{H}_8 + 5\,\text{O}_2 \to 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$.`, "Balance carbon first, then hydrogen, and oxygen last."),
    check("Count the bonds", r`How many bonds join the two atoms in $\text{N}_2$, and of what kind?`, "Three: one sigma and two pi.", "Each N needs 3 more electrons, so 3 pairs are shared.", CET_CHEMISTRY_CHEMICAL_BONDING[3]),
    check("ln and log", r`Write $\ln x$ using $\log_{10} x$.`, r`$\ln x = 2.303 \log_{10} x$.`, r`Change of base: $\ln 10 = 2.303$.`, NDA_LOGARITHMS[0]),
    check("J and kJ together", "What is 5 kJ + 200 J, in kJ?", "5.2 kJ.", "1 kJ = 1000 J. Change to one unit before you add.", undefined, after(reactionChain("200 J", ["÷ 1000", "", "0.2 kJ"], ["+ 5 kJ", "", "5.2 kJ"]))),
  ]),
  opener(CET_CHEMISTRY_ELECTROCHEMISTRY, matters(CET_CHEMISTRY_ELECTROCHEMISTRY), [
    check("Electrons taken", r`How many electrons does Mn take to go from $\text{MnO}_4^-$ to $\text{Mn}^{2+}$?`, "5.", "Mn goes from +7 to +2. Each step down is one electron gained.", CET_CHEMISTRY_REDOX_REACTIONS[1], after(reactionChain("Mn is +7", ["+ 5 e⁻", "", "Mn is +2"]))),
    check("Mass to moles", "How many moles of silver are in 5.4 g? (Ag = 108)", "0.05 mol.", "Moles = mass ÷ molar mass.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[1], after(reactionChain("5.4 g", ["÷ 108", "", "0.05 mol"]))),
    check("Sign of ΔG", r`A change has $\Delta G = -40$ kJ. Is it spontaneous?`, "Yes.", "ΔG below zero: the change goes by itself. Above zero: it does not.", CET_CHEMISTRY_CHEMICAL_THERMODYNAMICS[5]),
    check("Undo a log", r`$\log_{10} K = 3$. What is $K$?`, "1000.", r`$\log_{10} K = n$ means $K = 10^n$.`, CDS_LOGARITHMS[0]),
    check("Time in seconds", "How many seconds are there in 16 minutes 5 seconds?", "965 s.", "1 minute = 60 s. An ampere is one coulomb each second, so time goes in seconds.", undefined, after(reactionChain("16 min", ["× 60", "", "960 s"], ["+ 5 s", "", "965 s"]))),
  ]),
  opener(CET_CHEMISTRY_CHEMICAL_KINETICS, matters(CET_CHEMISTRY_CHEMICAL_KINETICS), [
    check("Divide powers of ten", r`What is $(6 \times 10^{-3}) \div (2 \times 10^{-1})$?`, r`$3 \times 10^{-2}$.`, "Divide the front numbers, subtract the powers: −3 − (−1) = −2.", AFCAT_INDICES[0]),
    check("Slope of a line", "A straight line goes through (1, 8) and (5, 0). What is its slope?", "−2.", "Slope is the change in y over the change in x: −8 over 4.", CET_MATHS_STRAIGHT_LINE[0], graph("A straight line falling from (1, 8) to (5, 0).", { from: -1, to: 6, low: -1, high: 10, curves: [{ f: (x) => 10 - 2 * x }], dots: [[1, 8, "(1, 8)"], [5, 0, "(5, 0)"]] })),
    check("Subtract two fractions", r`What is $\dfrac{1}{300} - \dfrac{1}{600}$?`, r`$\dfrac{1}{600}$.`, "Make the bottoms the same first: 2 in 600, take away 1 in 600."),
    check("Celsius to kelvin", r`Write $127\,^\circ\text{C}$ in kelvin.`, "400 K.", "Add 273. Temperatures in gas and rate formulas are in kelvin.", CET_CHEMISTRY_STATES_OF_MATTER[0], after(numberLine(0, 500, [273, "273 K"], [400, "400 K"]))),
  ]),
  opener(CET_CHEMISTRY_ELEMENTS_OF_GROUP_16_17_AND_18, matters(CET_CHEMISTRY_ELEMENTS_OF_GROUP_16_17_AND_18), [
    check("Shells to group", r`An atom has the shells 2, 8, 6. Which group is it in?`, "Group 16.", "s block: group = outer electrons. p block: outer electrons plus 10.", CET_CHEMISTRY_MODERN_PERIODIC_TABLE[0], electronBoxes([["3s", 2], ["3p", 4]], { before: "[Ne]" })),
    check("Easier to remove?", "Which needs more energy to lose one electron: Na or Cl?", "Cl.", "Across a period the nucleus pulls harder, so ionisation enthalpy rises.", CET_CHEMISTRY_MODERN_PERIODIC_TABLE[0], after(propertyBars("first ionisation enthalpy, kJ/mol", [["Na", 496], ["Cl", 1251]]))),
    check("Shape from pairs", r`What is the shape of $\text{NH}_3$?`, "Trigonal pyramidal.", "3 bond pairs and 1 lone pair: tetrahedral pairs, and the atoms make a pyramid.", CET_CHEMISTRY_CHEMICAL_BONDING[1], after(vsepr({ shape: "pyramidal", centre: "N", outer: "H", name: "NH₃" }))),
    check("Hydrogen bonding", r`Which has hydrogen bonds between its molecules: $\text{H}_2\text{O}$ or $\text{H}_2\text{S}$?`, r`$\text{H}_2\text{O}$.`, "Hydrogen bonds need H on F, O or N. S is too large and pulls too weakly.", CET_CHEMISTRY_CHEMICAL_BONDING[2], after(hydrogenBonds({ atom: "O", tails: ["H", "H", "H"], name: "water" }))),
  ]),
  opener(CET_CHEMISTRY_TRANSITION_AND_INNER_TRANSITION_ELEMENTS, matters(CET_CHEMISTRY_TRANSITION_AND_INNER_TRANSITION_ELEMENTS), [
    check("Seats in d and f", "How many electrons can a d subshell hold, and an f subshell?", "d holds 10, f holds 14.", "d has 5 orbitals and f has 7, with 2 electrons in each.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[3], after(electronBoxes([["d", 10], ["f", 14]]))),
    check("Which ion pulls harder?", r`Which holds $\text{Cl}^-$ more tightly: $\text{Mg}^{2+}$ or $\text{Ba}^{2+}$?`, r`$\text{Mg}^{2+}$.`, "Same charge: the smaller ion pulls harder.", CET_CHEMISTRY_CHEMICAL_BONDING[0], after(propertyBars("ionic radius, pm", [["Mg²⁺", 72], ["Ba²⁺", 135]]))),
    check("Electrons in an ion", "An atom has Z = 22. How many electrons does its 3+ ion have?", "19.", "A neutral atom has Z electrons. Take away one for each positive charge.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[0]),
    check("What a catalyst does", "What does a catalyst do to the activation energy of a reaction?", "It lowers it.", "A catalyst gives another path with a lower hump. The start and end stay the same.", CET_CHEMISTRY_CHEMICAL_KINETICS[5], after(energyProfile(75, -40, { catalyst: 45 }))),
    check("Size of a root", r`Between which two whole numbers does $\sqrt{24}$ lie?`, "4 and 5.", "16 < 24 < 25, so the root is between 4 and 5, close to 5.", undefined, after(numberLine(4, 5, [4, "4"], [4.9, "√24"], [5, "5"]))),
  ]),
  opener(CET_CHEMISTRY_COORDINATION_COMPOUNDS, matters(CET_CHEMISTRY_COORDINATION_COMPOUNDS), [
    check("Hybrid from bonds", r`Which hybrid orbitals does carbon use in $\text{CH}_4$?`, r`$sp^3$.`, "Four pairs round the atom need four hybrids: one s and three p.", CET_CHEMISTRY_CHEMICAL_BONDING[1], after(hybrid("sp3", "C"))),
    check("d electrons of an ion", r`How many $3d$ electrons are in $\text{Cu}^{2+}$? (Cu = 29)`, "9.", "Cu is 3d¹⁰ 4s¹. In an ion the 4s electron leaves first, then a 3d one.", CET_CHEMISTRY_TRANSITION_AND_INNER_TRANSITION_ELEMENTS[0], after(electronBoxes([["3d", 9]], { before: "[Ar]" }))),
    check("Mirror images", "What do we call two mirror image molecules that cannot be placed on each other?", "Enantiomers.", "Like your two hands. They are one kind of stereoisomer.", CET_CHEMISTRY_BASIC_PRINCIPLES_OF_ORGANIC_CHEMISTRY[1], tetrahedral({ groups: ["COOH", "H", "OH", "CH₃"], mirror: true })),
    check("Acid ion charges", "What are the charges on the sulphate ion and the nitrate ion?", r`$\text{SO}_4^{2-}$ and $\text{NO}_3^-$.`, r`Take $\text{H}^+$ off the acid: $\text{H}_2\text{SO}_4$ loses two, $\text{HNO}_3$ loses one.`, CET_CHEMISTRY_IONIC_EQUILIBRIA[0]),
  ]),
];
