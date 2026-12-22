import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_TERMINOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Genetic Terminology",
  title: "Heredity, variation and the words of genetics",
  oneLineDefinition:
    "What heredity and variation mean, and the words every cross is written in: gene and allele, dominant and recessive, genotype and phenotype, homozygous and heterozygous, F1 and F2.",
  whyItMatters:
    "2 questions, one from 9 April 2025 Shift I and one from 22 April 2026 Shift II. The first asks the word for offspring that differ from their parents (variation); the second gives four statements about alleles and asks which are true. Every later page of the chapter uses these words, so a slip here costs marks everywhere.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbiv-terms",
      name: "Heredity, variation, alleles and the other basic terms",
      intuition:
        "Children look like their parents, but never exactly. The likeness is heredity; the differences are variation. Sexual reproduction mixes two parents' genes, so it produces variation in every generation. The rest of the vocabulary describes the two copies of a gene that every body cell carries: are they alike or not, and which one shows.",
      definition:
        "- **Heredity:** the passing of characters from parents to offspring through the gametes. **Variation:** the differences between parents and offspring, and between offspring of the same parents.\n" +
        "- **Gene:** a segment of DNA that controls a character. **Alleles:** the alternative forms of one gene, sitting at the same locus on a pair of homologous chromosomes (T and t).\n" +
        "- **Dominant** allele: shows its effect even when the other allele is present. **Recessive** allele: shows only when both copies are recessive (tt).\n" +
        "- **Genotype:** the alleles an organism carries (TT, Tt, tt). **Phenotype:** the trait you can see (tall, dwarf).\n" +
        "- **Homozygous** (pure): two identical alleles; breeds true and gives only **one** kind of gamete. **Heterozygous** (hybrid): two different alleles; gives **two** kinds of gamete in equal numbers.\n" +
        "- A cross of a homozygous dominant with a homozygous recessive parent always gives a **heterozygous F1**.",
      table: {
        columns: ["Term", "What it means", "Example in pea"],
        rows: [
          {
            cells: ["Variation", "Offspring differ from their parents and from each other", "Tall and dwarf plants from the same pair of parents"],
            noteAmber: "9 April 2025 Shift I: offspring of sexual reproduction that differ from their parents show variation, not heredity, mutation or cloning.",
            pyqExampleId: "10d2f639-0a3f-4f0a-b295-04905cba2bf5",
          },
          { cells: ["Heredity", "Characters passed from parents to offspring", "A tall parent passing T to its seeds"] },
          { cells: ["Alleles", "Two forms of one gene at the same locus", "T and t for stem height"] },
          { cells: ["Genotype", "The alleles carried", "TT, Tt or tt"] },
          { cells: ["Phenotype", "The trait that shows", "Tall or dwarf"] },
          { cells: ["Homozygous", "Identical alleles; one kind of gamete", "TT gives only T gametes"] },
          { cells: ["Heterozygous", "Different alleles; two kinds of gamete", "Tt gives T and t gametes"] },
        ],
      },
      pyqExampleId: "7fbee91b-79d0-496b-a819-a87d0752b3b6",
      selfCheckExample: {
        prompt: "A pea plant has round seeds and the genotype Rr. Say whether it is homozygous or heterozygous, give its phenotype, and list the gametes it can make.",
        steps: [
          "Its two alleles, R and r, are different, so it is heterozygous.",
          "R (round) is dominant over r (wrinkled), so the seeds look round.",
          "A heterozygote puts one allele into each gamete, so it makes R gametes and r gametes in equal numbers.",
        ],
        answer: "Heterozygous; round seeds; gametes R and r, half each.",
      },
      practiceSet: [
        { prompt: "What is the inheritance of characters from parents to offspring called?", answer: "Heredity" },
        { prompt: "Which generation is produced by selfing the F1?", answer: "The F2 (second filial) generation" },
        { prompt: "Is 'dwarf' a genotype or a phenotype?", answer: "A phenotype (the genotype is tt)" },
        { prompt: "Where on the chromosomes do the two alleles of a gene lie?", answer: "At the same locus on a pair of homologous chromosomes" },
      ],
      traps: [
        {
          title: "Variation, not mutation",
          body: "Offspring that differ from their parents show **variation**. Mutation is only one of its causes; mixing the parents' genes in sexual reproduction is the everyday one. Pick variation when the stem describes ordinary sexual offspring.",
        },
        {
          title: "A pure line makes ONE kind of gamete",
          body: "A statement like 'a homozygous plant breeds true and produces two types of gametes' is false. It breeds true precisely because all its gametes carry the same allele. Two kinds of gamete is the mark of a heterozygote.",
        },
      ],
    },
  ],
};
