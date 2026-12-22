import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_TRANSCRIPTION_NOTE: SubtopicNote = {
  subtopicName: "Transcription",
  title: "Transcription: the Unit and the Process in Bacteria",
  oneLineDefinition:
    "Copying one DNA strand into RNA: the three regions of a transcription unit, the template and coding strands, and initiation, elongation and termination in bacteria, with the extra steps of eukaryotes.",
  whyItMatters:
    "3 questions: the name of the process as a one-word answer (2023), an MCQ on how many regions a transcription unit has, and a written OR on transcription in bacteria with a labelled linear diagram (both 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-transcription-unit",
      name: "The transcription unit: promoter, structural gene, terminator",
      intuition:
        "A transcription unit is like one song on a tape. A start mark tells the player where to begin, the song itself is the structural gene, and an end mark tells it where to stop. Only one of the two DNA strands is read, the one that faces the player the right way.",
      definition:
        "- **Transcription** is the copying of genetic information from **one strand of DNA into RNA**. Adenine pairs with **uracil** (not thymine) in this copying.\n" +
        "- Only one strand is copied. Copying both would give two different proteins from one stretch, and two complementary RNAs would pair into a double strand and block translation.\n" +
        "- A **transcription unit** has **three regions**: a **promoter**, the **structural gene** and a **terminator**.\n" +
        "- **Template strand:** runs 3' to 5'; RNA is made on it. **Coding strand:** runs 5' to 3' and has the same sequence as the RNA (with T for U); it codes for nothing itself.\n" +
        "- The **promoter** lies towards the **5' end (upstream)** of the structural gene, taking the coding strand as the reference. It is where RNA polymerase binds.\n" +
        "- The **terminator** lies towards the **3' end (downstream)** of the coding strand and marks where transcription ends.\n" +
        "- In eukaryotes the structural genes are **split**: coding **exons** are interrupted by non-coding **introns**.",
      table: {
        columns: ["Region", "Position on the coding strand", "Job"],
        rows: [
          { cells: ["Promoter", "Upstream, 5' side", "RNA polymerase binds here"] },
          {
            cells: ["Structural gene", "Between the two", "The part copied into RNA"],
            noteAmber: "Board 2025 asked how many regions a transcription unit has: three.",
          },
          { cells: ["Terminator", "Downstream, 3' side", "Marks the end of transcription"] },
        ],
      },
      selfCheckExample: {
        prompt: "The coding strand of a short stretch reads 5'-ATGCCA-3'. Write the RNA made from this unit.",
        steps: [
          "The RNA has the same sequence as the coding strand, with U in place of T.",
          "So ATGCCA becomes AUGCCA, read 5' to 3'.",
        ],
        answer: "5'-AUGCCA-3'",
      },
      practiceSet: [
        { prompt: "Which DNA strand has the same sequence as the RNA made from it?", answer: "The coding strand (with thymine in place of uracil)" },
        { prompt: "In which direction does the template strand run?", answer: "3' to 5'" },
        { prompt: "What name is given to the coding parts of a split gene?", answer: "Exons" },
      ],
      pyqExampleId: "3186aaf6-8c2b-4a57-a247-f17b22b044a8",
      traps: [
        {
          title: "RNA copied from the coding strand",
          body: "RNA is built on the template strand. It ends up matching the coding strand in sequence, which is why that strand gets its name.",
        },
        {
          title: "Four regions",
          body: "A transcription unit has three regions: promoter, structural gene, terminator. The operator belongs to an operon, not to the transcription unit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbmb-bacterial-steps",
      name: "Transcription in bacteria, and what eukaryotes add",
      intuition:
        "One machine does all the work in a bacterium, and it needs two helpers: one to start it and one to stop it. Because the bacterium has no nucleus, a ribosome can start reading the RNA while the RNA is still being made.",
      definition:
        "- In bacteria a **single DNA-dependent RNA polymerase** makes all types of RNA (mRNA, tRNA, rRNA).\n" +
        "- **Initiation:** RNA polymerase binds the promoter with the **initiation factor σ (sigma)** and starts transcription.\n" +
        "- **Elongation:** the polymerase uses **nucleoside triphosphates** as substrate and adds them by base pairing to the template, making RNA from 5' to 3'.\n" +
        "- **Termination:** at the terminator the **termination factor ρ (rho)** makes the polymerase fall off and release the RNA.\n" +
        "- Bacterial mRNA needs no processing, and with no nuclear membrane, **transcription and translation are coupled**.\n" +
        "- **Eukaryotes:** RNA polymerase I makes rRNAs (28S, 18S, 5.8S), **II makes hnRNA** (the mRNA precursor), III makes tRNA, 5S rRNA and snRNAs.\n" +
        "- hnRNA is processed: **splicing** (introns out, exons joined), **capping** (methyl guanosine triphosphate added at the 5' end) and **tailing** (200 to 300 adenylate residues added at the 3' end). The processed mRNA leaves the nucleus.\n" +
        "- **Diagram (labels):** a straight double line for the DNA with 5' and 3' ends; promoter, structural gene and terminator in order; the template strand 3' to 5' and the coding strand 5' to 3'; the growing RNA 5' to 3'; RNA polymerase with σ at the start and ρ at the end.",
      table: {
        columns: ["Step", "Factor", "What happens"],
        rows: [
          { cells: ["Initiation", "σ (sigma)", "Polymerase binds the promoter and starts"] },
          { cells: ["Elongation", "RNA polymerase alone", "RNA grows 5' to 3' on the template"] },
          {
            cells: ["Termination", "ρ (rho)", "Polymerase releases the RNA at the terminator"],
            noteAmber: "Board 2025 asked for this process with a labelled linear diagram.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A newly made eukaryotic mRNA has a methyl guanosine cap and a poly-A tail but still holds its introns. Which processing step is still missing, and what does it do?",
        steps: [
          "Capping adds the 5' cap and tailing adds the 3' adenylate residues, so both are done.",
          "Removing introns and joining exons is splicing.",
        ],
        answer: "Splicing, which removes the introns and joins the exons",
      },
      practiceSet: [
        { prompt: "Name the factor that helps bacterial RNA polymerase stop transcription.", answer: "The rho (ρ) factor" },
        { prompt: "Which eukaryotic RNA polymerase transcribes hnRNA?", answer: "RNA polymerase II" },
        { prompt: "Why can translation start before transcription ends in bacteria?", answer: "The mRNA needs no processing and there is no nuclear membrane, so both happen in the cytoplasm" },
      ],
      pyqExampleId: "17ce97fc-31c2-4d27-a149-580cd2612b62",
      traps: [
        {
          title: "Sigma and rho reversed",
          body: "σ starts transcription (initiation); ρ stops it (termination). The order of the Greek letters does not match the order of the steps, so learn them with the step.",
        },
        {
          title: "No diagram, or an unlabelled one",
          body: "The 2025 question asked for a labelled linear diagram. Marks go to the labelled promoter, structural gene, terminator, both strands with 5' and 3', and the RNA.",
        },
      ],
    },
  ],
};
