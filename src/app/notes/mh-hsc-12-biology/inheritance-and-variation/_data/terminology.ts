import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_TERMINOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Genetic Terminology",
  title: "Genetic Terminology",
  oneLineDefinition:
    "The words genetics is written in: character and trait, factor, gene and allele, dominant and recessive, genotype and phenotype, homozygous and heterozygous, F1 and F2, and the kinds of cross.",
  whyItMatters:
    "One question, a textbook exercise that asks you to define a dihybrid cross, homozygous, heterozygous and a test cross. Every later page of this chapter uses these words, and a board definition earns its mark only with its key words and an example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-terms",
      name: "Genetic terms and their meanings",
      intuition:
        "Most marks lost in genetics are lost on words. A genotype is what the plant carries; a phenotype is what you see. A homozygous plant breeds true; a heterozygous one does not. Learn each term with the pea example the textbook gives, and write that example every time you define it.",
      definition:
        "- **Character:** a specific feature of an organism, such as the height of the stem. **Trait:** an inherited character and its detectable variant, such as tall or dwarf.\n" +
        "- **Factor:** a unit of heredity passed from one generation to the next through the gametes. **Gene:** a particular segment of DNA responsible for the inheritance and expression of a character.\n" +
        "- **Alleles (allelomorphs):** two or more alternative forms of a gene, which occupy identical loci on homologous chromosomes.\n" +
        "- **Dominant** allele: expresses its trait even in the heterozygous condition, so it appears in the F1. **Recessive** allele: expresses only when two identical copies are present, so it does not appear in the F1 hybrid.\n" +
        "- **Phenotype:** the external appearance for a trait (tall). **Genotype:** the genetic make-up for that trait (TT or Tt).\n" +
        "- **Homozygous (pure):** identical alleles (TT or tt); breeds true and makes one type of gamete. **Heterozygous (hybrid):** contrasting alleles (Tt); does not breed true and makes two types of gametes.\n" +
        "- **Pure line:** individuals homozygous (true breeding) for one or more traits, descended from a single homozygous parent by self fertilization.\n" +
        "- **F1:** the first filial generation, all the offspring of a cross between pure parents. **F2:** the second filial generation, produced by selfing the F1.\n" +
        "- **Monohybrid cross:** parents differ in one heritable trait. **Dihybrid cross:** parents differ in two heritable traits.\n" +
        "- **Punnett square (checker board):** a table of all combinations of the gametes of the two parents, used to predict the progeny.\n" +
        "- **Homologous chromosomes:** morphologically, genetically and structurally identical chromosomes of a diploid cell, which synapse during meiosis.",
      table: {
        columns: ["Term", "Meaning", "Pea example"],
        rows: [
          { cells: ["Character", "A specific feature of an organism", "Height of the stem"] },
          { cells: ["Trait", "An inherited character and its detectable variant", "Tall or dwarf"] },
          { cells: ["Alleles", "Alternative forms of a gene at the same locus on homologous chromosomes", "T and t"] },
          { cells: ["Genotype", "Genetic make-up for a trait", "TT, Tt or tt"] },
          { cells: ["Phenotype", "External appearance for a trait", "Tall (TT or Tt), dwarf (tt)"] },
          { cells: ["Homozygous", "Identical alleles; breeds true; one type of gamete", "TT, tt"] },
          { cells: ["Heterozygous", "Contrasting alleles; does not breed true; two types of gametes", "Tt"] },
          { cells: ["Monohybrid cross", "Parents differ in one heritable trait", "Pure tall × pure dwarf"] },
          { cells: ["Dihybrid cross", "Parents differ in two heritable traits", "Pure tall, round seeded × dwarf, wrinkled seeded"] },
          { cells: ["Phenotypic ratio", "Ratio of F2 offspring by appearance", "3 tall : 1 dwarf"] },
          { cells: ["Genotypic ratio", "Ratio of F2 offspring by genetic make-up", "1 TT : 2 Tt : 1 tt"] },
        ],
      },
      pyqExampleId: "2e69e52c-be4e-4c86-a99e-e81ee086c2a2",
      selfCheckExample: {
        prompt: "Using the height of a pea plant, explain the difference between a character and a trait, and name the alleles involved.",
        steps: [
          "The character is the feature itself: the height of the stem.",
          "The traits are its detectable variants: tall and dwarf.",
          "The alleles are the two forms of the gene for height: T (tall) and t (dwarf).",
        ],
        answer: "Character: height of the stem. Traits: tall and dwarf. Alleles: T and t.",
      },
      practiceSet: [
        { prompt: "What is a pure line?", answer: "Individuals homozygous (true breeding) for one or more traits, descended from a single homozygous parent by self fertilization" },
        { prompt: "Which generation is produced by selfing the F1?", answer: "The F2 (second filial) generation" },
        { prompt: "What is a Punnett square?", answer: "A checker board of all combinations of the parents' gametes, used to predict the progeny of a cross" },
        { prompt: "Where do the two alleles of a gene lie?", answer: "At identical loci on homologous chromosomes" },
      ],
      traps: [
        {
          title: "A definition without its example",
          body: "Board definitions usually carry one mark for the meaning and one for the example. 'Homozygous means identical alleles' is half an answer; add 'it breeds true, for example TT or tt'.",
        },
        {
          title: "Genotype is not what you see",
          body: "Tall is a **phenotype**. TT and Tt are **genotypes**. Two tall plants can have different genotypes, which is why a test cross is needed to tell them apart.",
        },
      ],
    },
  ],
};
