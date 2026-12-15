import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Gene Expression",
  title: "Regulation of Gene Expression",
  oneLineDefinition:
    "Gene expression is regulated mainly at the start of transcription in bacteria; in the lac operon a repressor made by the i gene blocks the operator until lactose, the inducer, inactivates it.",
  whyItMatters:
    "19 questions, 18 of them from board papers: six in 2023, three in 2024, four in 2025 and five in 2026. The board asks you to draw the lac operon with and without the inducer, to explain how lactose switches it on, why a low level of expression is always needed, why the regulation is called negative, and to match the z, y, a and i genes with their products.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-operon",
      name: "Levels of regulation and the parts of the lac operon",
      intuition:
        "A bacterium does not make lactose-digesting enzymes when there is no lactose. Genes for one job are kept together behind one switch, so they turn on and off as a set.",
      definition:
        "- In eukaryotes regulation can act at the (i) **transcriptional** level (primary transcript), (ii) **processing** level (splicing), (iii) **transport** of mRNA from nucleus to cytoplasm, (iv) **translational** level.\n" +
        "- Example: **beta-galactosidase** hydrolyses **lactose into galactose and glucose**. Without lactose the bacterium no longer needs the enzyme. Metabolic, physiological or environmental conditions regulate expression.\n" +
        "- In prokaryotes the main control point is the **rate of transcriptional initiation**. Regulatory proteins act **positively (activators)** or **negatively (repressors)**. A repressor binds the **operator**, which lies next to the promoter; each operon has its own operator and repressor.\n" +
        "- **Francois Jacob** (geneticist) and **Jacques Monod** (biochemist) first elucidated a **transcriptionally regulated system**, the lac operon. An **operon** is a polycistronic structural gene under a common promoter and regulatory genes; examples: **lac, trp, ara, his, val**.\n" +
        "- The lac operon has one **regulatory gene, i** (from **inhibitor**, not inducer) and three structural genes **z, y, a**.",
      table: {
        columns: ["Gene", "Product", "Job"],
        rows: [
          {
            cells: ["i (regulator)", "Repressor", "Binds the operator and blocks transcription"],
            pyqExampleId: "789c392d-d8de-4b30-a657-4d094800aee8",
            noteAmber: "Board 2023: why the regulator gene is marked i.",
          },
          { cells: ["z", "Beta-galactosidase", "Hydrolyses lactose into galactose and glucose"] },
          { cells: ["y", "Permease", "Raises the cell's permeability to beta-galactosides"] },
          { cells: ["a", "Transacetylase", "Third enzyme of the operon"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant E. coli takes lactose into the cell but cannot break it into galactose and glucose. Which lac gene is faulty, and which gene product is still working?",
        steps: [
          "Splitting lactose is the job of beta-galactosidase, made by the z gene.",
          "Taking lactose in needs permease, made by the y gene, which must still work.",
        ],
        answer: "The z gene is faulty; permease from the y gene is still working",
      },
      practiceSet: [
        { prompt: "What does the letter i stand for in the i gene?", answer: "Inhibitor" },
        { prompt: "Name four operons other than lac.", answer: "trp, ara, his and val" },
        { prompt: "Which enzyme increases the cell's permeability to beta-galactosides?", answer: "Permease, from the y gene" },
      ],
      pyqExampleId: "87c36410-a7e0-406f-b671-b1e971834950",
      traps: [
        {
          title: "i is for inhibitor",
          body: "The i gene's name comes from inhibitor, not inducer. It makes the repressor.",
        },
        {
          title: "Order z, y, a",
          body: "z gives beta-galactosidase, y permease, a transacetylase. Match questions shuffle y and a.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-induction",
      name: "Switching the lac operon on and off",
      intuition:
        "The repressor sits on the operator like a parked car blocking a gate. Lactose pulls the car away, and RNA polymerase drives through. When the lactose is used up, the car parks again.",
      definition:
        "- The **repressor** is made **all the time (constitutively)** from the i gene.\n" +
        "- **Without inducer**: the repressor binds the **operator** and prevents RNA polymerase from transcribing the operon. The operon is **off**.\n" +
        "- **With inducer**: **lactose or allolactose** interacts with the repressor and **inactivates** it. RNA polymerase gets access to the promoter and **transcription proceeds**. Lactose is the **substrate** of beta-galactosidase and switches the operon on and off, so it is called the **inducer**. This is regulation of enzyme synthesis by its substrate.\n" +
        "- Lactose enters through **permease**. So a **very low level of expression** of the operon must be present **all the time**, or lactose could not enter the cell.\n" +
        "- **Glucose or galactose cannot act as inducers.** Lactose works in the absence of a preferred carbon source such as glucose.\n" +
        "- Once the lactose is used up, the repressor is free again and the operon **switches off**.\n" +
        "- Regulation by the repressor is called **negative regulation**. The lac operon is under positive regulation as well, beyond this level.",
      table: {
        columns: ["Condition", "Repressor", "Structural genes"],
        rows: [
          { cells: ["No lactose", "Bound to the operator", "Not transcribed"] },
          { cells: ["Lactose present (no glucose)", "Inactivated by lactose or allolactose", "Transcribed"] },
          { cells: ["Lactose used up", "Binds the operator again", "Switched off"] },
          {
            cells: ["Mode of control", "Repressor blocks transcription", "Negative regulation"],
            pyqExampleId: "0558bc80-b8c8-4886-94fa-35f8068501ce",
            noteAmber: "Board 2026: why operon regulation is called negative.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant E. coli makes a repressor that cannot bind lactose. What happens to the lac operon when lactose is added?",
        steps: [
          "Normally lactose inactivates the repressor and frees the operator.",
          "If lactose cannot bind, the repressor stays on the operator.",
        ],
        answer: "It stays off: the repressor keeps blocking RNA polymerase even with lactose present",
      },
      practiceSet: [
        { prompt: "Name the two inducers of the lac operon given by NCERT.", answer: "Lactose and allolactose" },
        { prompt: "Why must a little permease always be present?", answer: "Without it lactose could not enter the cell to induce the operon" },
        { prompt: "Why does the lac operon shut down some time after lactose is added?", answer: "The lactose gets used up, so the free repressor binds the operator again" },
      ],
      pyqExampleId: "20d4f728-f361-41b4-b0c8-41afa5db4f3a",
      traps: [
        {
          title: "Inducer acts on the repressor",
          body: "Lactose does not bind the operator or the promoter. It binds the repressor and inactivates it.",
        },
        {
          title: "Glucose is not an inducer",
          body: "Glucose and galactose, the products of lactose hydrolysis, cannot induce the lac operon.",
        },
        {
          title: "Repressor is always made",
          body: "The repressor is synthesised constitutively whether or not lactose is present; only its activity changes.",
        },
      ],
    },
  ],
};
