import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BA_TRANSGENIC_NOTE: SubtopicNote = {
  subtopicName: "Transgenic Animals",
  title: "Transgenic Animals",
  oneLineDefinition:
    "Transgenic animals possess and express a foreign gene; they help study genes and disease, make human proteins, and test the safety of vaccines and chemicals.",
  whyItMatters:
    "1 question so far, and it is a 5-mark one: 'write a note on benefits of transgenic animals to mankind' in 2026 (Exam 1). Five benefits, each with NCERT's example, make the full answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabba-transanimals",
      name: "Benefits of transgenic animals",
      intuition:
        "Put one foreign gene into an animal and it becomes a tool: a window into how that gene works, a model of a human disease, a factory for a costly protein or a quicker safety test.",
      definition:
        "- **Transgenic animals** are animals whose DNA has been manipulated so that they **possess and express an extra (foreign) gene**.\n" +
        "- Transgenic rats, rabbits, pigs, sheep, cows and fish have been made, but **over 95 per cent** of all existing transgenic animals are **mice**.\n" +
        "- **Normal physiology and development:** they show how genes are regulated and how they affect body functions and growth. Genes from other species that alter the formation of **insulin-like growth factor** are introduced, and the effects tell us the role of that factor.\n" +
        "- **Study of disease:** they are made as **models of human diseases**, so new treatments can be investigated. Models exist for **cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's**.\n" +
        "- **Biological products:** medicines for some diseases contain biological products that are costly to make. An animal given the gene for the product makes it, for example the human protein **alpha-1-antitrypsin**, used to treat **emphysema**. Similar attempts are being made for **phenylketonuria (PKU)** and **cystic fibrosis**.\n" +
        "- In **1997** the first transgenic cow, **Rosie**, gave human protein-enriched milk (**2.4 grams per litre**). It contained **human alpha-lactalbumin** and was nutritionally more balanced for human babies than natural cow milk.\n" +
        "- **Vaccine safety:** transgenic mice are used to test vaccines before they reach humans, for example the **polio vaccine**. If found reliable, they could **replace monkeys** in testing batches of the vaccine.\n" +
        "- **Chemical safety testing (toxicity testing):** animals carrying genes that make them **more sensitive to toxic substances** are exposed to a substance and studied. Results come in **less time**.",
      table: {
        columns: ["Benefit", "What the animal does", "NCERT's example"],
        rows: [
          { cells: ["Normal physiology and development", "Shows how a gene is regulated and what it does", "Insulin-like growth factor"] },
          { cells: ["Study of disease", "Serves as a model of a human disease", "Cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's"] },
          { cells: ["Biological products", "Makes a costly human protein", "Alpha-1-antitrypsin; Rosie's milk with human alpha-lactalbumin"] },
          { cells: ["Vaccine safety", "Tests a vaccine before human use", "Transgenic mice and the polio vaccine"] },
          {
            cells: ["Chemical safety testing", "Reacts sooner to toxic substances", "Faster toxicity results"],
            noteAmber: "Board 2026 (Exam 1) asked for a note on these benefits, for 5 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Each new batch of polio vaccine is checked for safety before it is given to children. How could transgenic animals change this testing?",
        steps: [
          "Transgenic mice are being used to test the safety of the polio vaccine.",
          "If they are found reliable, they could be used in place of monkeys for testing each batch.",
        ],
        answer: "Transgenic mice could test each batch for safety and replace monkeys in that testing",
      },
      practiceSet: [
        { prompt: "Which animal makes up over 95 per cent of all existing transgenic animals?", answer: "The mouse" },
        { prompt: "Name the human protein made by transgenic animals that is used to treat emphysema.", answer: "Alpha-1-antitrypsin" },
        { prompt: "Which human protein was present in the milk of the transgenic cow Rosie?", answer: "Human alpha-lactalbumin" },
      ],
      pyqExampleId: "5f71c35c-ae56-4754-9a83-c419b3b08ac5",
      traps: [
        {
          title: "A 5-mark note needs five benefits",
          body: "List all five NCERT benefits as headings, each with one example. Writing only 'disease models' and 'medicines' covers two of the five and loses most of the marks.",
        },
        {
          title: "Two different human proteins",
          body: "Alpha-1-antitrypsin treats emphysema; alpha-lactalbumin was in Rosie's milk. Swapping them is the usual slip.",
        },
        {
          title: "Transgenic means a foreign gene that is expressed",
          body: "An animal given a vaccine or a drug is not transgenic. Its DNA must be manipulated so it possesses and expresses an extra gene.",
        },
      ],
    },
  ],
};
