import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_DNA_NOTE: SubtopicNote = {
  subtopicName: "The DNA",
  title: "The DNA: Chain, Base Pairs and Nucleosome",
  oneLineDefinition:
    "DNA is a polymer of deoxyribonucleotides: two antiparallel strands with a sugar-phosphate backbone, held together by A=T and G≡C base pairs, and packed around histone octamers as nucleosomes.",
  whyItMatters:
    "7 questions on this page, the most in the chapter, from the 2024, 2025 and 2026 papers. Six are one-mark MCQs: the bond between nucleotides (2025), the backbone of the helix (2026), the correct base pair (2025), Chargaff's purine rule (2026), who gave the X-ray data (2024) and what a nucleosome is made of (2026). In 2026 a five-mark question asked a short note on the nucleosome.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-backbone",
      name: "One strand: nucleotides and the bonds that join them",
      intuition:
        "Think of a necklace. The thread is made of sugar and phosphate taking turns, and a base hangs from every sugar like a charm. The thread is held by strong covalent bonds; the charms of two necklaces only reach across to each other with weak hydrogen bonds.",
      definition:
        "- Each nucleotide has a **nitrogenous base**, a **deoxyribose sugar** and a **phosphate group**.\n" +
        "- The base joins the 1' carbon of the sugar by an **N-glycosidic linkage**, which makes a **nucleoside** (for example deoxyadenosine).\n" +
        "- A phosphate on the 5' carbon of the sugar, through a **phosphoester linkage**, turns the nucleoside into a **nucleotide**.\n" +
        "- One nucleotide links to the next by a **3'-5' phosphodiester linkage**. This is a **covalent** bond, so the strand is strong.\n" +
        "- Sugar and phosphate taking turns make the **backbone** of each strand. The bases point inwards from the sugars.\n" +
        "- The strand has a free phosphate at its **5' end** and a free OH on the sugar at its **3' end**, so it has a direction (polarity).",
      table: {
        columns: ["Part of DNA", "What holds it together", "Kind of bond"],
        rows: [
          { cells: ["Base to sugar", "N-glycosidic linkage at the 1' carbon", "Covalent"] },
          { cells: ["Phosphate to sugar", "Phosphoester linkage at the 5' carbon", "Covalent"] },
          { cells: ["Nucleotide to nucleotide in one strand", "3'-5' phosphodiester linkage", "Covalent"] },
          { cells: ["Base of one strand to base of the other", "Base pairing", "Hydrogen bonds (weak)"] },
        ],
      },
      selfCheckExample: {
        prompt: "When DNA is gently heated, its two strands come apart, but each strand stays whole. Which bonds break and which do not?",
        steps: [
          "The strands are held to each other only by hydrogen bonds between the paired bases, and these are weak.",
          "Within a strand, nucleotides are held by covalent phosphodiester bonds, which need far more energy to break.",
        ],
        answer: "The hydrogen bonds between the bases break; the covalent phosphodiester bonds of each strand stay intact",
      },
      practiceSet: [
        { prompt: "Name the sugar present in a DNA nucleotide.", answer: "Deoxyribose" },
        { prompt: "Which bond joins a nitrogenous base to the sugar?", answer: "The N-glycosidic linkage" },
        { prompt: "What is found at the 3' end of a DNA strand?", answer: "A free OH group on the sugar" },
      ],
      pyqExampleId: "1e28fb28-a32e-427c-9656-80ac3b32957b",
      traps: [
        {
          title: "The backbone has no bases in it",
          body: "The pillar of each strand is sugar and phosphate only. The bases stick inwards from the sugar. An option that adds the nitrogenous base to the backbone is wrong.",
        },
        {
          title: "Hydrogen bonds do not build a strand",
          body: "Hydrogen bonds hold the two strands to each other. The nucleotides inside one strand are joined by covalent phosphodiester bonds. A hurried student ticks 'Hydrogen' when the question asks how nucleotides are joined.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbmb-basepair",
      name: "Base pairing, Chargaff's rule and the double helix",
      intuition:
        "A purine is a big two-ring base and a pyrimidine is a small one-ring base. If every rung of the ladder is one big plus one small, every rung has the same width, and the ladder stays straight. That single fact gives Chargaff's equal numbers.",
      definition:
        "- **Erwin Chargaff** found that in double-stranded DNA, A = T and G = C. So the purines equal the pyrimidines: A + G = T + C.\n" +
        "- **Maurice Wilkins and Rosalind Franklin** produced the **X-ray diffraction** data of DNA.\n" +
        "- Using these, **James Watson and Francis Crick** proposed the **double helix** model in **1953**.\n" +
        "- Adenine pairs with thymine by **two** hydrogen bonds (A=T); guanine pairs with cytosine by **three** (G≡C). A purine always faces a pyrimidine.\n" +
        "- The two strands run in opposite directions (**antiparallel**): one 5' to 3', the other 3' to 5'.\n" +
        "- The helix is **right-handed**, with a pitch of **3.4 nm** and about **10 base pairs** a turn, so neighbouring base pairs are **0.34 nm** apart.\n" +
        "- **Friedrich Meischer** first isolated DNA in 1869 and called it nuclein.",
      formula: {
        label: "Chargaff's rule for double-stranded DNA",
        latex: "A = T,\\quad G = C,\\quad \\frac{A+G}{T+C} = 1",
        symbols: [
          { symbol: "\\(A, G\\)", meaning: "Amounts of the purines adenine and guanine" },
          { symbol: "\\(T, C\\)", meaning: "Amounts of the pyrimidines thymine and cytosine" },
        ],
      },
      authoredExample: {
        prompt: "A double-stranded DNA of 1,000 base pairs has 22% adenine. Find the percentage of the other three bases, and the number of guanine bases.",
        steps: [
          "Adenine pairs with thymine, so T = 22%.",
          "A + T = 44%, so G + C = 100% minus 44% = 56%.",
          "G = C, so each is 56% divided by 2 = 28%.",
          "1,000 base pairs means 2,000 bases. Guanine = 28% of 2,000 = 560.",
        ],
        answer: "T = 22%, G = 28%, C = 28%; 560 guanine bases",
      },
      selfCheckExample: {
        prompt: "In a double-stranded DNA, cytosine is 35% of the bases. What percentage is adenine?",
        steps: [
          "G = C = 35%, so G + C = 70%.",
          "A + T = 30%, and A = T, so A = 15%.",
        ],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "In a double-stranded DNA, thymine is 12%. What is the percentage of guanine?", answer: "38%" },
        { prompt: "A short double-stranded stretch has 4 A=T pairs and 3 G≡C pairs. How many hydrogen bonds hold it?", answer: "17 (4 x 2 + 3 x 3)" },
        { prompt: "Which two scientists gave the X-ray diffraction pictures of DNA?", answer: "Maurice Wilkins and Rosalind Franklin" },
      ],
      pyqExampleId: "1aeeb46b-9fca-41c1-bbd6-0d6775ac0fc8",
      traps: [
        {
          title: "A pairs with T by two bonds, not three",
          body: "G≡C has three hydrogen bonds and A=T has two. An option printing A≡T, or C=G, has the right partners with the wrong number of bonds. G never pairs with T.",
        },
        {
          title: "Chargaff gave ratios, not the model",
          body: "Chargaff found A = T and G = C. Wilkins and Franklin gave the X-ray data. Watson and Crick built the double helix from both. Match each name to its work.",
        },
        {
          title: "Base pairs are half the bases",
          body: "A DNA of n base pairs carries 2n bases. Taking a percentage of n instead of 2n gives half the right count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbmb-nucleosome",
      name: "Length of DNA and the nucleosome",
      intuition:
        "A long rope fits in a small bag only if you wind it on reels. DNA carries negative charges on its phosphates, histones carry positive charges, so the DNA winds itself round the histone reels by attraction.",
      definition:
        "- Length of DNA = number of base pairs \\(\\times\\) 0.34 nm. A mammalian cell's \\(6.6 \\times 10^{9}\\) bp come to about **2.2 m**, inside a nucleus of about \\(10^{-6}\\) m.\n" +
        "- In prokaryotes the DNA is held with some positively charged proteins in a region called the **nucleoid**, in large loops.\n" +
        "- In eukaryotes, **histones** are positively charged because they are rich in the basic amino acids **lysine and arginine**.\n" +
        "- Eight histone molecules make a **histone octamer**. The DNA wraps round it to make a **nucleosome**, which holds about 200 bp of DNA.\n" +
        "- Nucleosomes repeat to form **chromatin**, which looks like **beads-on-string** under the electron microscope.\n" +
        "- Chromatin coils into chromatin fibres and condenses into chromosomes at metaphase. This higher packing needs **non-histone chromosomal (NHC) proteins**.\n" +
        "- Loosely packed, light-staining **euchromatin** is active in transcription; densely packed, dark-staining **heterochromatin** is inactive.",
      formula: {
        label: "Length of a DNA double helix",
        latex: "L = n \\times 0.34\\ \\text{nm}",
        symbols: [
          { symbol: "\\(L\\)", meaning: "Length of the DNA" },
          { symbol: "\\(n\\)", meaning: "Number of base pairs" },
        ],
      },
      authoredExample: {
        prompt: "A plasmid has 5,000 base pairs. Find its length in nanometres and in micrometres, and the number of turns of its helix.",
        steps: [
          "Given: n = 5,000 bp; 0.34 nm between base pairs; about 10 bp a turn.",
          "Formula: L = n x 0.34 nm.",
          "L = 5,000 x 0.34 nm = 1,700 nm = 1.7 micrometres.",
          "Turns = 5,000 / 10 = 500.",
        ],
        answer: "1,700 nm (1.7 micrometres), about 500 turns",
      },
      selfCheckExample: {
        prompt: "E. coli has \\(4.6 \\times 10^{6}\\) bp of DNA. How long is it?",
        steps: [
          "L = \\(4.6 \\times 10^{6} \\times 0.34\\) nm.",
          "L = \\(1.564 \\times 10^{6}\\) nm, which is about 1.56 mm.",
        ],
        answer: "About \\(1.56\\) mm",
      },
      practiceSet: [
        { prompt: "A DNA double helix is 102 nm long. How many base pairs does it have?", answer: "300 bp (102 / 0.34)" },
        { prompt: "Which two amino acids make histones positively charged?", answer: "Lysine and arginine" },
        { prompt: "Which kind of chromatin stains dark and is not transcribed?", answer: "Heterochromatin" },
      ],
      pyqExampleId: "3c1dc86e-b89b-40ba-bd37-579db75d34a0",
      traps: [
        {
          title: "Histones are basic, not acidic",
          body: "Histones are basic proteins, rich in lysine and arginine, and so positively charged. An option calling them acidic proteins is the trap.",
        },
        {
          title: "A nucleosome needs both parts",
          body: "A nucleosome is the histone octamer AND the DNA wound round it. The octamer alone is only the core.",
        },
        {
          title: "The short note carries a diagram mark",
          body: "In a five-mark note on the nucleosome, name the octamer, the DNA wound round it, beads-on-string and the link to chromatin, and draw the bead with DNA wrapped round it, labelled. The labelled sketch earns marks.",
        },
      ],
    },
  ],
};
