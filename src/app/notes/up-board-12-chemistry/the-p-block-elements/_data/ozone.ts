import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone",
  title: "Ozone: Preparation and Oxidising Action",
  oneLineDefinition:
    "How ozone is made by a silent electric discharge, why the discharge must be silent, and the reactions that show ozone is a strong oxidising agent.",
  whyItMatters:
    "4 questions, all from the 2023 UP Board paper: the preparation of ozone by electric discharge (twice, once with three oxidising reactions), and the reactions of ozone with lead sulphide and with nitric oxide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-ozone",
      name: "Preparation and oxidising properties of ozone",
      intuition:
        "Ozone holds more energy than oxygen, so making it needs energy put in, and it gladly falls back to O₂, handing its extra oxygen atom to whatever is nearby. That spare atom is why ozone is such a strong oxidiser, and also why heat destroys it: the discharge must make it without warming the gas.",
      definition:
        "- **Preparation:** a slow, dry stream of oxygen is passed through a **silent electric discharge** in an ozoniser: \\(3\\text{O}_2 \\rightarrow 2\\text{O}_3\\), ΔH = +142 kJ mol⁻¹. The product, ozonised oxygen, has up to about 10% ozone.\n" +
        "- The reaction is endothermic and ozone decomposes on heating, so the discharge is silent (no sparks, little heat).\n" +
        "- **Oxidising action:** ozone gives nascent oxygen, \\(\\text{O}_3 \\rightarrow \\text{O}_2 + [\\text{O}]\\).\n" +
        "- Lead sulphide: \\(\\text{PbS} + 4\\text{O}_3 \\rightarrow \\text{PbSO}_4 + 4\\text{O}_2\\).\n" +
        "- Iodide: \\(2\\text{I}^{-} + \\text{H}_2\\text{O} + \\text{O}_3 \\rightarrow 2\\text{OH}^{-} + \\text{I}_2 + \\text{O}_2\\); the iodine set free is titrated to estimate ozone.\n" +
        "- Nitric oxide: \\(\\text{NO} + \\text{O}_3 \\rightarrow \\text{NO}_2 + \\text{O}_2\\); NO from jet exhaust thins the ozone layer this way.",
      formula: {
        label: "Preparation of ozone",
        latex: "3\\text{O}_2(g) \\rightarrow 2\\text{O}_3(g),\\ \\ \\Delta H = +142\\,\\text{kJ mol}^{-1}",
      },
      authoredExample: {
        prompt: "How does ozone act on potassium iodide solution, and what is this used for?",
        steps: [
          "Ozone oxidises iodide ions to iodine: \\(2\\text{I}^{-} + \\text{H}_2\\text{O} + \\text{O}_3 \\rightarrow 2\\text{OH}^{-} + \\text{I}_2 + \\text{O}_2\\).",
          "The iodine set free is titrated with sodium thiosulphate.",
        ],
        answer: "Iodine is liberated; titrating it measures the amount of ozone",
      },
      selfCheckExample: {
        prompt: "Why is a silent discharge, not a spark, used to make ozone?",
        steps: ["Making ozone is endothermic.", "Sparks heat the gas, and heat decomposes ozone back to oxygen."],
        answer: "To avoid heating, which would decompose the ozone formed",
      },
      practiceSet: [
        { prompt: "What colour change is seen when ozone acts on black lead sulphide?", answer: "It turns white: PbS becomes PbSO₄" },
        { prompt: "What percentage of ozone does ozonised oxygen contain?", answer: "Up to about 10%" },
        { prompt: "How does nitric oxide from jet engines harm the ozone layer?", answer: "NO + O₃ → NO₂ + O₂ removes ozone" },
      ],
      pyqExampleId: "619e0fe2-6365-4350-8893-2aed8a0f3885",
      traps: [
        {
          title: "Ozone formation as exothermic",
          body: "3O₂ → 2O₃ absorbs 142 kJ; ozone is less stable than oxygen. That is why it is a strong oxidiser and why heat breaks it down.",
        },
        {
          title: "Balancing PbS with ozone",
          body: "Four O₃ molecules are needed: PbS + 4O₃ → PbSO₄ + 4O₂. Each ozone gives one oxygen atom to the sulphide.",
        },
      ],
    },
  ],
};
