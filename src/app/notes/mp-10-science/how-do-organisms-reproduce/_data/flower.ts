import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_RP_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Flowering Plants",
  title: "Sexual Reproduction in Flowering Plants",
  oneLineDefinition:
    "The stamen makes pollen and the pistil holds the ovules; pollen reaches the stigma by pollination, a pollen tube carries the male germ cell to the egg, and the fertilised ovule becomes a seed.",
  whyItMatters:
    "2 questions, both one-mark parts: a blank on cross-pollination (2023) and an MCQ on what the anther contains (2026). Both test one exact word, so learn each part of the flower with what it holds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsrp-flower-parts",
      name: "Reproductive parts of a flower",
      intuition:
        "Of the four kinds of parts in a flower, only two make germ cells. The stamens are the male side and the pistil in the middle is the female side; sepals and petals only protect and attract.",
      definition:
        "- **Stamen** (male part): a thin **filament** carrying the **anther** at its top. The anther makes the yellowish **pollen grains**.\n" +
        "- **Pistil** (female part), in the centre of the flower, has three parts: the swollen **ovary** at the bottom, the long **style** in the middle and the **stigma** at the top, which may be sticky.\n" +
        "- The ovary contains **ovules**, and each ovule has an **egg cell**.\n" +
        "- **Unisexual** flowers have either stamens or pistil (papaya, watermelon). **Bisexual** flowers have both (Hibiscus, mustard).",
      table: {
        columns: ["Part", "Belongs to", "Holds or does"],
        rows: [
          { cells: ["Anther", "Stamen (male)", "Makes pollen grains"] },
          { cells: ["Filament", "Stamen (male)", "Stalk that holds up the anther"] },
          { cells: ["Stigma", "Pistil (female)", "Receives the pollen"] },
          { cells: ["Style", "Pistil (female)", "Path for the pollen tube"] },
          { cells: ["Ovary", "Pistil (female)", "Contains the ovules"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the three parts of the pistil from top to bottom.", answer: "Stigma, style and ovary" },
        { prompt: "Is the watermelon flower unisexual or bisexual?", answer: "Unisexual" },
        { prompt: "What does each ovule contain?", answer: "An egg cell" },
      ],
      pyqExampleId: "5303b253-43b3-480f-842c-ae20aa1aea50",
      traps: [
        {
          title: "Ovules in the anther",
          body: "The anther holds POLLEN GRAINS. Ovules sit inside the OVARY of the pistil.",
        },
        {
          title: "Sepals and petals as reproductive parts",
          body: "Only the stamens and the pistil contain germ cells. Sepals and petals are not reproductive parts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsrp-pollination",
      name: "Pollination, fertilisation and the seed",
      intuition:
        "Pollen must travel from a stamen to a stigma before anything else can happen. After it lands, it grows a tube down to the ovule, and only then do the two germ cells meet.",
      definition:
        "- **Pollination:** transfer of pollen grains from the anther to the stigma.\n" +
        "- **Self-pollination:** the pollen reaches the stigma of the **same** flower.\n" +
        "- **Cross-pollination:** the pollen goes from **one flower to another**, carried by wind, water or animals.\n" +
        "- On a suitable stigma, a **pollen tube** grows out of the pollen grain and travels through the style to the ovary.\n" +
        "- **Fertilisation:** the male germ cell fuses with the egg in the ovule, giving the **zygote**.\n" +
        "- The zygote divides to form an **embryo**; the ovule grows a tough coat and becomes the **seed**; the ovary ripens into the **fruit**. Petals, sepals, stamens, style and stigma may shrivel and fall off.",
      table: {
        columns: ["After fertilisation", "Becomes"],
        rows: [
          { cells: ["Zygote", "Embryo"] },
          { cells: ["Ovule", "Seed"] },
          { cells: ["Ovary", "Fruit"] },
        ],
      },
      practiceSet: [
        { prompt: "What is self-pollination?", answer: "Transfer of pollen to the stigma of the same flower" },
        { prompt: "Name three agents that carry pollen from one flower to another.", answer: "Wind, water and animals" },
        { prompt: "Through which part does the pollen tube grow to reach the ovary?", answer: "The style" },
      ],
      pyqExampleId: "74f6ced4-2fbf-4b21-95d5-83b2bf019a66",
      traps: [
        {
          title: "Pollination and fertilisation as one step",
          body: "Pollination only brings pollen to the stigma. Fertilisation comes later, when the male germ cell fuses with the egg inside the ovule.",
        },
        {
          title: "Seed and fruit swapped",
          body: "The OVULE becomes the seed and the OVARY becomes the fruit.",
        },
      ],
    },
  ],
};
