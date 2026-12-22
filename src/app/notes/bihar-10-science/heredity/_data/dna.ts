import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_HE_DNA_NOTE: SubtopicNote = {
  subtopicName: "Expression of Traits",
  title: "DNA, Genes and Proteins: How Traits Are Expressed",
  oneLineDefinition:
    "A gene is a section of DNA that carries the information for one protein, the protein decides how a trait shows, and because DNA is copied and passed on through the gametes, the traits of the parents reach the offspring.",
  whyItMatters:
    "1 question: a 2024 written answer asking how DNA is the basis of heredity. The 2025 paper set the same question again, so learn this answer well.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btshe-protein",
      name: "From DNA to a trait",
      intuition:
        "DNA is like the recipe book kept in every cell. A gene is one recipe in it, the cell cooks a protein from that recipe, and the protein decides what you see, such as a tall or a short plant. Children get a copy of the book from their parents.",
      definition:
        "- **DNA** (deoxyribonucleic acid) in the chromosomes is the **source of information for making proteins**.\n" +
        "- A **gene** is a section of DNA that carries the information for **one protein**.\n" +
        "- **How a gene controls a trait (NCERT's example):** the height of a pea plant depends on the amount of a **plant hormone**. An **enzyme** helps make this hormone. If the gene gives an enzyme that works well, much hormone is made and the plant is **tall**. If the gene is changed so the enzyme works poorly, less hormone is made and the plant is **short**.\n" +
        "- **Why DNA is the basis of heredity:**\n" +
        "- DNA carries all the genes, so it holds the information for all the traits.\n" +
        "- In reproduction the DNA is **copied**, and the copies pass to the offspring through the **gametes** (egg and sperm).\n" +
        "- Each parent gives **one copy of each chromosome**, so both parents give an equal share of DNA to the child.\n" +
        "- So the offspring make the same proteins and show the traits of their parents.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["DNA", "Holds the information in the chromosomes"] },
          { cells: ["Gene", "One section of DNA, the information for one protein"] },
          { cells: ["Protein (enzyme)", "Does a job, such as making a growth hormone"] },
          { cells: ["Trait", "What shows, such as a tall or a short plant"] },
          { cells: ["Gametes", "Carry copies of the DNA to the next generation"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of substance does a gene carry the information to make?", answer: "A protein" },
        { prompt: "Why is a pea plant short if the enzyme for its growth hormone works poorly?", answer: "Less of the growth hormone is made, so the plant grows less" },
        { prompt: "Through which cells does DNA pass from parents to offspring?", answer: "Through the gametes, the egg and the sperm" },
      ],
      pyqExampleId: "5e844ea5-386c-43a9-a39b-d7d146c1f3f2",
      traps: [
        {
          title: "Gene and DNA said to be the same",
          body: "DNA is the whole long molecule; a gene is only one section of it, with the information for one protein.",
        },
        {
          title: "Only \"DNA carries genes\" written",
          body: "For the basis of heredity, write all three links: DNA carries the genes, DNA is copied in reproduction, and the copy passes to the child through the gametes.",
        },
        {
          title: "Gene said to make the trait directly",
          body: "A gene works through a protein. The gene gives the protein, and the protein (such as an enzyme) decides the trait.",
        },
      ],
    },
  ],
};
