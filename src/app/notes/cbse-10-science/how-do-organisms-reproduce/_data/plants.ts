import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_RP_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Flowering Plants",
  title: "Sexual Reproduction in Flowering Plants",
  oneLineDefinition:
    "The stamen makes pollen and the pistil holds the ovules; pollination carries pollen to the stigma, a pollen tube takes the male germ cell to the ovule, fertilisation makes a zygote, and then the ovule becomes the seed and the ovary the fruit.",
  whyItMatters:
    "37 questions, thirty-four of them from the board papers. The parts of a flower and the events after pollination were each asked every year from 2022 to 2026: unisexual against bisexual flowers, self against cross-pollination, the germinating pollen as a labelled diagram, and what each part of the flower becomes after fertilisation. The board also asks about the parts of a seed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsrp-pollination",
      name: "Pollination, fertilisation and what follows",
      intuition:
        "Pollen lands on the stigma, but the egg is deep inside the ovary. So the pollen grain grows a tube down through the style like a drill, and the male germ cell travels down it to reach the egg.",
      definition:
        "- **Pollination** is the transfer of **pollen grains** from the **anther** to the **stigma**. **Self-pollination**: to the stigma of the **same flower**. **Cross-pollination**: to the stigma of **another flower** of the same species, by agents such as **wind, water or animals**.\n" +
        "- On the stigma, a **pollen tube** grows out of the pollen grain, through the **style**, to the **ovule** in the ovary, carrying the **male germ cell**.\n" +
        "- **Fertilisation** is the fusion of the male germ cell with the **female germ cell (egg)** in the ovule, forming a **zygote**. Without pollination there is no fertilisation, because the male germ cell cannot reach the egg.\n" +
        "- **After fertilisation**: the zygote divides to form the **embryo** inside the ovule; the **ovule** develops a tough coat and becomes the **seed**; the **ovary** grows and ripens into the **fruit**; the **petals, sepals, stamens, style and stigma** shrivel and fall off.\n" +
        "- Cross-pollination gives **more variation**, which is better for the survival of the species.",
      formula: {
        label: "Sequence in a flower",
        latex: "\\text{Pollination} \\rightarrow \\text{Pollen tube} \\rightarrow \\text{Fertilisation} \\rightarrow \\text{Zygote} \\rightarrow \\text{Embryo} \\rightarrow \\text{Seed (ovule)} + \\text{Fruit (ovary)}",
      },
      authoredExample: {
        prompt: "Define fertilisation. What happens to the ovule and the ovary after fertilisation?",
        steps: [
          "Fertilisation is the fusion of the male germ cell (from the pollen) with the female germ cell (egg) in the ovule, forming a zygote.",
          "The zygote divides to form the embryo; the ovule develops a tough coat and becomes the seed.",
          "The ovary grows rapidly and ripens to form the fruit.",
        ],
        answer: "Fusion of male and female germ cells; the ovule becomes the seed and the ovary the fruit",
      },
      selfCheckExample: {
        prompt: "How is pollination different from fertilisation?",
        steps: [
          "Pollination moves pollen from anther to stigma.",
          "Fertilisation is the later fusion of the gametes inside the ovule.",
        ],
        answer: "Pollination is transfer of pollen; fertilisation is fusion of gametes",
      },
      practiceSet: [
        { prompt: "Which of the two, self or cross-pollination, is better for the survival of a species?", answer: "Cross-pollination, because it gives more variation" },
        { prompt: "What happens to the petals after fertilisation?", answer: "They dry up and fall off" },
        { prompt: "Why can fertilisation not take place if pollination does not occur?", answer: "The male germ cell in the pollen never reaches the egg in the ovule" },
      ],
      pyqExampleId: "6a1f1499-0f5c-474b-ac88-60976729dfce",
      traps: [
        {
          title: "Seed before embryo",
          body: "The order is pollination, fertilisation, embryo, seed (board 2026).",
        },
        {
          title: "Ovary becomes the seed",
          body: "The ovule becomes the seed; the ovary becomes the fruit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsrp-flower",
      name: "Parts of a flower; unisexual and bisexual flowers",
      intuition:
        "Read a flower from the outside in: green sepals protect the bud, bright petals call the insects, stamens around the middle make pollen, and the pistil at the centre waits to receive it.",
      definition:
        "- **Sepals** protect the flower in the bud; **petals** attract **insects** for pollination. Neither takes part directly in reproduction.\n" +
        "- The **stamen** is the **male** part: an **anther** on a **filament**. The anther makes **pollen grains** (yellowish), which carry the male germ cells.\n" +
        "- The **pistil** (carpel) is the **female** part, in the centre: the **stigma** (receives pollen, often sticky), the **style** (the tube between), and the swollen **ovary** at the base, holding the **ovules**, each with an **egg**.\n" +
        "- A **bisexual** flower has **both stamens and pistil** (Hibiscus, mustard); a **unisexual** flower has **either** (papaya, watermelon).",
      table: {
        columns: ["Part", "Male or female", "Function"],
        rows: [
          {
            cells: ["Petals", "Neither", "Attract insects for pollination"],
            pyqExampleId: "979b9f0e-12df-441b-9549-f58d59007c56",
          },
          { cells: ["Anther", "Male (stamen)", "Makes pollen grains"] },
          { cells: ["Stigma", "Female (pistil)", "Receives pollen"] },
          { cells: ["Style", "Female (pistil)", "Path of the pollen tube to the ovary"] },
          {
            cells: ["Ovary", "Female (pistil)", "Holds the ovules; becomes the fruit"],
            noteAmber: "Board 2025: from top to bottom the order is stigma, style, ovary, ovule.",
            pyqExampleId: "616aa66e-39a3-46e5-b9aa-a932e199b3ae",
          },
          {
            cells: ["Unisexual flowers", "One sex only", "Papaya, watermelon"],
            pyqExampleId: "04df0dfa-49ad-448c-ac88-9e24bb91d2a2",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the parts of a bisexual flower not directly involved in reproduction.", answer: "Sepals and petals" },
        { prompt: "Give one example each of a unisexual and a bisexual flower.", answer: "Unisexual: papaya (or watermelon); bisexual: Hibiscus (or mustard)" },
        { prompt: "Where are the male germ cells of a flower made?", answer: "In the pollen grains, made in the anther" },
      ],
      pyqExampleId: "11e9de07-46a5-472f-89e2-35f424937776",
      traps: [
        {
          title: "Sepals attract insects",
          body: "Only the petals attract insects; the sepals protect the bud (board 2024).",
        },
        {
          title: "Hibiscus as unisexual",
          body: "Hibiscus and mustard are bisexual; papaya and watermelon are unisexual (boards 2023 and 2025).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsrp-seed",
      name: "The seed and germination",
      intuition:
        "A seed is a baby plant packed for travel, with its lunch. The coat protects it, the cotyledons hold the food, and when it germinates one end grows down as the root and the other up as the shoot.",
      definition:
        "- The **seed** holds the future plant, the **embryo**, which grows into a seedling under suitable conditions (**germination**).\n" +
        "- **Seed coat**: protects the seed. **Cotyledons**: store **food** for the embryo during germination.\n" +
        "- **Plumule**: the future **shoot**, growing upwards. **Radicle**: the future **root**, growing downwards.",
      table: {
        columns: ["Part", "Function"],
        rows: [
          { cells: ["Seed coat", "Protects the embryo"] },
          { cells: ["Cotyledon", "Stores food for germination"] },
          {
            cells: ["Plumule", "Future shoot"],
            pyqExampleId: "9c029d05-f19f-42d9-9c26-bf726d4ffb52",
          },
          { cells: ["Radicle", "Future root"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the seed grows into the root?", answer: "Radicle" },
        { prompt: "What is the function of the cotyledon?", answer: "It stores food for the embryo during germination" },
      ],
      pyqExampleId: "9f10fb98-f796-4bf2-b852-88350cf34257",
      traps: [
        {
          title: "Plumule and radicle swapped",
          body: "Plumule is the shoot (up); radicle is the root (down) (board 2025).",
        },
      ],
    },
  ],
};
