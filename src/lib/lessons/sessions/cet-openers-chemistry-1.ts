import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-chemistry/_data/matrix.generated";
import { electronBoxes, particles, propertyBars } from "../chemistryFigures";
import { charges } from "../fieldFigures";
import { areas, columns, figure, line } from "../figures";
import { vectors } from "../mechanicsFigures";
import { vsepr } from "../moleculeFigures";
import { bars, equalParts, split, withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_DECIMALS } from "./afcat-decimals";
import { AFCAT_INDICES } from "./afcat-indices";
import { AFCAT_LCM_HCF } from "./afcat-lcm-hcf";
import { AFCAT_PERCENTAGE } from "./afcat-percentage";
import { AFCAT_RATIO } from "./afcat-ratio";
import { CDS_LINES_ANGLES } from "./cds-lines-angles";
import { CET_CHEMISTRY_CHEMICAL_BONDING } from "./cet-chemistry-chemical-bonding";
import { CET_CHEMISTRY_ELEMENTS_OF_GROUP_13_14_AND_15 } from "./cet-chemistry-elements-of-group-13-14-and-15";
import { CET_CHEMISTRY_ELEMENTS_OF_GROUP_1_AND_2 } from "./cet-chemistry-elements-of-group-1-and-2";
import { CET_CHEMISTRY_MODERN_PERIODIC_TABLE } from "./cet-chemistry-modern-periodic-table";
import { CET_CHEMISTRY_REDOX_REACTIONS } from "./cet-chemistry-redox-reactions";
import { CET_CHEMISTRY_SOME_BASIC_CONCEPTS } from "./cet-chemistry-some-basic-concepts";
import { CET_CHEMISTRY_STATES_OF_MATTER } from "./cet-chemistry-states-of-matter";
import { CET_CHEMISTRY_STRUCTURE_OF_ATOM } from "./cet-chemistry-structure-of-atom";
import { CET_PHYSICS_ELECTROSTATICS } from "./cet-physics-electrostatics";
import { CET_PHYSICS_LAWS_OF_MOTION } from "./cet-physics-laws-of-motion";
import { CET_PHYSICS_MOTION_IN_A_PLANE } from "./cet-physics-motion-in-a-plane";
import { cetMatters } from "./cetMatters";

const r = String.raw;
const matters = (sessions: readonly LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);
/** Three lines from one point, evenly spread. */
const threeArrows = () =>
  figure(
    "Three lines leaving one point, evenly spread.",
    220,
    line([280, 130], [280, 20]),
    line([280, 130], [375, 185]),
    line([280, 130], [185, 185]),
  );

