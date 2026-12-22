import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CR_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Writing and Balancing Chemical Equations",
  title: "Writing and Balancing Chemical Equations",
  oneLineDefinition:
    "Turning a reaction into symbols: the right formula for every substance first, then whole numbers in front of the formulas until each element has the same number of atoms on both sides.",
  whyItMatters:
    "5 questions. Question 21 of the 2025 and 2026 papers came from this page, both the main question and its OR: balance four given equations, or write four reactions given in words as balanced equations. The 2023 paper asked for zinc with sulphuric acid as a balanced equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtscr-balance",
      name: "Balancing an equation by counting atoms",
      intuition:
        "In a reaction the atoms only change partners. Not one atom appears from nowhere and not one disappears. So the count of every element on the left must match the count on the right. You fix a count by putting a number in front of a formula. The formula itself you never touch.",
      definition:
        "- **Law of conservation of mass:** mass can neither be created nor destroyed in a chemical reaction. So a balanced equation has the same number of atoms of each element on both sides.\n" +
        "- An equation with correct formulas but unequal atom counts is a **skeletal equation**.\n" +
        "- **Steps (hit and trial):** list the atoms of each element on both sides; start with the biggest formula; balance one element at a time with a number in front of a formula; keep the numbers as small as possible; count every element again at the end.\n" +
        "- A number outside a bracket multiplies everything inside: Ca(NO₃)₂ has 1 Ca, 2 N and 6 O.\n" +
        "- If every count already matches, the equation is already balanced. Say so and show the count.",
      formula: {
        label: "A balanced equation, for each element",
        latex: "\\text{number of atoms in reactants} = \\text{number of atoms in products}",
      },
      authoredExample: {
        prompt: "Balance the equation for burning propane: C₃H₈ + O₂ → CO₂ + H₂O.",
        steps: [
          "Start with the biggest formula, C₃H₈. It has 3 C, so take 3 CO₂ on the right.",
          "It has 8 H, so take 4 H₂O on the right.",
          "Oxygen on the right is now 3 × 2 + 4 × 1 = 10 atoms. That needs 5 O₂ on the left.",
          "\\(\\text{C}_3\\text{H}_8 + 5\\text{O}_2 \\rightarrow 3\\text{CO}_2 + 4\\text{H}_2\\text{O}\\)",
          "Check: C 3 = 3; H 8 = 8; O 10 = 10.",
        ],
        answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      },
      selfCheckExample: {
        prompt: "Balance: Fe₂O₃ + CO → Fe + CO₂.",
        steps: [
          "Fe₂O₃ has 2 Fe, so take 2 Fe on the right.",
          "Each CO picks up one O from Fe₂O₃, which has 3 O. So take 3 CO and 3 CO₂.",
          "\\(\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\rightarrow 2\\text{Fe} + 3\\text{CO}_2\\)",
          "Check: Fe 2 = 2; C 3 = 3; O 3 + 3 = 6 on the left and 6 on the right.",
        ],
        answer: "Fe₂O₃ + 3CO → 2Fe + 3CO₂",
      },
      practiceSet: [
        { prompt: "Balance: KClO₃ → KCl + O₂.", answer: "2KClO₃ → 2KCl + 3O₂ (K 2 = 2, Cl 2 = 2, O 6 = 6)" },
        { prompt: "Balance: CH₄ + O₂ → CO₂ + H₂O.", answer: "CH₄ + 2O₂ → CO₂ + 2H₂O (C 1 = 1, H 4 = 4, O 4 = 4)" },
        { prompt: "Balance: Al(OH)₃ + HCl → AlCl₃ + H₂O.", answer: "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O (Al 1 = 1, Cl 3 = 3, H 6 = 6, O 3 = 3)" },
      ],
      pyqExampleId: "397ff96d-c03d-496c-a5af-2eb04df00a6f",
      traps: [
        {
          title: "Changing the small number inside a formula",
          body: "Writing H₂O₂ for H₂O, or CO for CO₂, makes a different substance. Only the big number in front of a formula may change.",
        },
        {
          title: "Forgetting the bracket",
          body: "In Ca(NO₃)₂ the 2 outside the bracket doubles both N and O: 2 N and 6 O, not 1 N and 3 O. Miscounting a bracket is the commonest reason a balanced answer is still wrong.",
        },
        {
          title: "No recount at the end",
          body: "Balancing one element often upsets another. A four-part balancing question gives a mark per part, so count every element of every part once more before moving on.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscr-word-statement",
      name: "From words to a balanced equation",
      intuition:
        "The MP paper often gives the reaction in words, such as \"calcium carbonate reacts with hydrochloric acid\". The words tell you which substances take part. Your two jobs are to write each formula correctly and then to balance.",
      definition:
        "- **Step 1:** write the formula of each substance from its valency. Potassium sulphate is K₂SO₄; calcium nitrate is Ca(NO₃)₂; aluminium chloride is AlCl₃.\n" +
        "- **Step 2:** write the skeletal equation with an arrow from reactants to products.\n" +
        "- **Step 3:** balance it by counting atoms.\n" +
        "- Gases such as hydrogen, oxygen, nitrogen and chlorine are written as molecules: H₂, O₂, N₂, Cl₂.\n" +
        "- **State symbols** may be added: (s) solid, (l) liquid, (g) gas, (aq) a solution in water. A condition such as heat or sunlight goes over the arrow.",
      formula: {
        label: "A word equation written with symbols and states",
        latex: "\\text{Zn}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{ZnCl}_2(aq) + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Write a balanced equation: aluminium reacts with hydrochloric acid to give aluminium chloride and hydrogen.",
        steps: [
          "Formulas: Al, HCl, AlCl₃, H₂.",
          "Skeletal: \\(\\text{Al} + \\text{HCl} \\rightarrow \\text{AlCl}_3 + \\text{H}_2\\).",
          "AlCl₃ needs 3 Cl, but H₂ comes in pairs. Take 2 AlCl₃ (6 Cl), so 6 HCl and 3 H₂.",
          "Then take 2 Al: \\(2\\text{Al} + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\).",
          "Check: Al 2 = 2; H 6 = 6; Cl 6 = 6.",
        ],
        answer: "2Al + 6HCl → 2AlCl₃ + 3H₂",
      },
      selfCheckExample: {
        prompt: "Write a balanced equation: calcium carbonate reacts with hydrochloric acid to give calcium chloride, water and carbon dioxide.",
        steps: [
          "Skeletal: \\(\\text{CaCO}_3 + \\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "CaCl₂ has 2 Cl, so take 2 HCl.",
          "Check: Ca 1 = 1; C 1 = 1; O 3 = 1 + 2; H 2 = 2; Cl 2 = 2.",
        ],
        answer: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",
      },
      practiceSet: [
        { prompt: "Write a balanced equation: potassium + chlorine → potassium chloride.", answer: "2K + Cl₂ → 2KCl" },
        { prompt: "Write a balanced equation: copper oxide + hydrogen → copper + water.", answer: "CuO + H₂ → Cu + H₂O (already balanced)" },
        { prompt: "What does (g) after a formula in an equation tell you?", answer: "That the substance is a gas" },
      ],
      pyqExampleId: "3eca9aea-f276-47d3-8f58-ad910a896a88",
      traps: [
        {
          title: "A wrong formula from a wrong valency",
          body: "KSO₄ for potassium sulphate or CaNO₃ for calcium nitrate cannot be saved by balancing. Work out every formula from the valencies before you put in any number.",
        },
        {
          title: "Sulphide or sulphate",
          body: "Hydrogen sulphide is H₂S; sulphuric acid is H₂SO₄. The ending of the name tells you whether oxygen is in the formula.",
        },
        {
          title: "Writing a gas as single atoms",
          body: "Hydrogen gas is H₂ and oxygen gas is O₂. An answer with H or O standing alone for the gas loses the mark even if the atoms are counted right.",
        },
      ],
    },
  ],
};
