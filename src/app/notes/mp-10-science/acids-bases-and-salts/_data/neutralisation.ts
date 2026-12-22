import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_AB_NEUTRALISATION_NOTE: SubtopicNote = {
  subtopicName: "Neutralisation and Salt Formation",
  title: "Neutralisation: an Acid Meets a Base",
  oneLineDefinition:
    "An acid and a base react and cancel each other's effect, giving a salt and water.",
  whyItMatters:
    "1 question: the 2025 paper asked you to define a neutralisation reaction and write one example. A full answer is the definition in one sentence plus one balanced equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsab-neutralise",
      name: "Neutralisation reaction",
      intuition:
        "An acid gives hydrogen ions in water and a base gives hydroxide ions. When the two meet, these ions join to make water, so the acid stops behaving as an acid and the base stops behaving as a base. The other two parts stay in the solution as a salt.",
      definition:
        "- **Neutralisation:** the reaction between an acid and a base that gives a **salt and water**.\n" +
        "- **Acid:** gives H⁺ ions in water (they join water as H₃O⁺). **Base:** gives OH⁻ ions in water.\n" +
        "- The real change in each neutralisation is H⁺ + OH⁻ → H₂O. The reaction releases heat.\n" +
        "- A metal oxide such as copper oxide also reacts with an acid to give a salt and water, so metal oxides are basic.\n" +
        "- **In daily life:** an antacid such as milk of magnesia neutralises extra acid in the stomach, and baking soda rubbed on an ant sting neutralises its acid.",
      formula: {
        label: "Word equation",
        latex: "\\text{Acid} + \\text{Base} \\rightarrow \\text{Salt} + \\text{Water}",
      },
      authoredExample: {
        prompt: "Milk of magnesia, Mg(OH)₂, neutralises hydrochloric acid in the stomach. Write the balanced equation and name the salt.",
        steps: [
          "Acid + base → salt + water: \\(\\text{Mg(OH)}_2 + \\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\text{O}\\).",
          "MgCl₂ has two Cl, so take 2HCl. Then there are 4 H on the left, so take 2H₂O.",
          "\\(\\text{Mg(OH)}_2 + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + 2\\text{H}_2\\text{O}\\).",
          "The salt is magnesium chloride.",
        ],
        answer: "Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O; magnesium chloride",
      },
      selfCheckExample: {
        prompt: "Potassium hydroxide solution is added to dilute nitric acid. Write the balanced equation and name the salt formed.",
        steps: [
          "KOH is the base and HNO₃ the acid; they give a salt and water.",
          "\\(\\text{KOH} + \\text{HNO}_3 \\rightarrow \\text{KNO}_3 + \\text{H}_2\\text{O}\\). One K, one N, four O and two H on each side: balanced.",
          "The salt is potassium nitrate.",
        ],
        answer: "KOH + HNO₃ → KNO₃ + H₂O; potassium nitrate",
      },
      practiceSet: [
        { prompt: "Which two ions join in every neutralisation, and what do they form?", answer: "H⁺ from the acid and OH⁻ from the base; they form water" },
        { prompt: "Is heat given out or taken in during neutralisation?", answer: "Heat is given out" },
        { prompt: "Name the salt formed when calcium hydroxide neutralises sulphuric acid.", answer: "Calcium sulphate, CaSO₄ (with water)" },
      ],
      pyqExampleId: "4841112a-3bca-408c-9825-6795413babd1",
      traps: [
        {
          title: "A definition that leaves out water",
          body: "Write \"acid + base gives salt AND water\". \"Acid + base gives salt\" alone is incomplete and loses the mark.",
        },
        {
          title: "An example without an equation",
          body: "\"Antacid in the stomach\" is a use, not an example of the reaction. For \"write one example\", give one balanced equation with the names of the acid, base and salt.",
        },
      ],
    },
  ],
};
