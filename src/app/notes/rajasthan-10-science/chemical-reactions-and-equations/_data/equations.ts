import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CR_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Writing and Balancing Chemical Equations",
  title: "Writing and Balancing Chemical Equations",
  oneLineDefinition:
    "A chemical equation shows a reaction in symbols; it is balanced when every element has the same number of atoms on the left and on the right, fixed only by numbers placed in front of the formulas.",
  whyItMatters:
    "3 questions. The same one-mark MCQ came in 2024 and again in 2026: the coefficient of Fe when iron and steam give Fe₃O₄ and hydrogen. The 2026 paper also gave zinc with sulphuric acid in words and asked for the balanced equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtscr-balance",
      name: "Balancing by counting atoms",
      intuition:
        "Think of atoms as beads. A reaction only takes the beads off one string and puts them on new strings. No bead is made and no bead is lost. So you count each kind of bead on both sides, and if the counts differ, you add whole strings (a number in front of a formula) until they match.",
      definition:
        "- **Law of conservation of mass:** mass is neither created nor destroyed in a chemical reaction, so the atoms of each element must be equal on both sides.\n" +
        "- An equation with the right formulas but unequal atoms is an **unbalanced** or **skeletal** equation.\n" +
        "- **Hit and trial:** make a table of atoms on each side; begin with the formula that has the most atoms; balance one element at a time; recount everything at the end.\n" +
        "- Change only the number in front of a formula (the coefficient). Never change a small number written inside a formula.\n" +
        "- (g) after H₂O means water is used as steam; (s), (l) and (aq) mean solid, liquid and a solution in water.",
      formula: {
        label: "For every element in a balanced equation",
        latex: "\\text{atoms on the reactant side} = \\text{atoms on the product side}",
      },
      authoredExample: {
        prompt: "Balance the equation for burning ethane: C₂H₆ + O₂ → CO₂ + H₂O.",
        steps: [
          "C₂H₆ has 2 C and 6 H. Take 2 CO₂ for the carbon and 3 H₂O for the hydrogen.",
          "Oxygen on the right is now 2 × 2 + 3 × 1 = 7 atoms, an odd number. O₂ comes in pairs, so double everything.",
          "Take 2 C₂H₆, 4 CO₂ and 6 H₂O. Oxygen on the right is 4 × 2 + 6 = 14 atoms, so take 7 O₂.",
          "\\(2\\text{C}_2\\text{H}_6 + 7\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 6\\text{H}_2\\text{O}\\)",
          "Check: C 4 = 4; H 12 = 12; O 14 = 14.",
        ],
        answer: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O",
      },
      selfCheckExample: {
        prompt: "Balance: Na + H₂O → NaOH + H₂.",
        steps: [
          "H₂ on the right brings hydrogen in pairs. Try 2 H₂O on the left.",
          "2 H₂O give 2 O, so take 2 NaOH; then take 2 Na.",
          "\\(2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2\\)",
          "Check: Na 2 = 2; O 2 = 2; H 4 = 2 + 2.",
        ],
        answer: "2Na + 2H₂O → 2NaOH + H₂",
      },
      practiceSet: [
        { prompt: "Balance: N₂ + H₂ → NH₃.", answer: "N₂ + 3H₂ → 2NH₃ (N 2 = 2, H 6 = 6)" },
        { prompt: "Balance: H₂O₂ → H₂O + O₂.", answer: "2H₂O₂ → 2H₂O + O₂ (H 4 = 4, O 4 = 2 + 2)" },
        { prompt: "Balance: Fe + Cl₂ → FeCl₃.", answer: "2Fe + 3Cl₂ → 2FeCl₃ (Fe 2 = 2, Cl 6 = 6)" },
      ],
      pyqExampleId: "1c0f8e2e-27e9-45d5-b75c-7c77eea14e2e",
      traps: [
        {
          title: "Fixing a count by changing a formula",
          body: "Turning H₂O into H₂O₂ to get one more oxygen makes hydrogen peroxide, a new substance. Only the coefficient in front may change.",
        },
        {
          title: "Reading the coefficient of the wrong substance",
          body: "An MCQ may ask for the coefficient of one substance only. Balance the whole equation first, then read off the number in front of the formula that was asked.",
        },
        {
          title: "Stopping before the final count",
          body: "Balancing hydrogen often spoils oxygen. Write the atom count of every element under the answer; it takes ten seconds and catches most slips.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtscr-word-equation",
      name: "From a word equation to a balanced equation",
      intuition:
        "A word equation names the substances but gives no symbols. You do two jobs in order: first change every name into its correct formula, then balance. If a formula is wrong, no amount of balancing can save the answer.",
      definition:
        "- A **word equation** writes reactants and products by name, with an arrow between them.\n" +
        "- **Step 1:** write each formula from the valencies. Sodium sulphate is Na₂SO₄; calcium hydroxide is Ca(OH)₂.\n" +
        "- **Step 2:** write the skeletal equation. **Step 3:** balance it and count again.\n" +
        "- Hydrogen, oxygen, nitrogen and chlorine gases are written as H₂, O₂, N₂ and Cl₂.\n" +
        "- A condition such as heat goes over the arrow; a state symbol goes after each formula when asked.",
      formula: {
        label: "A word equation in symbols, with states",
        latex: "2\\text{NaOH}(aq) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{Na}_2\\text{SO}_4(aq) + 2\\text{H}_2\\text{O}(l)",
      },
      authoredExample: {
        prompt: "Write a balanced equation: sodium hydroxide + sulphuric acid → sodium sulphate + water.",
        steps: [
          "Formulas: NaOH, H₂SO₄, Na₂SO₄, H₂O.",
          "Skeletal: \\(\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + \\text{H}_2\\text{O}\\).",
          "Na₂SO₄ needs 2 Na, so take 2 NaOH. The left now has 4 H, so take 2 H₂O.",
          "\\(2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}\\)",
          "Check: Na 2 = 2; S 1 = 1; O 6 = 4 + 2; H 4 = 4.",
        ],
        answer: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O",
      },
      selfCheckExample: {
        prompt: "Write a balanced equation: calcium + water → calcium hydroxide + hydrogen.",
        steps: [
          "Skeletal: \\(\\text{Ca} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2 + \\text{H}_2\\).",
          "Ca(OH)₂ has 2 O, so take 2 H₂O.",
          "Check: Ca 1 = 1; O 2 = 2; H 4 = 2 + 2.",
        ],
        answer: "Ca + 2H₂O → Ca(OH)₂ + H₂",
      },
      practiceSet: [
        { prompt: "Write a balanced equation: hydrogen + chlorine → hydrogen chloride.", answer: "H₂ + Cl₂ → 2HCl" },
        { prompt: "Write a balanced equation: sodium + oxygen → sodium oxide.", answer: "4Na + O₂ → 2Na₂O" },
        { prompt: "What does the symbol (aq) after a formula mean?", answer: "The substance is dissolved in water (an aqueous solution)" },
      ],
      pyqExampleId: "fa573863-89af-4a2a-9b5d-0804cb85defd",
      traps: [
        {
          title: "A formula built from a wrong valency",
          body: "NaSO₄ for sodium sulphate or CaOH for calcium hydroxide loses the mark before balancing even starts. Cross the valencies first.",
        },
        {
          title: "Writing a gas as one atom",
          body: "Hydrogen given off is H₂, not H. A single H on the product side makes the equation wrong even when the count looks right.",
        },
      ],
    },
  ],
};
