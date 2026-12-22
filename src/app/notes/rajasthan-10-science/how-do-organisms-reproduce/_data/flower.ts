import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_RP_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Flowering Plants",
  title: "Sexual Reproduction in Flowering Plants",
  oneLineDefinition:
    "A flower is unisexual if it has only stamens or only a pistil and bisexual if it has both; pollen lands on the stigma, grows a tube through the style to the ovule, and fertilisation gives the zygote that becomes the embryo in the seed.",
  whyItMatters:
    "4 questions. Two are one-mark parts: an MCQ on the name for a flower with both stamen and pistil (2024) and one example of a bisexual flower (2025). The written ones, both 2023, define a unisexual flower with two examples and ask for a labelled diagram of pollen germinating on the stigma.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsrp-flower-kinds",
      name: "Parts of a flower, unisexual and bisexual",
      intuition:
        "Look inside a hibiscus and you find both the pollen-making stamens and the central pistil. A papaya flower carries only one of the two, so a papaya tree has male or female flowers.",
      definition:
        "- The reproductive parts of a flower are the **stamens** and the **pistil**. Sepals and petals do not make germ cells.\n" +
        "- **Stamen** is the male part. Its anther makes yellowish **pollen grains**.\n" +
        "- **Pistil** is the female part, in the centre: the swollen **ovary** at the base, the long **style** and the **stigma** at the tip, which may be sticky. The ovary holds **ovules**, each with an **egg cell**.\n" +
        "- **Unisexual flower:** has either stamens or a pistil, not both. Examples: **papaya, watermelon**.\n" +
        "- **Bisexual flower:** has both stamens and a pistil. Examples: **Hibiscus, mustard**.",
      table: {
        columns: ["Kind of flower", "Has", "Examples"],
        rows: [
          { cells: ["Unisexual", "Stamens or pistil, only one", "Papaya, watermelon"] },
          { cells: ["Bisexual", "Both stamens and pistil", "Hibiscus, mustard"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the male reproductive part of a flower and what it makes.", answer: "The stamen; it makes pollen grains" },
        { prompt: "Name the three parts of the pistil.", answer: "Ovary, style and stigma" },
        { prompt: "Is the mustard flower unisexual or bisexual?", answer: "Bisexual" },
      ],
      pyqExampleId: "4a0d66ce-f047-4b58-8721-e5844e2fea19",
      traps: [
        {
          title: "Bisexual confused with self-pollination",
          body: "\"Bisexual\" names the FLOWER (both parts present). Self-pollination and cross-pollination name how pollen TRAVELS. An MCQ on the flower type wants bisexual or unisexual.",
        },
        {
          title: "Examples swapped",
          body: "Papaya and watermelon are UNISEXUAL; Hibiscus and mustard are BISEXUAL. Learn them as two pairs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-pollen-tube",
      name: "Pollination, the pollen tube and fertilisation",
      intuition:
        "Pollen that lands on the stigma is still far from the egg, which sits deep in the ovary. The pollen grain solves this by growing a long tube down through the style.",
      definition:
        "- **Pollination:** transfer of pollen from the stamen to the stigma. In the **same flower** it is self-pollination; from **one flower to another** it is cross-pollination, by wind, water or animals.\n" +
        "- On a suitable stigma, a **pollen tube** grows out of the pollen grain and travels down through the **style** to reach the **ovary** and the ovule.\n" +
        "- The male germ cell from the pollen fuses with the **egg** in the ovule. This is **fertilisation**, and it gives the **zygote**.\n" +
        "- The zygote divides to form the **embryo**. The ovule grows a tough coat and becomes the **seed**; the ovary ripens into the **fruit**.\n" +
        "- **Diagram answer:** draw the pistil with pollen grains on the stigma and one tube running down the style into the ovule. Label stigma, pollen grain, pollen tube, style, ovary, ovule and female germ cell.",
      table: {
        columns: ["Part", "Role"],
        rows: [
          { cells: ["Stigma", "Receives the pollen grains"] },
          { cells: ["Pollen tube", "Carries the male germ cell to the ovule"] },
          { cells: ["Style", "The path the pollen tube grows through"] },
          { cells: ["Ovule", "Holds the egg; becomes the seed"] },
          { cells: ["Ovary", "Holds the ovules; becomes the fruit"] },
        ],
      },
      practiceSet: [
        { prompt: "Name three agents that carry pollen from one flower to another.", answer: "Wind, water and animals" },
        { prompt: "Through which part of the pistil does the pollen tube grow?", answer: "The style" },
        { prompt: "What does the ovule become after fertilisation?", answer: "The seed" },
      ],
      pyqExampleId: "08eb9304-2e54-4ff7-baac-0bae77db9180",
      traps: [
        {
          title: "An unlabelled sketch",
          body: "A diagram question gives marks for LABELS. A neat pistil with no names on stigma, style, pollen tube and ovule loses most of them.",
        },
        {
          title: "Fertilisation on the stigma",
          body: "The stigma only receives pollen. The germ cells meet INSIDE THE OVULE, after the pollen tube has grown down to it.",
        },
      ],
    },
  ],
};
