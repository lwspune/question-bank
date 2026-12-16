import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_HE_HEREDITY_NOTE: SubtopicNote = {
  subtopicName: "Heredity and Variation",
  title: "Heredity, Protein Synthesis and Mutation",
  oneLineDefinition:
    "Heredity is the transfer of characters from parents to offspring through genes; genes in DNA make proteins through RNA (transcription, translation, translocation), and a sudden change in a gene is a mutation.",
  whyItMatters:
    "21 questions, sixteen of them from board papers. The board asked how sex is decided in humans (2016, 2018, 2019, 2024), what central dogma, transcription and a triplet codon are (2019, 2020), the blank that names a mutation (2024, 2025), and to define heredity and explain hereditary changes (2025). The 2016 paper also asked DNA structure and the word heterozygous from the older book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2he-genes",
      name: "Heredity, genes and the scientists who explained them",
      intuition:
        "You look like your parents because of the genes they passed on to you. The book tells this as a story of scientists, each one finding a little more about where genes sit and what they are made of.",
      definition:
        "- **Heredity** is the transfer of biological characters from one generation to another **via genes**.\n" +
        "- Genes are carried by **chromosomes**, and the genetic material of all living organisms **except viruses** is **DNA**.\n" +
        "- The science of heredity helps in the **diagnosis, treatment and prevention of hereditary disorders**, in producing **hybrid varieties** of plants and animals, and in industrial processes that use **microbes**.\n" +
        "- **Older book (board 2016):** **homozygous** means both alleles of a gene are the same (RR or rr, a pure individual); **heterozygous** means they differ (Rr, a hybrid).\n" +
        "- **Older book (board 2016):** DNA is a **double helix** of two strands made of **nucleotides** (a sugar, a phosphate and a nitrogenous base). The bases are adenine, thymine, cytosine and guanine; A pairs with T and C pairs with G. The present book only asks you to recall this from Class 9, so give it little time.",
      table: {
        columns: ["Scientist", "What the book credits them with"],
        rows: [
          { cells: ["Gregor Johann Mendel", "Pioneer of modern genetics"] },
          { cells: ["Hugo de Vries", "Mutation theory (1901), which explained the sudden changes"] },
          { cells: ["Walter Sutton", "Saw paired chromosomes in the cells of a grasshopper (1902)"] },
          { cells: ["Avery, McCarty and McLeod", "Proved that DNA is the genetic material of all living organisms except viruses (1944)"] },
          { cells: ["Jacob and Monod", "A model of protein synthesis with DNA in bacterial cells (1961), which led to recombinant DNA technology"] },
          {
            cells: ["George Beadle and Edward Tatum", "Proof that protein synthesis occurs through the gene"],
            pyqExampleId: "1d6b637d-4baf-4b8d-9769-67f10c529428",
            noteAmber: "Textbook exercise: the blank is filled with Gene.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which scientists proved that DNA is the genetic material, in which year, and which living things are the exception?",
        steps: [
          "The book names Oswald Avery, McCarty and McLeod.",
          "They proved it in 1944.",
          "DNA is the genetic material of all living organisms except viruses.",
        ],
        answer: "Avery, McCarty and McLeod, in 1944; viruses are the exception",
      },
      practiceSet: [
        { prompt: "Define heredity.", answer: "The transfer of biological characters from one generation to another via genes" },
        { prompt: "In the cells of which animal did Walter Sutton see paired chromosomes?", answer: "The grasshopper (1902)" },
        { prompt: "Which technology grew out of Jacob and Monod's model of protein synthesis?", answer: "Recombinant DNA technology, used in genetic engineering" },
        { prompt: "Give two uses of the science of heredity.", answer: "Diagnosis, treatment and prevention of hereditary disorders; producing hybrid varieties of plants and animals" },
      ],
      pyqExampleId: "dfe2c530-78c9-47e7-b521-662e79a16cc5",
      traps: [
        {
          title: "Swapping homozygous and heterozygous",
          body: "Two different alleles (one dominant, one recessive) make an individual heterozygous, a hybrid. Two identical alleles make it homozygous, pure.",
        },
        {
          title: "Leaving out the exception",
          body: "DNA is the genetic material of all living organisms except viruses. Writing 'all organisms' loses the point the book makes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-protein",
      name: "Central dogma: transcription, translation and translocation",
      intuition:
        "DNA is like a master recipe book locked in the nucleus. A copy of one recipe (mRNA) is carried out to the kitchen (the ribosome), where helpers (tRNA) bring the ingredients (amino acids) in the right order to make the dish (a protein).",
      definition:
        "- Information for making proteins is stored in **DNA**. Proteins are made by DNA **through RNA**; this is the **central dogma**.\n" +
        "- **Transcription:** mRNA is made as per the sequence of nucleotides on DNA. **Only one of the two strands** is used, the mRNA is **complementary** to it, and RNA has **uracil** in place of the thymine of DNA.\n" +
        "- The mRNA leaves the **nucleus** for the **cytoplasm**, carrying the coded message. The code for each amino acid is **three nucleotides**, a **triplet codon**. Each mRNA has thousands of codons.\n" +
        "- **Dr Har Govind Khorana**, a scientist of Indian origin, helped discover the triplet codons for **20 amino acids** and shared the **Nobel Prize in 1968**.\n" +
        "- **Translation:** tRNA brings amino acids as per the message on mRNA. Its **anticodon** is complementary to the codon.\n" +
        "- The amino acids are joined by **peptide bonds** with the help of **rRNA**, while the ribosome moves along the mRNA **one triplet codon at a time**: this is **translocation**.\n" +
        "- Many such chains come together to form **complex proteins**, which control the functions of the body and its appearance.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Central dogma", "Proteins are made by DNA through RNA"],
            pyqExampleId: "c62a7435-a6ec-41f7-8c06-be99ee8612dd",
            noteAmber: "Board 2019 asked: what do you mean by central dogma?",
          },
          {
            cells: ["Transcription", "mRNA is made on one strand of DNA, complementary to it, with uracil in place of thymine"],
            pyqExampleId: "9717f973-cdd1-4812-a925-b8979596455f",
            noteAmber: "Board 2019 asked: what is transcription?",
          },
          {
            cells: ["Triplet codon", "Three nucleotides on mRNA that code for one amino acid"],
            pyqExampleId: "e148847c-03b7-4540-bf75-0db8bbd684aa",
            noteAmber: "Board 2019 asked: what is meant by triplet codon?",
          },
          { cells: ["Translation", "tRNA, whose anticodon matches the codon, brings the amino acids"] },
          { cells: ["Translocation", "The ribosome moves along the mRNA by one triplet codon at a time while rRNA helps join the amino acids"] },
          {
            cells: ["Complex proteins", "Many chains come together; they control body functions and appearance"],
            pyqExampleId: "a0566eb2-dfc5-43c8-8774-fd4dc2cebdf4",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What is the role of tRNA in making a protein?",
        steps: [
          "The mRNA brings the coded message from DNA as triplet codons.",
          "tRNA carries an anticodon that is complementary to a codon.",
          "So tRNA brings the right amino acid for each codon. This step is translation.",
        ],
        answer: "tRNA reads the codons with its anticodon and brings the matching amino acids (translation)",
      },
      practiceSet: [
        { prompt: "Which base does RNA have in place of the thymine of DNA?", answer: "Uracil" },
        { prompt: "How many nucleotides make one codon?", answer: "Three" },
        { prompt: "Which RNA helps join amino acids by peptide bonds?", answer: "rRNA" },
        { prompt: "What is the movement of the ribosome along the mRNA, one codon at a time, called?", answer: "Translocation" },
      ],
      pyqExampleId: "d798fd26-8346-42cc-b881-e1dcd1ba4e48",
      traps: [
        {
          title: "Transcription and translation swapped",
          body: "Transcription makes mRNA from DNA. Translation is tRNA bringing amino acids as per the mRNA. Translocation is the ribosome moving along the mRNA.",
        },
        {
          title: "Thymine in mRNA",
          body: "RNA has uracil, not thymine. An mRNA made on a DNA strand carries U wherever a T would have been.",
        },
        {
          title: "Using both strands",
          body: "Only one of the two DNA strands is used to make mRNA, and the mRNA is complementary to that strand, not a copy of it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-mutation",
      name: "Mutation: a sudden change in a gene",
      intuition:
        "Most of the time a gene is copied faithfully, which is why you share features with your parents. Once in a while one letter of the gene slips out of place. That slip is a mutation, and it can be tiny or it can cause a disorder.",
      definition:
        "- Living organisms produce new individuals like themselves **because of genes**. Some genes pass to the next generation **without any change**, so some characters of the parents appear in the offspring.\n" +
        "- Sometimes **sudden changes** occur in genes. When **any nucleotide of a gene changes its position**, it causes a minor change: a **mutation**.\n" +
        "- Some mutations are **minor**, some **considerable**. A mutation may cause genetic disorders such as **sickle cell anaemia**.\n" +
        "- The reasons behind sudden changes were understood in **1901** through the **mutational theory of Hugo de Vries**.\n" +
        "- Hereditary changes feed evolution: **genetic variation** is responsible for the formation of **new species** from earlier ones.\n" +
        "- For \"Define heredity. Explain the mechanism of hereditary changes\" (board 2025, 3 marks): write the definition, then genes passed on unchanged, then sudden changes, the nucleotide that changes its position, the word mutation, and sickle cell anaemia as the example.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Why offspring resemble parents", "Some genes pass to the next generation without any change"] },
          {
            cells: ["Mutation", "Any nucleotide of a gene changes its position and causes a minor change"],
            pyqExampleId: "4bbe9edd-2fc0-4d8d-9f26-e0aaa9dbdec4",
            noteAmber: "Board 2025 asked the same blank again: the answer is mutation.",
          },
          { cells: ["Size of the change", "Some mutations are minor, some considerable"] },
          { cells: ["Effect", "May cause genetic disorders such as sickle cell anaemia"] },
          {
            cells: ["Who explained it", "Hugo de Vries, through the mutation theory (1901)"],
            pyqExampleId: "d60d172d-8ac8-4e85-adbb-a72a1b84a8be",
          },
          {
            cells: ["Link to evolution", "Genetic variation is responsible for forming new species from earlier ones"],
            pyqExampleId: "e6906096-701d-4dbe-b8a2-81b77ee1a165",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do children resemble their parents, yet sometimes show a character that neither parent has?",
        steps: [
          "Genes pass from parents to children, many without any change, so children resemble their parents.",
          "Sometimes a nucleotide of a gene changes its position: a mutation.",
          "The changed gene gives a changed character that neither parent showed.",
        ],
        answer: "Unchanged genes give resemblance; a mutation in a gene gives a new character",
      },
      practiceSet: [
        { prompt: "Name a genetic disorder that a mutation may cause.", answer: "Sickle cell anaemia" },
        { prompt: "In which year was the mutation theory put forward to explain sudden changes?", answer: "1901" },
        { prompt: "Are all mutations large changes?", answer: "No: some are minor and some are considerable" },
      ],
      pyqExampleId: "9a3658c8-5aad-4f3d-b744-d5701c20a587",
      traps: [
        {
          title: "Picking translocation for a change in a gene",
          body: "Translocation is the ribosome moving along mRNA. A change in the position of a nucleotide of a gene is a mutation (board 2024 and 2025 offered both).",
        },
        {
          title: "Defining heredity and stopping",
          body: "The 2025 question had two parts. The mechanism of hereditary changes needs the mutation story too, or a mark is lost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2he-sex",
      name: "Chromosomes in the zygote and sex determination",
      intuition:
        "Every oocyte brings an X. A sperm brings either an X or a Y. So the sperm, which comes from the father, tips the balance between a girl and a boy.",
      definition:
        "- The present book teaches this in the chapter Life Processes in Living Organisms Part 2; the board asked it here in 2016, 2018, 2019 and 2024.\n" +
        "- Human germ cells are **diploid (2n)**: **22 pairs of autosomes and 1 pair of sex chromosomes**, that is **23 pairs** (**44 + XX** in a woman, **44 + XY** in a man).\n" +
        "- Gametes are made by **meiosis**, so they are **haploid (n)**: 22 + X or 22 + Y.\n" +
        "- A man makes **two kinds of sperm**, (22 + X) and (22 + Y). A woman makes **only one kind of oocyte**, (22 + X).\n" +
        "- At fertilisation two haploid gametes join, so the **zygote is diploid**: it has **two sets** of chromosomes, one from each parent. Both parents give an **equal amount of genetic material**.\n" +
        "- **X sperm + oocyte gives 44 + XX, a girl. Y sperm + oocyte gives 44 + XY, a boy.** So the man decides the sex of the child, and blaming the mother for a girl is wrong.",
      formula: {
        label: "Sex of the child",
        latex: "(22 + X)_{\\text{sperm}} + (22 + X)_{\\text{oocyte}} \\rightarrow 44 + XX\\ (\\text{girl});\\quad (22 + Y)_{\\text{sperm}} + (22 + X)_{\\text{oocyte}} \\rightarrow 44 + XY\\ (\\text{boy})",
        symbols: [
          { symbol: "\\(X, Y\\)", meaning: "the sex chromosomes" },
          { symbol: "\\(44\\)", meaning: "autosomes in a body cell (22 pairs)" },
        ],
      },
      authoredExample: {
        prompt: "A Y-bearing sperm fertilises an oocyte. Write the chromosomes of each gamete and of the zygote, and give the sex of the child.",
        steps: [
          "The sperm carries 22 autosomes and a Y: 22 + Y.",
          "Every oocyte carries 22 autosomes and an X: 22 + X.",
          "The zygote gets both sets: 22 + 22 = 44 autosomes, and X with Y.",
          "So the zygote is 44 + XY.",
        ],
        answer: "Zygote 44 + XY: the child is a boy",
      },
      selfCheckExample: {
        prompt: "How many chromosomes does a human sperm carry, and why only that many?",
        steps: [
          "Sperms are made by meiosis, so they are haploid.",
          "A sperm carries one of each pair: 22 autosomes and one sex chromosome.",
          "22 + 1 = 23.",
        ],
        answer: "23 (22 + X or 22 + Y), because it is made by meiosis",
      },
      practiceSet: [
        { prompt: "Write the chromosomes of a body cell of a woman.", answer: "44 + XX" },
        { prompt: "How many kinds of oocyte does a woman produce?", answer: "One kind, 22 + X" },
        { prompt: "Is it right to blame a mother for the birth of a girl? Give a reason.", answer: "No: every oocyte carries X; whether the child gets X or Y depends on the father's sperm" },
      ],
      pyqExampleId: "418bd8ff-536e-4611-ba32-769f0b8481c3",
      traps: [
        {
          title: "One set in the zygote",
          body: "Each gamete has one set; the zygote gets one from each parent, so it has two sets. That true or false item was asked in 2018.",
        },
        {
          title: "Counting pairs as chromosomes",
          body: "A body cell has 23 pairs (44 + XX or 44 + XY). A gamete has 23 single chromosomes. Do not write 23 chromosomes for a body cell.",
        },
        {
          title: "No diagram where one is asked",
          body: "When the question says draw (board 2019), show father 44 + XY and mother 44 + XX, their gametes, and the two zygotes labelled girl and boy. The labelled diagram carries the marks.",
        },
      ],
    },
  ],
};
