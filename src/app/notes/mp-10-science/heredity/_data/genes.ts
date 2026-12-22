import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_HE_GENES_NOTE: SubtopicNote = {
  subtopicName: "Expression of Traits",
  title: "DNA, Genes and How a Trait Shows",
  oneLineDefinition:
    "DNA in the cell is the source of information for making proteins; a section of DNA that carries the information for one protein is the gene for that protein, and the protein in turn decides a trait such as plant height.",
  whyItMatters:
    "2 questions, both one-mark objective parts: a true or false item on the full form of DNA (2024) and a fill in the blank naming the gene (2025). Learn the exact word each one wants.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtshe-gene",
      name: "DNA, gene and protein",
      intuition:
        "A gene works like one instruction card in a big file. The cell reads the card and builds a protein, and that protein does a job, such as making a hormone. How well the job is done shows up as the trait.",
      definition:
        "- **DNA** (deoxyribonucleic acid, also written deoxyribose nucleic acid) is the information source for making proteins in the cell.\n" +
        "- **Gene:** a section of DNA that provides the information for **one protein**. It is called the gene for that protein.\n" +
        "- **How a gene controls a trait (NCERT's example):** plant height depends on the amount of a growth hormone. An enzyme helps make the hormone. If the enzyme works well, plenty of hormone is made and the plant is **tall**. If a change in the gene makes the enzyme work poorly, less hormone is made and the plant is **short**.\n" +
        "- So genes control traits **through the proteins** they code for.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["DNA", "Deoxyribonucleic acid, the information source for making proteins"], pyqExampleId: "2059bbef-a903-40e9-93a6-e49a9a74412f", noteAmber: "Board 2024 asked: true or false, the full form of DNA" },
          { cells: ["Gene", "A section of DNA with the information for one protein"] },
          { cells: ["Protein (enzyme)", "Does the work in the cell, such as making a growth hormone"] },
          { cells: ["Trait", "The feature that shows, such as a tall or short plant"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the D in DNA stand for?", answer: "Deoxyribo (deoxyribose)" },
        { prompt: "Through which kind of substance does a gene control plant height?", answer: "A protein, an enzyme that makes a growth hormone" },
        { prompt: "Fill in the blank: DNA is the information source for making ________ in the cell.", answer: "proteins" },
      ],
      pyqExampleId: "7df0d12c-cfcc-4957-9758-de234fd66b40",
      traps: [
        {
          title: "Gene and trait mixed up",
          body: "The gene is the section of DNA; the trait is what you see, such as tallness. A blank that asks for the section of DNA wants the word gene.",
        },
        {
          title: "A full form with a part dropped",
          body: "DNA is DEOXYribonucleic acid. Writing only \"nucleic acid\" or leaving out \"deoxy\" loses the mark.",
        },
      ],
    },
  ],
};
