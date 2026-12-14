import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_SEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction",
  title: "Sexual Reproduction and the Flower",
  oneLineDefinition:
    "Sexual reproduction by fusion of gametes, its three stages, the four whorls of a flower, and the stamen and anther that make the pollen.",
  whyItMatters:
    "1 question, from the textbook exercise: a fill-in-the-blanks on the parts of a flower and what each does. No board paper from 2024 to 2026 asked from this page on its own, but every later page uses its words (androecium, gynoecium, anther, gametophyte), so learn them here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-flower-whorls",
      name: "Sexual reproduction, the flower's whorls and the stamen",
      intuition:
        "Sexual reproduction needs two gametes to fuse, and the flower is the place built for it. Its outer whorls protect it and call the pollinators; its inner whorls make the gametes. In a flowering plant the big plant you see is the diploid sporophyte; the gametophytes are tiny and hide inside the flower.",
      definition:
        "- **Sexual reproduction** involves the fusion of two compatible gametes. Its two major events are **meiosis** and the **fusion of gametes** to form a diploid zygote, and it gives **genetically dissimilar** young ones. Such variations help survival and the evolution of species.\n" +
        "- Its events fall into three stages: **pre-fertilization, fertilization and post-fertilization**.\n" +
        "- A plant first passes a juvenile (vegetative) phase; its end marks the start of the reproductive phase, seen in higher plants at **flowering**.\n" +
        "- The **flower** produces haploid gametes and makes sure fertilization takes place. A typical flower has four whorls: **calyx, corolla, androecium and gynoecium**.\n" +
        "- In all angiosperms the **diploid sporophyte** is the main plant body. Meiosis in it gives haploid spores, which form the **gametophytes**. These are much reduced and develop within the flower.\n" +
        "- The male whorl is the **androecium**; each member is a **stamen**, made of a **filament, a connective and an anther**. The anther is **dithecous** (two lobes) and **tetrasporangiate** (each lobe has two pollen sacs, so four in all).",
      table: {
        columns: ["Part", "What it is", "Job"],
        rows: [
          { cells: ["Calyx (sepals)", "Outermost whorl, green", "Protects the flower until it opens"] },
          { cells: ["Corolla (petals)", "Second whorl, coloured", "Attracts insects that carry the pollen"] },
          { cells: ["Androecium", "Male whorl; each member is a stamen (filament, connective, anther)", "The anther produces the pollen grains"] },
          { cells: ["Gynoecium (pistil)", "Female whorl; each member is a carpel with ovary, style and stigma", "The stigma collects pollen; the ovary holds the ovules"] },
          { cells: ["Thalamus", "Base of the flower", "All the other floral parts are attached to it"] },
          { cells: ["Pollen grain", "Haploid product of meiosis in the anther", "Represents the male gametophyte"] },
        ],
      },
      pyqExampleId: "c49cf850-f7fd-477f-84bb-d9166ad3d00e",
      selfCheckExample: {
        prompt: "Name the three stages into which the events of sexual reproduction are grouped, and the two major events that make it different from asexual reproduction.",
        steps: [
          "The book groups the events as pre-fertilization, fertilization and post-fertilization.",
          "The two major events are meiosis and the fusion of gametes to form a diploid zygote.",
        ],
        answer: "Pre-fertilization, fertilization, post-fertilization; meiosis and fusion of gametes.",
      },
      practiceSet: [
        { prompt: "Why is the anther of a flowering plant called tetrasporangiate?", answer: "Each of its two lobes has two pollen sacs, so it has four pollen sacs" },
        { prompt: "Which generation is the main plant body in all angiosperms?", answer: "The diploid sporophyte" },
        { prompt: "Name the three parts of a stamen.", answer: "Filament, connective and anther" },
        { prompt: "Why are the variations produced by sexual reproduction useful?", answer: "They help the species survive and evolve over time" },
      ],
      traps: [
        {
          title: "A stamen is more than its anther",
          body: "The **stamen** is the whole male member: filament, connective and anther. The **anther** is only the part that makes pollen. Do not use the two words as if they were the same.",
        },
        {
          title: "Dithecous but tetrasporangiate",
          body: "Two lobes (dithecous) and **four** pollen sacs (tetrasporangiate). Writing \"two pollen sacs\" for the whole anther is a common slip.",
        },
      ],
    },
  ],
};
