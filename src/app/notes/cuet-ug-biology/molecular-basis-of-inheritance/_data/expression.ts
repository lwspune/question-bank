import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_MB_EXPRESSION_NOTE: SubtopicNote = {
  subtopicName: "Transcription, the Genetic Code and the lac Operon",
  title: "Transcription, the Genetic Code and the lac Operon",
  oneLineDefinition:
    "How a gene is copied into RNA in bacteria and eukaryotes, the features of the genetic code and its stop codons, and how the lac operon and the levels of control decide whether a gene is expressed.",
  whyItMatters:
    "This page has 6 of the chapter's 17 questions, all from 2025 and 2026. Two are on transcription (its name, what bacteria do not use), one asks which codon is not a stop codon, and three are on regulation: the genes of the lac operon and the order of the levels of control.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbmb-transcription",
      name: "Transcription",
      intuition:
        "Transcription copies one strand of a gene into RNA. The enzyme needs help to know where to start and where to stop. Bacteria keep it simple: one RNA polymerase and an RNA that can be read at once. Eukaryotes split the work among three polymerases and then edit the RNA before it leaves the nucleus.",
      definition:
        "- **Transcription**: copying the information in one DNA strand (the template, 3′→5′) into RNA. **Replication** copies DNA into DNA; **translation** reads mRNA into protein.\n" +
        "- A transcription unit has a **promoter** (upstream, where the polymerase binds), the **structural gene**, and a **terminator**.\n" +
        "- **Bacteria**: a single DNA-dependent RNA polymerase. The **sigma (σ) factor** helps it start (initiation); the **rho (ρ) factor** helps it stop (termination). Transcription and translation can happen together, because there is no nucleus.\n" +
        "- **Eukaryotes**: RNA polymerase I makes rRNAs, II makes the precursor of mRNA (hnRNA), III makes tRNA, 5S rRNA and snRNAs.\n" +
        "- The hnRNA is processed: **splicing** removes introns and joins exons; **capping** adds an unusual nucleotide, the cap, at the 5′ end; **tailing** adds a poly-A tail at the 3′ end.",
      table: {
        columns: ["", "Bacteria", "Eukaryotes"],
        rows: [
          { cells: ["RNA polymerases", "One", "Three (I, II, III)"] },
          { cells: ["Start and stop helpers", "Sigma, rho factors", "Several factors"] },
          { cells: ["Introns", "None", "Present; removed by splicing"] },
          { cells: ["Processing", "None", "Capping, tailing, splicing"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which RNA polymerase makes tRNA in a eukaryotic cell?",
        steps: ["Polymerase I makes rRNAs, II the mRNA precursor, III the small RNAs including tRNA."],
        answer: "RNA polymerase III",
      },
      practiceSet: [
        { prompt: "Which factor ends transcription in bacteria?", answer: "The rho factor" },
        { prompt: "What is removed from hnRNA by splicing?", answer: "Introns" },
        { prompt: "What is added to the 3′ end of hnRNA?", answer: "A poly-A tail" },
      ],
      pyqExampleId: "de705905-8f8f-4341-b9b4-4046ba4a1c71",
      traps: [
        {
          title: "Sigma starts, rho stops",
          body: "Both are bacterial factors on the one RNA polymerase: sigma for initiation, rho for termination. Do not swap them.",
        },
        {
          title: "Exons stay, introns go",
          body: "Exons are the parts expressed in the mature mRNA; introns are cut out. Bacterial genes have no introns at all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmb-code",
      name: "The genetic code",
      intuition:
        "Four bases have to spell twenty amino acids. Pairs of bases give only sixteen words, so the code uses triplets: sixty-four codons, more than enough. Sixty-one name amino acids, so most amino acids have several codons, and three name no amino acid at all: they tell the ribosome to stop.",
      definition:
        "- The code is a **triplet**: three bases form one codon. There are 64 codons: 61 code for amino acids, 3 are **stop (terminator) codons**: **UAA, UAG, UGA**.\n" +
        "- **AUG** is the start codon and also codes for methionine.\n" +
        "- The code is **unambiguous and specific** (one codon, one amino acid), **degenerate** (some amino acids have several codons), **read continuously** without commas, and **nearly universal**.\n" +
        "- Scientists: **George Gamow** suggested a triplet code; **Har Gobind Khorana** made RNA of defined sequence; **Marshall Nirenberg** made a cell-free system for protein synthesis; **Severo Ochoa**'s enzyme (polynucleotide phosphorylase) made RNA without a template.",
      table: {
        columns: ["Codon", "Meaning"],
        rows: [
          { cells: ["AUG", "Start; methionine"] },
          { cells: ["UAA", "Stop"] },
          { cells: ["UAG", "Stop"] },
          { cells: ["UGA", "Stop"] },
          { cells: ["UUU", "Phenylalanine"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many codons code for amino acids?",
        steps: ["There are 64 triplets, and 3 of them are stop codons."],
        answer: "61",
      },
      practiceSet: [
        { prompt: "Which codon starts translation?", answer: "AUG" },
        { prompt: "What does 'degenerate' mean for the genetic code?", answer: "Some amino acids are coded by more than one codon" },
        { prompt: "Who proposed that the code is made of triplets?", answer: "George Gamow" },
      ],
      pyqExampleId: "a165d37a-f428-4f4f-b09c-9a2e3bf643bb",
      traps: [
        {
          title: "AUG is a start codon, not a stop codon",
          body: "AUG codes for methionine and begins translation. The three stop codons all start with U: UAA, UAG, UGA.",
        },
        {
          title: "Degenerate is not ambiguous",
          body: "One amino acid may have several codons (degenerate), but one codon never means two amino acids (unambiguous).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmb-lac",
      name: "The lac operon and levels of gene regulation",
      intuition:
        "A bacterium does not waste effort making lactose-digesting enzymes when there is no lactose. In the lac operon a repressor protein sits on the switch and keeps the genes off; when lactose arrives, it pulls the repressor away and the genes switch on. Lactose is the key that turns the lock.",
      definition:
        "- An **operon** is a group of genes controlled together. The **lac operon** (Jacob and Monod) has a regulator gene and three structural genes.\n" +
        "- The **i gene** (from *inhibitor*) codes for the **repressor** protein.\n" +
        "- The structural genes: **z** codes for **β-galactosidase** (splits lactose into galactose and glucose), **y** for **permease** (lets lactose into the cell), **a** for **transacetylase**.\n" +
        "- With no lactose, the repressor binds the **operator** and blocks RNA polymerase. Lactose (strictly allolactose) is the **inducer**: it binds the repressor and frees the operator, and transcription starts. This is negative regulation.\n" +
        "- In eukaryotes expression can be regulated at four levels: **translational**, **transcriptional** (forming the primary transcript), **transport of mRNA** from the nucleus to the cytoplasm, and **processing** (splicing). To put them in order, follow the path a gene's product takes from DNA to protein.",
      table: {
        columns: ["Gene", "Product"],
        rows: [
          { cells: ["i (regulator)", "Repressor"] },
          { cells: ["z", "β-Galactosidase"] },
          { cells: ["y", "Permease"] },
          { cells: ["a", "Transacetylase"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mutant E. coli makes no working repressor. Is the lac operon on or off when there is no lactose?",
        steps: ["With no repressor, nothing blocks the operator."],
        answer: "On: the structural genes are transcribed all the time",
      },
      practiceSet: [
        { prompt: "What is the inducer of the lac operon?", answer: "Lactose (allolactose)" },
        { prompt: "Which enzyme lets lactose enter the cell?", answer: "Permease" },
        { prompt: "Where does the repressor bind?", answer: "The operator" },
      ],
      pyqExampleId: "a947086f-714a-4f85-9d35-f5bacf2ad69a",
      traps: [
        {
          title: "i is not a structural gene",
          body: "The structural genes are z, y and a. The i gene is the regulator: its product, the repressor, controls the other three.",
        },
        {
          title: "Lactose turns the operon on",
          body: "The repressor switches the operon off; lactose, the inducer, removes the repressor and switches it on.",
        },
      ],
    },
  ],
};
