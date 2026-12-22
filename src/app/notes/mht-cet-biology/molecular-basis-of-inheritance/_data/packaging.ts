import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_PACKAGING_NOTE: SubtopicNote = {
  subtopicName: "DNA Packaging",
  title: "DNA Packaging: Sizes, the Nucleosome and the Nucleoid",
  oneLineDefinition:
    "Why a DNA over two metres long must be folded to fit a nucleus a micrometre wide, the sums that link DNA length to base pairs, and how histones and the nucleosome pack it in eukaryotes while HU proteins and gyrase do it in bacteria.",
  whyItMatters:
    "Nine questions: one from 9 April 2025 Shift I and eight from the 2026 shifts. They ask the size of a nucleus and the length of its DNA (asked twice), the 146 base pairs of the nucleosome core, the charge on histones, Kornberg's 1974 report, what a chromosome is made of, how bacteria keep DNA supercoiled, and one sum from DNA length to guanine count.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbmb-dna-size",
      name: "DNA length, base pairs and the size problem",
      visualizationSlug: "cet-dna-base-pairing",
      intuition:
        "Each rung of the DNA ladder adds the same tiny step to its length. So length and base pairs are two ways of saying the same thing, and once you have the base pairs, Chargaff's rule gives every base. Multiply that tiny step by billions of rungs and a single cell's DNA comes out longer than you are tall.",
      definition:
        "The double helix has two **antiparallel** and **complementary** strands. A purine always faces a pyrimidine, so the width stays the same along its length.\n" +
        "- Distance between two base pairs: **3.4 Å = 0.34 nm**.\n" +
        "- One full turn: **10 base pairs**, **34 Å (3.4 nm)** long.\n" +
        "- Bases (nucleotides) = 2 × base pairs.\n\n" +
        "**The size problem:**\n" +
        "- A typical nucleus is about **\\(10^{-6}\\) m** across.\n" +
        "- The DNA of a typical mammalian cell, stretched out, is about **2.2 m** long (base pairs × distance between them).\n" +
        "- So DNA must be condensed, coiled and supercoiled to fit.",
      formula: {
        label: "Length of DNA from its base pairs",
        latex: "\\text{base pairs} = \\dfrac{\\text{length in Å}}{3.4},\\qquad \\text{turns} = \\dfrac{\\text{base pairs}}{10}",
        symbols: [
          { symbol: "3.4 Å", meaning: "the distance between neighbouring base pairs (0.34 nm)" },
          { symbol: "10", meaning: "base pairs in one turn of the helix" },
        ],
      },
      authoredExample: {
        prompt: "A double stranded DNA segment is 510 Å long and has 45 cytosine. Find its base pairs, its turns and its adenine.",
        steps: [
          "Base pairs = 510 ÷ 3.4 = 150, so there are 300 bases.",
          "Turns = 150 ÷ 10 = 15.",
          "Cytosine = guanine = 45, so G and C together are 90.",
          "A and T share the other 210 bases equally: adenine = 105.",
        ],
        answer: "150 base pairs, 15 turns, 105 adenine.",
      },
      pyqExampleId: "ff85126e-dafa-4051-92b2-c687b6f25eab",
      selfCheckExample: {
        prompt: "A DNA molecule has 5000 base pairs. How long is it in nanometres?",
        steps: ["Each base pair adds 0.34 nm.", "Length = 5000 × 0.34 nm."],
        answer: "1700 nm.",
      },
      practiceSet: [
        { prompt: "How many base pairs make one full turn of the DNA double helix?", answer: "10" },
        { prompt: "How many base pairs are there in a DNA segment 1020 Å long?", answer: "300 (1020 ÷ 3.4)" },
        { prompt: "A double stranded DNA segment of 80 base pairs has 30 guanine. How many thymine does it have?", answer: "50 (160 bases; G and C take 60; A and T share 100)" },
        { prompt: "Why is the width of the DNA double helix the same all along its length?", answer: "A purine always pairs with a pyrimidine" },
      ],
      traps: [
        {
          title: "Base pairs are not bases",
          body: "Length ÷ 3.4 Å gives **base pairs**. Double it before you share out the bases. Using the base pair count as the total gives an answer half the right size.",
        },
        {
          title: "The nucleus is small, the DNA is long",
          body: "The nucleus is about \\(10^{-6}\\) m, a micrometre; the DNA is about 2.2 m. A hurried student matches the wrong power of ten, such as \\(10^{-9}\\) m, which is a nanometre.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-nucleosome",
      name: "Histones, the nucleosome and the bacterial nucleoid",
      intuition:
        "DNA is negatively charged and histones are positively charged, so DNA wraps around a histone spool like thread on a bobbin. Spools on a string make the beads on string fibre, which coils again and again into a chromosome. Bacteria have no histones, so other proteins and enzymes hold their DNA in tight loops.",
      definition:
        "**Eukaryotes:** in the chromosomes, DNA is associated with **histone** and **non-histone** proteins, as reported by **R. Kornberg in 1974**.\n" +
        "- Histones are rich in **lysine and arginine**, so they are **basic** and **positively charged**.\n" +
        "- Eight histones (two each of H2A, H2B, H3, H4) form the **histone octamer**.\n" +
        "- One **nucleosome** has about **200 bp** of DNA: about **146 bp** wound around the octamer, the rest is **linker DNA**. **H1** sits where the DNA enters and leaves.\n" +
        "- Nucleosomes look like **beads on a string** (10 nm fibre) and coil into the **solenoid** (30 nm fibre), which loops and condenses into the metaphase chromosome.\n" +
        "- Packing at higher levels needs **non-histone chromosomal (NHC) proteins**.\n" +
        "- **Euchromatin** is loosely packed, stains light and is active; **heterochromatin** is condensed, stains dark and is mostly inactive.\n\n" +
        "**Prokaryotes** (*E. coli*): no nuclear membrane. The **nucleoid** is a naked, circular DNA of about 4.6 million bp, folded into 40 to 50 loops (domains), helped by RNA connectors. **HU proteins** (histone like DNA binding proteins) with **DNA gyrase** and **DNA topoisomerase I** keep it supercoiled.",
      table: {
        columns: ["Item", "Fact asked"],
        rows: [
          { cells: ["Histones", "Positively charged, basic (lysine, arginine)"] },
          { cells: ["Nucleosome core DNA", "About 146 bp"], pyqExampleId: "a7ca336a-649e-4271-aaa0-bfe7414e8209" },
          { cells: ["DNA in one nucleosome", "About 200 bp, core plus linker"] },
          { cells: ["Histone and non-histone proteins with DNA", "Reported by R. Kornberg, 1974"], pyqExampleId: "07304f96-d044-4f0e-b26c-9480633c1b08" },
          { cells: ["Parts of a eukaryotic chromosome", "DNA, histone and non-histone proteins"], pyqExampleId: "467a3d2d-9ee1-4d9e-b43e-96f76da34cbc" },
          { cells: ["Supercoiling in bacteria", "HU proteins with DNA gyrase and topoisomerase I"], pyqExampleId: "83bf14e9-b7c2-4f0e-82d7-abe230ab6fb7" },
        ],
      },
      pyqExampleId: "e87cc3b3-d149-40b6-a1cf-8bc1cd5249a8",
      selfCheckExample: {
        prompt: "A stretch of chromatin carries 10 nucleosomes, each with 200 bp of DNA. About how many base pairs are wound around histone cores, and how many lie in linker DNA?",
        steps: [
          "Each nucleosome winds about 146 bp around its core: 10 × 146 = 1460 bp.",
          "Total DNA = 10 × 200 = 2000 bp.",
          "Linker DNA = 2000 minus 1460 = 540 bp.",
        ],
        answer: "About 1460 bp on the cores and 540 bp in linkers.",
      },
      practiceSet: [
        { prompt: "How many histone molecules make one histone octamer?", answer: "Eight (two each of H2A, H2B, H3 and H4)" },
        { prompt: "Which histone is not part of the octamer and sits on the linker DNA?", answer: "H1" },
        { prompt: "Which form of chromatin is condensed, stains dark and is mostly inactive?", answer: "Heterochromatin" },
        { prompt: "In E. coli, what is the naked circular DNA called?", answer: "The nucleoid" },
      ],
      traps: [
        {
          title: "Histones are basic, not acidic",
          body: "DNA is the acid. Histones carry lysine and arginine, so they are **positively charged and basic**. An option pairing positive charge with acidic is a trap.",
        },
        {
          title: "146 in the core, 200 in the nucleosome",
          body: "The core DNA is about **146 bp**; the whole nucleosome with its linker is about **200 bp**. Read whether the question says core or nucleosome.",
        },
        {
          title: "RNA is not part of the chromosome",
          body: "A eukaryotic chromosome is DNA with histone and non-histone proteins. RNA is made from it but is not one of its components.",
        },
      ],
    },
  ],
};
