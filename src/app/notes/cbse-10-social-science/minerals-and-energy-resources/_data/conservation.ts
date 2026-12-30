import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Minerals",
  title: "Conservation of Minerals",
  oneLineDefinition:
    "Minerals form over millions of years and are being used up fast, so they must be mined and used in a planned way.",
  whyItMatters:
    "4 questions. Board papers asked why minerals need conserving in 2024, and in 2025 two ways of saving them and a long answer on planned and sustainable use. The NCERT exercise asks the same reason.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxme-why-conserve",
      name: "Why minerals must be conserved",
      intuition:
        "It is like spending in a week what took a lifetime to save, from a purse that nobody refills.",
      definition:
        "- Industry and agriculture depend heavily on minerals.\n" +
        "- Workable deposits are only about **one per cent** of the earth's crust.\n" +
        "- They took **millions of years** to form. Replacement is tiny compared with use, so they are **finite and non-renewable**.\n" +
        "- Deeper mining and poorer ore push up the cost.\n" +
        "- Rich deposits are valuable but short-lived.",
      formula: {
        label: "The core argument",
        latex: "\\text{slow formation} + \\text{fast use} \\rightarrow \\text{exhaustion}",
      },
      authoredExample: {
        prompt: "A steel maker now has to buy ore dug from much deeper and of poorer grade than before. What does this show, and what follows? (3 marks)",
        steps: [
          "It shows that the richest and easiest deposits are being used up.",
          "Deeper mining and poorer ore raise the cost of extraction, so the metal gets costlier.",
          "The stock cannot be rebuilt in human time, so what is left must be used with care.",
        ],
        answer: "Rich deposits are short-lived, and continued mining grows costlier.",
      },
      selfCheckExample: {
        prompt: "What happens to the cost of mining as rich ores near the surface are used up?",
        steps: ["Ore then has to come from deeper down and is of lower grade."],
        answer: "The cost rises.",
      },
      practiceSet: [
        { prompt: "What share of the crust do workable mineral deposits make up?", answer: "About one per cent" },
        { prompt: "Why is the rate of replenishment said to be very small?", answer: "Geological processes of mineral formation are extremely slow." },
      ],
      pyqExampleId: "a8ec7566-4f3f-4bb1-a07e-f09fb3518b82",
      traps: [
        {
          title: "Calling minerals renewable",
          body: "New minerals do form, but so slowly that for us they are non-renewable.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-ways-conserve",
      name: "Ways to conserve minerals",
      intuition:
        "Use less, use again, use something else, and waste less while digging.",
      definition:
        "- Use minerals in a **planned and sustainable** way.\n" +
        "- Keep improving technology so that **low grade ores** can be used at low cost.\n" +
        "- **Recycle** metals.\n" +
        "- Use **scrap metal**.\n" +
        "- Use **substitutes** wherever possible.",
      formula: {
        label: "Four ways in short",
        latex: "\\text{better technology} + \\text{recycling} + \\text{scrap} + \\text{substitutes}",
      },
      authoredExample: {
        prompt: "A workshop throws its metal offcuts into a dump. Explain two gains if it sends them to be melted again. (2 marks)",
        steps: [
          "The metal is used a second time, so less new ore has to be mined.",
          "Using scrap saves the mineral stock for later and keeps waste off the land.",
        ],
        answer: "Less fresh mining and less waste.",
      },
      selfCheckExample: {
        prompt: "How does better technology help to save rich ores?",
        steps: ["It lets poorer ore be used without a high cost."],
        answer: "Low grade ores become usable, so rich ores last longer.",
      },
      practiceSet: [
        { prompt: "What is scrap metal?", answer: "Waste or discarded metal that can be melted and used again" },
        { prompt: "Name one benefit of recycling a metal can.", answer: "Less new ore has to be mined." },
      ],
      pyqExampleId: "7350214a-4067-4081-ab88-d738b0031fc9",
      traps: [
        {
          title: "Energy tips written for minerals",
          body: "Switching off lights answers an energy question. For minerals write recycling, scrap, substitutes and better technology.",
        },
      ],
    },
  ],
};
