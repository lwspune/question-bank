import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_HE_GENES_NOTE: SubtopicNote = {
  subtopicName: "Expression of Traits",
  title: "How Genes Make a Trait Show",
  oneLineDefinition:
    "Cellular DNA is the information source for making proteins; a section of DNA that carries the information for one protein is the gene for that protein, and proteins such as enzymes decide how a trait shows.",
  whyItMatters:
    "1 question: a 2025 MCQ asking which is the information source for making proteins in the cell, with gene, chromosome, DNA and ribosome as the choices. The choices are close cousins, so learn exactly what each word means.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktshe-dnaprotein",
      name: "From DNA to protein to trait",
      intuition:
        "Think of DNA as a whole recipe book, a gene as one recipe in it, and the protein as the dish cooked from that recipe. The dish, not the book, is what changes how the plant grows.",
      definition:
        "- **DNA** (deoxyribonucleic acid) in the cell is the **information source for making proteins**.\n" +
        "- A **gene** is one section of DNA that carries the information for **one protein**.\n" +
        "- **Chromosomes** are the long separate pieces of DNA in the nucleus; each carries many genes.\n" +
        "- **How a gene sets plant height:** a plant hormone makes the plant grow taller, and an enzyme helps make that hormone. A gene that gives an efficient enzyme means more hormone and a tall plant. A change in that gene gives a less efficient enzyme, less hormone and a short plant.\n" +
        "- So a gene controls a trait **through the protein it makes**.",
      table: {
        columns: ["Word", "What it is", "Its job"],
        rows: [
          { cells: ["DNA", "The chemical that holds hereditary information", "Information source for making proteins"], pyqExampleId: "b9d6bb7c-263c-41e9-b60a-2decfbc159cf", noteAmber: "Board 2025 asked: the information source for making proteins in the cell" },
          { cells: ["Gene", "One section of DNA", "Carries the information for one protein"] },
          { cells: ["Chromosome", "A long separate piece of DNA", "Carries many genes"] },
          { cells: ["Enzyme (a protein)", "Made from a gene's information", "Speeds up work in the cell, such as making a hormone"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the section of DNA that carries the information for one protein called?", answer: "A gene" },
        { prompt: "Write the full form of DNA.", answer: "Deoxyribonucleic acid" },
        { prompt: "A change in a gene makes an enzyme work poorly. What happens to the plant's height, and why?", answer: "The plant is short, because less growth hormone is made" },
      ],
      pyqExampleId: "b9d6bb7c-263c-41e9-b60a-2decfbc159cf",
      traps: [
        {
          title: "Gene chosen for the whole source",
          body: "A gene holds the information for ONE protein. The source for making proteins in general is the cell's DNA.",
        },
        {
          title: "Ribosome chosen",
          body: "The ribosome is where a protein is put together, but it is not the store of information. The information comes from DNA.",
        },
      ],
    },
  ],
};
