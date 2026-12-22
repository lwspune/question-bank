import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Gene Expression",
  title: "Regulation of Gene Expression",
  oneLineDefinition:
    "Gene expression can be controlled at several levels; in bacteria the lac operon shows control at transcription, where a repressor on the operator keeps the genes off until lactose, the inducer, switches them on.",
  whyItMatters:
    "2 Karnataka II PUC questions, both from 2026 and both worth 5 marks. Exam 1 asked to describe how the lac operon is regulated; Exam 2 asked how RNA polymerase is kept from the structural genes, with a schematic, and the jobs of the lac z and lac y genes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-operon",
      name: "The lac operon: its genes and the repressor",
      intuition:
        "An operon is a row of genes for one job that share a single on-off switch. For the lac operon the job is using milk sugar. A guard protein, the repressor, sits on the switch and blocks the copying enzyme until there is sugar to use.",
      definition:
        "- Regulation in eukaryotes can act at four levels: **transcription** (making the primary transcript), **processing** (splicing), **transport** of mRNA out of the nucleus, and **translation**.\n" +
        "- In prokaryotes, control of the **rate of transcriptional initiation** is the main site. Regulatory proteins act **positively (activators)** or **negatively (repressors)**; a repressor binds an **operator**, which lies next to the promoter.\n" +
        "- **Operon**: a polycistronic structural gene controlled by a common promoter and regulatory genes. Examples: lac, trp, ara, his and val operons. The lac operon was worked out by **Francois Jacob and Jacque Monod**.\n" +
        "- **i gene** (from 'inhibitor', not inducer): codes for the **repressor**, made all the time (constitutively).\n" +
        "- **z gene**: **beta-galactosidase**, which hydrolyses lactose into **galactose and glucose**.\n" +
        "- **y gene**: **permease**, which increases the permeability of the cell to beta-galactosides.\n" +
        "- **a gene**: **transacetylase**.\n" +
        "- **Switched off:** the repressor binds the **operator** and prevents RNA polymerase from transcribing the structural genes. Schematically: i gene → repressor mRNA → repressor protein → binds operator → RNA polymerase blocked → no z, y, a mRNA.",
      table: {
        columns: ["Part of the lac operon", "Product or role"],
        rows: [
          { cells: ["i (regulator) gene", "Repressor protein, made all the time"] },
          { cells: ["Promoter (p)", "Where RNA polymerase binds"] },
          { cells: ["Operator (o)", "Where the repressor binds"] },
          { cells: ["z gene", "Beta-galactosidase: lactose to galactose and glucose"] },
          { cells: ["y gene", "Permease: lets beta-galactosides into the cell"] },
          { cells: ["a gene", "Transacetylase"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant E. coli cannot make a working repressor. Lactose is absent. Will the enzymes of the lac operon be made? Give the reason.",
        steps: [
          "The repressor is what blocks the operator.",
          "With no working repressor nothing sits on the operator, so RNA polymerase can transcribe z, y and a.",
        ],
        answer: "Yes: with no repressor on the operator the structural genes are transcribed even without lactose",
      },
      practiceSet: [
        { prompt: "Which enzyme does the a gene of the lac operon code for?", answer: "Transacetylase" },
        { prompt: "What does the letter i in the i gene stand for?", answer: "Inhibitor" },
        { prompt: "Name the two scientists who explained the lac operon.", answer: "Francois Jacob and Jacque Monod" },
      ],
      pyqExampleId: "1285822d-ffb1-49d2-a989-12e536a4d366",
      traps: [
        {
          title: "The repressor binds the operator",
          body: "RNA polymerase binds the promoter; the repressor binds the operator. Placing the repressor on the promoter is a common error in the schematic.",
        },
        {
          title: "i is not for inducer",
          body: "The i gene is named from 'inhibitor'. It makes the repressor, not the inducer. Lactose, from outside, is the inducer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmb-induction",
      name: "Lactose switches the lac operon on",
      intuition:
        "Lactose is both the food and the key. A little permease is always there to let a few lactose molecules in; they grab the repressor and pull it off the switch, so the enzymes to digest lactose are made. When the lactose is used up, the repressor goes back and the genes switch off.",
      definition:
        "- **Lactose** is the substrate of beta-galactosidase and it switches the operon on and off, so it is called the **inducer**. Allolactose also works; **glucose or galactose cannot** act as inducers.\n" +
        "- The operon is induced when lactose is supplied and a preferred carbon source such as **glucose is absent**.\n" +
        "- A **very low level** of lac operon expression is always present; without it no permease would exist and lactose could not enter the cell.\n" +
        "- **Lactose absent:** the repressor binds the operator, RNA polymerase cannot transcribe, and the enzymes are not made. The operon is **off**.\n" +
        "- **Lactose present:** lactose enters through permease and binds the repressor, **inactivating** it. The repressor cannot bind the operator, RNA polymerase reaches the structural genes, and one **polycistronic mRNA** for z, y and a is made. The operon is **on**.\n" +
        "- This is **regulation of enzyme synthesis by its substrate**. Control by a repressor is **negative regulation**; the lac operon also has positive regulation, which is beyond this level.",
      table: {
        columns: ["Condition", "Repressor", "Operon"],
        rows: [
          { cells: ["No lactose", "Active, bound to the operator", "Off: no z, y, a mRNA"] },
          { cells: ["Lactose present", "Bound by lactose and inactive", "On: polycistronic z, y, a mRNA made"] },
          { cells: ["Only glucose or galactose", "Active, bound to the operator", "Off: these sugars are not inducers"] },
        ],
      },
      selfCheckExample: {
        prompt: "E. coli growing on lactose is moved to a medium with galactose and no lactose. What happens to the lac operon? Give the reason.",
        steps: [
          "Galactose cannot act as an inducer.",
          "With no lactose left, the repressor is active again and binds the operator.",
          "RNA polymerase is blocked, so z, y and a stop being transcribed.",
        ],
        answer: "It switches off, because galactose is not an inducer and the repressor binds the operator again",
      },
      practiceSet: [
        { prompt: "Why is regulation of the lac operon called negative regulation?", answer: "Because a repressor switches it off" },
        { prompt: "Name the inducer of the lac operon.", answer: "Lactose (or allolactose)" },
        { prompt: "How does lactose first enter the cell?", answer: "Through the small amount of permease always present" },
      ],
      pyqExampleId: "da5eea3e-0afe-4e09-8bb9-e63c5323f769",
      traps: [
        {
          title: "The inducer acts on the repressor",
          body: "Lactose does not bind the operator or the promoter. It binds the repressor and inactivates it, which frees the operator.",
        },
        {
          title: "Describe both states",
          body: "A 5-mark answer on lac operon regulation needs the operon parts, the state without lactose and the state with lactose. Leaving out either state loses a large share of the marks.",
        },
      ],
    },
  ],
};
