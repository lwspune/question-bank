import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Effects of Biotechnology on the Environment",
  title: "Effects of Biotechnology on the Environment",
  oneLineDefinition:
    "How GM crops can raise herbicide use and breed resistant weeds, how Bt corn harmed the Monarch butterfly, and the risks GM food may carry for human health.",
  whyItMatters:
    "2 questions, both EASY and both from the 2026 shifts, and both on one fact: Bt corn harmed Monarch butterfly populations. One asked it straight, the other as an assertion and reason.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbien-effects",
      name: "Effects of GM crops on the environment and on health",
      intuition:
        "A GM crop is built to do one thing well, such as kill one pest or survive one weedkiller. Nature does not stop at the field's edge, though. Pollen drifts, genes cross into weeds, and the toxin meant for a pest can land on an insect nobody meant to hurt.",
      definition:
        "Effects on the environment:\n" +
        "- **Herbicide use and resistance:** crops made resistant to a herbicide can lead to **more herbicide use**, which harms the surroundings. Weeds and other plants can gain the resistance by **cross-pollination**, which cancels the benefit. Example: **RoundUp ready soybeans**.\n" +
        "- **Effects on untargeted species:** **Bt corn**, which makes its own pesticide, has **adverse effects on Monarch butterfly populations**, which are not the target of the pesticide. It can also affect neutral or even useful species.\n\n" +
        "Effects on human health:\n" +
        "- **Allergies:** a **Brazil nut** gene put into soybeans to raise methionine caused allergic reactions in people with nut allergies.\n" +
        "- **Long-term effects** are not yet known, because GMOs are new.\n" +
        "- **New proteins** never eaten before are now in daily food, and their effects are unknown.\n" +
        "- **Food additives:** GMOs can add nutrients, antibiotics and vaccines to food, but may also create **antibiotic and vaccine resistant strains** of pathogens.",
      table: {
        columns: ["Effect", "Example in the book"],
        rows: [
          { cells: ["More herbicide use, resistant weeds", "RoundUp ready soybeans"] },
          {
            cells: ["Harm to a non-target species", "Bt corn and the Monarch butterfly"],
            noteAmber: "2026 also set this fact as an assertion and reason; the reason only repeated the assertion, so it was not the explanation.",
            pyqExampleId: "29900920-606a-4874-b22b-c786d96b875d",
          },
          { cells: ["Allergy", "Brazil nut gene in soybeans"] },
          { cells: ["Resistant pathogens", "Antibiotics and vaccines added to food"] },
        ],
      },
      pyqExampleId: "dc00f88f-1ba9-4470-ad55-21d8c0f88d8a",
      selfCheckExample: {
        prompt: "A soybean is engineered to resist a weedkiller. Give two ways this could harm the environment.",
        steps: [
          "The farmer can now spray more weedkiller without hurting the crop.",
          "The resistance gene can pass to nearby weeds by cross-pollination.",
        ],
        answer: "Herbicide use may rise, harming the surroundings, and weeds may become resistant through cross-pollination.",
      },
      practiceSet: [
        { prompt: "Which herbicide do the resistant soybeans in the book tolerate?", answer: "RoundUp" },
        { prompt: "A gene from which nut caused allergies when put into soybeans?", answer: "The Brazil nut" },
        { prompt: "How can weeds become resistant to a herbicide near a GM crop?", answer: "Through cross-pollination with the resistant crop" },
        { prompt: "Which harmful strains could arise from antibiotics added to GM food?", answer: "Antibiotic resistant strains of pathogens" },
      ],
      traps: [
        {
          title: "Bt corn, not Bt cotton",
          body: "The Monarch butterfly case is **Bt corn**. Bt cotton, Bt brinjal and Bt tobacco carry the same kind of gene, so they fill the options.",
        },
        {
          title: "A reason that repeats is not an explanation",
          body: "When the reason only says the same thing as the assertion in other words, both can be true while the reason **does not explain** the assertion. Check that the reason gives a cause.",
        },
      ],
    },
  ],
};
