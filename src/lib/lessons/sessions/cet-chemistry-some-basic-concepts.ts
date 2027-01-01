import { gasLaw, reactionChain } from "../chemistryFigures";
import { balls, columns, numberLine } from "../figures";
import { bars, equalParts, split, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const NA = "× 6.022×10²³";

/** MHT-CET Some Basic Concepts of Chemistry. From the notes chapter and the past questions. */
export const CET_CHEMISTRY_SOME_BASIC_CONCEPTS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Some Basic Concepts of Chemistry", slug: "cet-chemistry-some-basic-concepts" },
  [
    {
      title: "Laws, units and percentages",
      goal: "Name the law in a question, know the SI units, and find average atomic mass and percentage by mass.",
      recall: [
        ask("Same recipe", "Water has 1 g of hydrogen for every 8 g of oxygen. How much oxygen goes with 3 g of hydrogen?", "24 g of oxygen.", undefined, after(columns(["water, 9 g", [[8, "O 8 g"], [1, "H 1 g"]]], ["water, 27 g", [[24, "O 24 g"], [3, "H 3 g"]]]))),
        ask("Add the atoms", r`Find the molar mass of NaOH. (Na 23, O 16, H 1)`, r`$23 + 16 + 1 = 40\ \text{g mol}^{-1}$.`, undefined, after(bars(split("NaOH: 23 + 16 + 1 = 40 g", [23, "Na 23"], [16, "O 16"], [1, "H"])))),
      ],
      basic: [
        ask("Two oxides", "12 g of carbon takes 16 g of oxygen in CO. How much oxygen does it take in CO₂? What is the ratio?", "32 g. The ratio of oxygen is 1 : 2, small whole numbers.", undefined, after(columns(["CO", [[12, "C 12"], [16, "O 16"]]], ["CO₂", [[12, "C 12"], [32, "O 32"]]]))),
        idea("The laws", undefined, ["Conservation of mass: mass in = mass out.", "Definite proportions: one compound, one fixed mass ratio.", "Multiple proportions: two compounds, SAME two elements, simple ratio.", "Gay Lussac: gas volumes react in a simple ratio, at the same T and P."], columns(["H₂", [[2, "2 vol"]]], ["O₂", [[1, "1 vol"]]], ["steam", [[2, "2 vol"]]])),
        q("4fd61faf-3c85-4441-8216-36e784480cad", { trap: "One compound is described, so it is definite proportions. Multiple proportions needs two compounds." }),
        q("a3140a00-e79a-4ce7-9d63-90f068976241", after(columns(["H₂O", [[16, "O 16"], [2, "H 2"]]], ["H₂O₂", [[32, "O 32"], [2, "H 2"]]])), { faster: "Two compounds of the same two elements: multiple proportions. No calculation needed." }),
        q("fc3e552e-7d31-41bd-8e7b-421179125851", { trap: "Na₂S and NaF both hold sodium, so they look like a pair. The second elements differ: S and F." }),
      ],
      build: [
        idea("Units and properties", undefined, ["Seven base units: m, kg, s, K, mol, A, cd (luminous intensity).", "A derived unit comes from the formula of the quantity.", r`Pressure is $\text{N m}^{-2}$. Viscosity is pressure × time.`, "Intensive: same for any amount (density). Extensive: grows with amount (mass)."], reactionChain("force in N", ["÷ area in m²", "", "N m⁻²"])),
        q("70761336-dfaa-49e9-aeae-b294978d5c1f", { trap: r`(a) puts $\text{s}^{-1}$. Viscosity is pressure × time: $\text{N m}^{-2} \times \text{s}$.` }),
        q("6b49e4ae-d9f3-4032-a46f-a3fd7507efca", after(reactionChain("volume (dm³)", ["÷ time (s)", "", "rate"])), { faster: r`Any rate ends in $\text{s}^{-1}$. A gas is measured by volume: $\text{dm}^3\,\text{s}^{-1}$.` }),
        q("2a4bda00-4001-4551-af6e-ab0e904950ea", undefined, { trap: "Heat capacity grows with the amount, specific heat does not. So (d) is a mixed pair." }),
      ],
      exam: [
        idea("Average atomic mass", r`\bar m = \sum m_i f_i`, ["Multiply each isotope mass by its fraction.", "Add. The fractions add to 1.", "The average lies nearer the common isotope."], balls(["B-10", 1], ["B-11", 4])),
        q("3100c786-6cf8-4d1c-bfd3-4e17c08f902f", after(numberLine(35, 37, [35, "35"], [37, "37"], [35.5, "average 35.5"])), { trap: "25%, 75% is the pair the wrong way round. That average is 36.5.", faster: "35.5 is nearer 35, so Cl-35 is the larger share." }),
        idea("Percentage by mass", r`\%\,X = \dfrac{\text{atoms of X} \times \text{atomic mass}}{\text{molar mass}} \times 100`, ["Count the atoms of the element first.", "All the percentages add to 100.", "Atom economy = formula mass of wanted product ÷ that of all reactants × 100."], bars(split("water, 18 g", [2, "H"], [16, "O 16"]))),
        q("a19b7eb7-0531-44e5-bb84-bc1ff7204343", after(bars(split("NaOH = 100%: Na, O and H", [23, "Na 57.5%"], [16, "O 40%"], [1, "H"]))), { trap: "16 is the mass of oxygen in one mole. The question asks for the percentage." }),
        challenge("3654abf2-7a21-42d5-81b1-e12c3decdf7f", after(bars(split("Al₂(SO₄)₃", [54, "Al 54"], [96, "S 96"], [192, "O 192"]))), { faster: "Al : S by mass is 54 : 96 = 9 : 16. So Al = 4 × 9 ÷ 16." }),
      ],
      close: [
        wrong("Plain average of isotopes", r`Cl: $\dfrac{35 + 37}{2} = 36$`, r`$0.75 \times 35 + 0.25 \times 37 = 35.5$.`, numberLine(35, 37, [35, "35"], [37, "37"], [35.5, "35.5 right"], [36, "36 wrong"])),
        recap("One compound, one ratio: definite proportions.", "Same two elements, two compounds: multiple.", "Candela: luminous intensity.", "Weight each isotope by its abundance."),
        ...homework("24c25d49-7121-46f0-bced-5335b3b0ea79", "bc00dd01-2b46-41a3-bc79-630a4b784a76", "7830f3a7-9062-48cc-9813-664fe669ded8", "425affef-dab0-4f31-b57b-fbff0c8bb241", "e277c77e-9083-4d80-9825-79a5a50b2878", "694cb076-af0c-42be-8828-3aaf5b905d10"),
      ],
    },
    {
      title: "The mole",
      goal: "Go between mass, moles, molecules, atoms, ions and electrons.",
      recall: [
        ask("Molar mass", r`Find the molar mass of CO₂. (C 12, O 16)`, r`$12 + 2 \times 16 = 44\ \text{g mol}^{-1}$.`, undefined, after(bars(split("CO₂, 44 g", [12, "C 12"], [16, "O 16"], [16, "O 16"])))),
        ask("How many lots", "One mole of water is 18 g. How many moles are in 36 g?", "2 mol.", undefined, after(columns(["36 g water", [[18, "1 mol"], [18, "1 mol"]]]))),
      ],
      basic: [
        ask("A mole of water", r`1 mol is $6.022 \times 10^{23}$ particles. How many molecules are in 2 mol of water?`, r`$1.2044 \times 10^{24}$.`, undefined, after(bars(split("2 mol", [1, "1 mol"], [1, "1 mol"])))),
        idea("The mole", r`n = \dfrac{m}{M}, \qquad N = n\,N_A`, [r`1 mol holds $N_A = 6.022 \times 10^{23}$ particles.`, "M is the molar mass in g per mol.", "Put the mass in grams first: 1 kg = 1000 g.", "Mass ↔ moles ↔ particles. Always pass through moles."], reactionChain("mass", ["÷ M", "", "moles"], [NA, "", "particles"])),
        q("10ad2364-0897-48ce-a4a3-d35810c661bc", after(reactionChain("69 g Na", ["÷ 23", "", "3.0 mol"])), { trap: "0.3 comes from reading the mass as 6.9 g. It is 69 g." }),
        q("fc88a9a8-9223-4b1b-99af-e3b1c5815385", after(reactionChain("2.5 mol", ["× 17", "", "42.5 g"], ["÷ 1000", "", "0.0425 kg"])), { faster: "2.5 × 17 = 42.5. Only one option has those digits." }),
      ],
      build: [
        ask("Atoms in one molecule", "How many atoms are in one molecule of NH₃?", "4 atoms: 1 N and 3 H.", undefined, after(balls(["N", 1], ["H", 3]))),
        idea("Molecules and atoms", r`\text{atoms} = n \times N_A \times (\text{atoms in one molecule})`, [r`$n N_A$ counts molecules or formula units.`, "For atoms, multiply by the atoms in one.", "For ions, count the ions in one formula unit.", "For electrons, add the atomic numbers."], reactionChain("molecules", ["× atoms in one", "", "atoms"])),
        q("a1a07228-99d6-48e7-9850-36b4128a8348", after(reactionChain("5.4 g urea", ["÷ 60", "", "0.09 mol"], [NA, "", "5.42×10²²"]))),
        q("b5e97be7-8330-4076-924a-835072308205", after(balls(["C", 6], ["H", 12], ["O", 6])), { faster: r`$0.35 \times 6 = 2.1$ mol of C, and $2.1 \times 6 \approx 12.6$. So $1.26 \times 10^{24}$.` }),
        q("e80a0aea-d6a9-4537-a3ff-97dc71384502", after(balls(["Ca²⁺", 1], ["Cl⁻", 2])), { trap: r`$4N_A$ counts the Cl⁻ ions. The question asks for Ca²⁺.` }),
        q("a9b58988-b098-46f1-996a-b440bd04f759", after(balls(["N", 2], ["H", 4], ["O", 3])), { trap: "0.1 mol is the moles of the compound. Each formula unit has 2 N atoms." }),
      ],
      exam: [
        q("66536b44-67ee-4f07-a2cb-49c39ccef94a", after(balls(["C electrons", 6], ["H electrons", 4])), { trap: r`$6.022 \times 10^{23}$ counts atoms ($0.2 \times 5 \times N_A$). Each CH₄ has 10 electrons.` }),
        idea("One single particle", r`\text{mass of one} = \dfrac{M}{N_A}, \qquad 1\,\text{u} = 1.66 \times 10^{-24}\,\text{g}`, ["One atom of mass A u weighs A × 1.66 × 10⁻²⁴ g.", "For volume of one molecule, divide its mass by density."], reactionChain("molar mass", ["÷ 6.022×10²³", "", "one particle"])),
        q("5e97cb48-673d-469b-a7fa-eb8dd30abe2a", after(reactionChain("10 u", ["× 1.66×10⁻²⁴", "", "1.66×10⁻²³ g"])), { faster: "Multiply 1.66 by 10 and keep the power: no division needed." }),
        challenge("1bc8fc26-87a1-406c-83f1-e62439bffc56", after(reactionChain("18 g water", ["÷ 6.022×10²³", "", "1 molecule"], ["÷ density 1", "", "volume"])), { faster: r`Density is 1, so volume in $\text{cm}^3$ equals mass in g: about $18 \div 6 \times 10^{-23} = 3 \times 10^{-23}$.` }),
      ],
      close: [
        wrong("Molecules for atoms", r`2 mol of NH₃ has $2N_A$ atoms.`, r`$2N_A$ molecules, and $8N_A$ atoms.`, columns(["molecules", [[2, "2 mol"]]], ["atoms", [[8, "8 mol"]]])),
        recap("Mass in grams, then n = m ÷ M.", "Molecules = n × Avogadro's number.", "Atoms, ions, electrons: multiply by the count in one.", "One particle: divide M by Avogadro's number."),
        ...homework("7302cbf0-bada-4ce8-950a-0557539be38d", "b1cdbcb4-1717-4a4a-add4-023de1233a12", "65833922-fcec-40e2-94d5-9e882947d290", "78414757-f2e1-4a3d-85d6-d6aa8bd2e580", "f9c900a9-267a-4a8e-971f-e53260be9e27", "4bfc7dce-4603-4c74-b8f2-8aa8cb8e16a6"),
      ],
    },
    {
      title: "Gases at STP and comparing samples",
      goal: "Use 22.4 dm³ per mole, find M from a gas, and say which sample holds more.",
      recall: [
        ask("Moles first", r`How many moles are in 8 g of O₂?`, r`$\dfrac{8}{32} = 0.25$ mol.`, undefined, after(reactionChain("8 g O₂", ["÷ 32", "", "0.25 mol"]))),
        ask("Change the unit", r`How many $\text{dm}^3$ are in $1\,\text{m}^3$?`, r`$1000\,\text{dm}^3$.`, undefined, after(reactionChain("1 m³", ["× 1000", "", "1000 dm³"]))),
      ],
      basic: [
        ask("Two moles of gas", r`1 mol of a gas fills $22.4\,\text{dm}^3$ at STP. What do 2 mol fill?`, r`$44.8\,\text{dm}^3$, for any gas.`, undefined, after(equalParts(["2 mol", 2, "22.4"]))),
        idea("Molar volume", r`n = \dfrac{V\,(\text{dm}^3)}{22.4}`, [r`At STP, 1 mol of ANY gas fills $22.4\,\text{dm}^3$.`, "Equal volumes at the same T and P: equal molecules.", "Use 22.4 only for a gas at STP. Some questions call it NTP.", r`$1\,\text{L} = 1\,\text{dm}^3 = 1000\,\text{mL}$.`], gasLaw("avogadro")),
        q("c4cbe5b9-d7fa-4e1f-93db-a4af6140db50", after(equalParts(["NH₃, 3 mol", 3, "22.4"])), { faster: "3 × 22 is 66: only 67.2 is near." }),
        q("a84e5a76-9844-49f7-b94f-951127aaf0b1", after(reactionChain("1 m³", ["× 1000", "", "1000 dm³"], ["÷ 22.4", "", "44.6 mol"])), { trap: r`$1\,\text{m}^3$ is $1000\,\text{dm}^3$, not $1\,\text{dm}^3$.` }),
      ],
      build: [
        idea("Through moles", r`M = \dfrac{m \times 22.4}{V}`, ["Volume → moles → molecules or mass.", "A gas with mass and volume: find M, then name it.", r`Vapour density: $M = 2 \times \text{V.D.}$`], reactionChain("volume", ["÷ 22.4", "", "moles"], ["× M", "", "mass"])),
        q("630cf97c-ae0d-4624-a6f7-c237b3a0b6b6", after(reactionChain("2.24 dm³", ["÷ 22.4", "", "0.1 mol"], ["× 4 × 6.022×10²³", "", "2.41×10²³"])), { trap: r`$6.022 \times 10^{22}$ is the number of molecules. Each NH₃ has 4 atoms.` }),
        q("c1bb7aba-dcc6-4401-8697-e9482b39ec05", after(reactionChain("4.48 dm³", ["÷ 22.4", "", "0.2 mol"], ["5.6 g ÷ 0.2", "", "M = 28"])), { faster: r`$4.48$ is one fifth of $22.4$, so $M = 5 \times 5.6 = 28$.` }),
        q("cc044b12-ef50-41a2-acbe-b5aa5d36b35d", after(columns(["H₂, M = 2", [[2, "2"]]], ["gas, V.D. 16", [[32, "M = 32"]]])), { trap: r`Taking 16 as the molar mass gives $11.2\,\text{dm}^3$, which is an option.` }),
      ],
      exam: [
        idea("Which holds more?", r`\text{atoms} \propto \dfrac{m}{M} \times (\text{atoms in one})`, ["Turn every option into moles.", "Molecules: compare the moles only.", "Atoms: multiply by atoms in one molecule."], balls(["O₂", 2], ["CH₄", 5])),
        q("a7656d1f-ffb0-4850-9bc0-74ae6769abb4", after(columns(["1 g H₂", [[0.5, "0.5"]]], ["14 g N₂", [[0.5, "0.5"]]], ["18 g H₂O", [[1, "1"]]], ["28 g N₂", [[1, "1"]]])), { trap: "H₂ is 2, so 1 g is half a mole. The pair must be 0.5 mol too." }),
        q("712eea62-aa64-4c45-8684-298bdf12e519", after(columns(["water", [[3, "3"]]], ["O₂", [[1.5, "1.5"]]], ["CO₂", [[1.5, "1.5"]]], ["CH₄", [[5, "5"]]])), { trap: "Water and methane are both 1 mol of molecules. Atoms differ: 3 and 5." }),
        q("fac4d032-925b-43ea-94b0-0e1d02990dc3", after(reactionChain("18 mL water", ["density 1", "", "18 g"], ["÷ 18", "", "1 mol"])), { trap: r`0.00224 L of vapour looks like the big STP number, but it is only $10^{-4}$ mol.` }),
        challenge("33d0e747-70b7-4d42-98a1-3204be498c5b", after(reactionChain("1 mL vapour", ["÷ 22400", "", "4.46×10⁻⁵ mol"], [NA, "", "2.69×10¹⁹"])), { trap: "This is vapour, not liquid water. Do not use 1 g per mL.", faster: r`$1\,\text{cm}^3$ of any gas at STP has $2.69 \times 10^{19}$ molecules. Learn this number.` }),
      ],
      close: [
        wrong("Wrong volume unit", r`$\dfrac{448\ \text{mL}}{22.4} = 20$ mol`, r`$448\ \text{mL} = 0.448\,\text{dm}^3$, so $0.02$ mol.`, reactionChain("448 mL", ["÷ 1000", "", "0.448 dm³"], ["÷ 22.4", "", "0.02 mol"])),
        recap("22.4 dm³ per mole, gases at STP only.", "Molar mass = 2 × vapour density.", "Compare moles for molecules, moles × atoms for atoms.", "Convert mL and m³ first."),
        ...homework("63274777-0528-4d74-ae82-f080039ac4c0", "237d67de-436c-4ca2-9c1f-d31b4eef925a", "b408f7fd-2445-4543-808f-f936e5a97432", "88af436c-07a5-40c4-bfed-8b31ff51ad29", "1ebffeef-abb7-4d30-a6c6-43061b2c64cf", "aee851b3-bc06-412a-aa3d-37a9e5480ccc"),
      ],
    },
    {
      title: "Equations and solutions",
      goal: "Use a balanced equation to find mass, volume or particles, and handle a limiting reagent and mole fraction.",
      recall: [
        ask("Balance it", r`Balance $\text{KClO}_3 \to \text{KCl} + \text{O}_2$.`, r`$2\,\text{KClO}_3 \to 2\,\text{KCl} + 3\,\text{O}_2$.`, undefined, reactionChain("KClO₃", ["heat", "", "KCl + O₂"])),
        ask("Burn methane", r`How many moles of O₂ burn 1 mol of CH₄ to CO₂ and water?`, r`2 mol: $\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}$.`, undefined, after(equalParts(["CH₄", 1, "1 mol"], ["O₂", 2, "1 mol"]))),
      ],
      basic: [
        ask("Scale it", r`$2\,\text{KClO}_3$ gives $3\,\text{O}_2$. How much KClO₃ gives 6 mol of O₂?`, "4 mol. Both sides double.", undefined, after(equalParts(["KClO₃", 4, "1 mol"], ["O₂", 6, "1 mol"]))),
        idea("Read the ratio", r`2\,\text{KClO}_3 \to 2\,\text{KCl} + 3\,\text{O}_2`, ["The numbers in front count moles, never grams.", "2 mol of KClO₃ give 3 mol of O₂.", "So KClO₃ needed = two thirds of the O₂ made."], equalParts(["KClO₃", 2, "1 mol"], ["O₂", 3, "1 mol"])),
        q("915bd85a-0104-4628-b605-10ecc15b84d6", after(equalParts(["KClO₃, 1/3 mol", 2, "1/6"], ["O₂, 0.5 mol", 3, "1/6"])), { faster: r`22.4 L of O₂ needs $\frac23$ mol. Half the volume needs half: $\frac13$.` }),
        q("ef72171a-88b8-4c02-b86c-0a7ea7ffeee7", after(reactionChain("4.48 dm³ H₂", ["÷ 22.4", "", "0.2 mol"], ["1 : 1", "", "0.2 mol Mg"], ["× 24", "", "4.8 g"])), { trap: "The 2 in 2HCl does not enter: Mg and H₂ are 1 : 1." }),
        q("349362ae-67bf-4e48-8262-e9c8233c9383", after(reactionChain("0.25 mol CH₄", ["× 2", "", "0.5 mol O₂"], ["× 22.4", "", "11.2 dm³"])), { faster: "CH₄ takes 2 O₂: 0.25 × 2 = 0.5 mol, which is half of 22.4." }),
      ],
      build: [
        idea("Three steps", r`\text{given} \to \text{moles} \to \text{moles wanted} \to \text{answer}`, ["Turn what is given into moles.", "Use the ratio from the balanced equation.", "Turn back into grams, litres or particles."], reactionChain("given", ["to moles", "", "moles"], ["ratio", "", "wanted"], ["× M, 22.4", "", "answer"])),
        q("7f12cfb6-9fdf-4371-9879-f1d944f3d71a", after(reactionChain("1 mol O₂", ["× 2/3", "", "0.667 mol KClO₃"], ["× 122.5", "", "81.67 g"])), { trap: "122.5 g is 1 mol of KClO₃. One mole of O₂ needs only two thirds of that." }),
        q("5e54303f-45ea-4e15-908c-8bf1181e0c97", after(reactionChain("3.4 g NH₃", ["÷ 17", "", "0.2 mol"], ["× 3/2", "", "0.3 mol H₂"])), { trap: r`$1.2044 \times 10^{23}$ is the NH₃ molecules. H₂ is $\frac32$ of that.` }),
        q("e938688d-ba0c-45c0-92ba-bb0d201c1585", after(columns(["N₂", [[10, "10 dm³"]]], ["H₂", [[30, "30 dm³"]]], ["NH₃", [[20, "20 dm³"]]])), { faster: "Gases at the same T and P: volumes go 1 : 3 : 2." }),
      ],
      exam: [
        idea("Limiting reagent and solutions", undefined, ["Find each reactant's moles. Divide by its number in the equation.", "The smallest is used up first: it decides the product.", "Mole fraction: moles of one ÷ total moles.", "Molarity M = moles in 1 L. x% (w/v) = x g in 100 mL."], columns(["N₂: 2 ÷ 1", [[2, "2"]]], ["H₂: 3 ÷ 3", [[1, "1"]]])),
        q("b82b669e-c460-4223-a34d-897eb2742c3d", after(reactionChain("0.1 M, 0.1 L", ["M × V", "", "0.01 mol"], ["× 106", "", "1.06 g"])), { faster: "1 L of 0.1 M needs 10.6 g. A tenth of a litre needs 1.06 g." }),
        q("625ed352-3671-4be5-b0b7-7761b0bad081", after(bars(split("ethanol 1 mol + water 10 mol", [1, "C₂H₅OH"], [10, "water 10 mol"]))), { faster: "1 mol in 11 is a little under 0.1. Only one option is." }),
        challenge("f7e96f52-1d8e-474b-9d5a-ed7d37c2c06b", after(columns(["AgNO₃", [[0.05, "0.05 mol"]]], ["KCl", [[0.05, "0.05 mol"]]], ["AgCl", [[0.05, "0.05 mol"]]])), { trap: "14 g adds the two moles together. They react 1 : 1, so only 0.05 mol of AgCl forms." }),
      ],
      close: [
        wrong("Grams in the ratio", r`2 : 3 means 2 g of KClO₃ give 3 g of O₂.`, "2 mol give 3 mol. Change grams to moles first.", columns(["2 mol KClO₃", [[245, "245 g"]]], ["3 mol O₂", [[96, "96 g"]]])),
        recap("Balance first.", "The numbers count moles, and for gases volumes too.", "Limiting reagent: smallest moles ÷ number.", "Mole fraction divides by all the moles."),
        ...homework("03c7034d-bc14-4f61-b809-7534110b08da", "283ca157-107b-41df-a01d-3deab2e3e484", "6fa78d90-e7c7-46b2-a4b2-f433c6e79067", "9b0dfe82-7d53-4632-bf53-82064458c5bf", "27b539f1-8349-4e2c-a835-a0eab63ac8b2", "c983c81f-0e24-489b-a61b-519b5834d124"),
      ],
    },
  ]
);
