import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_DNA_NOTE: SubtopicNote = {
  subtopicName: "The DNA",
  title: "The DNA",
  oneLineDefinition:
    "DNA is a chain of deoxyribonucleotides joined by 3'-5' phosphodiester links; two such chains pair through hydrogen bonds into a right-handed double helix, which wraps round histone octamers as nucleosomes.",
  whyItMatters:
    "4 Karnataka II PUC questions. Three are one-mark MCQs: the flow of genetic information in 2025, and in 2026 a match-the-column on the three bonds of a nucleic acid and a pair of statements on nucleosides. The fourth, also 2026, asks for the nucleosome diagram with two labels.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-bonds",
      name: "Three bonds that build a nucleic acid",
      intuition:
        "Think of building a chain of beads in three moves. First a base is stuck to a sugar. Then a phosphate is clipped onto that sugar. Last, the phosphate of one bead is tied to the sugar of the next. Each move uses its own kind of bond, and the name of what you get changes at each step.",
      definition:
        "- A nucleotide has three parts: a **nitrogenous base**, a **pentose sugar** (deoxyribose in DNA, ribose in RNA) and a **phosphate group**.\n" +
        "- **Purines**: adenine and guanine. **Pyrimidines**: cytosine, thymine and uracil. Thymine is found only in DNA, uracil only in RNA; thymine is 5-methyl uracil.\n" +
        "- Step 1: the base joins the **OH of the 1' carbon** of the sugar through an **N-glycosidic linkage**. The product is a **nucleoside** (deoxyadenosine, guanosine, cytidine).\n" +
        "- Step 2: a phosphate joins the **OH of the 5' carbon** of the nucleoside through a **phosphoester linkage**. The product is a **nucleotide**.\n" +
        "- Step 3: two **nucleotides** join through a **3'-5' phosphodiester linkage** to give a **dinucleotide**; more of them give a polynucleotide chain.\n" +
        "- The chain has a free phosphate at its **5' end** and a free 3' OH at its **3' end**. Sugar and phosphate form the backbone; the bases stick out from it.\n" +
        "- In the double helix the bases of the two strands are held by **hydrogen bonds**: two between A and T, three between G and C.",
      table: {
        columns: ["Bond", "What it joins", "What you get"],
        rows: [
          { cells: ["N-glycosidic linkage", "Base to the 1' carbon of the sugar", "A nucleoside"] },
          { cells: ["Phosphoester linkage", "Phosphate to the 5' carbon OH of a nucleoside", "A nucleotide"] },
          { cells: ["3'-5' phosphodiester linkage", "One nucleotide to the next", "A dinucleotide, then a polynucleotide"] },
          { cells: ["Hydrogen bonds", "A base to its partner on the other strand", "A base pair (A=T two bonds, G≡C three)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Guanine, deoxyribose and a phosphate are to be turned into one unit of a DNA chain. Name the product after each bond is made, and the bond that then links this unit to its neighbour.",
        steps: [
          "Guanine joins the 1' carbon of deoxyribose by an N-glycosidic linkage: the product is the nucleoside deoxyguanosine.",
          "The phosphate joins the 5' carbon OH by a phosphoester linkage: the product is a deoxyribonucleotide.",
          "This nucleotide joins the next one through a 3'-5' phosphodiester linkage.",
        ],
        answer: "Deoxyguanosine (nucleoside), then a deoxyribonucleotide; linked to the next by a 3'-5' phosphodiester linkage",
      },
      practiceSet: [
        { prompt: "Which carbon of the pentose sugar carries the nitrogenous base?", answer: "The 1' carbon" },
        { prompt: "Which end of a polynucleotide chain has a free phosphate?", answer: "The 5' end" },
        { prompt: "Which extra group does every ribose of RNA carry that deoxyribose lacks?", answer: "An OH group at the 2' position" },
      ],
      pyqExampleId: "54a9b3f5-fdc2-4a19-bd9f-180be8858024",
      traps: [
        {
          title: "Nucleotides join, not nucleosides",
          body: "A phosphodiester link needs a phosphate, and only a nucleotide has one. Two nucleotides make a dinucleotide. A statement that says two nucleosides join to make a 'dinucleoside' is false.",
        },
        {
          title: "1' for the base, 5' for the phosphate",
          body: "The base sits on the 1' carbon and the phosphate on the 5' carbon. The link between two nucleotides runs from the 3' carbon of one to the 5' carbon of the next. Options often swap 1' and 5'.",
        },
        {
          title: "Hydrogen bonds are between strands",
          body: "Hydrogen bonds hold the two strands together at the base pairs. They do not join the nucleotides of one strand; that is the phosphodiester link.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmb-helix",
      name: "The double helix and the central dogma",
      intuition:
        "Two strands run side by side in opposite directions and twist to the right, like a spiral staircase. Each step is one purine facing one pyrimidine, so every step has the same width. Information on the staircase is read out first as RNA and then as protein.",
      definition:
        "- **James Watson and Francis Crick** proposed the double helix in **1953**, using the **X-ray diffraction** data of **Maurice Wilkins and Rosalind Franklin**. Friedrich Meischer had first identified DNA in 1869 and called it 'Nuclein'.\n" +
        "- **Erwin Chargaff**: in double-stranded DNA, A/T and G/C are constant and equal to one.\n" +
        "- The two chains are **anti-parallel**: one runs 5' to 3', the other 3' to 5'. The sugar-phosphate backbone is outside; the bases point inwards.\n" +
        "- A purine always faces a pyrimidine, which keeps the distance between the strands nearly uniform.\n" +
        "- Coiling is **right-handed**; the pitch is **3.4 nm**, with about **10 bp per turn**, so adjacent base pairs are about **0.34 nm** apart. Stacking of base pairs adds to the stability given by hydrogen bonds.\n" +
        "- **Central dogma** (Francis Crick): information flows **DNA → RNA → protein**. DNA is transcribed into mRNA, and mRNA is translated into protein. In some viruses the flow is reversed, RNA → DNA.\n" +
        "- Length of a DNA = number of base pairs × 0.34 nm.",
      table: {
        columns: ["Feature", "Value"],
        rows: [
          { cells: ["Strands", "Two, anti-parallel"] },
          { cells: ["Direction of coiling", "Right-handed"] },
          { cells: ["Pitch", "3.4 nm"] },
          { cells: ["Base pairs per turn", "About 10"] },
          { cells: ["Gap between base pairs", "About 0.34 nm"] },
          { cells: ["Flow of information", "DNA to mRNA to protein"] },
        ],
      },
      selfCheckExample: {
        prompt: "A stretch of one DNA strand reads 5'-ATTGCA-3'. Write the partner strand with its polarity, and count the hydrogen bonds holding the stretch.",
        steps: [
          "Pair A with T and G with C; the partner runs the other way: 3'-TAACGT-5'.",
          "A-T pairs: four, at two bonds each, give 8.",
          "G-C pairs: two, at three bonds each, give 6. Total 8 + 6 = 14.",
        ],
        answer: "3'-TAACGT-5', held by 14 hydrogen bonds",
      },
      practiceSet: [
        { prompt: "A DNA molecule has 20,000 base pairs. Find its length in nanometres.", answer: "20,000 × 0.34 nm = 6800 nm" },
        { prompt: "Who proposed the central dogma?", answer: "Francis Crick" },
        { prompt: "In which direction does genetic information flow in some viruses?", answer: "From RNA to DNA" },
      ],
      pyqExampleId: "e0e39366-6ae3-4334-8595-02e20c52ad63",
      traps: [
        {
          title: "DNA comes first in the arrow",
          body: "The order is DNA, then mRNA, then protein. An option that starts with mRNA or puts protein in the middle is wrong.",
        },
        {
          title: "Partner strand is not identical",
          body: "Complementary means paired, not the same. Write the partner with A for T and G for C, and mark its 3' and 5' ends.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmb-nucleosome",
      name: "Packing DNA into nucleosomes",
      intuition:
        "The DNA of one mammalian cell would stretch about two metres, yet it fits in a nucleus a millionth of a metre wide. It is wound like thread on spools: the spools are histones, and each spool with its thread is a nucleosome.",
      definition:
        "- Mammalian DNA: about \\(6.6 \\times 10^{9}\\) bp × 0.34 nm, roughly **2.2 m**, in a nucleus of about \\(10^{-6}\\) m.\n" +
        "- **Prokaryotes** such as E. coli have no defined nucleus; their negatively charged DNA is held by positively charged proteins in a region called the **nucleoid**, in large loops.\n" +
        "- **Histones** are basic proteins, positively charged because they are rich in **lysine and arginine**. Eight histones form a **histone octamer**.\n" +
        "- The negatively charged **DNA wraps round the octamer**: this unit is a **nucleosome**. A typical nucleosome holds **200 bp** of DNA.\n" +
        "- Nucleosomes repeat along **chromatin**; under the electron microscope chromatin looks like **beads-on-string**, the beads being nucleosomes joined by a thread of DNA.\n" +
        "- Chromatin fibres coil and condense into chromosomes at metaphase. Higher packing needs **non-histone chromosomal (NHC) proteins**.\n" +
        "- **Euchromatin**: loosely packed, stains light, transcriptionally active. **Heterochromatin**: densely packed, stains dark, inactive.\n" +
        "- **To draw:** a round bead labelled 'histone octamer', a DNA thread wound round it, and the thread running on to the next bead.",
      table: {
        columns: ["Label on the diagram", "What it is"],
        rows: [
          { cells: ["Histone octamer", "Core of eight positively charged histone molecules"] },
          { cells: ["DNA", "Negatively charged double helix wound round the core"] },
          { cells: ["Thread between beads", "DNA running from one nucleosome to the next"] },
          { cells: ["Beads-on-string", "Chromatin as seen under the electron microscope"] },
        ],
      },
      selfCheckExample: {
        prompt: "A stretch of chromatin carries \\(1 \\times 10^{6}\\) bp of DNA. If a typical nucleosome holds 200 bp, about how many nucleosomes does it have?",
        steps: [
          "Divide the DNA by the DNA in one nucleosome: \\(1 \\times 10^{6} \\div 200\\).",
          "This gives 5000.",
        ],
        answer: "About 5000 nucleosomes",
      },
      practiceSet: [
        { prompt: "Which two amino acids make histones positively charged?", answer: "Lysine and arginine" },
        { prompt: "What is the DNA region of E. coli called?", answer: "The nucleoid" },
        { prompt: "Which chromatin is loosely packed and transcriptionally active?", answer: "Euchromatin" },
      ],
      pyqExampleId: "3b0ca2cd-f8b7-4aff-9eb2-f23979c03662",
      traps: [
        {
          title: "Eight histones, not one",
          body: "The core of a nucleosome is a histone octamer, eight molecules. Label it 'histone octamer', not just 'histone' or 'protein'.",
        },
        {
          title: "Charges decide the wrapping",
          body: "DNA is negative and histones are positive. Writing that histones are acidic or negatively charged loses the mark.",
        },
        {
          title: "Dark staining means inactive",
          body: "Heterochromatin stains dark and is inactive; euchromatin stains light and is active. Students often link dark with active.",
        },
      ],
    },
  ],
};
