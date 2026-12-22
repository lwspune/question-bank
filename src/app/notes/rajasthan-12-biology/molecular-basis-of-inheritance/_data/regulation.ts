import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Gene Expression",
  title: "Regulation of Gene Expression: the Lac Operon",
  oneLineDefinition:
    "Gene expression in bacteria is controlled mainly at the start of transcription; in the lac operon of E. coli a repressor blocks the operator until lactose, the inducer, removes it and the three structural genes are transcribed.",
  whyItMatters:
    "1 Rajasthan Board question, the 2023 long-answer OR in three parts: the disease caused by a point mutation, an explanation of the lac operon, and its labelled diagram. The operon earns most of the marks, and the diagram must show both the switched-off and the switched-on state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-lacswitch",
      name: "The lac operon: repressor, operator and inducer",
      intuition:
        "The lac operon is a switch kept off by a guard. The guard (the repressor) sits on the operator so RNA polymerase cannot pass. When lactose arrives, it grabs the guard and pulls it off, and the genes for using lactose are read. When the lactose is used up, the guard sits back down.",
      definition:
        "- Expression can be regulated at the **transcription** level, at **processing** (splicing), at the **transport** of mRNA out of the nucleus and at **translation**. In prokaryotes the main control point is the **start of transcription**.\n" +
        "- An **operon** is a set of genes read together and controlled together. The **lac operon** was worked out by **Francois Jacob** (geneticist) and **Jacques Monod** (biochemist).\n" +
        "- It has one **regulatory gene, i** (the letter comes from **inhibitor**, not inducer), and three **structural genes**: **z** (beta-galactosidase, which breaks lactose into glucose and galactose), **y** (permease, which lets lactose into the cell) and **a** (transacetylase). The **promoter (p)** and **operator (o)** lie between i and z.\n" +
        "- The **repressor** is made all the time (**constitutively**) from the i gene.\n" +
        "- **No lactose**: the repressor binds the **operator**, RNA polymerase cannot transcribe, and the enzymes are not made.\n" +
        "- **Lactose present**: lactose (or allolactose), the **inducer**, binds the repressor and inactivates it. The repressor leaves the operator, RNA polymerase transcribes z, y and a, and the enzymes are made.\n" +
        "- A very low level of expression goes on all the time; without a little permease, lactose could not enter the cell in the first place.\n" +
        "- Control by a repressor is called **negative regulation**. Glucose and galactose cannot act as inducers.\n" +
        "- **Labels for the diagram**: i, p, o, z, y, a in a row on the DNA; repressor mRNA and repressor protein; in the off state the repressor on the operator; in the on state the inducer bound to the repressor, RNA polymerase moving through, lac mRNA and the three enzymes.",
      table: {
        columns: ["Part", "What it codes for or does"],
        rows: [
          { cells: ["i gene", "Codes for the repressor (i from inhibitor)"] },
          { cells: ["Promoter (p)", "Where RNA polymerase binds"] },
          { cells: ["Operator (o)", "Where the repressor binds to block transcription"] },
          { cells: ["z gene", "Beta-galactosidase: breaks lactose into glucose and galactose"] },
          { cells: ["y gene", "Permease: lets lactose into the cell"] },
          { cells: ["a gene", "Transacetylase"] },
          { cells: ["Lactose", "Inducer: inactivates the repressor"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant E. coli makes a repressor that still binds the operator but can no longer bind lactose. Will the lac enzymes be made when lactose is added? Explain.",
        steps: [
          "Normally lactose binds the repressor and pulls it off the operator.",
          "This repressor cannot bind lactose, so it stays on the operator.",
          "RNA polymerase stays blocked, so z, y and a are not transcribed.",
        ],
        answer: "No: the repressor stays on the operator, so the operon remains switched off even with lactose present",
      },
      practiceSet: [
        { prompt: "Which two scientists worked out the lac operon?", answer: "Francois Jacob and Jacques Monod" },
        { prompt: "Why is control of the lac operon by its repressor called negative regulation?", answer: "Because the repressor's binding switches transcription off" },
        { prompt: "Can glucose act as an inducer of the lac operon?", answer: "No; lactose (or allolactose) is the inducer" },
      ],
      pyqExampleId: "2c801412-2295-4c87-9581-26be85eb2b76",
      traps: [
        {
          title: "i stands for inhibitor",
          body: "The i gene is named from inhibitor, because it codes for the repressor. Calling it the inducer gene is a common slip.",
        },
        {
          title: "The repressor binds the operator, not the promoter",
          body: "RNA polymerase binds the promoter; the repressor binds the operator next to it. Labelling the repressor on the promoter loses the diagram mark.",
        },
        {
          title: "Draw both states",
          body: "One diagram showing only the switched-on operon cannot explain regulation. Show the repressor on the operator without lactose, and the inducer-repressor complex off the operator with lactose.",
        },
        {
          title: "Point mutation: sickle-cell anaemia",
          body: "The 2023 question opened with the disease caused by a point mutation. The answer is sickle-cell anaemia, where one base change makes valine replace glutamate in beta-globin.",
        },
      ],
    },
  ],
};
