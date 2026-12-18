import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_RP_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Flowering Plants",
  title: "Sexual Reproduction in Flowering Plants",
  oneLineDefinition:
    "The flower's stamens make pollen and its pistil holds the ovules; after pollination a pollen tube carries the male germ cell to the egg, and the fertilised ovule becomes a seed while the ovary becomes the fruit.",
  whyItMatters:
    "15 questions, ten of them MCQs on the parts of a flower: what a stamen contains, the reproductive whorls, unisexual flowers (twice), what a pollen sac holds, a labelled part, and what the ovule becomes (twice). The written ones are the labelled section of a flower (2025), notes on the seed and its germination (2025), sexual reproduction in flowering plants with a diagram (2026) and germination of the pollen grain (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsrp-flower",
      name: "Parts of a flower",
      intuition:
        "A flower has four rings of parts. The outer two (sepals and petals) protect and advertise; the inner two (stamens and pistil) do the actual reproducing.",
      definition:
        "- **Sepals** (calyx) protect the bud; **petals** (corolla) attract insects. These are not reproductive parts.\n" +
        "- **Stamen** (male): a stalk, the **filament**, topped by the **anther**, whose **pollen sacs** make **pollen grains**. Pollen is made by meiosis, so it is **haploid**.\n" +
        "- **Pistil or carpel** (female, gynoecium): the sticky **stigma**, the long **style** and the swollen **ovary**, which holds **ovules**, each with an egg cell.\n" +
        "- **Bisexual** flowers have both stamens and pistil (hibiscus, mustard). **Unisexual** flowers have only one of them (papaya, watermelon).\n" +
        "- The labelled section shows sepal, petal, stamen (anther, filament), stigma, style, ovary and ovule.",
      table: {
        columns: ["Part", "Male or female", "Makes or holds"],
        rows: [
          { cells: ["Anther", "Male", "Pollen grains"] },
          { cells: ["Filament", "Male", "Holds up the anther"] },
          { cells: ["Stigma", "Female", "Receives pollen"] },
          { cells: ["Style", "Female", "Path for the pollen tube"] },
          { cells: ["Ovary", "Female", "Ovules (with eggs)"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the male reproductive part of a flower and its two parts.", answer: "Stamen: anther and filament" },
        { prompt: "Is a papaya flower unisexual or bisexual?", answer: "Unisexual" },
        { prompt: "Are pollen grains haploid or diploid?", answer: "Haploid" },
      ],
      pyqExampleId: "70694998-92c0-4bb0-8c03-7b9fc249b203",
      traps: [
        {
          title: "Petals as a reproductive part",
          body: "Only stamens and pistil (gynoecium) are reproductive. Calyx and corolla are accessory whorls.",
        },
        {
          title: "Hibiscus as unisexual",
          body: "Hibiscus and mustard have both stamens and pistil: bisexual. Papaya and watermelon are unisexual.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsrp-fertilisation",
      name: "Pollination and fertilisation",
      intuition:
        "Pollen landing on the stigma is only the delivery to the front door. The pollen grain then grows a tube down through the style like a drill, carrying the male germ cell all the way to the egg inside the ovule.",
      definition:
        "- **Pollination:** transfer of pollen from anther to stigma. To the same flower, **self-pollination**; to another flower, **cross-pollination**, by wind, water or animals.\n" +
        "- **Germination of pollen:** on a suitable stigma the pollen grain grows a **pollen tube** down through the style to the ovule, carrying the male germ cell.\n" +
        "- **Fertilisation:** in the ovule the male germ cell fuses with the egg, forming a **zygote**.\n" +
        "- **After fertilisation:** the zygote divides to form the **embryo**; the ovule becomes the **seed**; the ovary becomes the **fruit**; sepals, petals, stamens, style and stigma usually wither and fall.\n" +
        "- The diagram is a section of a pistil with pollen on the stigma and a pollen tube reaching an ovule.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Pollination", "Pollen reaches the stigma"] },
          { cells: ["Pollen tube", "Grows through the style to the ovule"] },
          { cells: ["Fertilisation", "Male germ cell + egg → zygote"] },
          { cells: ["Seed and fruit", "Ovule → seed; ovary → fruit"] },
        ],
      },
      practiceSet: [
        { prompt: "What is cross-pollination?", answer: "Transfer of pollen from one flower to the stigma of another flower" },
        { prompt: "What does the pollen tube carry?", answer: "The male germ cell" },
        { prompt: "What does the zygote develop into?", answer: "The embryo" },
      ],
      pyqExampleId: "5c505123-6036-4b97-bc3e-944fa15b2540",
      traps: [
        {
          title: "Pollination taken as fertilisation",
          body: "POLLINATION only brings pollen to the stigma. FERTILISATION is the fusion of germ cells inside the ovule, after the pollen tube arrives.",
        },
        {
          title: "Steps without a diagram",
          body: "\"Describe with diagram\" earns marks for the pistil section with the pollen tube reaching the ovule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsrp-seed",
      name: "Seed and germination",
      intuition:
        "A seed is a baby plant packed for travel: the embryo, a lunch box of stored food, and a tough coat. Given water, air and warmth, it unpacks and starts to grow.",
      definition:
        "- After fertilisation the **ovule becomes the seed** and the ovary becomes the fruit.\n" +
        "- A seed has a tough **seed coat** around the **embryo**, which has a **plumule** (future shoot), a **radicle** (future root) and **cotyledons** (stored food).\n" +
        "- **Germination:** with water, air (oxygen) and a suitable temperature, the seed swells and the coat bursts; the radicle grows down into a root, the plumule up into a shoot. The cotyledons feed the seedling until its leaves can make food.",
      table: {
        columns: ["Part of the seed", "Becomes or does"],
        rows: [
          { cells: ["Plumule", "Shoot"] },
          { cells: ["Radicle", "Root"] },
          { cells: ["Cotyledons", "Store food for the embryo"] },
          { cells: ["Seed coat", "Protects the embryo"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the ovule become after fertilisation?", answer: "The seed" },
        { prompt: "Which part of the embryo becomes the root?", answer: "The radicle" },
        { prompt: "Name three conditions needed for germination.", answer: "Water, air (oxygen) and a suitable temperature" },
      ],
      pyqExampleId: "f95ea935-d607-4e5b-b6b0-4ed391b780e0",
      traps: [
        {
          title: "Ovary becomes the seed",
          body: "The OVULE becomes the seed; the OVARY becomes the fruit.",
        },
        {
          title: "Plumule and radicle swapped",
          body: "PLUMULE goes up (shoot); RADICLE goes down (root).",
        },
      ],
    },
  ],
};
