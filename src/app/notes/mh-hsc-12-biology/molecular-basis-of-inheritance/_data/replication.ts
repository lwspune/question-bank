import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_REPLICATION_NOTE: SubtopicNote = {
  subtopicName: "DNA Replication",
  title: "DNA Replication: Semiconservative Copying and the Replication Fork",
  oneLineDefinition:
    "How DNA copies itself: the semiconservative model and Meselson and Stahl's proof, and the enzymes, primer, leading strand and Okazaki fragments at the fork.",
  whyItMatters:
    "Six questions. The 2024 board paper asked why replication is semiconservative and who proved it. The exercise asks the process, Okazaki fragments, the RNA primer, the enzyme that removes supercoils and when replication happens.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-semiconservative",
      name: "Semiconservative replication and its proof",
      intuition:
        "The two strands of the parent unzip and each serves as a mould. Every daughter molecule ends up half old and half new.",
      definition:
        "**Replication** is DNA copying itself, an **autocatalytic** function (making RNA or protein is **heterocatalytic**). In eukaryotes it happens **once per cell cycle**, in the **S phase of interphase**.\n\n" +
        "It is **semiconservative** (Watson and Crick): each daughter DNA has **one parental strand and one new strand**, so 50% of each comes from the mother DNA.\n\n" +
        "**Meselson and Stahl (1958)** proved it by **equilibrium density gradient centrifugation** in **CsCl**:\n" +
        "- *E. coli* grown in heavy **¹⁵N** for many generations: one heavy band.\n" +
        "- Moved to light **¹⁴N**: after **one generation**, one **hybrid** (¹⁵N-¹⁴N) band.\n" +
        "- After **two generations**: one hybrid band and one light band.",
      table: {
        columns: ["Generation in ¹⁴N", "Bands seen"],
        rows: [
          { cells: ["0", "Heavy (¹⁵N) only"] },
          { cells: ["1", "Hybrid only"] },
          { cells: ["2", "Hybrid and light, equal amounts"] },
        ],
      },
      pyqExampleId: "a986aa35-2b4d-4dd9-9abb-1a02f254dbc4",
      selfCheckExample: {
        prompt: "If replication were conservative, what would Meselson and Stahl have seen after one generation?",
        steps: ["Conservative copying keeps the old molecule whole and makes a fully new one.", "So one heavy and one light molecule would form."],
        answer: "Two bands, heavy and light, with no hybrid band. They saw only a hybrid band, so it is semiconservative.",
      },
      practiceSet: [
        { prompt: "When does DNA replication take place?", answer: "In the S phase of interphase" },
        { prompt: "Who proved semiconservative replication?", answer: "Meselson and Stahl (1958)" },
        { prompt: "Which salt was used in their density gradient?", answer: "Caesium chloride (CsCl)" },
      ],
      traps: [
        {
          title: "Proposed by one pair, proved by another",
          body: "**Watson and Crick** proposed the semiconservative model; **Meselson and Stahl** proved it experimentally.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-replication-fork",
      name: "Events at the replication fork",
      intuition:
        "DNA polymerase can only build in one direction, 5' to 3'. On one strand that direction runs towards the opening fork, so building is smooth; on the other it runs away, so the strand is built in short pieces and stitched.",
      definition:
        "- **Activation:** dAMP, dGMP, dCMP, dTMP are phosphorylated by ATP into **triphosphates** (dATP etc.).\n" +
        "- **Origin:** replication starts at the **origin (O)**; the unit is a **replicon** (one in prokaryotes, many in eukaryotes). An endonuclease nicks one strand.\n" +
        "- **Unwinding:** **helicase** breaks hydrogen bonds; the strands separate as a **Y-shaped replication fork**. **SSB proteins** keep them apart. The strain is relieved by **DNA topoisomerase (gyrase)**, the super-helix relaxing enzyme.\n" +
        "- **RNA primer:** a short RNA joins the 3' end of the template and starts the new strand.\n" +
        "- **DNA polymerase** adds nucleotides by base pairing (A with T, G with C), always in the **5' to 3'** direction.\n" +
        "- **Leading strand:** built **continuously** towards the fork. **Lagging strand:** built **discontinuously** away from it, as **Okazaki fragments**, joined by **DNA ligase**.\n" +
        "- Primers are removed and replaced by DNA polymerase I (prokaryotes).",
      table: {
        columns: ["Enzyme or molecule", "Job"],
        rows: [
          { cells: ["Helicase", "Unwinds the double helix"] },
          { cells: ["Topoisomerase (gyrase)", "Removes supercoils"], pyqExampleId: "11a7a85d-62df-4442-852e-df9ba39c4245" },
          { cells: ["RNA primer", "Starts each new strand"], pyqExampleId: "8d94038e-b811-41a9-8b07-283ffb16ea85" },
          { cells: ["DNA polymerase", "Adds nucleotides 5' to 3'"] },
          { cells: ["DNA ligase", "Joins Okazaki fragments"], pyqExampleId: "5148b32b-55ff-4385-93b3-2ba29f0bcb96" },
        ],
      },
      pyqExampleId: "5ef2dcd5-fd92-4204-b12b-7e9a26ca198b",
      selfCheckExample: {
        prompt: "Why are Okazaki fragments formed only on the lagging strand?",
        steps: [
          "The two template strands are antiparallel.",
          "A new strand can grow only 5' to 3'.",
          "On one template that direction points away from the fork, so synthesis must restart in pieces.",
        ],
        answer: "Because synthesis runs only 5' to 3', the strand growing away from the fork is made in short pieces.",
      },
      practiceSet: [
        { prompt: "Which enzyme removes supercoils from replicating DNA?", answer: "DNA topoisomerase (DNA gyrase)" },
        { prompt: "Which enzyme joins Okazaki fragments?", answer: "DNA ligase" },
        { prompt: "What keeps separated strands from rejoining?", answer: "Single strand binding (SSB) proteins" },
      ],
      traps: [
        {
          title: "The primer is RNA, not DNA",
          body: "Each new strand starts with a short **RNA primer**, later removed and replaced by DNA.",
        },
      ],
    },
  ],
};
