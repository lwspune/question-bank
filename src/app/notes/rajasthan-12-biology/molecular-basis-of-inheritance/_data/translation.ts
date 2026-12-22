import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_TRANSLATION_NOTE: SubtopicNote = {
  subtopicName: "Translation",
  title: "Translation: from mRNA to a Polypeptide",
  oneLineDefinition:
    "Translation joins amino acids by peptide bonds in the order of codons on mRNA: tRNAs are first charged with ATP, the ribosome starts at AUG, moves codon by codon, and lets the chain go when a release factor reaches a stop codon.",
  whyItMatters:
    "1 Rajasthan Board question, a 2023 long answer in three parts: define translation, explain its process, and draw a labelled diagram. The steps in order, with the role of each RNA, carry most of the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-polypeptide",
      name: "Charging, initiation, elongation and termination",
      intuition:
        "Linking two amino acids costs energy, so the cell pays in advance: each amino acid is loaded onto its tRNA using ATP. The ribosome then works like a reading head, moving along the mRNA three letters at a time and joining each new amino acid to the growing chain.",
      definition:
        "- **Translation** is the joining (polymerisation) of amino acids into a **polypeptide**, in the order set by the bases of the mRNA. The bonds are **peptide bonds**.\n" +
        "- **Charging (aminoacylation) of tRNA**: each amino acid is **activated with ATP** and linked to its own tRNA. Two charged tRNAs brought close together then form a peptide bond easily.\n" +
        "- **The ribosome** is made of structural RNAs and about **80 proteins**, in a **small** and a **large subunit**. Translation starts when the **small subunit** meets an mRNA. The large subunit has **two sites** for successive amino acids. In bacteria **23S rRNA** acts as the enzyme for the peptide bond: a **ribozyme**.\n" +
        "- **Initiation**: the ribosome binds the mRNA at the **start codon AUG**, which only the **initiator tRNA** recognises.\n" +
        "- **Elongation**: charged tRNAs arrive one after another; each **anticodon** pairs with its **codon**, a peptide bond forms, and the ribosome moves **codon to codon** along the mRNA.\n" +
        "- **Termination**: a **release factor** binds the **stop codon**, and the finished polypeptide is set free.\n" +
        "- **Translational unit**: the mRNA stretch from the start codon to the stop codon. **Untranslated regions (UTRs)** lie before the start codon (5' end) and after the stop codon (3' end); they are not translated but are needed for efficient translation.\n" +
        "- **Labels for the diagram**: mRNA with its 5' and 3' ends, small and large ribosome subunits, charged tRNAs with anticodons paired to codons, the growing polypeptide, a peptide bond, and the direction the ribosome moves.",
      table: {
        columns: ["Step", "What happens", "Key player"],
        rows: [
          { cells: ["Charging", "Amino acid activated and linked to its tRNA", "ATP"] },
          { cells: ["Initiation", "Ribosome binds mRNA at the start codon", "Initiator tRNA reading AUG"] },
          { cells: ["Elongation", "Anticodon meets codon, peptide bond forms, ribosome moves on", "Charged tRNAs, rRNA as ribozyme"] },
          { cells: ["Termination", "Chain released at the stop codon", "Release factor"] },
        ],
      },
      selfCheckExample: {
        prompt: "A translational unit has 301 codons, counting the start codon AUG and the stop codon UGA. How many amino acids will the polypeptide have, and how many peptide bonds?",
        steps: [
          "Every codon except the stop codon adds one amino acid: \\(301 - 1 = 300\\) amino acids.",
          "A chain of \\(n\\) amino acids has \\(n - 1\\) peptide bonds: \\(300 - 1 = 299\\).",
        ],
        answer: "300 amino acids joined by 299 peptide bonds",
      },
      practiceSet: [
        { prompt: "Which rRNA acts as the ribozyme for peptide bond formation in bacteria?", answer: "23S rRNA" },
        { prompt: "What binds a stop codon to end translation?", answer: "A release factor" },
        { prompt: "Where on an mRNA does the 3' UTR lie?", answer: "After the stop codon, at the 3' end" },
      ],
      pyqExampleId: "aaf37e07-6c97-42ff-9d5d-f1b00042b88c",
      traps: [
        {
          title: "Define translation with its order rule",
          body: "'Making protein' is too thin for the definition mark. Say it is the joining of amino acids into a polypeptide in the order of codons on the mRNA.",
        },
        {
          title: "The stop codon adds no amino acid",
          body: "No tRNA pairs with a stop codon. A release factor binds there instead, so the stop codon is never counted as an amino acid.",
        },
        {
          title: "Charging is the first step, not the last",
          body: "The amino acid is loaded onto its tRNA with ATP before it reaches the ribosome. Leaving charging out of the process answer drops a step.",
        },
      ],
    },
  ],
};
