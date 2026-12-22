import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GE_HEREDITY_NOTE: SubtopicNote = {
  subtopicName: "Heredity and DNA",
  title: "Heredity and DNA",
  oneLineDefinition:
    "What DNA and RNA are built from and what a gene is, how Mendel's dominant and recessive traits pass from parents to offspring, and how a pink flower or blood group AB breaks the simple dominant rule.",
  whyItMatters:
    "Six questions in the bank, one from each of six of the 32 shifts: three on DNA and genes, two on Mendel's dominant and recessive traits, and one on incomplete dominance. All six are EASY, so each is a word to match exactly to its meaning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugehe-dna",
      name: "DNA, genes and nucleotides",
      visualizationSlug: "gen-dna-base-pairing",
      intuition:
        "Every living thing keeps the instructions for building its body in a long molecule called DNA. The molecule is a chain of small repeating pieces. A stretch of that chain which carries one instruction is a gene, and many genes are packed together on each chromosome.",
      definition:
        "The building block:\n" +
        "- DNA and RNA are **nucleic acids**. Each is a long chain (a polymer) of **nucleotides**.\n" +
        "- A **nucleotide** has three parts: a **nitrogenous base**, a **sugar** and a **phosphate**. A base with only the sugar, and no phosphate, is a **nucleoside**.\n\n" +
        "Other polymers and their building blocks:\n" +
        "- **Proteins** are chains of **amino acids**.\n" +
        "- **Polysaccharides** such as starch are chains of **monosaccharides** such as glucose.\n" +
        "- **Fats** are built from **fatty acids** and glycerol.\n\n" +
        "DNA against RNA:\n" +
        "- **DNA** has the sugar **deoxyribose** and the bases adenine, guanine, cytosine and **thymine**. It is a **double helix** (Watson and Crick, 1953), where adenine pairs with thymine and guanine with cytosine.\n" +
        "- **RNA** has the sugar **ribose** and **uracil** in place of thymine. It is usually a single strand.\n" +
        "- DNA is the **genetic material of most living things**. RNA is the genetic material only of some viruses, such as tobacco mosaic virus and HIV.\n\n" +
        "Genes and chromosomes:\n" +
        "- A **gene** is a **section of DNA** that carries the code for a protein. It is the **unit of heredity**.\n" +
        "- A **chromosome** is a long thread of DNA wound on proteins, and it carries many genes. A normal human body cell has **46 chromosomes** (23 pairs).\n" +
        "- The two forms of one gene, such as T for tall and t for dwarf, are its **alleles**.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["Nucleotide", "Base, sugar and phosphate: the unit of DNA and RNA"], pyqExampleId: "208f2351-1c45-43dc-9a02-e0bf9dfb15dc" },
          { cells: ["DNA", "Double helix that stores genetic information in most living things"], pyqExampleId: "dcd569b3-1a78-4c8e-9909-f6ac25310dce" },
          { cells: ["RNA", "Usually one strand, with ribose and uracil; genetic material of some viruses"] },
          { cells: ["Gene", "A section of DNA that codes for a protein"], pyqExampleId: "2c295394-9fe0-41b6-ac20-2f6cdc8d5a48" },
          { cells: ["Chromosome", "A DNA thread on proteins that carries many genes"] },
          { cells: ["Allele", "One of the forms of the same gene, such as T or t"] },
        ],
      },
      pyqExampleId: "2c295394-9fe0-41b6-ac20-2f6cdc8d5a48",
      selfCheckExample: {
        prompt:
          "A sample of a nucleic acid contains the sugar ribose and the base uracil. Is it DNA or RNA, and which base would DNA carry in place of uracil?",
        steps: [
          "Ribose is the sugar of RNA; DNA carries deoxyribose.",
          "Uracil is found only in RNA. In DNA its place is taken by thymine.",
        ],
        answer: "It is RNA; DNA carries thymine in place of uracil.",
      },
      practiceSet: [
        { prompt: "Which sugar is found in DNA?", answer: "Deoxyribose" },
        { prompt: "In the DNA double helix, adenine pairs with which base?", answer: "Thymine" },
        { prompt: "Proteins are long chains of which building blocks?", answer: "Amino acids" },
        { prompt: "How many chromosomes does a normal human body cell have?", answer: "46, in 23 pairs" },
      ],
      tricks: [
        {
          title: "Match the chain to its link",
          body: "When a question asks what a polymer is made of, pair it at once: nucleic acids with nucleotides, proteins with amino acids, starch with monosaccharides, fats with fatty acids. RRB puts the other three links in the options, so strike them out by this list.",
        },
      ],
      traps: [
        {
          title: "A gene is not a chromosome",
          body: "A **gene** is only a **section** of DNA. A **chromosome** is the whole thread that carries many genes, so an option that calls a gene a type of chromosome is wrong.",
        },
        {
          title: "RNA stores genes only in some viruses",
          body: "**DNA** is the genetic material of most living things. **RNA** does that job only in some viruses, so it is not the answer to a question about most organisms.",
        },
        {
          title: "Uracil and thymine are not shared",
          body: "**Thymine** is found only in DNA and **uracil** only in RNA. Adenine, guanine and cytosine are in both.",
        },
        {
          title: "A nucleoside has no phosphate",
          body: "A **nucleotide** is base, sugar and phosphate. Drop the phosphate and it is a **nucleoside**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrugehe-mendel",
      name: "Mendel's dominant and recessive traits",
      intuition:
        "Gregor Mendel crossed garden pea plants and counted their offspring. Each plant carries two copies of a gene, one from each parent. When the two copies differ, one of them shows and the other stays hidden. The one that shows is dominant; the hidden one is recessive, and it shows only when both copies are recessive.",
      definition:
        "The words:\n" +
        "- A **dominant** allele is written with a capital letter (T, tall). It shows even when only one copy is present.\n" +
        "- A **recessive** allele is written with a small letter (t, dwarf). It shows only in a plant that has **two** copies (tt).\n" +
        "- The **genotype** is the pair of letters (TT, Tt, tt). The **phenotype** is what you see (tall or dwarf).\n" +
        "- **Homozygous** means two same copies (TT or tt). **Heterozygous** means two different copies (Tt). Tt and tT are the same genotype.\n\n" +
        "Mendel's monohybrid cross, step by step:\n" +
        "1. Cross a pure tall plant (TT) with a pure dwarf plant (tt).\n" +
        "2. Every F1 plant is Tt, so every F1 plant is tall. Tallness is dominant, dwarfness recessive.\n" +
        "3. Let the F1 plants self-pollinate (Tt with Tt).\n" +
        "4. The F2 has 1 TT : 2 Tt : 1 tt, so 3 tall : 1 dwarf. The dwarf trait comes back in one plant in four.\n\n" +
        "Mendel's three laws: the **law of dominance**, the **law of segregation** (the two copies separate when gametes form, one copy to each gamete) and the **law of independent assortment** (two different traits are passed on separately, which gives the 9 : 3 : 3 : 1 ratio in a cross of two traits).\n\n" +
        "Crossing a plant with the pure recessive (tt) is a **test cross**: it shows whether a tall plant is TT or Tt.",
      formula: {
        label: "Monohybrid cross, F2 generation",
        latex:
          "\\text{Tt} \\times \\text{Tt} \\rightarrow 1\\,\\text{TT} : 2\\,\\text{Tt} : 1\\,\\text{tt} \\qquad \\text{tall} : \\text{dwarf} = 3 : 1",
        symbols: [
          { symbol: "T", meaning: "the dominant allele, tall" },
          { symbol: "t", meaning: "the recessive allele, dwarf" },
        ],
      },
      authoredExample: {
        prompt:
          "A tall pea plant of genotype Tt is crossed with a dwarf plant of genotype tt. What share of the offspring are tall, and what genotype do they have?",
        steps: [
          "The Tt parent passes on T or t, each in half its gametes. The tt parent can pass on only t.",
          "So the offspring are Tt and tt in equal numbers.",
          "Tt has one dominant T, so it is tall. tt has no T, so it is dwarf.",
        ],
        answer: "Half the offspring are tall, and all of those are Tt; the other half are dwarf (tt). The ratio is 1 : 1.",
      },
      pyqExampleId: "c3e22709-f815-49be-807d-095fd82ed150",
      selfCheckExample: {
        prompt:
          "In pea plants, yellow seed colour (Y) is dominant over green (y). Two plants, both Yy, are crossed and give 400 seeds. About how many of the seeds are green?",
        steps: [
          "A cross of Yy with Yy gives 1 YY : 2 Yy : 1 yy.",
          "Only yy, one part in four, has no Y, so only yy seeds are green.",
          "One quarter of 400 is 100.",
        ],
        answer: "About 100 seeds are green.",
      },
      practiceSet: [
        { prompt: "Of the genotypes RR, Rr and rr, which one is heterozygous?", answer: "Rr" },
        { prompt: "Round seed shape (R) is dominant over wrinkled (r) in peas. What seed shape does a plant of genotype Rr have?", answer: "Round" },
        { prompt: "What is the ratio of tall to dwarf plants in the F2 generation of Mendel's monohybrid cross?", answer: "3 : 1" },
        { prompt: "What is the genotype ratio in the F2 generation of a monohybrid cross between TT and tt plants?", answer: "1 TT : 2 Tt : 1 tt" },
      ],
      tricks: [
        {
          title: "One capital letter is enough",
          body: "To read a phenotype from a genotype, look for a capital letter. Any pair with at least one capital shows the dominant trait. Only the pair of two small letters shows the recessive trait, so a question about the recessive look always has the double small letter as its answer.",
        },
      ],
      traps: [
        {
          title: "Tt and tT are the same plant",
          body: "The order of the letters means nothing. **Tt** and **tT** are both heterozygous, and both show the dominant trait.",
        },
        {
          title: "Dominant does not mean more common",
          body: "A **dominant** trait is the one that shows when the two copies differ. It need not be the trait most plants in a field have.",
        },
        {
          title: "Recessive, not hidden or acquired",
          body: "The trait that disappears in F1 and returns in F2 is called **recessive**. An **acquired** trait is one gained in a lifetime, such as a scar, and it is not passed on through genes.",
        },
        {
          title: "Genotype is the letters, phenotype is the look",
          body: "**Genotype** names the pair of alleles (Tt). **Phenotype** names what you see (tall). A question that asks for the phenotype wants a description, not letters.",
        },
        {
          title: "Mendel used the garden pea",
          body: "Mendel's experiments were on the **garden pea**. The fruit fly was T. H. Morgan's organism, used later for work on chromosomes and sex-linked traits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugehe-blending",
      name: "Incomplete dominance and co-dominance",
      intuition:
        "Mendel's pea traits had one copy that fully hid the other. Some genes do not behave that way. Sometimes neither copy wins and the offspring look halfway between the parents. Sometimes both copies show in full, side by side. The look of the F1 offspring tells you which case you have.",
      definition:
        "Read the F1 offspring of two pure parents:\n" +
        "1. The F1 looks exactly like one parent: **complete dominance** (tall pea crossed with dwarf pea gives all tall).\n" +
        "2. The F1 is a blend between the parents: **incomplete dominance**. Red snapdragon (or four o'clock plant) crossed with white gives **pink**. In the F2 the colours come back as 1 red : 2 pink : 1 white, so the look ratio equals the genotype ratio.\n" +
        "3. The F1 shows both parents' traits in full at once: **co-dominance**. A person with alleles IA and IB has blood group **AB**, because both A and B show.\n\n" +
        "**Sex-linked inheritance** is a different idea: the gene sits on the **X chromosome**, so the trait is passed on with sex. Haemophilia and red-green colour blindness are the standard examples, and they are far more common in men.",
      table: {
        columns: ["Type", "What it means", "Example"],
        rows: [
          { cells: ["Complete dominance", "F1 looks like one parent", "Tall pea crossed with dwarf gives all tall"] },
          { cells: ["Incomplete dominance", "F1 is a blend between the parents", "Red snapdragon crossed with white gives pink"], pyqExampleId: "d9fb2cf2-438e-4bcc-a7c5-f946ed079286" },
          { cells: ["Co-dominance", "F1 shows both traits in full", "Blood group AB from alleles IA and IB"] },
          { cells: ["Sex-linked inheritance", "The gene is on the X chromosome", "Haemophilia, red-green colour blindness"] },
        ],
      },
      pyqExampleId: "d9fb2cf2-438e-4bcc-a7c5-f946ed079286",
      selfCheckExample: {
        prompt:
          "In the four o'clock plant, red (RR) crossed with white (rr) gives pink (Rr) flowers. Two pink plants are now crossed. What is the ratio of red to pink to white offspring?",
        steps: [
          "Rr crossed with Rr gives 1 RR : 2 Rr : 1 rr.",
          "Under incomplete dominance RR is red, Rr is pink and rr is white.",
        ],
        answer: "1 red : 2 pink : 1 white.",
      },
      practiceSet: [
        { prompt: "A person has the alleles IA and IB, and both A and B show in the blood. What type of inheritance is this?", answer: "Co-dominance" },
        { prompt: "Red-green colour blindness passes from parents to children by which type of inheritance?", answer: "Sex-linked inheritance" },
        { prompt: "The gene for haemophilia is carried on which chromosome?", answer: "The X chromosome" },
      ],
      traps: [
        {
          title: "Pink is incomplete, not co-dominance",
          body: "A **blended** colour (pink from red and white) is **incomplete dominance**. **Co-dominance** shows both traits whole, side by side, as in blood group AB.",
        },
        {
          title: "Incomplete dominance breaks the 3 : 1",
          body: "With incomplete dominance the F2 is **1 : 2 : 1** in look as well as in genotype, because the heterozygote has its own colour. The 3 : 1 look ratio belongs to complete dominance.",
        },
        {
          title: "A blend does not mix the genes",
          body: "The pink F1 still carries a red allele and a white allele unchanged. Cross two pink plants and pure red and pure white flowers come back.",
        },
      ],
    },
  ],
};
