import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_LINKAGE_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory, Linkage and Recombination",
  title: "Chromosomal Theory, Linkage and Recombination",
  oneLineDefinition:
    "Sutton and Boveri saw that chromosomes behave at meiosis exactly as Mendel's factors do, so genes must sit on chromosomes; Morgan then found that genes on the same chromosome tend to stay together (linkage) and only sometimes part (recombination).",
  whyItMatters:
    "2 questions, both from MP Board papers: an MCQ of 2023 asking who gave the chromosomal theory of inheritance, and a 2025 written answer defining heterozygous, linkage and test cross. Learn the names with their work: Sutton and Boveri for the theory, Morgan for linkage, Sturtevant for gene maps.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-chromosomal",
      name: "The chromosomal theory of inheritance",
      intuition:
        "Mendel said factors come in pairs, separate into gametes and sort independently. When microscopes improved, scientists watched chromosomes do the very same three things at meiosis, and the match was too close to be chance.",
      definition:
        "- Mendel's work lay unrecognised until **1900**: communication was poor, his idea of stable factors that do not blend was not accepted, his use of mathematics was new, and he had **no physical proof** of the factors.\n" +
        "- Better microscopy revealed **chromosomes**, coloured bodies in the nucleus that double and divide before each cell division. By **1902** their movement at **meiosis** had been worked out.\n" +
        "- **Walter Sutton and Theodore Boveri** noted that chromosomes behave **in parallel with genes** and used chromosome movement to explain Mendel's laws. **Sutton** united chromosome segregation with Mendelian principles and called it the **chromosomal theory of inheritance**.\n" +
        "- The two alleles of a gene pair lie at **homologous sites on homologous chromosomes**. During **anaphase of meiosis I**, two chromosome pairs can line up independently of each other, which is the physical basis of independent assortment.\n" +
        "- **Thomas Hunt Morgan** and his colleagues verified the theory by experiment.",
      table: {
        columns: ["Behaviour", "Chromosomes", "Genes"],
        rows: [
          { cells: ["Number", "Occur in pairs", "Occur in pairs"] },
          { cells: ["At gamete formation", "Segregate, one of each pair to a gamete", "Segregate, one of each pair to a gamete"] },
          { cells: ["Two different pairs", "Segregate independently", "Assort independently"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Give three ways in which the behaviour of chromosomes at meiosis matches the behaviour of Mendel's factors, and say what conclusion this match led to.",
        steps: [
          "Both chromosomes and factors occur in pairs.",
          "Both separate at gamete formation, so a gamete gets only one member of each pair.",
          "Different pairs of both separate independently of one another.",
          "So genes were concluded to be carried on chromosomes: the chromosomal theory of inheritance.",
        ],
        answer: "Both occur in pairs, segregate into gametes one of each pair, and assort independently; so genes lie on chromosomes",
      },
      practiceSet: [
        { prompt: "Name the three scientists who rediscovered Mendel's results.", answer: "de Vries, Correns and von Tschermak" },
        { prompt: "Where on homologous chromosomes do the two alleles of a gene lie?", answer: "At homologous (matching) sites" },
        { prompt: "Who verified the chromosomal theory of inheritance by experiment?", answer: "Thomas Hunt Morgan and his colleagues" },
        { prompt: "Give one reason why Mendel's work stayed unrecognised for years.", answer: "Any one: poor communication, factors that do not blend were not accepted, maths in biology was new, no physical proof of factors" },
      ],
      pyqExampleId: "be6a2dae-064a-4dd2-91d1-6ce1123c6ee8",
      traps: [
        {
          title: "Theory by Sutton and Boveri, proof by Morgan",
          body: "The chromosomal theory was proposed by Sutton and Boveri. Morgan tested it in Drosophila, and Mendel himself never saw chromosomes. An MCQ offers all three names.",
        },
        {
          title: "Meiosis, not mitosis",
          body: "The parallel between genes and chromosomes is seen at meiosis, when gametes form. Mitosis keeps both members of every pair in each daughter cell.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbpi-linkage",
      name: "Linkage, recombination and gene maps",
      intuition:
        "Genes on the same chromosome travel like passengers in one bus: they usually get off together. Crossing over now and then swaps seats between two buses, and the farther apart two passengers sit, the more often they end up on different buses.",
      definition:
        "- **Morgan** worked with the fruit fly **Drosophila melanogaster**: it grows on a simple synthetic medium, completes its life cycle in about **two weeks**, gives many progeny from one mating, its **males and females are easy to tell apart**, and it has many hereditary variations visible under a low-power microscope.\n" +
        "- He made **dihybrid crosses** with sex-linked genes on the **X chromosome**, for example yellow-bodied, white-eyed females × brown-bodied, red-eyed males. The F2 **deviated strongly from 9 : 3 : 3 : 1**: parental combinations were far more common than non-parental ones.\n" +
        "- **Linkage**: the **physical association of genes on a chromosome**, so they tend to be inherited together. **Recombination**: the generation of **non-parental gene combinations**. Morgan coined both terms.\n" +
        "- Some genes are **tightly linked** (low recombination): **white and yellow** showed only **1.3 per cent** recombination. Others are **loosely linked**: **white and miniature wing** showed **37.2 per cent**.\n" +
        "- **Alfred Sturtevant**, Morgan's student, used the **recombination frequency as a measure of the distance between genes** and **mapped** their positions. Genetic maps were a starting point for sequencing whole genomes, as in the **Human Genome Project**.\n" +
        "- **Heterozygous** (asked with linkage): an individual carrying two **different alleles** of a gene, such as Tt.",
      table: {
        columns: ["Gene pair in Drosophila", "Recombination", "Linkage"],
        rows: [
          { cells: ["White eye and yellow body", "1.3 per cent", "Tight: genes close together"] },
          { cells: ["White eye and miniature wing", "37.2 per cent", "Loose: genes farther apart"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "On one chromosome, genes P and Q show 4 per cent recombination, and genes P and S show 28 per cent. Which pair is more tightly linked, and which pair lies farther apart on the chromosome? Give the reason.",
        steps: [
          "Recombination frequency is a measure of the distance between two genes on the same chromosome.",
          "P and Q recombine only 4 per cent of the time, so they are close together and tightly linked.",
          "P and S recombine 28 per cent of the time, so they lie farther apart and are loosely linked.",
        ],
        answer: "P and Q are more tightly linked; P and S lie farther apart, because a higher recombination frequency means a greater distance",
      },
      practiceSet: [
        { prompt: "Who coined the terms linkage and recombination?", answer: "Thomas Hunt Morgan" },
        { prompt: "Who first used recombination frequency to map genes on a chromosome?", answer: "Alfred Sturtevant" },
        { prompt: "Give two reasons why Drosophila suits genetic studies.", answer: "Any two: grows on a simple synthetic medium, life cycle of about two weeks, many progeny from one mating, sexes easy to tell apart, many visible hereditary variations" },
        { prompt: "Why did Morgan's dihybrid F2 not show a 9 : 3 : 3 : 1 ratio?", answer: "The two genes were linked on the same (X) chromosome, so parental combinations far outnumbered the recombinants" },
      ],
      pyqExampleId: "35551c9f-112f-483f-ae88-681352c284db",
      traps: [
        {
          title: "Low recombination means tight linkage",
          body: "The pair with fewer recombinants is the more tightly linked one. Reading a small percentage as weak linkage reverses the answer.",
        },
        {
          title: "Linkage breaks independent assortment",
          body: "Independent assortment holds for genes on different chromosomes. Genes linked on one chromosome do not assort independently.",
        },
      ],
    },
  ],
};
