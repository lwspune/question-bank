import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells and Enzymes",
  title: "Cells and Enzymes",
  oneLineDefinition:
    "Who first saw a cell, the cell theory, organelles with and without membranes or their own DNA, histones, cell membranes in the cold, and how enzymes work.",
  whyItMatters:
    "Eleven questions in the bank: six on the cell and its parts, five on enzymes. Most test one named fact.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbice-cell",
      name: "The cell and its parts",
      intuition: "The cell (पेशी) is the unit of life; some parts have a membrane, and a few even keep their own DNA.",
      definition:
        "- **Robert Hooke** first described the cell (1665, in cork).\n" +
        "- **Cell theory** (Schleiden and Schwann): all living things are made of cells, cells come from cells, and an organism's activity is the sum of its cells' activity.\n" +
        "- **Ribosomes** have **no membrane**. **Mitochondria** carry their own DNA and **70S** ribosomes.\n" +
        "- **Histones** are small basic proteins rich in arginine and lysine, with no tryptophan.\n" +
        "- Animals of cold places keep membranes fluid with more **unsaturated** phospholipids.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["The cell was first described by", "Robert Hooke"], pyqExampleId: "f04d243e-f710-497b-aa0a-0d56281a3269" },
          { cells: ["Organelle not bounded by a membrane", "Ribosome"], pyqExampleId: "06ae644c-2e25-45fb-98cb-5c6bb89a17e6" },
          { cells: ["Organelle with its own DNA and 70S ribosomes", "Mitochondria"], pyqExampleId: "824c507f-e6dd-48ad-87f0-c4f98857dfff" },
          { cells: ["Statements of the cell theory of Schleiden and Schwann", "All four correct"], pyqExampleId: "af0ed785-4252-4594-900f-f76c249cdfd5" },
          { cells: ["Most unsaturated phospholipids in membranes", "Antarctic fish"], pyqExampleId: "705e6d2b-ee83-4eb7-beb4-8a93fc9784c3" },
          { cells: ["Histones: small, rich in arginine and lysine, no tryptophan", "All three correct"], pyqExampleId: "1d7c497b-99f0-4e40-9c80-17c59417972b" },
        ],
      },
      pyqExampleId: "06ae644c-2e25-45fb-98cb-5c6bb89a17e6",
      selfCheckExample: {
        prompt: "Besides mitochondria, which organelle of a plant cell has its own DNA?",
        steps: ["Mitochondria and one other organelle are thought to come from free-living bacteria.", "That other one carries out photosynthesis."],
        answer: "The chloroplast.",
      },
      practiceSet: [{ prompt: "Who first described the cell?", answer: "Robert Hooke" }],
      traps: [
        {
          title: "Ribosomes have no membrane",
          body: "Chloroplasts, mitochondria and lysosomes all have membranes. **Ribosomes** are made of RNA and protein only.",
        },
        {
          title: "Cold means unsaturated",
          body: "Unsaturated phospholipids keep a membrane fluid in the cold, so the **Antarctic fish** has most. Warm-bodied animals need fewer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbice-enzymes",
      name: "Enzymes",
      intuition: "Enzymes (विकर) are protein catalysts; many need a helper ion, and some are made first in an inactive form.",
      definition:
        "- Enzymes are **organic catalysts** made of **protein**, and their activity **depends on temperature**.\n" +
        "- A **cofactor** is a non-protein helper, such as **iron**.\n" +
        "- **Zymogens** are inactive precursors of enzymes.\n" +
        "- **RuBP carboxylase** (RuBisCO) is the most abundant enzyme in plants.\n" +
        "- Cut fruit turns brown through **polyphenol oxidase**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["A cofactor of an enzyme", "Iron"], pyqExampleId: "514ff278-2290-453c-8eff-7e9d46767600" },
          { cells: ["Enzyme found in largest quantity in plants", "RuBP carboxylase"], pyqExampleId: "13fc40b0-8310-4f86-852f-4df24828da5d" },
          { cells: ["Key enzyme of browning in fruits", "Polyphenol oxidase"], pyqExampleId: "76fae65c-969e-488a-a5bb-36ab198fc30f" },
          { cells: ["Precursors of enzymes", "Zymogens"], pyqExampleId: "56bb2cf7-7165-4b5e-9458-74ae53bb7100" },
          { cells: ["Organic catalysts, made of protein, independent of temperature, amylase on starch", "a, b and d"], pyqExampleId: "98af2456-bcbd-4968-bf80-76be786a4f98" },
        ],
      },
      pyqExampleId: "98af2456-bcbd-4968-bf80-76be786a4f98",
      selfCheckExample: {
        prompt: "Pepsin works in the stomach. Does it work best in an acid or an alkaline medium?",
        steps: ["The stomach makes hydrochloric acid.", "Each enzyme works best at the pH of its own site."],
        answer: "In an acid medium.",
      },
      practiceSet: [{ prompt: "What is the most abundant enzyme in plants?", answer: "RuBisCO (RuBP carboxylase)" }],
      traps: [
        {
          title: "Temperature matters",
          body: "Enzymes are proteins, so heat changes their shape. A statement that activity does **not** depend on temperature is false.",
        },
        {
          title: "Zymogens, not ribosomes",
          body: "Ribosomes make proteins but are not enzyme precursors. **Zymogens** such as pepsinogen are.",
        },
      ],
    },
  ],
};
