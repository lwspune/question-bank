import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BP_ISOLATION_NOTE: SubtopicNote = {
  subtopicName: "Isolation, Cutting and Amplification of DNA",
  title: "Isolation, Cutting and Amplification of DNA",
  oneLineDefinition:
    "DNA is freed from the cell and cleaned with enzymes, cut fragments are sorted on a gel and cut out of it, and PCR copies the wanted gene a billion times with a heat-stable DNA polymerase.",
  whyItMatters:
    "8 Bihar Board questions on this page, the joint highest in this chapter. The 2024 paper set four MCQs (PCR, chitinase for fungi, the bacterium that gives the heat-stable polymerase, why DNA runs to the anode), a 2-mark answer on separating and isolating DNA fragments and a 5-mark long answer on amplifying a gene by PCR. The 2025 paper asked what a gene library is, and 2026 asked the polymerase's source again.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbp-purify",
      name: "Getting pure DNA out of a cell",
      intuition:
        "DNA sits behind a wall and a membrane, tangled with proteins and RNA. Break the cell open with an enzyme that suits its wall, digest away the rest, and the DNA comes out of solution as threads.",
      definition:
        "- Restriction enzymes need **pure DNA**, free of other large molecules.\n" +
        "- The cell is broken open with an enzyme matched to its wall: **lysozyme** for **bacteria**, **cellulase** for **plant cells**, **chitinase** for **fungi**. This releases DNA along with RNA, proteins, polysaccharides and lipids.\n" +
        "- **RNA** is removed with **ribonuclease** and **proteins** (such as the histones wound with DNA) with **protease**.\n" +
        "- Adding **chilled ethanol** makes the purified DNA **precipitate** as fine threads, which can be lifted out by **spooling**.",
      table: {
        columns: ["Material", "Enzyme used"],
        rows: [
          { cells: ["Bacterial cell wall", "Lysozyme"] },
          { cells: ["Plant cell wall", "Cellulase"] },
          { cells: ["Fungal cell wall (chitin)", "Chitinase"] },
          { cells: ["RNA in the extract", "Ribonuclease"] },
          { cells: ["Proteins in the extract", "Protease"] },
        ],
      },
      selfCheckExample: {
        prompt: "DNA is to be taken from wheat leaf cells. Which enzyme breaks the cells open, and what is added at the end to bring the DNA out of solution?",
        steps: [
          "A plant cell wall is made of cellulose, so cellulase is used.",
          "After RNA and protein are digested, chilled ethanol makes the DNA precipitate as threads.",
        ],
        answer: "Cellulase to open the cells; chilled ethanol to precipitate the DNA",
      },
      practiceSet: [
        { prompt: "Which enzyme removes proteins from a DNA extract?", answer: "Protease" },
        { prompt: "What is spooling?", answer: "Lifting out the fine threads of DNA that precipitate after chilled ethanol is added" },
      ],
      pyqExampleId: "e386329c-6516-4626-823a-f71ded130a43",
      traps: [
        {
          title: "Match the wall to the enzyme",
          body: "Lysozyme is for bacteria and cellulase for plants. A fungal wall is chitin, so it needs chitinase.",
        },
        {
          title: "DNase would destroy the DNA",
          body: "In an MCQ on isolating DNA, DNase is a trap: it digests DNA. Ribonuclease removes RNA, and protease removes protein.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-bands",
      name: "Separating fragments on a gel and elution",
      intuition:
        "After cutting, the tube holds a mix of pieces of many sizes. A gel spreads them out by size, a dye makes them glow, and you cut out just the band you want.",
      definition:
        "- **Separation**: cut fragments are loaded on an **agarose gel** and an electric current is passed. DNA is **negatively charged**, so it moves to the **anode**, and **smaller fragments move farther** through the gel's sieve.\n" +
        "- **Seeing the bands**: pure DNA cannot be seen in visible light. The gel is stained with **ethidium bromide** and put under **UV light**; the DNA shows as **bright orange bands**.\n" +
        "- **Isolation (elution)**: the band of the wanted fragment is **cut out** of the gel and the DNA is **extracted** from the gel piece.\n" +
        "- The purified fragments are then joined with cloning vectors to build recombinant DNA.",
      table: {
        columns: ["Step", "What is used or seen"],
        rows: [
          { cells: ["Separation", "Agarose gel electrophoresis; fragments run to the anode"] },
          { cells: ["Staining", "Ethidium bromide"] },
          { cells: ["Viewing", "UV light shows bright orange bands"] },
          { cells: ["Elution", "Band cut out and DNA extracted from the gel piece"] },
        ],
      },
      selfCheckExample: {
        prompt: "A gel run on a restriction digest is held up to ordinary room light and nothing can be seen. What must be done to see the DNA?",
        steps: [
          "Pure DNA is invisible in visible light.",
          "Stain the gel with ethidium bromide and expose it to UV light.",
        ],
        answer: "Stain with ethidium bromide and view under UV light, where the DNA shows as orange bands",
      },
      practiceSet: [
        { prompt: "What is elution?", answer: "Cutting the band of DNA out of the gel and extracting the DNA from the gel piece" },
        { prompt: "What colour do DNA bands show after ethidium bromide staining under UV light?", answer: "Bright orange" },
      ],
      pyqExampleId: "ff496d02-97c5-4306-a102-a86a8bc97b71",
      traps: [
        {
          title: "Negative charge is the reason",
          body: "DNA moves to the anode because its phosphate groups are negatively charged. 'Charged with both types of charge' is wrong.",
        },
        {
          title: "Answer both halves",
          body: "'How are fragments separated and isolated?' has two parts. Electrophoresis alone answers separation; the isolation mark needs elution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbbp-amplify",
      name: "Amplifying a gene with PCR",
      intuition:
        "PCR copies a gene in a tube the way a cell copies DNA, but on a timer. Each round of heat and cool doubles the target, so a few rounds turn one copy into millions.",
      definition:
        "- **PCR** is the **polymerase chain reaction**: many copies of a gene of interest are made **in vitro**.\n" +
        "- It needs the **template DNA**, **two primers** (short chemically made oligonucleotides complementary to the two ends of the target), **deoxynucleotides** and a **DNA polymerase**.\n" +
        "- Each cycle has three steps:\n" +
        "- **Denaturation**: heating separates the two strands of the DNA.\n" +
        "- **Annealing**: on cooling, the primers bind to their complementary stretches.\n" +
        "- **Extension**: the polymerase lengthens the primers, copying the region between them.\n" +
        "- Repeated many times, the segment is amplified about a **billion** times.\n" +
        "- The polymerase must survive the heat of denaturation, so a **thermostable DNA polymerase (Taq polymerase)** from the bacterium **Thermus aquaticus** is used.\n" +
        "- The amplified fragment can then be ligated into a vector for cloning.",
      formula: {
        label: "Copies after n cycles",
        latex: "\\(N = N_0 \\times 2^{n}\\)",
        symbols: [
          { symbol: "\\(N_0\\)", meaning: "copies of the target at the start" },
          { symbol: "\\(n\\)", meaning: "number of PCR cycles" },
          { symbol: "\\(N\\)", meaning: "copies after n cycles" },
        ],
      },
      authoredExample: {
        prompt: "A PCR tube starts with 4 copies of a target gene. How many copies are there after 8 cycles, if every cycle doubles the target?",
        steps: [
          "Given: \\(N_0 = 4\\), \\(n = 8\\).",
          "Formula: \\(N = N_0 \\times 2^{n}\\).",
          "Substitution: \\(N = 4 \\times 2^{8} = 4 \\times 256\\).",
          "Answer: \\(N = 1024\\) copies.",
        ],
        answer: "1024 copies",
      },
      selfCheckExample: {
        prompt: "One copy of a gene goes through 12 PCR cycles. How many copies are made?",
        steps: [
          "\\(N = 1 \\times 2^{12}\\).",
          "\\(2^{12} = 4096\\).",
        ],
        answer: "4096 copies",
      },
      practiceSet: [
        { prompt: "How many cycles turn 2 copies of a gene into 256 copies?", answer: "7 cycles, since \\(256 = 2 \\times 2^{7}\\)" },
        { prompt: "Name the three steps of one PCR cycle in order.", answer: "Denaturation, annealing of primers, extension" },
        { prompt: "Why is Taq polymerase used rather than an ordinary DNA polymerase?", answer: "It is thermostable, so it stays active through the high temperature used to separate the strands" },
      ],
      pyqExampleId: "77a390e0-7324-4997-a4e8-7573d010541d",
      traps: [
        {
          title: "Thermus aquaticus, not Agrobacterium",
          body: "The heat-stable polymerase comes from Thermus aquaticus. Agrobacterium gives the Ti plasmid, and E. coli is the usual host.",
        },
        {
          title: "PCR amplifies, it does not transform",
          body: "In 'which method amplifies nucleic acid?', transformation and transfection put DNA into cells, and micropropagation grows plants. Only PCR makes copies.",
        },
        {
          title: "Name all three steps with what each does",
          body: "The 5-mark PCR answer needs denaturation, annealing and extension, each with its job, plus the primers and Taq polymerase. A labelled cycle diagram adds marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-genelib",
      name: "Gene library",
      intuition:
        "Cut an organism's whole DNA into pieces and store each piece in its own bacterium. The collection is a library: every gene is on some shelf, and you can pull out the one you need.",
      definition:
        "- A **gene library** (genomic library) is a collection of **DNA fragments** that together cover the **genome** of an organism, each fragment **cloned in a vector** and kept in a host such as a bacterium.\n" +
        "- To build one: cut the total DNA with a **restriction enzyme**, join the fragments to **vectors** with ligase, and put them into **bacteria**.\n" +
        "- A library made from a cell's **mRNA**, copied into DNA, is a **cDNA library**; it holds only the genes that cell was using.\n" +
        "- The gene library is asked by the Bihar board (2025) but the present NCERT chapter does not describe it, so learn this short answer and give it less time.",
      table: {
        columns: ["Library", "Made from", "Holds"],
        rows: [
          { cells: ["Genomic library", "Total DNA of the organism", "Fragments covering the whole genome"] },
          { cells: ["cDNA library", "mRNA of a cell, copied into DNA", "Only the genes that cell expresses"] },
        ],
      },
      selfCheckExample: {
        prompt: "A scientist wants a collection holding only the genes active in liver cells. Should a genomic library or a cDNA library be made?",
        steps: [
          "Liver cells make mRNA only from the genes they are using.",
          "A library built from that mRNA holds only those genes.",
        ],
        answer: "A cDNA library from liver cell mRNA",
      },
      practiceSet: [
        { prompt: "What is kept in each host cell of a gene library?", answer: "One DNA fragment of the genome, cloned in a vector" },
      ],
      pyqExampleId: "a1f8d339-79e6-4ff2-9749-6fd2b06f9372",
      traps: [
        {
          title: "A library is many fragments, not one gene",
          body: "Defining a gene library as 'a cloned gene' misses the point: it is a collection covering the whole genome.",
        },
      ],
    },
  ],
};
