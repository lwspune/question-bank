import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_SEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction",
  title: "Sexual Reproduction and the Flower",
  oneLineDefinition:
    "The flower as the seat of sexual reproduction: its four whorls and the job of each, and the three stages from before fertilization to after it.",
  whyItMatters:
    "1 question, from the 25 April Shift II paper of 2026: a match of the four whorls with their jobs. The same facts sit under the anther and ovule pages, so this short page is the starting point for the rest of the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-flower-whorls",
      name: "The four whorls and the stages of sexual reproduction",
      intuition:
        "A flower is a small factory with four rings. The outer two do not make anything sexual: one guards, one advertises. The inner two make the spores that lead to the gametes.",
      definition:
        "- In angiosperms the **diploid sporophyte** is the main plant body. Meiosis in it gives haploid spores, which form tiny **gametophytes** inside the flower, and these make the gametes.\n" +
        "- The flower's job is to produce **haploid gametes** and to make sure **fertilization** happens.\n" +
        "- A typical flower has **four whorls**: calyx, corolla, androecium and gynoecium.\n" +
        "- In a plant, the end of the **juvenile (vegetative) phase** marks the start of the **reproductive phase**, which is plain to see at flowering.\n" +
        "- The events of sexual reproduction fall into **three stages**: **pre-fertilization**, **fertilization** and **post-fertilization**.",
      table: {
        columns: ["Whorl", "Made of", "Job"],
        rows: [
          { cells: ["Calyx", "Sepals, usually green", "Protects the inner parts while the flower is in bud"] },
          { cells: ["Corolla", "Petals, often coloured", "Attracts pollinating agents"] },
          { cells: ["Androecium", "Stamens (filament, connective, anther)", "Male whorl: produces the microspores (pollen grains)"] },
          { cells: ["Gynoecium", "Carpels (ovary, style, stigma)", "Female whorl: bears the ovules, where the embryo forms"] },
        ],
      },
      pyqExampleId: "62e4cd69-58b4-4b19-bbf1-ecaae85aa11f",
      selfCheckExample: {
        prompt: "A flower is in bud and its green outer ring is still closed. Which whorl is this, and which whorl will later draw in a bee?",
        steps: [
          "The green outer whorl that covers the bud is the calyx, and its job is protection.",
          "The whorl that draws in pollinators with colour is the corolla.",
        ],
        answer: "The calyx protects the bud; the corolla attracts the bee.",
      },
      practiceSet: [
        { prompt: "Which whorl of a flower produces the microspores?", answer: "The androecium" },
        { prompt: "Name the three stages into which the events of sexual reproduction are grouped.", answer: "Pre-fertilization, fertilization and post-fertilization" },
        { prompt: "What are the three parts of a stamen?", answer: "Filament, connective and anther" },
        { prompt: "Which generation is the main plant body in angiosperms?", answer: "The diploid sporophyte" },
      ],
      traps: [
        {
          title: "The corolla attracts, the calyx protects",
          body: "A hurried match gives protection to the colourful petals. Protection of the inner parts is the job of the **calyx**. The **corolla** attracts the pollinating agents.",
        },
        {
          title: "Androecium makes microspores, not the embryo",
          body: "The embryo forms in the ovule, which belongs to the **gynoecium**. The **androecium** produces the **microspores**.",
        },
      ],
    },
  ],
};
