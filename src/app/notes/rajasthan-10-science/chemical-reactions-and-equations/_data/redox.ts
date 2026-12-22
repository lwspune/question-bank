import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CR_REDOX_NOTE: SubtopicNote = {
  subtopicName: "Oxidation and Reduction",
  title: "Oxidation and Reduction",
  oneLineDefinition:
    "Oxidation is the gain of oxygen or loss of hydrogen, reduction is the loss of oxygen or gain of hydrogen, and in a redox reaction one substance is oxidised while another is reduced.",
  whyItMatters:
    "3 questions. A one-mark item of 2023 asked which reactant is reduced when hydrogen passes over heated copper oxide. Question 20 of 2024 asked the gas from burning coal, the balanced equation of copper oxide with hydrogen and the set-up for oxidising copper. An MCQ of 2025 asked which statements are true for lead oxide heated with carbon.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtscr-oxid-reduc",
      name: "Oxidation, reduction and redox",
      intuition:
        "Follow the oxygen. In a redox reaction oxygen leaves one substance and joins another. The one that loses oxygen is reduced; the one that takes the oxygen is oxidised. Both happen together, so a redox answer always names two substances.",
      definition:
        "- **Oxidation:** a substance gains oxygen or loses hydrogen.\n" +
        "- **Reduction:** a substance loses oxygen or gains hydrogen.\n" +
        "- **Redox reaction:** one reactant is oxidised while the other is reduced in the same reaction.\n" +
        "- Example from the book: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\). Zinc oxide loses oxygen and is reduced; carbon gains oxygen and is oxidised.\n" +
        "- A product is never 'oxidised' or 'reduced'. These words describe what happens to a reactant.",
      formula: {
        label: "What happens to each reactant in a redox reaction",
        latex: "\\text{loses oxygen} \\Rightarrow \\text{reduced}; \\quad \\text{gains oxygen} \\Rightarrow \\text{oxidised}",
      },
      authoredExample: {
        prompt: "Burning magnesium keeps burning in carbon dioxide: 2Mg + CO₂ → 2MgO + C. Name the substance oxidised and the substance reduced.",
        steps: [
          "Mg becomes MgO. It gains oxygen, so magnesium is oxidised.",
          "CO₂ becomes C. It loses its oxygen, so carbon dioxide is reduced.",
          "One reactant is oxidised and the other reduced, so this is a redox reaction.",
        ],
        answer: "Magnesium is oxidised (gains oxygen); carbon dioxide is reduced (loses oxygen)",
      },
      selfCheckExample: {
        prompt: "In H₂S + Cl₂ → 2HCl + S, which substance is oxidised and which is reduced?",
        steps: [
          "H₂S becomes S. It loses hydrogen, so H₂S is oxidised.",
          "Cl₂ becomes HCl. It gains hydrogen, so Cl₂ is reduced.",
        ],
        answer: "H₂S is oxidised; Cl₂ is reduced",
      },
      practiceSet: [
        { prompt: "Define oxidation in terms of hydrogen.", answer: "Oxidation is the loss of hydrogen by a substance" },
        { prompt: "In Fe₂O₃ + 2Al → Al₂O₃ + 2Fe, which substance is reduced?", answer: "Fe₂O₃, because it loses oxygen" },
        { prompt: "Why is a redox reaction given that name?", answer: "Reduction and oxidation take place together in it" },
      ],
      pyqExampleId: "6ef8e9e5-3d8b-494e-ad3d-71854371b87b",
      traps: [
        {
          title: "Calling the metal formed 'oxidised'",
          body: "When a metal oxide loses oxygen, the oxide is reduced. The metal is the product; the reactant that is reduced is the oxide.",
        },
        {
          title: "Calling a product oxidised",
          body: "Carbon dioxide is what carbon becomes. The substance oxidised is carbon, the reactant.",
        },
        {
          title: "Forgetting the hydrogen half of the definition",
          body: "Gain of hydrogen is also reduction, and loss of hydrogen is also oxidation. A definition with oxygen alone is incomplete for a full mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscr-copper-redox",
      name: "Copper and copper oxide: the book's redox activity",
      intuition:
        "Heat brown copper powder in air and it turns black: oxygen has joined the copper. Pass hydrogen over the hot black powder and it turns brown again: the oxygen has been taken away by hydrogen. One pair of reactions shows both oxidation and reduction.",
      definition:
        "- **Set-up:** about 1 g of copper powder in a china dish, heated with a burner. A sketch shows the china dish, the copper powder, a wire gauze on a tripod stand and the burner, each labelled.\n" +
        "- **What you see:** the brown surface of the copper becomes coated with black copper(II) oxide: \\(2\\text{Cu} + \\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{CuO}\\). Copper is oxidised.\n" +
        "- **The reverse:** hydrogen passed over heated copper(II) oxide turns the black coating brown: \\(\\text{CuO} + \\text{H}_2 \\xrightarrow{\\text{Heat}} \\text{Cu} + \\text{H}_2\\text{O}\\). Copper oxide is reduced and hydrogen is oxidised.",
      table: {
        columns: ["Reaction", "Substance oxidised", "Substance reduced"],
        rows: [
          {
            cells: ["CuO + H₂ → Cu + H₂O (heat)", "Hydrogen", "Copper(II) oxide"],
            pyqExampleId: "6bd2cb0e-9228-464c-ab0d-3d51ecc7efab",
            noteAmber: "Board 2023 asked which reactant is reduced here.",
          },
          { cells: ["ZnO + C → Zn + CO", "Carbon", "Zinc oxide"] },
          { cells: ["PbO + H₂ → Pb + H₂O (heat)", "Hydrogen", "Lead oxide"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour does copper powder become when it is heated in air, and why?", answer: "Black, because copper gains oxygen and forms copper(II) oxide" },
        { prompt: "Black copper(II) oxide is heated and hydrogen is passed over it. What colour change is seen?", answer: "Black to brown, as copper is formed again" },
        { prompt: "When copper powder is heated in air, which substance gains oxygen?", answer: "Copper. It is oxidised to copper(II) oxide" },
      ],
      pyqExampleId: "249fae31-1a75-4a97-8cfd-db59cb56a4b5",
      traps: [
        {
          title: "Saying copper turns green on heating",
          body: "Green is the slow coat on copper left in moist air for a long time. Heating copper in air gives a black coat of copper(II) oxide.",
        },
        {
          title: "Leaving out the condition",
          body: "Both copper equations need Heat over the arrow. Without heat, copper and hydrogen do not react with copper oxide in this way.",
        },
      ],
    },
  ],
};
