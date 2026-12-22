import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_RP_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Flowering Plants",
  title: "Sexual Reproduction in Flowering Plants",
  oneLineDefinition:
    "The anther of the stamen makes pollen and the ovary of the pistil holds the ovules; pollination brings pollen to the stigma, a pollen tube takes the male germ cell to the egg, and after fertilisation the ovule becomes the seed and the ovary the fruit.",
  whyItMatters:
    "7 questions. Three are MCQs: where pollen grains form (2024), which part the style belongs to (2024) and what the seed develops from (2026). Four are short written answers: the role of petals (2024), what pollination is (2024 with the effect of rain, 2025) and self versus cross-pollination (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsrp-whorls",
      name: "Parts of a flower and their jobs",
      intuition:
        "Think of the flower as a house with four rings of rooms. The outer two (sepals and petals) guard and advertise; the inner two (stamens and pistil) do the actual work of making germ cells.",
      definition:
        "- **Sepals:** the green outer parts that protect the bud.\n" +
        "- **Petals:** the coloured parts. Their colour and smell **attract insects and birds**, which carry pollen, so they help **pollination**. They also shelter the inner parts.\n" +
        "- **Stamen** (male part): a **filament** topped by the **anther**, which makes the **pollen grains**.\n" +
        "- **Pistil** or **gynoecium** (female part): **stigma** on top, a long **style**, and the **ovary** at the base, which holds the **ovules**. Each ovule has an egg cell.\n" +
        "- A flower with only stamens or only a pistil is **unisexual** (papaya, watermelon); one with both is **bisexual** (Hibiscus, mustard).",
      table: {
        columns: ["Part", "Male or female", "Job"],
        rows: [
          { cells: ["Anther", "Male (stamen)", "Makes pollen grains"] },
          { cells: ["Filament", "Male (stamen)", "Holds up the anther"] },
          { cells: ["Stigma", "Female (pistil)", "Catches the pollen"] },
          { cells: ["Style", "Female (pistil)", "Joins stigma to ovary; the pollen tube grows through it"] },
          { cells: ["Ovary", "Female (pistil)", "Holds the ovules"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of a flower protects it while it is still a bud?", answer: "The sepals" },
        { prompt: "Name the stalk of the stamen.", answer: "The filament" },
        { prompt: "Is a mustard flower unisexual or bisexual?", answer: "Bisexual: it has both stamens and a pistil" },
      ],
      pyqExampleId: "6d9ac3a0-0346-4c29-bdc7-2619e774e314",
      traps: [
        {
          title: "Style as part of the stamen",
          body: "The stamen is only filament and anther. Stigma, style and ovary make up the pistil (gynoecium), so the style belongs there.",
        },
        {
          title: "Pollen in the ovary",
          body: "Pollen grains form in the ANTHER. The ovary holds the ovules, the female side.",
        },
        {
          title: "Petals as germ-cell makers",
          body: "Petals carry no germ cells. Their job is to attract pollinators and shelter the inner parts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsrp-pollen-transfer",
      name: "Pollination: self and cross",
      intuition:
        "Pollen cannot walk. It needs the wind, water or a visiting bee to reach a stigma. Where it lands decides the name: the same flower, or another one.",
      definition:
        "- **Pollination:** the transfer of pollen grains from the **anther** to the **stigma**.\n" +
        "- **Self-pollination:** pollen reaches the stigma of the **same flower**.\n" +
        "- **Cross-pollination:** pollen is carried from **one flower to another**, by **wind, water or animals** (insects, birds).\n" +
        "- Cross-pollination mixes the characters of two plants, so it gives **more variation**.\n" +
        "- **Rain and pollination:** heavy rain washes pollen off, wet pollen clumps and wind cannot carry it, and insects stay away, so fewer flowers are pollinated and fewer seeds form.",
      table: {
        columns: ["Point", "Self-pollination", "Cross-pollination"],
        rows: [
          { cells: ["Pollen goes to", "Stigma of the same flower", "Stigma of another flower"] },
          { cells: ["Agent needed", "Usually none", "Wind, water, insects or birds"] },
          { cells: ["Variation in offspring", "Less", "More"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the part of the flower that receives pollen during pollination.", answer: "The stigma" },
        { prompt: "Which type of pollination needs an agent such as a bee?", answer: "Cross-pollination" },
        { prompt: "Why does long rain at flowering time lower a crop's yield?", answer: "Pollen is washed away or clumps, insects stay away, so pollination fails and fewer seeds form" },
      ],
      pyqExampleId: "09337314-c6cc-41f0-afd7-a1d59ffdbc47",
      traps: [
        {
          title: "Pollination is fertilisation",
          body: "Pollination only brings pollen to the stigma. Fertilisation is later, when the male germ cell fuses with the egg in the ovule.",
        },
        {
          title: "A difference with one side only",
          body: "A \"difference\" answer must say what happens in BOTH types. Write self-pollination and cross-pollination point by point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsrp-seed-fruit",
      name: "Fertilisation, seed and fruit",
      intuition:
        "Once the two germ cells meet, the flower's job is done. The parts that are no longer needed drop away, and the rest turns into a seed wrapped in a fruit.",
      definition:
        "- On the stigma, the pollen grain grows a **pollen tube** through the **style** to the ovule.\n" +
        "- **Fertilisation:** the male germ cell fuses with the egg inside the ovule, forming a **zygote**.\n" +
        "- The zygote divides many times to form an **embryo** inside the ovule.\n" +
        "- The ovule grows a tough coat and becomes the **seed**; the ovary grows and ripens into the **fruit**.\n" +
        "- Petals, sepals, stamens, style and stigma may shrivel and fall off.\n" +
        "- The seed holds the future plant (embryo), which grows into a seedling under suitable conditions: this is **germination**.",
      table: {
        columns: ["Part", "Grows into"],
        rows: [
          { cells: ["Zygote", "Embryo"] },
          { cells: ["Ovule", "Seed"] },
          { cells: ["Ovary", "Fruit"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the zygote of a flowering plant divide to form?", answer: "The embryo" },
        { prompt: "Name the process by which a seed grows into a seedling.", answer: "Germination" },
        { prompt: "Through which part does the pollen tube carry the male germ cell to the ovule?", answer: "The style" },
      ],
      pyqExampleId: "b361df38-3b41-4a3f-a270-b9ae01ef396e",
      traps: [
        {
          title: "Seed from the ovary",
          body: "The OVULE becomes the seed. The OVARY becomes the fruit, the cover around the seeds.",
        },
      ],
    },
  ],
};