export const ASKED: Record<string, Asked[]> = {
  "Some Basic Concepts of Chemistry": [
    { says: "Change mass into moles, and back", papers: 7, session: 2, label: "Converting between mass and moles" },
    { says: "A gas volume at STP into moles or mass", papers: 7, session: 3, label: "Moles, mass or number of particles from a gas volume at STP" },
    { says: "Count one kind of atom, ion or electron", papers: 7, session: 2, label: "Number of atoms, ions or electrons of one kind in a given amount of a compound" },
    { says: "The volume a gas fills at STP", papers: 7, session: 3, label: "Volume of a gas at STP from its moles or mass" },
  ],
  "Structure of Atom": [
    { says: "Lines of the hydrogen spectrum", papers: 11, session: 3, label: "Wave number or wavelength of a hydrogen spectral line from the Rydberg equation" },
    { says: "Energy of an electron in a Bohr orbit", papers: 7, session: 2, label: "Energy of an electron in a given Bohr orbit of the hydrogen atom or He+ ion" },
    { says: "Radius of a Bohr orbit", papers: 7, session: 2, label: "Radius of a given Bohr orbit of hydrogen or a hydrogen-like ion (He+, Li2+, Be3+, B4+)" },
    { says: "Species with equal electrons", papers: 7, session: 1, label: "Identify isoelectronic species by counting electrons" },
  ],
  "Chemical Bonding and Molecular Structure": [
    { says: "The shape of a molecule", papers: 16, session: 2, label: "Shape of a given molecule by VSEPR theory" },
    { says: "Lone pairs on the central atom", papers: 10, session: 2, label: "Number of lone pairs (and bond pairs) on the central atom of a molecule" },
    { says: "Bond order from molecular orbitals", papers: 8, session: 4, label: "Bond order of a molecule or ion from molecular orbital theory" },
    { says: "Zero, lowest or highest dipole moment", papers: 7, session: 3, label: "Which molecule has zero, lowest or highest dipole moment" },
  ],
  "Redox Reactions": [
    { says: "Oxidation number of sulphur", papers: 7, session: 1, label: "Oxidation number of sulphur in a given oxide, oxyanion or oxyacid" },
    { says: "How much an oxidation number changes", papers: 6, session: 2, label: "Change in oxidation number of an element in a given reaction or conversion" },
    { says: "What is oxidised and what is reduced", papers: 6, session: 2, label: "Identify the species oxidised or reduced, or the correct statement, for a given redox reaction" },
    { says: "Oxygen that is not −2", papers: 5, session: 1, label: "Oxidation number of oxygen in OF2, peroxides and superoxides" },
  ],
  "Modern Periodic Table": [
    { says: "Highest or lowest electronegativity", papers: 5, session: 1, label: "Highest or lowest electronegativity among given elements" },
    { says: "Group and period of an element", papers: 5, session: 1, label: "Group and period of an element in the long form periodic table" },
    { says: "Bigger or smaller atom or ion", papers: 4, session: 1, label: "Atomic or ionic radius: trend or the largest or smallest among given elements" },
    { says: "Electron gain enthalpy compared", papers: 3, session: 1, label: "Electron gain enthalpy: positive value or most negative value among given elements" },
  ],
  "Elements of Group 1 and 2": [
    { says: "The group 2 metal that ignores water", papers: 4, session: 1, label: "Alkaline earth metal that does not react with water (beryllium)" },
    { says: "Which element or compound does this job", papers: 4, session: 2, label: "s-block element or compound used for a stated purpose" },
    { says: "Catalysts and promoters in industry", papers: 4, session: 2, label: "Catalyst or promoter used in an industrial process (Haber process, water gas shift)" },
    { says: "Reactions of lime and slaked lime", papers: 3, session: 2, label: "Reactions of lime and slaked lime (quicklime, bleaching powder, limewater)" },
  ],
  "States of Matter": [
    { says: "Partial pressures from masses of gases", papers: 9, session: 2, label: "Comparing partial pressures of gases from their masses (pressure follows the number of moles)" },
    { says: "Charles' law: new volume or temperature", papers: 7, session: 1, label: "Charles' law: new volume or temperature of a gas at constant pressure" },
    { says: "Boyle's law: new volume or pressure", papers: 6, session: 1, label: "Boyle's law: new volume or pressure of a gas at constant temperature" },
    { says: "PV = nRT: find the missing one", papers: 5, session: 1, label: "Ideal gas equation PV = nRT: find the moles, pressure or temperature" },
  ],
};

