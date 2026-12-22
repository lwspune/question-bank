import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CR_REDOX_NOTE: SubtopicNote = {
  subtopicName: "Oxidation and Reduction",
  title: "Oxidation and Reduction",
  oneLineDefinition:
    "A substance that gains oxygen or loses hydrogen is oxidised; one that loses oxygen or gains hydrogen is reduced; in a redox reaction both happen together.",
  whyItMatters:
    "2 questions: an MCQ in 2025 on what happens to copper oxide when heated in hydrogen, and in 2024 the substances oxidised and reduced when zinc oxide is heated with carbon, paired with rancidity. Name each substance and say what it gains or loses.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscr-gain-lose",
      name: "Spotting what is oxidised and what is reduced",
      intuition:
        "Follow the oxygen. In a redox reaction oxygen is handed from one substance to another: the giver is reduced, the taker is oxidised. If hydrogen is moving instead, it works the other way round.",
      definition:
        "- **Oxidation:** a substance **gains oxygen** or **loses hydrogen**.\n" +
        "- **Reduction:** a substance **loses oxygen** or **gains hydrogen**.\n" +
        "- In a **redox** (oxidation-reduction) reaction, one reactant is oxidised while another is reduced.\n" +
        "- Heating copper powder in air: copper gains oxygen and is **oxidised** to black copper(II) oxide.\n" +
        "- Name the **substance** (a reactant) that is oxidised or reduced, not the product.",
      formula: {
        label: "Zinc oxide heated with carbon",
        latex: "\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}",
        symbols: [
          { symbol: "\\(\\text{C}\\)", meaning: "gains oxygen, so it is oxidised" },
          { symbol: "\\(\\text{ZnO}\\)", meaning: "loses oxygen, so it is reduced" },
        ],
      },
      authoredExample: {
        prompt: "In \\(\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + 2\\text{H}_2\\text{O} + \\text{Cl}_2\\), which substance is oxidised and which is reduced?",
        steps: [
          "MnO₂ becomes MnCl₂: it loses oxygen, so MnO₂ is reduced.",
          "HCl becomes Cl₂: it loses hydrogen, so HCl is oxidised.",
          "One reactant is oxidised and the other reduced, so this is a redox reaction.",
        ],
        answer: "HCl is oxidised; MnO₂ is reduced",
      },
      selfCheckExample: {
        prompt: "In \\(\\text{H}_2\\text{S} + \\text{Cl}_2 \\rightarrow 2\\text{HCl} + \\text{S}\\), which substance is oxidised and which is reduced?",
        steps: [
          "H₂S becomes S: it loses hydrogen, so H₂S is oxidised.",
          "Cl₂ becomes HCl: it gains hydrogen, so Cl₂ is reduced.",
        ],
        answer: "H₂S is oxidised; Cl₂ is reduced",
      },
      practiceSet: [
        { prompt: "Hydrogen burns in oxygen to give water. Is hydrogen oxidised or reduced?", answer: "Oxidised: it gains oxygen" },
        { prompt: "Define reduction in terms of hydrogen.", answer: "Reduction is the gain of hydrogen by a substance" },
        { prompt: "What colour does copper powder turn when heated in air, and why?", answer: "Black, because it is oxidised to copper(II) oxide" },
      ],
      pyqExampleId: "b7f126eb-240f-4bfe-b32d-758820a0769d",
      traps: [
        {
          title: "Oxidised and reduced swapped",
          body: "The substance that LOSES oxygen is reduced. The one that GAINS oxygen is oxidised. Check which way the oxygen moved before you name either.",
        },
        {
          title: "Naming the product",
          body: "\"Copper is reduced\" is a slip: the substance reduced is copper OXIDE, the reactant. Copper is what it becomes.",
        },
        {
          title: "Ion exchange called redox",
          body: "A reaction where ions just swap partners (double displacement) moves no oxygen or hydrogen between substances, so it is not the redox answer in an MCQ.",
        },
      ],
    },
  ],
};
