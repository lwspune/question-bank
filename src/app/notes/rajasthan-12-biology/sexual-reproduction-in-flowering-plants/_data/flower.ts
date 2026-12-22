import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_SR_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "The Flower",
  title: "The Flower and Its Four Whorls",
  oneLineDefinition:
    "The four whorls of a flower, which two of them only protect and attract, and which two make the male and female gametophytes.",
  whyItMatters:
    "1 question, from the Rajasthan Board 2020 paper: write the names of four parts of a flower. It is a one-line answer, but every later page of this chapter starts from these whorls.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbsr-whorls",
      name: "Calyx, corolla, androecium and gynoecium",
      intuition:
        "Read a flower from the outside in, like the rings of an onion. The first two rings are the helpers: green sepals guard the bud and bright petals call the visitors. The last two rings are the workers: the stamens make pollen and the pistil keeps the ovules. Name the ring and its unit together and you will not mix them up.",
      definition:
        "- A flower has four whorls on its thalamus. From outside in: **calyx**, **corolla**, **androecium** and **gynoecium**.\n" +
        "- The calyx is made of **sepals** and the corolla of **petals**. They are the **accessory whorls**: they protect the flower and attract pollinators but form no gametes.\n" +
        "- The **androecium** is the whorl of **stamens**, the male reproductive organ. A stamen is a stalk, the **filament**, with an **anther** at its tip. Pollen grains form inside the anther.\n" +
        "- The **gynoecium** is the female reproductive organ, made of one **pistil** (monocarpellary) or more (multicarpellary). A pistil has a **stigma**, a **style** and an **ovary** with ovules inside.\n" +
        "- The androecium and gynoecium are the **essential whorls**, because sexual reproduction needs them.",
      table: {
        columns: ["Whorl (outside in)", "Its unit", "Main job"],
        rows: [
          { cells: ["Calyx", "Sepal", "Protects the flower while it is a bud"] },
          { cells: ["Corolla", "Petal", "Attracts insects and other pollinators"] },
          {
            cells: ["Androecium", "Stamen (filament and anther)", "Makes the pollen grains, the male gametophytes"],
            noteAmber: "Board 2020 asked for the names of these four flower parts.",
          },
          { cells: ["Gynoecium", "Pistil or carpel (stigma, style, ovary)", "Holds the ovules, where the embryo sac forms"] },
        ],
      },
      selfCheckExample: {
        prompt: "A gardener cuts away all the sepals and petals of a bud. Can the flower still form seeds? Give the reason.",
        steps: [
          "Sepals and petals are the accessory whorls; they make no gametes.",
          "The stamens and the pistil, the essential whorls, are still there, so pollen and ovules can still form.",
          "Seeds can form if pollen still reaches the stigma, though fewer pollinators may visit a flower without petals.",
        ],
        answer: "Yes, because the essential whorls (stamens and pistil) are untouched; only attraction of pollinators may suffer",
      },
      practiceSet: [
        { prompt: "Which whorl of a flower is made of petals?", answer: "The corolla" },
        { prompt: "Name the two parts of a stamen.", answer: "The filament and the anther" },
        { prompt: "Why are the androecium and gynoecium called the essential whorls?", answer: "They are the reproductive whorls: they make the pollen and hold the ovules" },
      ],
      pyqExampleId: "e422bbb3-0eba-4d51-9b69-10c22374d784",
      traps: [
        {
          title: "Writing \"stamen\" for androecium",
          body: "The androecium is the whole whorl; a stamen is one unit of it. In the same way the gynoecium is the whorl and a pistil (carpel) is its unit. Write the whorl names when the question asks for flower parts.",
        },
        {
          title: "Calling the sepals and petals reproductive parts",
          body: "Sepals and petals form no gametes. They are accessory whorls. Only the androecium and gynoecium are reproductive.",
        },
      ],
    },
  ],
};
