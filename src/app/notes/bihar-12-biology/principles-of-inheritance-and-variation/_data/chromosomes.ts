import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_PI_CHROMOSOMES_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory, Linkage and Recombination",
  title: "Genes on Chromosomes: Sutton, Boveri, Morgan and Linkage",
  oneLineDefinition:
    "How Sutton and Boveri matched Mendel's factors to chromosomes in meiosis, how Morgan tested the idea in Drosophila, and what linkage, recombination and linkage groups mean.",
  whyItMatters:
    "3 questions, all MCQs: two in 2024 (who proposed the chromosomal theory of inheritance, and the cell event behind independent assortment) and one in 2025 (the number of linkage groups in humans).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbpi-suttonboveri",
      name: "The chromosomal theory of inheritance",
      intuition:
        "Mendel's factors come in pairs and separate when gametes form. Around 1902 scientists saw chromosomes doing exactly the same thing in meiosis. The simplest explanation was that the factors sit on the chromosomes and travel with them.",
      definition:
        "- Better microscopes let scientists watch cell division; by **1902** the movement of chromosomes in **meiosis** had been worked out.\n" +
        "- **Walter Sutton and Theodore Boveri** noted that chromosomes behave in parallel with Mendel's factors and used chromosome movement to explain his laws.\n" +
        "- **Sutton** united chromosomal segregation with Mendel's principles and called it the **chromosomal theory of inheritance**.\n" +
        "- The two alleles of a gene sit at **matching sites on a pair of homologous chromosomes**.\n" +
        "- **Thomas Hunt Morgan** and his colleagues verified the theory by experiment, using the fruit fly **Drosophila melanogaster**: it grows on a simple synthetic medium, finishes its life cycle in about **two weeks**, gives many progeny from one mating, has easily told male and female flies, and shows many hereditary variations visible under a low power microscope.",
      table: {
        columns: ["Mendel's idea", "What chromosomes do"],
        rows: [
          { cells: ["Factors occur in pairs", "Chromosomes occur in homologous pairs"] },
          { cells: ["Segregation: one allele of a pair per gamete", "Homologous chromosomes separate in meiosis, one of each pair per gamete"] },
          { cells: ["Independent assortment", "Each homologous pair lines up at the metaphase plate in meiosis I independently of the other pairs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cell has gene E on one pair of homologous chromosomes (Ee) and gene G on another pair (Gg). Which kinds of gametes can meiosis give, and which event allows all of them?",
        steps: [
          "Each gamete gets one chromosome of each pair: one of E or e and one of G or g.",
          "The two pairs line up at the metaphase plate in meiosis I independently, so either combination can go to a pole.",
        ],
        answer: "EG, Eg, eG and eg, because the two pairs line up independently in metaphase I",
      },
      practiceSet: [
        { prompt: "Give two reasons why Drosophila suited Morgan's experiments.", answer: "Life cycle of about two weeks; many progeny from one mating (also: simple synthetic medium, sexes easily told apart, many visible variations)" },
        { prompt: "Where on a chromosome pair are the two alleles of a gene found?", answer: "At matching (homologous) sites on the two homologous chromosomes" },
        { prompt: "Who verified the chromosomal theory of inheritance by experiment?", answer: "Thomas Hunt Morgan and his colleagues" },
      ],
      pyqExampleId: "0ebffbc0-1050-4ab4-814e-978e30f96f56",
      traps: [
        {
          title: "Proposed by two, tested by one",
          body: "Sutton and Boveri proposed the chromosomal theory; Morgan verified it with Drosophila. An MCQ on who propounded it wants Sutton and Boveri.",
        },
        {
          title: "Segregation and assortment have different bases",
          body: "Separation of the two members of a pair explains segregation. Independent lining up of different pairs in metaphase I explains independent assortment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbpi-linkgroups",
      name: "Linkage, recombination and linkage groups",
      intuition:
        "Genes on the same chromosome are like passengers in one carriage: they usually arrive together. Crossing over can swap pieces between the two homologous chromosomes, and the farther apart two genes are, the more often a swap falls between them.",
      definition:
        "- Morgan made dihybrid crosses in Drosophila with genes on the X chromosome, for example **yellow-bodied, white-eyed females \\(\\times\\) brown-bodied, red-eyed males**. The \\(\\text{F}_2\\) was far from 9 : 3 : 3 : 1.\n" +
        "- **Parental combinations were much more common** than new combinations, because the two genes were on the same chromosome.\n" +
        "- Morgan coined **linkage** for this physical association of genes on a chromosome, and **recombination** for the formation of non-parental gene combinations.\n" +
        "- Some genes are **tightly linked**: white and yellow showed only **1.3 per cent** recombination. Others are **loosely linked**: white and miniature wing showed **37.2 per cent**.\n" +
        "- His student **Alfred Sturtevant** used the recombination frequency as a measure of the **distance between genes** and mapped their positions. Genetic maps were a starting point in sequencing whole genomes.\n" +
        "- All the genes on one chromosome form one **linkage group**, so a species has as many linkage groups as its **haploid number (n)** of chromosomes. (This count is not in the NCERT book, but Bihar Board asks it.)",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Linkage", "Genes on the same chromosome tend to be inherited together"] },
          { cells: ["Recombination", "Formation of non-parental combinations of genes"] },
          { cells: ["Tight linkage", "Low recombination, genes close together (white and yellow, 1.3 per cent)"] },
          { cells: ["Loose linkage", "High recombination, genes far apart (white and miniature wing, 37.2 per cent)"] },
          { cells: ["Linkage group", "All genes of one chromosome; their number equals the haploid number n"] },
        ],
      },
      selfCheckExample: {
        prompt: "Genes P and Q show 2 per cent recombination, and genes P and S show 30 per cent. Which gene lies closer to P on the chromosome?",
        steps: [
          "Recombination frequency is a measure of distance: the lower it is, the closer the genes.",
          "2 per cent is far lower than 30 per cent.",
        ],
        answer: "Q lies closer to P",
      },
      practiceSet: [
        { prompt: "Who coined the terms linkage and recombination?", answer: "Thomas Hunt Morgan" },
        { prompt: "Who first used recombination frequency to map genes on a chromosome?", answer: "Alfred Sturtevant" },
        { prompt: "Do linked genes give more parental or more new combinations in a dihybrid cross?", answer: "More parental combinations" },
      ],
      pyqExampleId: "7b019344-d43c-4bb9-a49b-9fdf9dbcd680",
      traps: [
        {
          title: "Linkage groups follow n, not 2n",
          body: "The two homologues of a pair carry the same genes, so they make one linkage group. Count the haploid number of chromosomes, not the diploid number.",
        },
        {
          title: "High recombination means far apart",
          body: "Do not read a large recombination value as tight linkage. Tight linkage gives a small value, as for white and yellow.",
        },
      ],
    },
  ],
};
