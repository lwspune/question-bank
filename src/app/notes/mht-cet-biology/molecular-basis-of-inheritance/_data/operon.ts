import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_OPERON_NOTE: SubtopicNote = {
  subtopicName: "Operon Concept",
  title: "Operon Concept: the Lac Operon of E. coli",
  oneLineDefinition:
    "Jacob and Monod's lac operon: the regulator, promoter, operator and structural genes, the three enzymes they make, and how lactose switches the genes on by pulling the repressor off the operator.",
  whyItMatters:
    "Six questions: one from 9 April 2025 Shift II and five from the 2026 shifts. Three ask which gene does what (the gene that makes the repressor, the job of the promoter, a four pair match of gene to role), and three ask the switch (what happens when the repressor sits on the operator, which sugar is the inducer, and a two statement item on lactose inducing its own breakdown).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-lac-genes",
      name: "The genes of the lac operon and their jobs",
      intuition:
        "An operon is a row of genes under one switch. One gene off to the side makes the guard (the repressor). The operator is the gate the guard can sit on, the promoter is where RNA polymerase stands waiting, and the structural genes behind the gate make the enzymes.",
      definition:
        "The **operon concept** was given by **François Jacob and Jacques Monod (1961)**. It is a **transcriptional** control: a set of genes for one pathway is switched on or off as a unit.\n\n" +
        "When *E. coli* is given lactose it makes three enzymes:\n" +
        "- **β-galactosidase:** splits lactose into galactose and glucose.\n" +
        "- **β-galactoside permease:** lets lactose enter the cell.\n" +
        "- **Transacetylase** (β-galactoside acetyltransferase): transfers an acetyl group from acetyl CoA to a galactoside.\n\n" +
        "Parts of the lac operon, in order along the DNA:\n" +
        "- **Regulator gene (i):** makes the **repressor protein**. It comes before the promoter and need not sit right next to the operator.\n" +
        "- **Promoter gene:** the **binding site for RNA polymerase**; it decides which strand is the template.\n" +
        "- **Operator gene:** lies next to the structural genes; the **repressor binds here**.\n" +
        "- **Structural genes z, y, a:** code for the three **enzymes**.\n" +
        "- The **inducer** (lactose) is **not** part of the operon.",
      table: {
        columns: ["Gene", "Role"],
        rows: [
          { cells: ["Regulator gene (i)", "Codes for the repressor protein"], pyqExampleId: "23a75a7f-0d6b-47ea-bcaf-c7bd81295b01" },
          { cells: ["Promoter gene", "Binding site for RNA polymerase"], pyqExampleId: "b77a68c4-ffde-4ef4-982b-4fdf50daa1c4" },
          { cells: ["Operator gene", "Binding site for the repressor"] },
          { cells: ["Structural gene z", "β-galactosidase"] },
          { cells: ["Structural gene y", "Permease"] },
          { cells: ["Structural gene a", "Transacetylase"] },
        ],
      },
      pyqExampleId: "967aa20e-0db2-4ef5-898d-b481f5274fb1",
      selfCheckExample: {
        prompt: "A mutant E. coli has lost its regulator gene. Will it make β-galactosidase when no lactose is present?",
        steps: [
          "The regulator gene makes the repressor.",
          "With no repressor, nothing sits on the operator.",
          "RNA polymerase can transcribe the structural genes at all times.",
        ],
        answer: "Yes. It makes the enzymes all the time, with or without lactose.",
      },
      practiceSet: [
        { prompt: "Who proposed the operon concept, and in which year?", answer: "Jacob and Monod, 1961" },
        { prompt: "Which lac enzyme splits lactose into galactose and glucose?", answer: "β-galactosidase" },
        { prompt: "Which lac enzyme lets lactose enter the cell?", answer: "β-galactoside permease" },
        { prompt: "Is the inducer a part of the lac operon?", answer: "No" },
      ],
      traps: [
        {
          title: "Regulator makes the repressor; operator binds it",
          body: "A hurried student picks the **operator** as the source of the repressor because the repressor acts there. The repressor is **made** by the **regulator gene** and **binds** to the **operator**.",
        },
        {
          title: "Promoter binds RNA polymerase, not the repressor",
          body: "In a match the columns, promoter and operator are the pair that gets swapped. **Promoter: RNA polymerase. Operator: repressor.** Neither codes for anything.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-lac-switch",
      name: "Switching the lac operon on and off",
      visualizationSlug: "neet-lac-operon",
      intuition:
        "Without lactose the guard sits on the gate and nothing is made, which saves the cell energy. When lactose arrives, it grabs the guard and pulls it off the gate, so the enzymes that digest lactose are made. When the lactose is used up, the guard returns.",
      definition:
        "**Lactose absent:** the repressor binds the **operator**. RNA polymerase cannot move past it, so the **structural genes are not expressed** (the operator is switched off).\n\n" +
        "**Lactose present:** lactose acts as the **inducer**. It binds the repressor, which changes shape and leaves the operator. RNA polymerase now moves from the promoter over the operator and transcribes z, y and a as one mRNA. The three enzymes are made and lactose is broken down. So **lactose induces its own breakdown**.\n\n" +
        "**Lactose used up:** the inducer level falls, the repressor binds the operator again and the genes switch off. This is a **negative feedback**.",
      table: {
        columns: ["Condition", "Repressor", "Structural genes"],
        rows: [
          {
            cells: ["No lactose", "Bound to the operator", "Not expressed"],
            pyqExampleId: "d29f6e70-e1a6-4563-9710-53163b034ea2",
          },
          {
            cells: ["Lactose added", "Bound by lactose, leaves the operator", "Expressed; three enzymes made"],
            pyqExampleId: "1aa62256-7286-4127-9736-f60c87c5e1dc",
          },
          { cells: ["Lactose used up", "Binds the operator again", "Switched off again"] },
        ],
      },
      pyqExampleId: "afc802ed-e08f-41f2-b1eb-0235a7529484",
      selfCheckExample: {
        prompt: "A mutation changes the operator so that the repressor can no longer bind it. What happens when E. coli is grown without lactose?",
        steps: [
          "The repressor is made but cannot attach to the operator.",
          "Nothing blocks RNA polymerase.",
          "The structural genes are transcribed even without the inducer.",
        ],
        answer: "The three lac enzymes are made all the time.",
      },
      practiceSet: [
        { prompt: "In the lac operon, which molecule acts as the inducer?", answer: "Lactose" },
        { prompt: "What does the inducer bind to?", answer: "The repressor protein" },
        { prompt: "What happens to the lac genes when the lactose in the medium is used up?", answer: "The repressor binds the operator again and the genes switch off" },
        { prompt: "Which enzyme moves from the promoter over the operator when the operator is free?", answer: "RNA polymerase" },
      ],
      traps: [
        {
          title: "Lactose, not glucose or galactose",
          body: "Glucose and galactose are what lactose is **split into**. The **inducer** is **lactose** itself. A hurried student picks glucose because it is the sugar named most often.",
        },
        {
          title: "Repressor on the operator means genes off",
          body: "When the repressor sits on the operator, the structural genes are **not** expressed and no inducer is made. The operator is switched **off**, not on.",
        },
      ],
    },
  ],
};
