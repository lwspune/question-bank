import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_OPERON_NOTE: SubtopicNote = {
  subtopicName: "Operon Concept",
  title: "Operon Concept: The Lac Operon of E. coli",
  oneLineDefinition:
    "Gene regulation by an operon: the parts of the lac operon, how the repressor switches it off, and how lactose switches it on.",
  whyItMatters:
    "Four questions. The 2024 board paper asked which listed item is not part of the lac operon. The exercise asks the structure of an operon, the lac operon and the role of lactose.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-lac-operon",
      name: "Structure of the lac operon",
      intuition:
        "Three genes for digesting lactose share one switch. A repressor protein sits on the switch and keeps them off; there is no point making the enzymes unless lactose is around.",
      definition:
        "**Gene expression** is regulated at several levels; the **operon** is a **transcriptional** control explained by **Jacob and Monod (1961)**. An operon is a stretch of DNA whose structural genes are regulated together.\n\n" +
        "The **lac operon** of *E. coli* is an **inducible** operon. Its parts, in order:\n" +
        "- **Regulator gene (i):** makes the **repressor protein**.\n" +
        "- **Promoter:** where **RNA polymerase** binds.\n" +
        "- **Operator:** the switch; the repressor binds here to block transcription.\n" +
        "- **Structural genes z, y, a:** make **β-galactosidase** (splits lactose into glucose and galactose), **β-galactoside permease** (lets lactose in) and **transacetylase**. They are transcribed as one **polycistronic** mRNA.\n\n" +
        "The **inducer** (allolactose, from lactose) is **not** part of the operon; it is a chemical in the cytoplasm.",
      table: {
        columns: ["Gene", "Product or role"],
        rows: [
          { cells: ["Regulator (i)", "Repressor protein"] },
          { cells: ["Promoter", "Binding site for RNA polymerase"] },
          { cells: ["Operator", "Switch blocked by the repressor"] },
          { cells: ["z", "β-galactosidase"], pyqExampleId: "e91d8ef4-0b6a-4efd-9210-5d1174bc7b97" },
          { cells: ["y", "Permease"] },
          { cells: ["a", "Transacetylase"], pyqExampleId: "a444bd15-b33e-4934-8372-287f7c9b7e68" },
        ],
      },
      pyqExampleId: "5dedb45d-adf4-4f3d-a222-aa1b4bf41e82",
      selfCheckExample: {
        prompt: "List the lac operon's parts from the regulator to the last structural gene.",
        steps: ["Regulator gene first, then promoter, then operator.", "Then the structural genes z, y and a."],
        answer: "Regulator (i), promoter, operator, z, y, a.",
      },
      practiceSet: [
        { prompt: "Which one is not part of the lac operon: promoter, regulator, inducer, operator?", answer: "Inducer" },
        { prompt: "Who proposed the operon concept?", answer: "Jacob and Monod (1961)" },
        { prompt: "What does the y gene code for?", answer: "β-galactoside permease" },
      ],
      traps: [
        {
          title: "Lac is inducible, trp is repressible",
          body: "The **lac** operon is switched **on** by its substrate (inducible). Operons like **tryptophan** are switched off by their end product (repressible).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-lactose-role",
      name: "Switching the lac operon on and off",
      intuition:
        "Lactose is the key that lifts the repressor off the switch. When the lactose is used up, the repressor sits back down.",
      definition:
        "- **Without lactose:** the repressor binds the **operator**, RNA polymerase cannot pass, and the structural genes are **off**.\n" +
        "- **With lactose:** a few lactose molecules enter through the small amount of **permease** always present. Lactose (as allolactose) acts as the **inducer**: it binds the **repressor**, which can no longer bind the operator. RNA polymerase transcribes z, y and a, and the enzymes digest lactose.\n" +
        "- **As lactose is used up**, the inducer level falls, the repressor binds the operator again and the genes switch off (**negative feedback**).\n\n" +
        "So **lactose induces its own breakdown**.",
      table: {
        columns: ["Condition", "Repressor", "Genes z, y, a"],
        rows: [
          { cells: ["No lactose", "Bound to operator", "Off"] },
          { cells: ["Lactose present", "Held by inducer, off the operator", "On"] },
          { cells: ["Lactose used up", "Back on operator", "Off again"] },
        ],
      },
      pyqExampleId: "87142525-f6c3-42d2-881b-993b8b056b24",
      selfCheckExample: {
        prompt: "How does the first lactose get into a cell whose lac operon is switched off?",
        steps: ["Permease is needed to bring lactose in.", "A small amount of permease is present even when the operon is off."],
        answer: "Through the small amount of permease always present.",
      },
      practiceSet: [
        { prompt: "What is the role of lactose in the lac operon?", answer: "It acts as the inducer, inactivating the repressor so the genes are transcribed" },
        { prompt: "Where does the repressor bind?", answer: "The operator" },
      ],
      traps: [
        {
          title: "The inducer binds the repressor, not the operator",
          body: "Lactose does not sit on the DNA. It binds the **repressor protein**, which then cannot hold the **operator**.",
        },
      ],
    },
  ],
};
