import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_TRANSLATION_NOTE: SubtopicNote = {
  subtopicName: "Translation",
  title: "Translation",
  oneLineDefinition:
    "Translation joins amino acids into a polypeptide in the order set by the mRNA: tRNAs are first charged with their amino acids using ATP, then the ribosome reads the mRNA from AUG to a stop codon.",
  whyItMatters:
    "11 questions, 9 of them from board papers: four in 2023, two in 2024, two in 2025 and one in 2026. The board asks you to explain the charging of tRNA and why it is needed, the roles of mRNA, tRNA and rRNA, how translation starts and ends, where the untranslated regions lie, and which rRNA acts as the ribozyme in bacteria.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-charging",
      name: "Charging of tRNA and the steps of translation",
      intuition:
        "Joining two amino acids costs energy. So the cell pays first: each amino acid is activated with ATP and loaded onto its own tRNA. Once two loaded tRNAs sit side by side on the ribosome, the peptide bond forms easily.",
      definition:
        "- **Translation** is the polymerisation of amino acids to form a **polypeptide**. The order of amino acids is defined by the sequence of bases in the mRNA. Amino acids are joined by **peptide bonds**.\n" +
        "- Forming a peptide bond needs energy. So first the amino acids are **activated in the presence of ATP** and linked to their **cognate tRNA**: **charging of tRNA**, or **aminoacylation** of tRNA.\n" +
        "- When two charged tRNAs are brought close enough, peptide bond formation between them is **favoured energetically**; a catalyst raises the rate.\n" +
        "- **Initiation**: the ribosome binds the mRNA at the **start codon (AUG)**, which is recognised only by the **initiator tRNA**.\n" +
        "- **Elongation**: complexes of amino acid and tRNA bind in turn to the matching codon by **complementary pairing with the tRNA anticodon**. The ribosome moves **codon to codon** along the mRNA, adding amino acids one by one.\n" +
        "- **Termination**: a **release factor** binds the **stop codon**, ending translation and releasing the complete polypeptide.\n" +
        "- Roles of the three RNAs: **mRNA** provides the template; **tRNA** brings amino acids and reads the code; **rRNA** plays a structural and catalytic role.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Charging", "Amino acid activated by ATP and linked to its tRNA"] },
          { cells: ["Initiation", "Ribosome binds mRNA at AUG; initiator tRNA recognises it"] },
          { cells: ["Elongation", "Charged tRNAs pair by anticodon; ribosome moves codon to codon; peptide bonds form"] },
          { cells: ["Termination", "Release factor binds the stop codon; polypeptide released"] },
          {
            cells: ["The three RNAs", "mRNA template; tRNA brings amino acids; rRNA structural and catalytic"],
            pyqExampleId: "65a1e0a6-1ada-4432-8974-42b222c931ee",
            noteAmber: "Board 2023: the role of each of the three RNAs in protein synthesis.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What ends translation at a stop codon, given that no tRNA can pair with it?",
        steps: [
          "There are no tRNAs for stop codons, so no amino acid is added there.",
          "A release factor binds the stop codon instead.",
        ],
        answer: "A release factor binds the stop codon, ends translation and releases the polypeptide",
      },
      practiceSet: [
        { prompt: "Which molecule supplies energy for charging tRNA?", answer: "ATP" },
        { prompt: "Which tRNA recognises the start codon?", answer: "The initiator tRNA" },
        { prompt: "What bond joins the amino acids in a polypeptide?", answer: "The peptide bond" },
      ],
      pyqExampleId: "7bb77be8-10ca-44b6-a41c-92487feb4f56",
      traps: [
        {
          title: "Charging comes first",
          body: "Aminoacylation happens before the tRNA reaches the ribosome; it is what makes peptide bond formation energetically favoured.",
        },
        {
          title: "Release factor, not tRNA",
          body: "Stop codons have no tRNA. A release factor binds there and frees the chain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-ribosome",
      name: "The ribosome and the translational unit",
      intuition:
        "The ribosome is a two-part workbench made mostly of RNA. It holds the mRNA and two charged tRNAs side by side, and its own RNA makes the peptide bond.",
      definition:
        "- The **ribosome** is the cellular factory for protein synthesis. It consists of **structural RNAs and about 80 different proteins**.\n" +
        "- Inactive, it exists as **two subunits**: a large one and a small one. When the **small subunit** encounters an mRNA, translation begins.\n" +
        "- The **large subunit** has **two sites** where subsequent amino acids bind, close enough for a peptide bond to form.\n" +
        "- The ribosome also acts as a **catalyst**: in bacteria **23S rRNA** is the enzyme, a **ribozyme**, for peptide bond formation.\n" +
        "- A **translational unit** is the stretch of mRNA flanked by the **start codon (AUG)** and the **stop codon**, coding for a polypeptide.\n" +
        "- **Untranslated regions (UTRs)** are extra sequences not translated, at the **5' end (before the start codon)** and the **3' end (after the stop codon)**. They are required for **efficient translation**.",
      table: {
        columns: ["Region of mRNA", "Position", "Translated?"],
        rows: [
          {
            cells: ["5' UTR", "Before the start codon", "No; needed for efficient translation"],
            pyqExampleId: "679c9835-7eef-4192-bea8-6a6842f27b8e",
            noteAmber: "Board 2025: where the UTRs lie in a translational unit.",
          },
          { cells: ["Translational unit", "From AUG to the stop codon", "Yes"] },
          { cells: ["3' UTR", "After the stop codon", "No; needed for efficient translation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name two jobs the ribosome does in translation other than holding the mRNA.",
        steps: [
          "The large subunit has two sites that bring successive charged tRNAs close together.",
          "Its rRNA catalyses the peptide bond.",
        ],
        answer: "It holds charged tRNAs side by side in two sites of the large subunit, and its rRNA catalyses peptide bond formation",
      },
      practiceSet: [
        { prompt: "About how many proteins does a ribosome have?", answer: "About 80" },
        { prompt: "Which subunit first meets the mRNA?", answer: "The small subunit" },
        { prompt: "Expand UTR.", answer: "Untranslated region" },
      ],
      pyqExampleId: "ae4982c9-ba06-43de-991d-06694bf409c6",
      traps: [
        {
          title: "UTRs lie outside the start and stop",
          body: "The 5' UTR is before the start codon and the 3' UTR after the stop codon. Options that place them inside the coding stretch are wrong.",
        },
        {
          title: "23S, not 28S",
          body: "The bacterial ribozyme is 23S rRNA. 28S is a eukaryotic rRNA made by RNA polymerase I.",
        },
        {
          title: "Small subunit starts",
          body: "Translation begins when the small subunit encounters the mRNA. The two amino acid sites are on the large subunit.",
        },
      ],
    },
  ],
};
