import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Gene Expression",
  title: "Regulation of Gene Expression: the Lac Operon",
  oneLineDefinition:
    "How bacteria switch genes on and off, the parts of the lac operon with what each gene makes, and how lactose as inducer lifts the repressor.",
  whyItMatters:
    "1 question, a 2024 match the column whose first pair joins structural genes with z, y and a. A 3 or 4 mark question on the lac operon draws on the same facts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-lac-genes",
      name: "The lac operon: its genes and how lactose switches it on",
      intuition:
        "The lac operon is a kitchen that cooks only when milk sugar arrives. A guard (the repressor) normally blocks the kitchen door. When lactose comes in, it pulls the guard away, the cooks (RNA polymerase) walk in, and the three enzymes for using lactose are made.",
      definition:
        "- In bacteria, gene expression is controlled mainly at the start of transcription. The **operator** next to the promoter binds a **repressor** protein.\n" +
        "- An **operon** is a set of structural genes under one promoter and common regulatory genes (lac, trp, ara, his, val operons). **Jacob and Monod** first described a transcriptionally regulated system.\n" +
        "- **The lac operon** has a regulatory **i gene** and three structural genes **z, y and a**. (Here i stands for inhibitor, not inducer.)\n" +
        "- **i gene:** codes for the **repressor**, made all the time (constitutively).\n" +
        "- **z gene:** **β-galactosidase**, which breaks lactose into galactose and glucose.\n" +
        "- **y gene:** **permease**, which lets β-galactosides into the cell.\n" +
        "- **a gene:** **transacetylase**.\n" +
        "- **No lactose:** the repressor binds the operator, RNA polymerase cannot transcribe, and the operon is off.\n" +
        "- **Lactose present (no glucose):** lactose, the **inducer**, binds the repressor and inactivates it. RNA polymerase reaches the promoter and the operon is switched on. This is **negative regulation**.",
      table: {
        columns: ["Gene", "Product", "Role"],
        rows: [
          { cells: ["i", "Repressor", "Blocks the operator when no lactose is present"] },
          {
            cells: ["z", "β-galactosidase", "Splits lactose into galactose and glucose"],
            noteAmber: "Board 2024 matched structural genes with z, y and a.",
          },
          { cells: ["y", "Permease", "Lets lactose into the cell"] },
          { cells: ["a", "Transacetylase", "Third enzyme of lactose use"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant bacterium makes no working repressor. Will its lac operon be on or off when there is no lactose, and why?",
        steps: [
          "The repressor is what blocks the operator.",
          "With no repressor, nothing stops RNA polymerase, so z, y and a are transcribed all the time.",
        ],
        answer: "On all the time, since nothing binds the operator",
      },
      practiceSet: [
        { prompt: "What does the i in the i gene of the lac operon stand for?", answer: "Inhibitor" },
        { prompt: "Which molecule acts as the inducer of the lac operon?", answer: "Lactose" },
        { prompt: "Which lac gene codes for permease?", answer: "The y gene" },
      ],
      pyqExampleId: "0e874c1f-a8d4-41ef-8432-1aabbd746cac",
      traps: [
        {
          title: "Counting the i gene as structural",
          body: "The lac operon has three structural genes, z, y and a. The i gene is regulatory: it makes the repressor.",
        },
        {
          title: "Lactose binding the operator",
          body: "Lactose binds the repressor, not the operator. The repressor, once lactose holds it, can no longer sit on the operator.",
        },
      ],
    },
  ],
};
