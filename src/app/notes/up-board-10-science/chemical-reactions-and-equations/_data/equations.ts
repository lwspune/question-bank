import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CR_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Writing and Balancing Chemical Equations",
  title: "Writing and Balancing Chemical Equations",
  oneLineDefinition:
    "How a reaction told in words becomes a balanced chemical equation: formulas first, then numbers in front of them until every atom is counted the same on both sides.",
  whyItMatters:
    "5 questions. The 2025 papers gave word equations to write as balanced equations (calcium hydroxide with carbon dioxide; aluminium with copper chloride and magnesium with hydrochloric acid). The 2026 papers asked to balance iron with steam, once as an MCQ and once as a two-mark answer, and to complete and balance the reaction of manganese dioxide with hydrochloric acid.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utscr-balancing",
      name: "Balancing an equation by hit and trial",
      intuition:
        "A reaction only shuffles atoms into new partners. No atom is made and none is lost, so whatever goes in on the left must come out on the right. You balance an equation by changing the number in front of a formula, never the formula itself.",
      definition:
        "- **Law of conservation of mass:** mass is neither created nor destroyed in a chemical reaction, so each element has the same number of atoms on both sides of a balanced equation.\n" +
        "- An equation with the right formulas but unequal atoms is a **skeletal equation**.\n" +
        "- **Hit-and-trial method:** count the atoms of each element on both sides; start with the formula that has the most atoms; balance one element at a time with a number in front of a formula; use the smallest whole numbers; recount every element at the end.\n" +
        "- Count the atoms inside a bracket: Al₂(SO₄)₃ has 2 Al, 3 S and 12 O.",
      formula: {
        label: "An equation is balanced when, for every element",
        latex: "\\text{atoms on the left} = \\text{atoms on the right}",
      },
      authoredExample: {
        prompt: "Balance: Al + O₂ → Al₂O₃.",
        steps: [
          "Count: Al 1 on the left, 2 on the right; O 2 on the left, 3 on the right.",
          "Oxygen comes in pairs on the left and threes on the right. The smallest number both go into is 6, so take 3 O₂ and 2 Al₂O₃: \\(\\text{Al} + 3\\text{O}_2 \\rightarrow 2\\text{Al}_2\\text{O}_3\\).",
          "Now Al is 4 on the right, so take 4 Al: \\(4\\text{Al} + 3\\text{O}_2 \\rightarrow 2\\text{Al}_2\\text{O}_3\\).",
          "Check: Al 4 = 4; O 6 = 6.",
        ],
        answer: "4Al + 3O₂ → 2Al₂O₃",
      },
      selfCheckExample: {
        prompt: "Balance: Al + H₂SO₄ → Al₂(SO₄)₃ + H₂.",
        steps: [
          "Al₂(SO₄)₃ has 2 Al and 3 SO₄ groups, so take 2 Al and 3 H₂SO₄.",
          "The left now has 6 H, so take 3 H₂ on the right: \\(2\\text{Al} + 3\\text{H}_2\\text{SO}_4 \\rightarrow \\text{Al}_2(\\text{SO}_4)_3 + 3\\text{H}_2\\).",
          "Check: Al 2 = 2; S 3 = 3; O 12 = 12; H 6 = 6.",
        ],
        answer: "2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂",
      },
      practiceSet: [
        { prompt: "Balance: Na + H₂O → NaOH + H₂.", answer: "2Na + 2H₂O → 2NaOH + H₂" },
        { prompt: "Balance: P + O₂ → P₂O₅.", answer: "4P + 5O₂ → 2P₂O₅ (P 4 = 4, O 10 = 10)" },
        { prompt: "Balance: Fe + Cl₂ → FeCl₃.", answer: "2Fe + 3Cl₂ → 2FeCl₃ (Fe 2 = 2, Cl 6 = 6)" },
      ],
      pyqExampleId: "a33ced47-b186-46ed-8abf-d506a82c9657",
      traps: [
        {
          title: "Changing a formula to make it balance",
          body: "Writing O₃ for O₂ or AlO for Al₂O₃ changes the substance. Only the number in front of a formula may change.",
        },
        {
          title: "Stopping before the last recount",
          body: "Fixing one element often upsets another. In a coefficient MCQ, recount every element of every option you pick; hydrogen and oxygen are the ones most often left unequal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscr-word-to-equation",
      name: "From a word equation to a balanced equation",
      intuition:
        "Many UP questions give the reaction in words: \"zinc + silver nitrate → zinc nitrate + silver\". Swap each name for its formula, then balance. The names tell you the substances; the balancing is your job.",
      definition:
        "- **Step 1:** write the correct formula for each name. Get the valencies right first (zinc nitrate is Zn(NO₃)₂, aluminium chloride is AlCl₃).\n" +
        "- **Step 2:** balance by hit and trial.\n" +
        "- **State symbols** may be added: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.\n" +
        "- A condition such as heat, sunlight or electricity is written over the arrow.",
      formula: {
        label: "An equation with states and a condition",
        latex: "2\\text{KClO}_3(s) \\xrightarrow{\\text{Heat}} 2\\text{KCl}(s) + 3\\text{O}_2(g)",
      },
      authoredExample: {
        prompt: "Write a balanced equation: calcium + water → calcium hydroxide + hydrogen.",
        steps: [
          "Formulas: calcium Ca, water H₂O, calcium hydroxide Ca(OH)₂, hydrogen H₂.",
          "Skeletal: \\(\\text{Ca} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2 + \\text{H}_2\\).",
          "Ca(OH)₂ has 2 O, so take 2 H₂O. The left now has 4 H, and the right has 2 + 2 = 4 H.",
          "Check: Ca 1 = 1; O 2 = 2; H 4 = 4.",
        ],
        answer: "Ca + 2H₂O → Ca(OH)₂ + H₂",
      },
      selfCheckExample: {
        prompt: "Write a balanced equation: hydrogen + chlorine → hydrogen chloride.",
        steps: [
          "Skeletal: \\(\\text{H}_2 + \\text{Cl}_2 \\rightarrow \\text{HCl}\\).",
          "HCl has one H and one Cl, so take 2 HCl.",
        ],
        answer: "H₂ + Cl₂ → 2HCl",
      },
      practiceSet: [
        { prompt: "Write a balanced equation: sodium + chlorine → sodium chloride.", answer: "2Na + Cl₂ → 2NaCl" },
        { prompt: "What does (aq) written after NaCl tell you?", answer: "That the sodium chloride is dissolved in water" },
        { prompt: "Write a balanced equation: copper + oxygen → copper oxide.", answer: "2Cu + O₂ → 2CuO" },
      ],
      pyqExampleId: "97ed42e0-3f81-4051-81ce-af5fdd0390bf",
      traps: [
        {
          title: "A wrong formula before balancing",
          body: "If zinc nitrate is written ZnNO₃ or aluminium chloride AlCl, no balancing can save the answer. Work out each formula from the valencies first.",
        },
        {
          title: "Writing (aq) for water",
          body: "Water itself is (l). (aq) means dissolved in water, so it belongs to a solution such as CuCl₂(aq).",
        },
      ],
    },
  ],
};
