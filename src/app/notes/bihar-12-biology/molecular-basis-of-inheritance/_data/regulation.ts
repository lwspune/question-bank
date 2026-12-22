import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Gene Expression",
  title: "Regulation of Gene Expression: The lac Operon",
  oneLineDefinition:
    "Genes are switched on only when needed; in the lac operon of E. coli a repressor from the i gene blocks the operator until lactose, the inducer, pulls it off so the z, y and a genes are transcribed.",
  whyItMatters:
    "3 questions on this page, all one-mark MCQs and all on the lac operon, one in each year: the job of the y gene (2024), the gene for beta-galactosidase (2025) and the enzyme that lets lactose into the cell (2026). Learn the four genes with their products as one table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-lacgenes",
      name: "The genes of the lac operon and their products",
      intuition:
        "An operon is a set of genes that work on one job and share one switch. For lactose, the cell needs a door to let it in, scissors to cut it, and a helper enzyme, and all three are made together from one mRNA.",
      definition:
        "- In eukaryotes gene expression can be regulated at the level of **transcription**, **processing (splicing)**, **transport of mRNA** out of the nucleus and **translation**. In prokaryotes the main control point is the **start of transcription**.\n" +
        "- An **operon** is a polycistronic structural gene regulated by a common promoter and regulatory genes. Examples: **lac, trp, ara, his, val** operons.\n" +
        "- **Francois Jacob** (a geneticist) and **Jacques Monod** (a biochemist) first explained a transcriptionally regulated system, the lac operon.\n" +
        "- The lac operon has one **regulatory gene, i** (from inhibitor, not inducer), and three **structural genes, z, y and a**.\n" +
        "- All three structural gene products are needed to metabolise lactose.",
      table: {
        columns: ["Gene", "Product", "Job"],
        rows: [
          { cells: ["i", "Repressor", "Binds the operator and blocks transcription"] },
          { cells: ["z", "Beta-galactosidase", "Breaks lactose into glucose and galactose"] },
          { cells: ["y", "Permease", "Makes the cell permeable to beta-galactosides such as lactose"] },
          { cells: ["a", "Transacetylase", "Third enzyme of the operon"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant E. coli cannot make the product of its a gene. Which enzyme is missing?",
        steps: [
          "The i gene makes the repressor; z, y and a are the structural genes.",
          "The a gene codes for transacetylase.",
        ],
        answer: "Transacetylase",
      },
      practiceSet: [
        { prompt: "What does the letter i in the i gene stand for?", answer: "Inhibitor" },
        { prompt: "Name two operons other than lac.", answer: "Any two of trp, ara, his and val" },
        { prompt: "Which two scientists explained the lac operon?", answer: "Francois Jacob and Jacques Monod" },
      ],
      pyqExampleId: "036586c4-98c0-4d64-b041-2e2474d01ced",
      traps: [
        {
          title: "z, y, a in that order",
          body: "z codes beta-galactosidase, y codes permease, a codes transacetylase. Remember them in the order of the operon and do not swap y and z.",
        },
        {
          title: "i makes the repressor, not an enzyme",
          body: "The i gene is regulatory. Its product is the repressor protein; it is not one of the three lactose enzymes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-inducer",
      name: "How lactose switches the operon on",
      intuition:
        "The repressor is a guard always standing on the operator. When lactose arrives, it grabs the guard and pulls it off, so the polymerase can pass. When the lactose is used up, the guard returns.",
      definition:
        "- The **repressor** is made all the time (constitutively) from the i gene. It binds the **operator** and stops RNA polymerase from transcribing the operon.\n" +
        "- When glucose, the preferred carbon source, is absent and lactose is given, lactose enters through **permease**. A very low level of the operon's products must always be present, or lactose could not get in.\n" +
        "- **Lactose (or allolactose)** is the **inducer**. It binds the repressor and makes it inactive, so the repressor cannot bind the operator.\n" +
        "- RNA polymerase then reaches the promoter and the operon is transcribed: the enzyme is made because its **substrate** is present.\n" +
        "- Glucose and galactose **cannot** act as inducers.\n" +
        "- Control by the repressor is **negative regulation**. The lac operon is under positive control too.",
      table: {
        columns: ["Condition", "Repressor", "Structural genes"],
        rows: [
          { cells: ["No lactose", "Bound to the operator", "Not transcribed"] },
          { cells: ["Lactose present", "Inactivated by the inducer", "Transcribed"] },
          { cells: ["Lactose used up", "Binds the operator again", "Switched off again"] },
        ],
      },
      selfCheckExample: {
        prompt: "E. coli growing on lactose uses up all of it. What happens to the lac operon, and why?",
        steps: [
          "With no lactose left, there is no inducer to hold the repressor off.",
          "The repressor binds the operator again and transcription of z, y and a stops.",
        ],
        answer: "It switches off, because the free repressor binds the operator again",
      },
      practiceSet: [
        { prompt: "Where does the repressor bind in the lac operon?", answer: "The operator" },
        { prompt: "Is regulation of the lac operon by its repressor positive or negative?", answer: "Negative" },
        { prompt: "Can galactose switch on the lac operon?", answer: "No, only lactose or allolactose acts as the inducer" },
      ],
      pyqExampleId: "7300284b-587b-499f-af24-2ea76131bfa7",
      traps: [
        {
          title: "Permease lets lactose in; beta-galactosidase cuts it",
          body: "The y gene product, permease, is what makes the cell let lactose in. Beta-galactosidase only breaks lactose down once it is inside. 'Lactase' is not a lac operon product.",
        },
        {
          title: "The inducer acts on the repressor",
          body: "Lactose binds and inactivates the repressor; it does not bind the operator or the polymerase. Saying lactose 'opens the promoter' misplaces its action.",
        },
      ],
    },
  ],
};
