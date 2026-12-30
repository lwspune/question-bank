import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FW_BIODIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and its Depletion",
  title: "Biodiversity and its Depletion",
  oneLineDefinition:
    "Biodiversity is the great variety of wild and cultivated life, all linked in one system on which humans depend.",
  whyItMatters:
    "1 question, from the NCERT exercise: what biodiversity is and why it matters to human life. The same two ideas support many board answers on conservation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfw-biodiversity",
      name: "What biodiversity is and why we depend on it",
      intuition:
        "Pull one thread out of a woven cloth and others loosen. Plants, animals and microbes are woven together in the same way, and we are one thread among them.",
      definition:
        "- **Biodiversity:** the immense richness of wildlife and cultivated species, different in form and function but closely linked through a network of interdependencies.\n" +
        "- **We depend on it** because plants, animals and microbes renew the air we breathe, the water we drink and the soil that grows our food.\n" +
        "- **Forests** play a key role: they are the primary producers on which all other living things depend.\n" +
        "- India is one of the world's richest countries in biological diversity, but it is under great stress from our insensitivity to the environment.",
      formula: {
        label: "Why it matters",
        latex: "\\text{forests (producers)} \\rightarrow \\text{all other life} \\rightarrow \\text{humans}",
      },
      authoredExample: {
        prompt: "Why are forests said to play a key role in the ecological system? Give two points.",
        steps: [
          "Forests are the primary producers.",
          "All other living beings, including humans, depend on them directly or indirectly.",
        ],
        answer: "Forests are primary producers on which all other living things depend.",
      },
      selfCheckExample: {
        prompt: "Which three necessities of life are renewed by plants, animals and micro-organisms?",
        steps: ["The book names the air we breathe, the water we drink and the soil that produces our food."],
        answer: "Air, water and soil",
      },
      practiceSet: [
        { prompt: "What kind of species, besides wildlife, are included in biodiversity?", answer: "Cultivated species" },
        { prompt: "Why are diverse plants and animals often taken for granted?", answer: "Because they are so closely woven into our daily lives." },
      ],
      pyqExampleId: "7e67508b-77d7-45a6-967e-0509cfce3890",
      traps: [
        {
          title: "Only counting wild animals",
          body: "Biodiversity covers wildlife and cultivated species, plants as well as animals, and the links among them.",
        },
      ],
    },
  ],
};
