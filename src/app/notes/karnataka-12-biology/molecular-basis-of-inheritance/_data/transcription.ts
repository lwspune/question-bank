import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_TRANSCRIPTION_NOTE: SubtopicNote = {
  subtopicName: "Transcription",
  title: "Transcription",
  oneLineDefinition:
    "Transcription copies one strand of a gene into RNA: RNA polymerase binds the promoter, reads the 3' to 5' template strand and stops at the terminator; in eukaryotes three polymerases share the work and the hnRNA is spliced, capped and tailed.",
  whyItMatters:
    "3 Karnataka II PUC questions, one a year from 2024 to 2026, each worth 5 marks. The schematic transcription unit was asked in 2024 (to draw) and 2025 (to label, with the mRNA read off a template strand). In 2026 the board asked how hnRNA becomes mRNA and the division of labour among the three RNA polymerases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-tunit",
      name: "The transcription unit and its two strands",
      intuition:
        "A gene on the DNA is a sentence with a start sign and a stop sign. The start sign (promoter) is where RNA polymerase sits down; the stop sign (terminator) is where it gets up. Between them, it reads one strand and writes a matching RNA, which ends up looking like the other strand with U in place of T.",
      definition:
        "- **Transcription** is copying the information of **one strand** of DNA into RNA. Complementarity holds, but adenine now pairs with **uracil**.\n" +
        "- Only one strand is copied: two strands would give two RNAs of different sequence (two proteins from one gene), and the two RNAs would pair into double-stranded RNA that cannot be translated.\n" +
        "- A **transcription unit** has three regions: a **promoter**, the **structural gene** and a **terminator**.\n" +
        "- RNA polymerase builds RNA only **5' → 3'**, so it reads the strand with polarity **3' → 5'**: the **template strand**.\n" +
        "- The other strand, **5' → 3'**, has the same sequence as the RNA (T for U) and is displaced; it is called the **coding strand**, though it codes for nothing. All positions are stated with respect to it.\n" +
        "- The **promoter** lies towards the **5' end (upstream)** of the structural gene and gives the **binding site for RNA polymerase**; it also decides which strand is the template.\n" +
        "- The **terminator** lies towards the **3' end (downstream)** of the coding strand and marks the end of transcription.\n" +
        "- **To draw the schematic:** two parallel lines, the upper the template (3' on the left, 5' on the right) and the lower the coding strand (5' to 3'); a box at the left end labelled promoter, the structural gene in the middle, a box at the right end labelled terminator, and an arrow at the transcription start site.\n" +
        "- **mRNA from a template:** write the complement of each template base (A→U, T→A, G→C, C→G) and give it the opposite polarity.",
      table: {
        columns: ["Part", "Where it lies", "What it does"],
        rows: [
          { cells: ["Promoter", "5' end of the coding strand (upstream)", "Binding site for RNA polymerase"] },
          { cells: ["Structural gene", "Between promoter and terminator", "The stretch copied into RNA"] },
          { cells: ["Terminator", "3' end of the coding strand (downstream)", "Marks the end of transcription"] },
          { cells: ["Template strand", "Polarity 3' to 5'", "Read by RNA polymerase"] },
          { cells: ["Coding strand", "Polarity 5' to 3'", "Same sequence as the RNA, with T for U"] },
        ],
      },
      selfCheckExample: {
        prompt: "The template strand of a structural gene reads 3'-CGTAAGCTT-5'. Write the coding strand and the mRNA, each with its polarity.",
        steps: [
          "The coding strand pairs with the template and runs the other way: 5'-GCATTCGAA-3'.",
          "The mRNA is also complementary to the template, so it matches the coding strand with U in place of T: 5'-GCAUUCGAA-3'.",
        ],
        answer: "Coding strand 5'-GCATTCGAA-3'; mRNA 5'-GCAUUCGAA-3'",
      },
      practiceSet: [
        { prompt: "Which strand of a transcription unit has the polarity 3' to 5'?", answer: "The template strand" },
        { prompt: "Towards which end of the coding strand does the terminator lie?", answer: "The 3' end (downstream)" },
        { prompt: "The coding strand reads 5'-TTAGCC-3'. Write the mRNA.", answer: "5'-UUAGCC-3'" },
      ],
      pyqExampleId: "954e9119-55eb-43a1-b7f1-8f5a96e81bad",
      traps: [
        {
          title: "Coding strand is not read",
          body: "RNA polymerase reads the template strand. The coding strand only shares its sequence with the RNA. Labelling the 5' to 3' strand as the template is the commonest slip on the diagram.",
        },
        {
          title: "No T in an mRNA",
          body: "When you write an mRNA from a template, every A on the template becomes U, not T. An mRNA with a T in it is wrong even if every other base is right.",
        },
        {
          title: "Mark the ends",
          body: "An mRNA or strand written without 5' and 3' is incomplete. In the diagram, label both strands with their polarity as well as the promoter and terminator.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmb-hnrna",
      name: "Three polymerases and processing of hnRNA",
      intuition:
        "In a eukaryote the nucleus has three copying machines, each for its own kind of RNA. The first copy of a gene, the hnRNA, is a rough draft: the extra passages (introns) are cut out, a cap is put on the front and a long tail of A's on the back before it may leave the nucleus.",
      definition:
        "- **Bacteria**: one DNA-dependent RNA polymerase makes mRNA, tRNA and rRNA. The **sigma (\\(\\sigma\\)) factor** helps it start and the **rho (\\(\\rho\\)) factor** helps it stop. The mRNA needs no processing, so translation can start before transcription ends.\n" +
        "- **Eukaryotes**: at least **three RNA polymerases** in the nucleus, with a clear division of labour.\n" +
        "- **RNA polymerase I** makes the rRNAs **28S, 18S and 5.8S**.\n" +
        "- **RNA polymerase II** makes **hnRNA** (heterogeneous nuclear RNA), the precursor of mRNA.\n" +
        "- **RNA polymerase III** makes **tRNA, 5S rRNA and snRNAs** (small nuclear RNAs).\n" +
        "- Eukaryotic genes are **split**: coding **exons** are interrupted by **introns**. The hnRNA carries both and is non-functional.\n" +
        "- **Splicing**: introns are removed and exons are joined in a defined order.\n" +
        "- **Capping**: an unusual nucleotide, **methyl guanosine triphosphate**, is added at the **5' end**.\n" +
        "- **Tailing**: **200 to 300 adenylate residues** are added at the **3' end**, without a template.\n" +
        "- The processed hnRNA, now **mRNA**, leaves the nucleus for translation.",
      table: {
        columns: ["Step or enzyme", "What happens"],
        rows: [
          { cells: ["RNA polymerase I", "Transcribes 28S, 18S and 5.8S rRNA"] },
          { cells: ["RNA polymerase II", "Transcribes hnRNA, the mRNA precursor"] },
          { cells: ["RNA polymerase III", "Transcribes tRNA, 5S rRNA and snRNAs"] },
          { cells: ["Splicing", "Introns cut out, exons joined in order"] },
          { cells: ["Capping", "Methyl guanosine triphosphate added at the 5' end"] },
          { cells: ["Tailing", "200 to 300 adenylate residues added at the 3' end"] },
        ],
      },
      selfCheckExample: {
        prompt: "An hnRNA has three exons of 150, 220 and 130 bases separated by two introns of 400 and 300 bases. How many bases from the exons remain after splicing, and what is added at each end before the mRNA leaves the nucleus?",
        steps: [
          "Splicing removes both introns and joins the exons: 150 + 220 + 130 = 500 bases.",
          "Capping adds methyl guanosine triphosphate at the 5' end.",
          "Tailing adds 200 to 300 adenylate residues at the 3' end.",
        ],
        answer: "500 bases; a methyl guanosine triphosphate cap at the 5' end and a poly-A tail of 200 to 300 residues at the 3' end",
      },
      practiceSet: [
        { prompt: "Which RNA polymerase transcribes the 5S rRNA?", answer: "RNA polymerase III" },
        { prompt: "Which factor helps bacterial RNA polymerase to stop transcription?", answer: "The rho factor" },
        { prompt: "What are the parts of a gene that appear in the mature RNA called?", answer: "Exons" },
      ],
      pyqExampleId: "b6fdf642-669a-4ccc-8af0-060f4823086e",
      traps: [
        {
          title: "5S goes with polymerase III",
          body: "Polymerase I makes three rRNAs (28S, 18S, 5.8S). The fourth, 5S rRNA, is made by polymerase III along with tRNA and snRNAs.",
        },
        {
          title: "Introns go, exons stay",
          body: "Splicing removes introns and joins exons. Writing that exons are removed reverses the process and loses the mark.",
        },
        {
          title: "Cap and tail ends",
          body: "The cap is on the 5' end, the poly-A tail on the 3' end. A 5-mark answer on hnRNA processing names all three steps with the end each one acts on.",
        },
      ],
    },
  ],
};
