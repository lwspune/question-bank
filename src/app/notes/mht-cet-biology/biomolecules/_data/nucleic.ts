import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids",
  oneLineDefinition:
    "Who first found nucleic acid, what a nucleotide is made of, the purine and pyrimidine bases, and the bonds that join a nucleotide's parts, the nucleotides of a strand, and the two strands of DNA.",
  whyItMatters:
    "3 questions, all EASY: one from 9 April 2025 Shift II and two from the 2026 shifts. One asked how many pyrimidine bases nucleic acids have, one where Friedrich Miescher found nucleic acid (25 April Shift I), and one which bond links the nucleotides of a DNA strand (21 April Shift I).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbanu-bases",
      name: "Nucleotides and their bases",
      intuition:
        "A nucleic acid is a long chain, and each link is a nucleotide with three parts: a five-carbon sugar, a phosphate and a nitrogen base. There are only five bases. The two large, double-ring ones are purines; the three smaller, single-ring ones are pyrimidines.",
      definition:
        "- **Friedrich Miescher** (1869) first isolated nucleic acid, which he called **nuclein**, from the nuclei of **white blood cells** in pus.\n" +
        "- A **nucleotide** = a **pentose sugar** + a **nitrogen base** + a **phosphate** group. Sugar + base without the phosphate is a **nucleoside**.\n" +
        "- The sugar is **deoxyribose** in **DNA** and **ribose** in **RNA**.\n" +
        "- **Purines** (two rings): **adenine** and **guanine**. There are **two** purines.\n" +
        "- **Pyrimidines** (one ring): **cytosine**, **thymine** and **uracil**. There are **three** pyrimidines. Thymine is found only in DNA and uracil only in RNA, so each nucleic acid uses two of the three.",
      table: {
        columns: ["Base", "Type", "Found in"],
        rows: [
          { cells: ["Adenine", "Purine", "DNA and RNA"] },
          { cells: ["Guanine", "Purine", "DNA and RNA"] },
          { cells: ["Cytosine", "Pyrimidine", "DNA and RNA"] },
          { cells: ["Thymine", "Pyrimidine", "DNA only"] },
          { cells: ["Uracil", "Pyrimidine", "RNA only"] },
        ],
      },
      pyqExampleId: "be20f98c-1043-4233-a61d-810aedf8d83c",
      selfCheckExample: {
        prompt: "A nucleotide is found to contain ribose and uracil. Is it from DNA or RNA, and is its base a purine or a pyrimidine?",
        steps: [
          "Ribose and uracil both belong to RNA.",
          "Uracil has a single ring, so it is a pyrimidine.",
        ],
        answer: "RNA; the base is a pyrimidine.",
      },
      practiceSet: [
        { prompt: "From which cells did Friedrich Miescher isolate nuclein?", answer: "White blood cells (from pus)" },
        { prompt: "How many purine bases are there? Name them.", answer: "Two: adenine and guanine" },
        { prompt: "Which pyrimidine is found only in DNA?", answer: "Thymine" },
        { prompt: "What is a sugar joined to a nitrogen base, with no phosphate, called?", answer: "A nucleoside" },
      ],
      traps: [
        {
          title: "Count pyrimidines across both nucleic acids",
          body: "DNA uses cytosine and thymine, RNA uses cytosine and uracil, so a student thinking of one molecule says 2. Across **nucleic acids** there are **three** pyrimidines: cytosine, thymine and uracil.",
        },
        {
          title: "White cells, not red cells",
          body: "Miescher worked on **pus**, which is full of **white blood cells**. Mature red blood cells have no nucleus, so they could not have given him nuclein.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbanu-bonds",
      name: "The bonds in a nucleic acid",
      intuition:
        "Three different joints hold DNA together. Inside each nucleotide, the base is fixed to the sugar. Along a strand, one nucleotide's sugar is tied to the next through a phosphate, making the sugar-phosphate backbone. Across the two strands, bases pair up and are held by weak hydrogen bonds, which is why the strands can be pulled apart and copied.",
      definition:
        "- **N-glycosidic bond:** joins the **nitrogen base to the sugar** within a nucleotide.\n" +
        "- **Phosphodiester bond:** links one nucleotide to the next along a strand, from the **3′ carbon** of one sugar to the **5′ carbon** of the next, through a phosphate. This makes the backbone.\n" +
        "- **Hydrogen bonds:** hold the **two strands** of DNA together through base pairs. **A pairs with T** by **two** hydrogen bonds; **G pairs with C** by **three**.\n" +
        "- **Watson and Crick** (1953) gave the double helix model of DNA. **Holley** gave the **clover leaf** model of **tRNA**.",
      table: {
        columns: ["Bond", "What it joins", "Where"],
        rows: [
          { cells: ["N-glycosidic bond", "Nitrogen base to sugar", "Inside each nucleotide"] },
          { cells: ["3′ to 5′ phosphodiester bond", "One nucleotide to the next", "Along a strand (the backbone)"] },
          { cells: ["Hydrogen bonds", "Paired bases (A with T, G with C)", "Between the two strands of DNA"] },
        ],
      },
      pyqExampleId: "98b1f487-236e-43ef-b04c-78bc0d4d1608",
      selfCheckExample: {
        prompt: "When DNA is heated, its two strands come apart but each strand stays whole. Which bonds broke, and which bonds held?",
        steps: [
          "The two strands are held together only by hydrogen bonds between paired bases, and these are weak.",
          "Each strand's backbone is made of phosphodiester bonds, which are much stronger and stay intact.",
        ],
        answer: "The hydrogen bonds broke; the phosphodiester bonds held.",
      },
      practiceSet: [
        { prompt: "Which bond joins the nitrogen base to the sugar in a nucleotide?", answer: "The N-glycosidic bond" },
        { prompt: "How many hydrogen bonds join G and C?", answer: "Three" },
        { prompt: "Who gave the clover leaf model of tRNA?", answer: "Holley" },
        { prompt: "Between which carbons of neighbouring sugars does a phosphodiester bond run?", answer: "From the 3′ carbon of one to the 5′ carbon of the next" },
      ],
      traps: [
        {
          title: "Along the strand, not across it",
          body: "Hydrogen bonds join the **two strands**. The nucleotides **of one strand** are linked by **phosphodiester bonds**. A glycosidic bond holds a base to its sugar, and a peptide bond belongs to proteins.",
        },
      ],
    },
  ],
};
