import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_MB_DNA_NOTE: SubtopicNote = {
  subtopicName: "DNA: Structure, Packaging and Replication",
  title: "DNA: Structure, Packaging and Replication",
  oneLineDefinition:
    "How a nucleotide is built and how the bases pair (Chargaff's rule), how a long DNA molecule is packed into nucleosomes and chromatin, and how the heavy-nitrogen experiment proved replication is semiconservative.",
  whyItMatters:
    "This page has 6 of the chapter's 17 questions, half of them MODERATE. Three are on bases and nucleotides (two are percentage calculations from Chargaff's rule), two on packaging (nucleosomes, heterochromatin), and one asks what DNA appears after two rounds of replication.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbmb-chargaff",
      name: "Nucleotides and Chargaff's rule",
      intuition:
        "In double-stranded DNA every adenine on one strand faces a thymine on the other, and every guanine faces a cytosine. So the amount of A always equals the amount of T, and G equals C. Give one base's share and you can work out all four, because the four shares fill the whole molecule.",
      definition:
        "- A **nucleotide** = a nitrogenous base + a pentose sugar + a phosphate. A **nucleoside** = base + sugar only.\n" +
        "- **Purines** (two rings): adenine, guanine. **Pyrimidines** (one ring): cytosine, thymine (DNA only), uracil (RNA only).\n" +
        "- The base joins the sugar's 1′ carbon by an **N-glycosidic** bond; the phosphate joins the 5′ OH by a **phosphoester** bond; nucleotides link through **3′-5′ phosphodiester** bonds.\n" +
        "- RNA's ribose has an extra OH at the 2′ position, which makes RNA more reactive and less stable than DNA.\n" +
        "- **Chargaff's rule** for double-stranded DNA: A = T and G = C, so purines = pyrimidines, and (A + T) + (G + C) makes up the whole.\n" +
        "- A pairs with T by two hydrogen bonds; G pairs with C by three. The two strands are antiparallel; one turn of the helix holds 10 base pairs, 3.4 nm long.",
      table: {
        columns: ["Given", "Then"],
        rows: [
          { cells: ["Share of A", "T has the same share"] },
          { cells: ["Share of G", "C has the same share"] },
          { cells: ["A + T", "G + C is the rest of the whole"] },
          { cells: ["G + C", "Each of G and C is half of it"] },
        ],
      },
      selfCheckExample: {
        prompt: "A double-stranded DNA has 22% guanine. What percentage of it is adenine?",
        steps: [
          "C = G = 22%, so G + C = 44%.",
          "A + T = 56%, and A = T, so A = 28%.",
        ],
        answer: "28%",
      },
      practiceSet: [
        { prompt: "How many hydrogen bonds join G and C?", answer: "Three" },
        { prompt: "Which base is found in RNA but not in DNA?", answer: "Uracil" },
        { prompt: "Is thymine a purine or a pyrimidine?", answer: "A pyrimidine" },
      ],
      pyqExampleId: "c889548d-19c2-42e5-8071-9faacea6bfe7",
      traps: [
        {
          title: "Pairs, not all four equal",
          body: "Chargaff's rule says A = T and G = C. It does not say A = G: the GC share can be anything.",
        },
        {
          title: "Halve the pair to get one base",
          body: "Once you know G + C, a single base such as C is half of it. Stopping at G + C answers a different question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmb-packaging",
      name: "Nucleosomes and chromatin",
      intuition:
        "Human DNA would stretch about two metres if laid end to end, yet it fits in a nucleus a few micrometres across. It is wound around positively charged histone proteins, like thread on beads, and the beaded string is coiled again and again. Tightly wound stretches cannot be read; loosely wound ones can.",
      definition:
        "- **Histones** are positively charged (rich in lysine and arginine), so they hold the negatively charged DNA.\n" +
        "- **Nucleosome**: a core of eight histone molecules (a **histone octamer**: two each of H2A, H2B, H3, H4) with about 200 bp of DNA wrapped around it. **Histone H1** binds the linker DNA between nucleosomes.\n" +
        "- Nucleosomes look like **beads on a string** in the electron microscope; the string coils further into chromatin fibres and, at metaphase, chromosomes. The extra packing uses non-histone chromosomal (NHC) proteins.\n" +
        "- **Euchromatin**: loosely packed, stains light, **transcriptionally active**.\n" +
        "- **Heterochromatin**: densely packed, stains dark, **transcriptionally inactive**.",
      table: {
        columns: ["", "Euchromatin", "Heterochromatin"],
        rows: [
          { cells: ["Packing", "Loose", "Dense"] },
          { cells: ["Staining", "Light", "Dark"] },
          { cells: ["Transcription", "Active", "Inactive"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do histones bind DNA so firmly?",
        steps: ["DNA's phosphate backbone is negatively charged; histones are rich in basic amino acids."],
        answer: "Positively charged histones (lysine, arginine) attract the negatively charged DNA",
      },
      practiceSet: [
        { prompt: "How many histone molecules form the nucleosome core?", answer: "Eight (an octamer)" },
        { prompt: "Which chromatin is transcriptionally active?", answer: "Euchromatin" },
        { prompt: "What does the beads-on-string appearance show?", answer: "Nucleosomes along the DNA" },
      ],
      pyqExampleId: "4b0fa456-1428-4418-83af-eb3f7c661d3f",
      traps: [
        {
          title: "Dark means silent",
          body: "Heterochromatin stains dark because it is packed tight, and packed DNA is not transcribed. Light-staining euchromatin is the active part.",
        },
        {
          title: "The core is an octamer; H1 sits outside",
          body: "The nucleosome core holds eight histones. H1 is a separate linker histone on the DNA between nucleosomes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmb-replication",
      name: "Semiconservative replication",
      intuition:
        "When DNA copies itself, the two strands come apart and each builds a new partner. So every daughter molecule keeps one old strand and gains one new one: semiconservative. Meselson and Stahl proved it by growing bacteria on heavy nitrogen, moving them to normal nitrogen, and weighing the DNA of each generation.",
      definition:
        "- **Meselson and Stahl** (1958) grew *E. coli* for many generations in a medium whose only nitrogen source was a heavy isotope, so all its DNA was heavy (H/H).\n" +
        "- They moved the cells to normal (light) nitrogen and separated the DNA by density in a **caesium chloride (CsCl) gradient**.\n" +
        "- After one generation all the DNA was of intermediate (hybrid, H/L) density. After each further generation one more share was light, while the number of hybrid molecules stayed the same.\n" +
        "- Taylor showed the same in *Vicia faba* with radioactive thymidine.\n" +
        "- Replication needs **DNA-dependent DNA polymerase**, which adds nucleotides only in the 5′→3′ direction: the **leading strand** is continuous, the **lagging strand** discontinuous (Okazaki fragments, joined by **DNA ligase**). It starts at an **origin of replication**.",
      table: {
        columns: ["Generation in light medium", "Heavy (H/H)", "Hybrid (H/L)", "Light (L/L)"],
        rows: [
          { cells: ["Start", "All", "None", "None"] },
          { cells: ["First", "None", "All", "None"] },
          { cells: ["Third", "None", "2 of 8", "6 of 8"] },
        ],
      },
      selfCheckExample: {
        prompt: "After three generations in light medium, what fraction of the DNA molecules is hybrid?",
        steps: [
          "One heavy molecule gives eight after three rounds.",
          "Only two of them still carry an original heavy strand.",
        ],
        answer: "One quarter (2 of 8); the rest are light",
      },
      practiceSet: [
        { prompt: "Which compound formed the density gradient in Meselson and Stahl's experiment?", answer: "Caesium chloride" },
        { prompt: "Which enzyme joins Okazaki fragments?", answer: "DNA ligase" },
        { prompt: "Does heavy (H/H) DNA reappear in later generations?", answer: "No" },
      ],
      pyqExampleId: "2756385d-e1b1-4eda-afb4-fe64b62143f1",
      traps: [
        {
          title: "Heavy DNA never comes back",
          body: "Once the cells are in light medium, every new strand is light, so no molecule can be heavy on both strands again.",
        },
        {
          title: "The hybrids do not disappear",
          body: "The two original heavy strands each stay in one hybrid molecule for ever, so the number of hybrid molecules stays the same while light ones pile up.",
        },
      ],
    },
  ],
};
