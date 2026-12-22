import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GE_HEREDITY_NOTE: SubtopicNote = {
  subtopicName: "Heredity and DNA",
  title: "Heredity and DNA",
  oneLineDefinition:
    "Genes and their alleles, how DNA's message reaches the ribosome through mRNA, Mendel's three laws, and the monohybrid cross worked on a Punnett square.",
  whyItMatters:
    "Five questions in the bank, from five different shifts, all rated easy: one on alleles, one on the RNA that carries DNA's message, one on Mendel's laws and two on the monohybrid cross and the Punnett square. Each asks one word or one ratio, and the wrong options are the terms that sit next to it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgehe-alleles",
      name: "Genes, alleles, genotype and phenotype",
      intuition:
        "A gene is an instruction for one trait, such as the height of a pea plant. The instruction can come in more than one version: one version makes the plant tall, another makes it dwarf. Each plant carries two copies, one from each parent, and the pair it carries decides what you see.",
      definition:
        "- A **chromosome** is a thread of DNA and protein in the nucleus. It carries many genes. A human body cell has **46** chromosomes, in **23 pairs**.\n" +
        "- A **gene** is a stretch of DNA that controls one trait. It sits at a fixed place on its chromosome, called its **locus**.\n" +
        "- **Alleles** are the different forms of one gene, found at the same locus on the two chromosomes of a pair. For pea height, **T** (tall) and **t** (dwarf) are two alleles.\n" +
        "- A **dominant** allele shows its effect even when only one copy is present. A **recessive** allele shows only when both copies are recessive.\n" +
        "- **Homozygous**: the two alleles are the same (TT or tt). **Heterozygous**: they differ (Tt). A heterozygous plant is also called a **hybrid**.\n" +
        "- The **genotype** is the pair of alleles an organism carries. The **phenotype** is the trait you can see or measure.",
      table: {
        columns: ["Term", "Meaning", "Pea height example"],
        rows: [
          { cells: ["Gene", "A stretch of DNA that controls one trait", "The gene for plant height"] },
          { cells: ["Allele", "One form of a gene", "T for tall, t for dwarf"], pyqExampleId: "b6f5c2d1-71c8-4980-a128-044e9ba35fef" },
          { cells: ["Dominant allele", "Shows even in a single copy", "T"] },
          { cells: ["Recessive allele", "Shows only in two copies", "t"] },
          { cells: ["Homozygous", "Two identical alleles", "TT or tt"] },
          { cells: ["Heterozygous", "Two different alleles", "Tt"] },
          { cells: ["Genotype", "The alleles carried", "TT, Tt or tt"] },
          { cells: ["Phenotype", "The trait that shows", "Tall or dwarf"] },
        ],
      },
      pyqExampleId: "b6f5c2d1-71c8-4980-a128-044e9ba35fef",
      selfCheckExample: {
        prompt:
          "A pea plant carries the alleles Rr for seed shape, where R (round) is dominant over r (wrinkled). Give its genotype and its phenotype, and say whether it is homozygous or heterozygous.",
        steps: [
          "The genotype is the pair of alleles it carries: Rr.",
          "R is dominant, so one copy is enough to make the seeds round.",
          "Its two alleles differ, so it is heterozygous.",
        ],
        answer: "Genotype Rr, phenotype round seeds, heterozygous.",
      },
      practiceSet: [
        { prompt: "A pea plant has the alleles tt for height. Is it homozygous or heterozygous?", answer: "Homozygous" },
        { prompt: "What is the fixed place of a gene on its chromosome called?", answer: "Its locus" },
        { prompt: "Which kind of allele shows its effect even when only one copy is present?", answer: "A dominant allele" },
        { prompt: "What is the visible trait of an organism, such as its flower colour, called?", answer: "Its phenotype" },
        { prompt: "How many chromosomes does a normal human body cell carry?", answer: "46, in 23 pairs" },
      ],
      traps: [
        {
          title: "Genotype is the alleles, phenotype is the look",
          body: "Tt is a **genotype**. \"Tall\" is the **phenotype**. Two plants with TT and Tt have different genotypes but the same phenotype.",
        },
        {
          title: "An allele is not a chromosome",
          body: "A **chromosome** carries hundreds of genes. An **allele** is one version of a single gene on it. Different forms of one gene are alleles, never chromosomes.",
        },
        {
          title: "Recessive does not mean rare",
          body: "A **recessive** allele is one that is hidden when a dominant allele is present. It says nothing about how common the allele is in a population.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgehe-dna",
      name: "From DNA to protein: the kinds of RNA",
      intuition:
        "DNA stays locked in the nucleus, but proteins are made outside it, at the ribosomes. So the cell copies the part it needs into a messenger molecule, mRNA, and sends that out. Other kinds of RNA then help read the message and build the protein.",
      definition:
        "- **DNA** (deoxyribonucleic acid) is a **double helix**, a model given by **Watson and Crick** in 1953. Its four bases are adenine (A), thymine (T), guanine (G) and cytosine (C); **A pairs with T** and **G pairs with C**.\n" +
        "- **RNA** is usually single-stranded, has the sugar **ribose** in place of deoxyribose, and has **uracil (U)** in place of thymine.\n" +
        "- The **central dogma**: DNA is copied into DNA (**replication**), DNA's message is copied into mRNA (**transcription**, in the nucleus), and mRNA is read to make a protein (**translation**, at the ribosome).\n" +
        "- The message is read three bases at a time. Each set of three bases on mRNA is a **codon**, and it stands for one amino acid.",
      table: {
        columns: ["Molecule", "Its job", "Where it works"],
        rows: [
          { cells: ["mRNA (messenger)", "Carries a copy of a gene's message out of the nucleus", "From the nucleus to the ribosome"], pyqExampleId: "fe161927-7b4e-4656-a251-647fefceca4c" },
          { cells: ["tRNA (transfer)", "Brings each amino acid and matches it to a codon", "Cytoplasm, at the ribosome"] },
          { cells: ["rRNA (ribosomal)", "Builds the ribosome together with proteins", "The ribosome"] },
          { cells: ["miRNA (micro)", "A short RNA that turns genes down by blocking their mRNA", "Cytoplasm"] },
          { cells: ["DNA", "Stores the genetic instructions", "The nucleus, mainly"] },
        ],
      },
      pyqExampleId: "fe161927-7b4e-4656-a251-647fefceca4c",
      selfCheckExample: {
        prompt:
          "During protein making, which RNA picks up an amino acid and lines it up against the matching codon on the messenger?",
        steps: [
          "mRNA is the message itself, so it is not the carrier of amino acids.",
          "rRNA is part of the ribosome's body.",
          "The RNA that transfers amino acids to the ribosome is transfer RNA.",
        ],
        answer: "tRNA (transfer RNA).",
      },
      practiceSet: [
        { prompt: "What is the copying of a gene's DNA message into mRNA called?", answer: "Transcription" },
        { prompt: "What is the making of a protein from mRNA at the ribosome called?", answer: "Translation" },
        { prompt: "Which base does RNA have in place of thymine?", answer: "Uracil" },
        { prompt: "In DNA, which base pairs with guanine?", answer: "Cytosine" },
        { prompt: "Which two scientists proposed the double-helix model of DNA?", answer: "Watson and Crick" },
      ],
      traps: [
        {
          title: "tRNA carries amino acids, not the message",
          body: "The word \"transfer\" tempts students to pick tRNA as the messenger. The copy of the gene that leaves the nucleus is **mRNA**; tRNA only brings the amino acids.",
        },
        {
          title: "Transcription comes before translation",
          body: "**Transcription** writes DNA's message into RNA. **Translation** turns that RNA into a protein. The two names are easy to swap, so tie \"translation\" to the protein.",
        },
        {
          title: "RNA has uracil, DNA has thymine",
          body: "Uracil is found in **RNA**, thymine in **DNA**. An option that puts uracil in DNA, or calls RNA a double helix, is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgehe-laws",
      name: "Mendel's laws of inheritance",
      intuition:
        "Mendel crossed garden peas for years and counted the offspring. From the counts he worked out three rules: one form of a trait can hide the other, the two copies a parent has split up when it makes sex cells, and different traits are handed on separately.",
      definition:
        "- **Gregor Mendel** worked on the **garden pea** (Pisum sativum), studying seven pairs of contrasting traits, and published his results in 1866. He is called the **father of genetics**. He called the units of heredity \"factors\"; they are now called genes.\n" +
        "- **Law of Dominance**: in a hybrid, one of the two contrasting forms (the dominant one) shows and the other (the recessive one) stays hidden.\n" +
        "- **Law of Segregation**: the two alleles of a gene separate when gametes form, so each gamete gets only one of them. It is also called the **law of purity of gametes**.\n" +
        "- **Law of Independent Assortment**: the alleles of different genes go into the gametes independently of each other. It shows in a cross of two traits at once (a dihybrid cross).\n" +
        "- Exceptions came later: in **incomplete dominance** (the four o'clock plant, red crossed with white gives pink) neither allele hides the other, and genes close together on one chromosome (**linked genes**) do not assort independently.",
      table: {
        columns: ["Law", "What it says", "Where it shows"],
        rows: [
          { cells: ["Dominance", "In a hybrid, one allele hides the other", "Tall crossed with dwarf gives an all-tall F₁"] },
          { cells: ["Segregation", "The two alleles of a gene part when gametes form, one into each gamete", "Dwarf plants come back in the F₂"], pyqExampleId: "3f383274-cf71-469f-94a0-2d26b47bc809" },
          { cells: ["Independent Assortment", "Alleles of different genes enter gametes independently", "The 9 : 3 : 3 : 1 ratio of a dihybrid F₂"] },
        ],
      },
      pyqExampleId: "3f383274-cf71-469f-94a0-2d26b47bc809",
      selfCheckExample: {
        prompt:
          "A pea plant with the alleles Yy for seed colour makes pollen. What fraction of its pollen grains carry y, and which of Mendel's laws says so?",
        steps: [
          "The plant has two alleles, Y and y.",
          "When gametes form, the two alleles separate and each pollen grain gets one.",
          "So half the grains carry Y and half carry y. That is the Law of Segregation.",
        ],
        answer: "Half of them; the Law of Segregation.",
      },
      practiceSet: [
        { prompt: "Which law of Mendel says that in a hybrid only one of two contrasting forms shows?", answer: "The Law of Dominance" },
        { prompt: "On which plant did Mendel do his experiments?", answer: "The garden pea (Pisum sativum)" },
        { prompt: "Which law of Mendel explains the 9 : 3 : 3 : 1 ratio of a dihybrid cross?", answer: "The Law of Independent Assortment" },
        { prompt: "By what other name is Mendel's Law of Segregation known?", answer: "The law of purity of gametes" },
        { prompt: "Who is called the father of genetics?", answer: "Gregor Mendel" },
      ],
      traps: [
        {
          title: "One gene segregates, two genes assort",
          body: "**Segregation** is about the two alleles of ONE gene parting into gametes. **Independent assortment** is about DIFFERENT genes sorting without regard to each other.",
        },
        {
          title: "There is no Law of Variation",
          body: "Mendel's laws are Dominance, Segregation and Independent Assortment. An option called the \"Law of Variation\" is a made-up decoy.",
        },
        {
          title: "Dominance is not universal",
          body: "In **incomplete dominance** a hybrid looks halfway between its parents, such as a pink four o'clock flower from red and white parents. Segregation still holds there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbgehe-cross",
      name: "The monohybrid cross and the Punnett square",
      intuition:
        "A cross is a game of chance with two coins. Each parent hands one allele to each child, either copy equally often. A Punnett square simply lists every way the two choices can meet, so you can count how often each kind of child turns up.",
      definition:
        "The **Punnett square**, named after **Reginald Punnett**, is a grid that predicts the offspring of a cross. To use it:\n" +
        "1. Write each parent's genotype.\n" +
        "2. List each parent's gametes: one allele each.\n" +
        "3. Put one parent's gametes across the top and the other's down the side.\n" +
        "4. Fill each box with one allele from its column and one from its row.\n" +
        "5. Count the genotypes first, then turn them into phenotypes.\n\n" +
        "- A **monohybrid cross** follows one trait. Pure tall (TT) crossed with pure dwarf (tt) gives an **F₁** that is all Tt and all tall. Selfing the F₁ (Tt × Tt) gives the **F₂**.\n" +
        "- A **test cross** crosses a plant showing the dominant trait with the homozygous recessive (tt), to find out whether it is TT or Tt.\n" +
        "- **Speed move:** learn the four outcomes by heart and skip the grid. Tt × Tt gives 3 : 1; Tt × tt gives 1 : 1; TT × anything gives all dominant; tt × tt gives all recessive.\n" +
        "- The ratios hold only with complete dominance. With incomplete dominance the F₂ phenotypes are 1 : 2 : 1, and when one homozygous type dies before birth the survivors come out 2 : 1.",
      formula: {
        label: "Mendel's ratios",
        latex:
          "\\text{F}_2 \\text{ phenotypes } = 3 : 1 \\qquad \\text{F}_2 \\text{ genotypes } TT : Tt : tt = 1 : 2 : 1 \\qquad Tt \\times tt \\Rightarrow 1 : 1 \\qquad \\text{dihybrid F}_2 = 9 : 3 : 3 : 1",
        symbols: [
          { symbol: "\\(T\\)", meaning: "The dominant allele (tall)" },
          { symbol: "\\(t\\)", meaning: "The recessive allele (dwarf)" },
          { symbol: "\\(\\text{F}_1, \\text{F}_2\\)", meaning: "The first and second generations after the parents" },
        ],
      },
      authoredExample: {
        prompt:
          "In pea, round seeds (R) are dominant over wrinkled seeds (r). Two plants, both Rr, are crossed and give 400 seeds. About how many seeds are wrinkled, and about how many of the round seeds are Rr?",
        steps: [
          "Each parent makes two kinds of gamete, R and r, in equal numbers.",
          "The square gives four boxes: RR, Rr, rR and rr. So RR : Rr : rr = 1 : 2 : 1.",
          "Only rr is wrinkled: \\(\\frac{1}{4} \\times 400 = 100\\) seeds.",
          "The other \\(400-100 = 300\\) are round. Of the three round boxes, two are Rr, so \\(\\frac{2}{3} \\times 300 = 200\\).",
        ],
        answer: "About 100 wrinkled seeds; about 200 of the round seeds are Rr.",
      },
      pyqExampleId: "30215715-b0d2-4cd8-9dfc-8e0f02eea64d",
      selfCheckExample: {
        prompt:
          "A tall pea plant of unknown genotype is crossed with a dwarf plant (tt). About half the offspring are tall and half are dwarf. What was the tall parent's genotype?",
        steps: [
          "The dwarf parent can give only t.",
          "Dwarf offspring (tt) need a t from the tall parent too, so the tall parent carries t.",
          "A tall plant carrying t is Tt. Check: Tt × tt gives 1 : 1, as seen.",
        ],
        answer: "Tt (heterozygous).",
      },
      practiceSet: [
        { prompt: "Pea plants Yy and yy are crossed, with yellow (Y) dominant over green (y). What ratio of yellow to green seeds is expected?", answer: "1 : 1" },
        { prompt: "A pure tall pea plant (TT) is crossed with a dwarf one (tt). What fraction of the F₁ is tall?", answer: "All of it" },
        { prompt: "In a cross of two Tt pea plants, what fraction of the offspring is tt?", answer: "One quarter" },
        { prompt: "What is the genotypic ratio of the F₂ in a monohybrid cross?", answer: "1 : 2 : 1 (TT : Tt : tt)" },
        { prompt: "A cross of two heterozygous pea plants gives 800 offspring, with complete dominance. About how many show the dominant trait?", answer: "About 600" },
        { prompt: "What is a cross with the homozygous recessive parent, made to find an unknown genotype, called?", answer: "A test cross" },
      ],
      traps: [
        {
          title: "3 : 1 is the look, 1 : 2 : 1 is the alleles",
          body: "In the F₂ of a monohybrid cross the **phenotypes** come out 3 : 1 and the **genotypes** 1 : 2 : 1. Read whether the question says phenotypic or genotypic before choosing.",
        },
        {
          title: "1 : 1 belongs to the test cross",
          body: "A 1 : 1 ratio comes from Tt × tt, the **test cross**. Selfing a hybrid (Tt × Tt) never gives 1 : 1 with complete dominance.",
        },
        {
          title: "A Punnett square predicts a cross",
          body: "The square forecasts the expected offspring of two parents and their ratios. It does not find where a gene sits on a chromosome, and it does not study how DNA copies itself.",
        },
      ],
    },
  ],
};
