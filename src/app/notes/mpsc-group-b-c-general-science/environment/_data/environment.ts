import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_EN_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Environment",
  title: "Environment",
  oneLineDefinition:
    "The greenhouse gases, what destroys the ozone layer, the poison behind Minamata disease, what a hydropower dam does and does not harm, soil erosion and the best soil for plants.",
  whyItMatters:
    "Seven questions in the bank, three of them on the greenhouse effect or the ozone layer. Learn which gases do which.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgenen-atmosphere",
      name: "Greenhouse gases and the ozone layer",
      intuition:
        "Greenhouse gases trap heat near the ground; other gases high up break the ozone that shields us from ultraviolet light.",
      definition:
        "- The main **greenhouse gas** is **carbon dioxide**; **methane** and **nitrous oxide** are greenhouse gases too. **Ammonia** is not counted among them.\n" +
        "- The **ozone layer** is destroyed by **nitrogen oxides** (NO, \\(\\text{NO}_2\\)) and by **chlorine atoms from CFCs**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Gas responsible for the greenhouse effect", "\\(\\text{CO}_2\\)"], pyqExampleId: "452e9df9-81ff-48b0-a21a-6d048250fead" },
          { cells: ["Not a greenhouse factor: \\(\\text{CO}_2\\), \\(\\text{CH}_4\\), \\(\\text{N}_2\\text{O}\\), \\(\\text{NH}_3\\)", "\\(\\text{NH}_3\\)"], pyqExampleId: "86361184-0831-4d25-be56-e7e978a6263d" },
          { cells: ["Ozone destroyed by NO and \\(\\text{NO}_2\\); by Cl from CFCs", "Both"], pyqExampleId: "24ebf574-ff91-4dc9-8651-8cabc782b3ac" },
        ],
      },
      pyqExampleId: "86361184-0831-4d25-be56-e7e978a6263d",
      selfCheckExample: {
        prompt: "Which part of a CFC molecule attacks ozone?",
        steps: ["Ultraviolet light breaks the CFC apart high in the air.", "The chlorine atom set free destroys ozone again and again."],
        answer: "The chlorine atom.",
      },
      practiceSet: [
        { prompt: "Is methane a greenhouse gas?", answer: "Yes" },
        { prompt: "Name one cause of ozone loss besides CFCs.", answer: "Nitrogen oxides, NO and \\(\\text{NO}_2\\)" },
      ],
      traps: [
        {
          title: "Nitrous oxide is a greenhouse gas",
          body: "\\(\\text{N}_2\\text{O}\\) looks harmless beside \\(\\text{CO}_2\\) and methane, but it traps heat too. The odd one out is **ammonia**.",
        },
        {
          title: "Natural sources count",
          body: "Nitrogen oxides from **natural** sources also break ozone, so statement (a) is true. The answer is **both**, not CFCs only.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgenen-pollution",
      name: "Pollution and dams",
      intuition:
        "Each pollution question pairs an event with its poison; a dam burns nothing, so its harm is to the land and the river.",
      definition:
        "- **Minamata disease** in Japan was caused by **methyl mercury** in fish; **methyl isocyanate** was the gas at **Bhopal**.\n" +
        "- A **hydroelectric** plant causes **no air pollution**; it does cause **soil erosion** and **disrupts the river's flow** and **aquatic habitats**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Pollutant behind Minamata disease", "Methyl mercury"], pyqExampleId: "977f5beb-98bf-4bff-b6e6-4b9a59606b32" },
          { cells: ["Not an adverse effect of a hydro plant", "Air pollution"], pyqExampleId: "e3b134e1-c8a1-4c0c-9e8b-b733c8aab904" },
        ],
      },
      pyqExampleId: "977f5beb-98bf-4bff-b6e6-4b9a59606b32",
      selfCheckExample: {
        prompt: "Which gas leaked at Bhopal in 1984?",
        steps: ["Methyl mercury is the Minamata poison.", "The Bhopal gas was methyl isocyanate."],
        answer: "Methyl isocyanate.",
      },
      practiceSet: [{ prompt: "Does a hydroelectric plant pollute the air?", answer: "No" }],
      traps: [
        {
          title: "Isocyanate is Bhopal",
          body: "**Methyl isocyanate** sits among the options to catch those who mix the two disasters. Minamata is **methyl mercury**.",
        },
        {
          title: "The question asks what is NOT harmful",
          body: "Soil erosion and the broken river flow are real harms of a dam. The one that is **not** is **air pollution**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgenen-soil",
      name: "Soil",
      intuition:
        "Topsoil is thin and slow to form, so losing it is serious; the best soil mixes sand, silt and clay.",
      definition:
        "- Loss of the fertile top layer of soil is **soil erosion** (मातीची धूप); pedogenesis is soil formation.\n" +
        "- **Loam** (लोम माती), a mix of sand, silt and clay, is the **best soil for plant growth**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Loss of the upper fertile layer of soil", "Soil erosion"], pyqExampleId: "298eb28b-fa3c-4964-b39a-3b3cd358f3a3" },
          { cells: ["Best soil for vigorous plant growth", "Loam"], pyqExampleId: "d6e03beb-4194-44a9-9e79-7c9bf16e98c7" },
        ],
      },
      pyqExampleId: "d6e03beb-4194-44a9-9e79-7c9bf16e98c7",
      selfCheckExample: {
        prompt: "Why does sandy soil suit plants less well than loam?",
        steps: ["Sand lets water drain away too fast.", "Loam holds water and food but still drains."],
        answer: "It cannot hold water and nutrients.",
      },
      practiceSet: [{ prompt: "What is the formation of soil called?", answer: "Pedogenesis" }],
      traps: [
        {
          title: "Pedogenesis is the opposite",
          body: "**Pedogenesis** is how soil forms. Its **loss** is **soil erosion**.",
        },
        {
          title: "Clay holds too much water",
          body: "Clay soil can waterlog and sandy soil dries out. The balanced mix, **loam**, is the best.",
        },
      ],
    },
  ],
};
