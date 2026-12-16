import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_DNA_NOTE: SubtopicNote = {
  subtopicName: "The DNA",
  title: "The DNA",
  oneLineDefinition:
    "DNA is a long polymer of deoxyribonucleotides: two antiparallel chains held by base pairs in a right-handed double helix, wrapped around histones into nucleosomes.",
  whyItMatters:
    "32 questions, 29 of them from board papers: one in 2023, ten in 2024, fourteen in 2025 and four in 2026. The board asks you to count bases with Chargaff's rule, to write a complementary strand, to name the bonds in a nucleotide, to list the features of the double helix, and to explain how two metres of DNA fit into a nucleus as nucleosomes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-nucleotide",
      name: "The polynucleotide chain",
      intuition:
        "A nucleotide is built in two steps. A base joins a sugar to make a nucleoside; a phosphate then joins the sugar to make a nucleotide. Nucleotides then link sugar to phosphate to sugar into a long chain, with bases sticking out to the side.",
      definition:
        "- A nucleotide has three parts: a **nitrogenous base**, a **pentose sugar** (ribose in RNA, deoxyribose in DNA) and a **phosphate group**.\n" +
        "- Bases are **purines** (adenine, guanine) or **pyrimidines** (cytosine, uracil, thymine). Cytosine is common to DNA and RNA; **thymine** is in DNA and **uracil** in RNA. Thymine is 5-methyl uracil.\n" +
        "- Base + sugar through an **N-glycosidic linkage** (at the 1'C) gives a **nucleoside**, for example adenosine, guanosine, cytidine.\n" +
        "- A phosphate linked to the **OH of the 5'C** of a nucleoside through a **phosphoester linkage** gives a **nucleotide**.\n" +
        "- Two nucleotides are joined by a **3'-5' phosphodiester linkage**. The chain has a free phosphate at the **5' end** and a free OH at the **3' end**; sugar and phosphate form the backbone.\n" +
        "- In RNA every nucleotide has an extra **2'-OH** group on the ribose.",
      table: {
        columns: ["Bond", "Joins", "Where"],
        rows: [
          {
            cells: ["N-glycosidic linkage", "Base and pentose sugar", "1' carbon of the sugar"],
            pyqExampleId: "a04a56f2-70e9-43ec-a770-bd3c88eb6185",
            noteAmber: "Board 2026: name the two bonds inside a single nucleotide.",
          },
          { cells: ["Phosphoester linkage", "Phosphate and nucleoside", "OH of the 5' carbon"] },
          { cells: ["Phosphodiester linkage", "Two nucleotides", "3' carbon of one to 5' carbon of the next"] },
          { cells: ["Hydrogen bonds", "Bases of the two strands", "Between the paired bases"] },
        ],
      },
      selfCheckExample: {
        prompt: "Group these as nucleosides or nitrogenous bases: thymidine, uracil, adenosine, guanine.",
        steps: [
          "A nitrogenous base alone has a name like uracil or guanine.",
          "A base joined to a sugar takes a name ending in -idine or -osine.",
        ],
        answer: "Nucleosides: thymidine, adenosine. Bases: uracil, guanine",
      },
      practiceSet: [
        { prompt: "Which base is found in RNA in place of thymine?", answer: "Uracil" },
        { prompt: "Which group on the ribose of RNA is absent in DNA?", answer: "The 2'-OH group" },
        { prompt: "Name the two purines.", answer: "Adenine and guanine" },
      ],
      pyqExampleId: "9f4888dc-0e40-4c3a-bf32-81412273e59c",
      traps: [
        {
          title: "Nucleoside is not nucleotide",
          body: "A nucleoside is base plus sugar. Only when a phosphate is added does it become a nucleotide. Adenosine is a nucleoside; adenine is a base.",
        },
        {
          title: "Three different linkages",
          body: "N-glycosidic joins base to sugar, phosphoester joins phosphate to the 5' sugar carbon, and phosphodiester joins one nucleotide to the next. Options swap the 3' and 5' carbons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-helix",
      name: "The double helix and the central dogma",
      intuition:
        "Picture a twisted ladder. The two rails are sugar-phosphate backbones running in opposite directions, and each rung is a pair of bases, one purine with one pyrimidine, so every rung has the same width.",
      definition:
        "- **Watson and Crick** proposed the double helix in **1953**, based on the **X-ray diffraction** data of **Maurice Wilkins and Rosalind Franklin** and on **Chargaff's** base ratios. Friedrich Meischer first identified DNA in 1869 and named it Nuclein.\n" +
        "- Two polynucleotide chains; sugar-phosphate backbone outside, bases projecting inside.\n" +
        "- The chains have **anti-parallel polarity**: if one runs 5' to 3', the other runs 3' to 5'.\n" +
        "- A pairs with T through **two hydrogen bonds**; G pairs with C through **three**. A purine always faces a pyrimidine, so the distance between the strands is uniform.\n" +
        "- The two chains are coiled in a **right-handed** fashion. Pitch **3.4 nm**, about **10 bp per turn**, so **0.34 nm** between adjacent base pairs. The base pairs stack over one another, which with hydrogen bonds gives stability.\n" +
        "- **Central dogma** (Francis Crick): genetic information flows **DNA to RNA to protein**. In some viruses the flow is reversed, from RNA to DNA.\n" +
        "- Length of DNA = number of base pairs \\(\\times\\) 0.34 nm. Human haploid DNA has \\(3.3 \\times 10^{9}\\) bp; E. coli \\(4.6 \\times 10^{6}\\) bp; phage lambda 48502 bp; \\(\\phi\\)X 174 has 5386 nucleotides.",
      table: {
        columns: ["Feature", "Value"],
        rows: [
          { cells: ["Coiling", "Right-handed"] },
          { cells: ["Pitch of the helix", "3.4 nm"] },
          { cells: ["Base pairs per turn", "About 10"] },
          { cells: ["Distance between base pairs", "0.34 nm"] },
          {
            cells: ["Direction of information", "DNA to RNA to protein (central dogma)"],
            pyqExampleId: "90b82036-6a6f-4a46-94ab-7ec45ec56b3d",
            noteAmber: "Board 2025: who proposed that genetic information flows in one direction?",
          },
        ],
      },
      selfCheckExample: {
        prompt: "One strand of DNA reads 5'-GGATCC-3'. Write its complementary strand with polarity, and say how many hydrogen bonds hold this stretch together.",
        steps: [
          "Pair A with T and G with C, and reverse the polarity: the partner runs 3' to 5'.",
          "Complementary strand: 3'-CCTAGG-5'.",
          "Count: four G-C pairs at 3 bonds each is 12; two A-T pairs at 2 bonds each is 4.",
        ],
        answer: "3'-CCTAGG-5' (read 5'-GGATCC-3'), held by 16 hydrogen bonds",
      },
      practiceSet: [
        { prompt: "How many base pairs are there in one turn of the helix?", answer: "About 10" },
        { prompt: "Whose X-ray diffraction data did Watson and Crick use?", answer: "Maurice Wilkins and Rosalind Franklin" },
        { prompt: "In which organisms does information flow from RNA to DNA?", answer: "Some viruses" },
      ],
      pyqExampleId: "bdd2d24d-d879-4183-9537-17e062f7f3a0",
      traps: [
        {
          title: "Complementary, not identical",
          body: "The two strands are complementary and anti-parallel. They are never identical: a strand and its partner have different sequences.",
        },
        {
          title: "Write the complement with its polarity",
          body: "A complementary strand without 5' and 3' marked is incomplete. Reading it in the 5' to 3' direction means reversing the order of bases.",
        },
        {
          title: "Crick alone for the central dogma",
          body: "Watson and Crick together proposed the double helix. The central dogma was proposed by Francis Crick alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-chargaff",
      name: "Counting bases with Chargaff's rule",
      intuition:
        "Because A always pairs with T and G with C, knowing any one base fixes the other three. Two of them are equal to it, and the remaining share splits equally between the last two.",
      definition:
        "- **Chargaff's rule**: in double-stranded DNA the ratios **A/T** and **G/C** are constant and equal to **one**. So A = T and G = C, and A + G = T + C (purines = pyrimidines).\n" +
        "- Given one base as a percentage, the base it pairs with has the same percentage; the other two share the remainder equally.\n" +
        "- A molecule of n base pairs has **2n bases** (nucleotides).\n" +
        "- A-T pairs carry **two** hydrogen bonds; G-C pairs carry **three**. 'Bases with double hydrogen bonds' means all the A and T; 'triple' means all the G and C.\n" +
        "- The rule does not hold for single-stranded nucleic acids, which have no partner strand.",
      table: {
        columns: ["Given", "Equal to it", "Each of the other two"],
        rows: [
          { cells: ["A = x%", "T = x%", "G = C = \\((100-2x)/2\\)%"] },
          { cells: ["G = y%", "C = y%", "A = T = \\((100-2y)/2\\)%"] },
          {
            cells: ["G = g of N nucleotides", "C = g", "A = T = \\((N-2g)/2\\); bases with two H-bonds = \\(N-2g\\)"],
            pyqExampleId: "0d6148bd-3ba0-4c5f-b930-38f68a1076a3",
            noteAmber: "Board 2024: 2500 nucleotides, 240 guanine; count the bases with double hydrogen bonds.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A nucleic acid sample has A 20%, T 30%, G 25% and C 25%. Is it double-stranded DNA? Give the reason.",
        steps: [
          "In double-stranded DNA, A pairs with T, so A must equal T.",
          "Here A is 20% and T is 30%, so Chargaff's rule fails.",
        ],
        answer: "No: A is not equal to T, so it is single-stranded",
      },
      practiceSet: [
        { prompt: "If cytosine is 18% of a double-stranded DNA, what is the percentage of thymine?", answer: "32%" },
        { prompt: "A DNA has 600 nucleotides of which 100 are thymine. How many guanine?", answer: "200" },
        { prompt: "Which pair is joined by three hydrogen bonds?", answer: "Guanine and cytosine" },
      ],
      pyqExampleId: "51eae2d4-ab61-4518-abe4-75ff4cccd125",
      traps: [
        {
          title: "Base pairs or bases",
          body: "A molecule 'n base pairs long' has 2n bases. Taking a percentage of n instead of 2n halves every answer.",
        },
        {
          title: "Bases, not bonds",
          body: "'Bases having double hydrogen bonds' asks for the number of A plus T bases, not the number of hydrogen bonds. Do not multiply by two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-packaging",
      name: "Packaging of DNA: nucleosomes and chromatin",
      intuition:
        "About two metres of DNA must fit in a nucleus a millionth of a metre across. The negatively charged DNA winds around positively charged histone spools, and the spools coil and fold again and again.",
      definition:
        "- Mammalian DNA: \\(6.6 \\times 10^{9}\\) bp \\(\\times\\) 0.34 nm is about **2.2 m**, in a nucleus of about **\\(10^{-6}\\) m**.\n" +
        "- Prokaryotes (E. coli) have no defined nucleus. Their negatively charged DNA is held with some positively charged proteins in a region called the **nucleoid**, organised in large loops.\n" +
        "- Eukaryotes: **histones** are positively charged because they are rich in the basic amino acids **lysine and arginine**. Eight histones form a **histone octamer**.\n" +
        "- DNA wraps around the octamer to form a **nucleosome**; a typical nucleosome holds **200 bp** of DNA.\n" +
        "- Nucleosomes repeat to form **chromatin**. Under the electron microscope chromatin looks like **beads-on-string**: the beads are nucleosomes, the string is the DNA between them (linker DNA).\n" +
        "- Chromatin coils and condenses into chromatin fibres and then into chromosomes at metaphase. Higher-level packaging needs **non-histone chromosomal (NHC) proteins**.\n" +
        "- **Euchromatin** is loosely packed, stains light and is **transcriptionally active**; **heterochromatin** is densely packed, stains dark and is **inactive**.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["Histone octamer", "Eight positively charged histone molecules, the core of a nucleosome"] },
          {
            cells: ["Nucleosome", "Histone octamer with about 200 bp of DNA wrapped round it"],
            pyqExampleId: "42e440dc-b1fb-407c-bb98-ef3f193bf0e3",
            noteAmber: "Board 2024: base pairs in 20 nucleosomes.",
          },
          { cells: ["Beads-on-string", "The extended form of chromatin seen under the electron microscope; the string is linker DNA"] },
          { cells: ["NHC proteins", "Extra proteins needed for higher-level packaging"] },
          { cells: ["Euchromatin", "Loosely packed, light-staining, transcriptionally active"] },
          { cells: ["Heterochromatin", "Densely packed, dark-staining, inactive"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does DNA bind tightly to histones?",
        steps: [
          "DNA is negatively charged because of its phosphate groups.",
          "Histones are positively charged, so the two attract each other.",
        ],
        answer: "Negatively charged DNA is attracted to positively charged histones",
      },
      practiceSet: [
        { prompt: "What forms the core of a nucleosome?", answer: "A histone octamer: eight histone molecules" },
        { prompt: "What is the 'string' in beads-on-string?", answer: "The linker DNA between nucleosomes" },
        { prompt: "Which chromatin is transcriptionally active?", answer: "Euchromatin" },
      ],
      pyqExampleId: "e62b71bf-c07d-41c9-8282-d0179d60d8e9",
      traps: [
        {
          title: "Histones are positive, DNA negative",
          body: "DNA is negatively charged; histones are positively charged because of lysine and arginine. The attraction is what holds the nucleosome together.",
        },
        {
          title: "Lysine and arginine belong to histones",
          body: "NHC proteins are a separate set used for higher packaging. Being rich in lysine and arginine is the property NCERT gives for histones.",
        },
        {
          title: "Light staining means active",
          body: "Euchromatin stains light and is active; heterochromatin stains dark and is inactive. Do not link dark staining with activity.",
        },
      ],
    },
  ],
};