export const OPENERS: LessonSession[] = [
  opener(CET_CHEMISTRY_SOME_BASIC_CONCEPTS, matters(CET_CHEMISTRY_SOME_BASIC_CONCEPTS), [
    check("A part as a percentage", "In a class of 40 students, 10 are girls. What per cent are girls?", "25%.", "Per cent = part ÷ whole × 100.", AFCAT_PERCENTAGE[0], after(bars(split("class of 40", [10, "girls 10"], [30, "boys 30"])))),
    check("Dividing powers of ten", r`What is $(6 \times 10^{23}) \div (3 \times 10^{21})$?`, r`$2 \times 10^{2} = 200$.`, r`Divide the front numbers. Then $10^a \div 10^b = 10^{a-b}$.`, AFCAT_INDICES[0]),
    check("A ratio in whole numbers", "Write 1 : 2.5 in the smallest whole numbers.", "2 : 5.", "Multiply both sides by the same number until both are whole. Then cut down if you can.", AFCAT_RATIO[0], after(equalParts(["1", 2, "0.5"], ["2.5", 5, "0.5"]))),
    check("Dividing by a decimal", r`What is $3.2 \div 0.16$?`, "20.", "Move both points the same number of places, until the number you divide by is whole.", AFCAT_DECIMALS[2]),
  ]),
  opener(CET_CHEMISTRY_STRUCTURE_OF_ATOM, matters(CET_CHEMISTRY_STRUCTURE_OF_ATOM), [
    check("Pull between unlike charges", "A proton holds an electron by its charge. Is the pull stronger when the electron is near, or far?", "Near. The pull grows fast as the distance shrinks.", r`Unlike charges attract. The force goes as $1/r^2$.`, CET_PHYSICS_ELECTROSTATICS[0], after(charges([[0, 0, 1], [2, 0, -1]], 1))),
    check("Turning a fraction over", r`$\frac{1}{\lambda} = 5$, with $\lambda$ in metres. What is $\lambda$?`, "0.2 m.", "Turn both sides over: if 1 ÷ a = b, then a = 1 ÷ b."),
    check("Dividing with minus powers", r`What is $(6 \times 10^{-34}) \div (2 \times 10^{-30})$?`, r`$3 \times 10^{-4}$.`, r`Divide the front numbers. Then take the bottom power from the top one, signs and all.`, AFCAT_INDICES[0]),
    check("Momentum", "A 0.5 kg ball moves at 20 m/s. What is its momentum?", r`$10\ \text{kg m s}^{-1}$.`, "Momentum = mass × velocity.", CET_PHYSICS_LAWS_OF_MOTION[1]),
  ]),
  opener(CET_CHEMISTRY_CHEMICAL_BONDING, matters(CET_CHEMISTRY_CHEMICAL_BONDING), [
    check("Electrons in an ion", r`Magnesium has $Z = 12$. How many electrons are in $\text{Mg}^{2+}$?`, "10.", "Electrons = Z minus the charge. A plus ion has lost electrons.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[0]),
    check("Unpaired electrons", r`Nitrogen is $1s^2\,2s^2\,2p^3$. How many of its electrons are unpaired?`, "3.", "Hund: one electron in each orbital of a subshell before any pairs up.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[3], after(electronBoxes([["2s", 2, 1], ["2p", 3, 3]]))),
    check("Adding two pulls", "Pulls of 6 N and 8 N act at right angles. How big is the total pull?", "10 N.", r`At right angles: size $= \sqrt{6^2 + 8^2}$. Arrows add head to tail.`, CET_PHYSICS_MOTION_IN_A_PLANE[0], after(vectors([6, 0, "6 N"], [8, 90, "8 N"], { sum: "10 N" }))),
    check("Angles round a point", "Three lines leave a point, evenly spread. What is the angle between two neighbours?", "120°.", "The angles round a point add to 360°.", CDS_LINES_ANGLES[0], threeArrows()),
  ]),
  opener(CET_CHEMISTRY_REDOX_REACTIONS, matters(CET_CHEMISTRY_REDOX_REACTIONS), [
    check("Lowest common multiple", "What is the smallest number that divides by both 4 and 6?", "12.", "List the multiples of the bigger number. Stop at the first one the other number also goes into.", AFCAT_LCM_HCF[0]),
    check("Who pulls the shared electrons", "In a water molecule, which atom pulls the shared electrons harder: O or H?", "O. It carries the small minus charge.", "The nearer an atom is to fluorine in the periodic table, the harder it pulls.", CET_CHEMISTRY_CHEMICAL_BONDING[2]),
    check("One unknown", r`Solve $3x + 4(-1) = 5$.`, r`$x = 3$.`, "Work out the bracket first. Then move the number across and change its sign. Last, divide."),
    check("Balancing an equation", r`Balance $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$.`, r`$2\,\text{H}_2 + \text{O}_2 \to 2\,\text{H}_2\text{O}$.`, "Same number of each atom on both sides. Change only the numbers in front.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[3], after(particles(["before", [["H₂", 2], ["O₂", 1]]], ["after", [["H₂O", 2]]]))),
  ]),
  opener(CET_CHEMISTRY_MODERN_PERIODIC_TABLE, matters(CET_CHEMISTRY_MODERN_PERIODIC_TABLE), [
    check("Which fills first", "Which subshell fills first, 3d or 4s?", "4s.", "The subshell with the smaller n + l fills first.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[3]),
    check("Seats in a d subshell", "How many electrons can a d subshell hold?", "10.", "A d subshell has 5 orbitals, with 2 electrons in each.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[3], after(electronBoxes([["3d", 10, 5]]))),
    check("Pull of a bigger nucleus", "Charges +3 and +9 each pull an electron from the same distance. Which pulls harder, and how many times?", "+9, three times as hard.", "At the same distance, the force goes with the size of the charge.", CET_PHYSICS_ELECTROSTATICS[0], after(columns(["+3", [[3, "F"]]], ["+9", [[9, "3F"]]]))),
    check("Same number of electrons?", r`Do $\text{Na}^+$ ($Z = 11$) and $\text{F}^-$ ($Z = 9$) have the same number of electrons?`, "Yes, 10 each.", "Plus charge: take electrons away from Z. Minus charge: add them.", CET_CHEMISTRY_STRUCTURE_OF_ATOM[0]),
  ]),
  opener(CET_CHEMISTRY_ELEMENTS_OF_GROUP_1_AND_2, matters(CET_CHEMISTRY_ELEMENTS_OF_GROUP_1_AND_2), [
    check("Size down a group", "Which atom is bigger, K or Li?", "K.", "Going down a group adds a shell, so the atom grows.", CET_CHEMISTRY_MODERN_PERIODIC_TABLE[0], after(propertyBars("atomic radius, pm", [["Li", 152], ["K", 227]]))),
    check("Oxygen in a peroxide", r`What is the oxidation number of each O in $\text{Na}_2\text{O}_2$?`, "−1.", "Na is +1. All the numbers in a compound add to 0.", CET_CHEMISTRY_REDOX_REACTIONS[0]),
    check("Formula from two charges", r`Write the formula of the compound of $\text{Ca}^{2+}$ and $\text{OH}^-$.`, r`$\text{Ca(OH)}_2$.`, "The plus and minus charges must add to zero.", CET_CHEMISTRY_CHEMICAL_BONDING[0]),
    check("Balancing an equation", r`Balance $\text{Mg} + \text{O}_2 \to \text{MgO}$.`, r`$2\,\text{Mg} + \text{O}_2 \to 2\,\text{MgO}$.`, "Same number of each atom on both sides. Change only the numbers in front.", CET_CHEMISTRY_SOME_BASIC_CONCEPTS[3], after(particles(["before", [["Mg", 2], ["O₂", 1]]], ["after", [["MgO", 2]]]))),
  ]),
  opener(CET_CHEMISTRY_ELEMENTS_OF_GROUP_13_14_AND_15, matters(CET_CHEMISTRY_ELEMENTS_OF_GROUP_13_14_AND_15), [
    check("Fewer than eight", r`How many electrons are around boron in $\text{BF}_3$?`, "6: three bonds of 2 electrons.", "Each single bond puts 2 electrons round an atom. Boron stops at three bonds.", CET_CHEMISTRY_CHEMICAL_BONDING[0], after(vsepr({ shape: "trigonal planar", centre: "B", outer: "F" }))),
    check("Oxidised or reduced", r`$\text{Sn}^{2+}$ changes to $\text{Sn}^{4+}$. Is tin oxidised or reduced?`, "Oxidised. It lost 2 electrons.", "Oxidation number goes up: oxidised. It goes down: reduced.", CET_CHEMISTRY_REDOX_REACTIONS[1]),
    check("Metal or non-metal", "Which of these is a metal: C, N, P or Sn?", "Sn, tin.", "Metals sit on the left of the periodic table and near the bottom of it."),
    check("Size down a group", "Which atom is bigger, B or Al?", "Al.", "Going down a group adds a shell, so the atom grows.", CET_CHEMISTRY_MODERN_PERIODIC_TABLE[0], after(propertyBars("atomic radius, pm", [["B", 88], ["Al", 143]]))),
  ]),
  opener(CET_CHEMISTRY_STATES_OF_MATTER, matters(CET_CHEMISTRY_STATES_OF_MATTER), [
    check("Molecules into moles", r`How many moles are $3.011 \times 10^{23}$ molecules?`, "0.5 mol.", r`Moles = number of particles ÷ $6.022 \times 10^{23}$.`, CET_CHEMISTRY_SOME_BASIC_CONCEPTS[1]),
    check("cm³ into dm³", r`Write $500\ \text{cm}^3$ in $\text{dm}^3$.`, r`$0.5\ \text{dm}^3$.`, r`$1\ \text{dm}^3 = 1000\ \text{cm}^3$, the same as 1 litre.`, CET_CHEMISTRY_SOME_BASIC_CONCEPTS[2]),
    check("Force between polar molecules", "Besides London forces, which force acts between two HCl molecules?", "Dipole-dipole attraction.", "Two polar molecules: the plus end of one pulls the minus end of the next.", CET_CHEMISTRY_CHEMICAL_BONDING[2]),
    check("Kinetic energy", "A 4 kg ball moves at 5 m/s. What is its kinetic energy?", "50 J.", r`$K = \frac12 m v^2$. Square the speed first.`, CET_PHYSICS_LAWS_OF_MOTION[1]),
    check("Pressure", "A force of 200 N presses evenly on 4 m². What is the pressure?", "50 Pa.", "Pressure = force ÷ area. 1 Pa is 1 N on each square metre.", undefined, after(areas([["4 m²", 2, 2, "2 m", "2 m"]], "true shape"))),
  ]),
];
