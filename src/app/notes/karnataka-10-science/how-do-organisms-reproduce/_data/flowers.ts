import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_RP_FLOWERS_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Flowering Plants",
  title: "Pollination, Fertilisation and the Pollen Tube",
  oneLineDefinition:
    "Pollen moves from the anther to the stigma (pollination), a pollen tube carries the male germ cell down the style to the ovule (fertilisation), and the ovule becomes a seed while the ovary becomes a fruit.",
  whyItMatters:
    "4 questions, one every year. Three are the same diagram, the germination of pollen on the stigma (2024 with the pollen tube labelled, 2025 with the ovary, 2026 unlabelled). In 2023 the paper asked what pollination is and the changes in the flower that follow.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsrp-pollen-tube",
      name: "Parts of the pistil and the pollen tube diagram",
      intuition:
        "Picture a long-necked bottle standing upright: a sticky lid at the top, a long neck and a round base. A pollen grain lands on the lid and sends a thin tube all the way down the neck into the base, where the egg waits. That bottle is the pistil.",
      definition:
        "- **Stamen:** the male part; its anther makes yellowish **pollen grains**.\n" +
        "- **Pistil (carpel):** the female part in the centre, made of **stigma** (top, often sticky), **style** (middle, long) and **ovary** (swollen base).\n" +
        "- The **ovary** holds **ovules**, and each ovule has an **egg cell** (female germ cell).\n" +
        "- **Unisexual** flowers have either stamens or a pistil (papaya, watermelon); **bisexual** flowers have both (hibiscus, mustard).\n" +
        "- **The diagram, in words:** draw the pistil upright, with the stigma at the top, the style below it and the ovary at the base holding an ovule with the female germ cell. Put a pollen grain on the stigma and draw a **pollen tube** growing from it down the style to the ovule. Label the parts the question names.",
      table: {
        columns: ["Part", "Where in the pistil", "Its job"],
        rows: [
          { cells: ["Stigma", "Top", "Receives pollen grains"] },
          { cells: ["Style", "Middle, long", "Pollen tube grows down through it"] },
          { cells: ["Ovary", "Swollen base", "Holds the ovules; becomes the fruit"], pyqExampleId: "ec75efc7-0b07-40a8-b4e2-0964caed8e6d", noteAmber: "The 2025 diagram asked for the ovary label" },
          { cells: ["Ovule", "Inside the ovary", "Holds the egg cell; becomes the seed"] },
          { cells: ["Pollen tube", "From the pollen grain to the ovule", "Carries the male germ cell to the egg"], pyqExampleId: "57f9ffaf-c1dc-49ae-91ec-334333bc095c", noteAmber: "The 2024 diagram asked for the pollen tube label" },
        ],
      },
      practiceSet: [
        { prompt: "Name the swollen bottom part of the pistil.", answer: "The ovary" },
        { prompt: "Give one example of a flower that has both stamens and a pistil.", answer: "Hibiscus (or mustard)" },
        { prompt: "What does the pollen tube carry to the ovule?", answer: "The male germ cell" },
      ],
      pyqExampleId: "f251defe-1874-4db2-9a00-f104724ead3d",
      traps: [
        {
          title: "Pollen tube stopping in the style",
          body: "The tube must be drawn all the way from the pollen grain on the stigma, down the style, into the ovary and up to the ovule. A tube that ends halfway shows no fertilisation.",
        },
        {
          title: "Labels missing or on the wrong part",
          body: "The diagram is marked by its labels. Point each label line at the right part, and never leave out the part the question names.",
        },
        {
          title: "Ovule and ovary confused",
          body: "The OVARY is the swollen base and becomes the fruit. The OVULE sits inside it and becomes the seed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsrp-seed-fruit",
      name: "Pollination and the changes after fertilisation",
      intuition:
        "Once the egg is fertilised, the flower's work of attracting insects is over. The colourful parts dry and drop, and the plant spends its food on the parts that will carry the next generation: the seed and the fruit around it.",
      definition:
        "- **Pollination:** the transfer of pollen grains from the **anther** (stamen) to the **stigma**.\n" +
        "- **Self-pollination:** pollen reaches the stigma of the **same flower**. **Cross-pollination:** pollen goes from one flower to **another**, carried by agents such as wind, water or animals.\n" +
        "- **Fertilisation:** the male germ cell from the pollen fuses with the female germ cell in the ovule, giving the **zygote**.\n" +
        "- **After fertilisation:** the zygote divides several times to form the **embryo** inside the ovule; the ovule gets a tough coat and becomes the **seed**; the ovary grows and ripens into the **fruit**; the petals, sepals, stamens, style and stigma shrivel and fall off.",
      table: {
        columns: ["Part of the flower", "What it becomes"],
        rows: [
          { cells: ["Zygote", "Embryo"] },
          { cells: ["Ovule", "Seed (with a tough coat)"] },
          { cells: ["Ovary", "Fruit"] },
          { cells: ["Petals, sepals, stamens, style, stigma", "Shrivel and fall off"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two agents that carry pollen in cross-pollination.", answer: "Any two of wind, water and animals" },
        { prompt: "What does the zygote form inside the ovule?", answer: "The embryo" },
        { prompt: "How is pollination different from fertilisation?", answer: "Pollination is the transfer of pollen to the stigma; fertilisation is the fusion of the male and female germ cells" },
      ],
      pyqExampleId: "81ec97d7-1be0-44ac-9f78-b6aac69e6cd8",
      traps: [
        {
          title: "Pollination called fertilisation",
          body: "Pollination only moves pollen to the stigma. Fertilisation comes later, when the germ cells fuse inside the ovule.",
        },
        {
          title: "Ovary listed with the parts that fall",
          body: "The ovary does not fall off: it grows into the fruit. Only the petals, sepals, stamens, style and stigma wither.",
        },
      ],
    },
  ],
};
