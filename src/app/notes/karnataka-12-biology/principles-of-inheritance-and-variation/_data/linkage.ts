import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_PI_LINKAGE_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory, Linkage and Recombination",
  title: "Chromosomal Theory, Linkage and Recombination",
  oneLineDefinition:
    "Why genes behave like chromosomes in meiosis, Morgan's work with Drosophila, linkage of genes on one chromosome, recombination, and how recombination frequency was used to map genes.",
  whyItMatters:
    "1 question, from the 2025 Karnataka II PUC board paper: a 2-mark difference between linkage and recombination. Learn the two definitions in Morgan's words and one percentage from his crosses for each side.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabpi-sutton-boveri",
      name: "The chromosomal theory of inheritance",
      intuition:
        "Mendel could not say where his factors were. Once chromosomes were watched in meiosis, they were seen to come in pairs, split one to each gamete and sort independently, exactly as Mendel's factors did. So the factors must sit on the chromosomes.",
      definition:
        "- In **1900**, **de Vries, Correns and von Tschermak** independently rediscovered Mendel's results.\n" +
        "- **Walter Sutton and Theodore Boveri** noted that chromosomes behave in parallel with genes and used chromosome movement in meiosis to explain Mendel's laws.\n" +
        "- Both occur **in pairs**; the two alleles of a gene sit on **homologous sites of homologous chromosomes**.\n" +
        "- Both **segregate at gamete formation**, one of each pair to a gamete; one pair segregates **independently** of another.\n" +
        "- **Sutton** united chromosome segregation with Mendel's principles and called it the **chromosomal theory of inheritance**.\n" +
        "- **Thomas Hunt Morgan** verified it experimentally with the fruit fly **Drosophila melanogaster**: it grows on a simple synthetic medium, finishes its life cycle in about **two weeks**, gives many progeny from one mating, has easily told sexes, and shows many hereditary variations visible under a low power microscope.",
      formula: {
        label: "Genes and chromosomes in parallel",
        latex: "\\text{one pair of homologous chromosomes} \\;\\rightarrow\\; \\text{one pair of alleles} \\;\\rightarrow\\; \\text{one allele per gamete}",
      },
      authoredExample: {
        prompt: "Explain, using meiosis, why a heterozygous Yy pea plant makes Y and y gametes in equal numbers.",
        steps: [
          "Allele Y sits on one chromosome of a homologous pair and allele y on the other, at the same site.",
          "In meiosis I the two homologous chromosomes separate into different cells.",
          "So half the gametes get the chromosome with Y and half get the one with y.",
          "This is the law of segregation explained by chromosome movement.",
        ],
        answer: "The homologous chromosomes carrying Y and y separate in meiosis, so Y and y gametes are formed in a 1 : 1 ratio",
      },
      selfCheckExample: {
        prompt: "Give two reasons why Drosophila melanogaster was suitable for Morgan's genetic experiments.",
        steps: [
          "It completes its life cycle in about two weeks, so many generations can be studied quickly.",
          "A single mating produces a large number of flies, and the male and female are easy to tell apart.",
        ],
        answer: "A short life cycle of about two weeks and a large number of progeny from one mating (also easy sexing and many visible variations)",
      },
      practiceSet: [
        { prompt: "Name the three scientists who rediscovered Mendel's work in 1900.", answer: "de Vries, Correns and von Tschermak" },
        { prompt: "Who gave the name chromosomal theory of inheritance?", answer: "Walter Sutton" },
        { prompt: "Who verified the chromosomal theory experimentally?", answer: "Thomas Hunt Morgan and his colleagues" },
      ],
      traps: [
        {
          title: "Sutton and Boveri proposed, Morgan proved",
          body: "Sutton and Boveri linked chromosomes to Mendel's laws; Morgan's Drosophila crosses gave the experimental proof. Do not swap the names.",
        },
        {
          title: "Alleles sit on homologous chromosomes",
          body: "The two alleles of one gene are on the same site of two homologous chromosomes, not on two sites of one chromosome.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabpi-linked-genes",
      name: "Linkage and recombination",
      intuition:
        "Genes on the same chromosome tend to travel together into a gamete, so the parental combinations come out far more often than Mendel's 9 : 3 : 3 : 1 predicts. Now and then crossing over swaps pieces between homologous chromosomes and makes new combinations. The closer two genes sit, the rarer that swap.",
      definition:
        "- Morgan crossed **yellow-bodied, white-eyed females** with **brown-bodied, red-eyed males** and intercrossed the \\(\\text{F}_1\\). The two genes did not segregate independently, and the \\(\\text{F}_2\\) ratio deviated strongly from **9 : 3 : 3 : 1**.\n" +
        "- When two genes are on the **same chromosome**, parental combinations are much more frequent than non-parental ones.\n" +
        "- **Linkage** (Morgan's term): the **physical association of genes on a chromosome**.\n" +
        "- **Recombination** (Morgan's term): the **generation of non-parental gene combinations**.\n" +
        "- **Tightly linked** genes show very low recombination: **white and yellow, 1.3 per cent**. **Loosely linked** genes show higher recombination: **white and miniature wing, 37.2 per cent**.\n" +
        "- **Sturtevant** used the **frequency of recombination** between gene pairs on one chromosome as a measure of the **distance between genes** and mapped their positions. Genetic maps were a starting point for whole-genome sequencing, as in the Human Genome Sequencing Project.",
      table: {
        columns: ["Point", "Linkage", "Recombination"],
        rows: [
          { cells: ["Meaning", "Physical association of genes on one chromosome", "Generation of non-parental gene combinations"] },
          { cells: ["Effect on the offspring", "Keeps parental combinations together", "Gives new, non-parental combinations"] },
          { cells: ["Depends on", "How close the genes are on the chromosome", "Crossing over between homologous chromosomes"] },
          { cells: ["Morgan's numbers", "White and yellow: 1.3 per cent, tightly linked", "White and miniature wing: 37.2 per cent recombinants"] },
        ],
      },
      selfCheckExample: {
        prompt: "On one chromosome, genes P and Q show 4 per cent recombination and genes P and S show 25 per cent. Which pair is more tightly linked, and which pair is farther apart?",
        steps: [
          "Lower recombination means tighter linkage.",
          "Recombination frequency measures distance, so the higher value means the genes are farther apart.",
        ],
        answer: "P and Q are more tightly linked; P and S are farther apart",
      },
      practiceSet: [
        { prompt: "Who coined the terms linkage and recombination?", answer: "Thomas Hunt Morgan" },
        { prompt: "Who first mapped genes using recombination frequency?", answer: "Sturtevant" },
        { prompt: "What ratio did Morgan's linked dihybrid cross deviate from?", answer: "9 : 3 : 3 : 1" },
      ],
      pyqExampleId: "705b22dc-5120-42a0-836d-0a8c3cfef07b",
      traps: [
        {
          title: "Linkage reduces recombination",
          body: "Linkage and recombination pull in opposite directions. Tight linkage means few recombinants; loose linkage means many.",
        },
        {
          title: "Linked genes break the law of independent assortment",
          body: "Mendel's independent assortment holds for genes on different chromosomes. Genes on one chromosome do not assort independently.",
        },
        {
          title: "Quote the right pair with the right number",
          body: "1.3 per cent belongs to white eye and yellow body; 37.2 per cent to white eye and miniature wing. Swapping them reverses the meaning.",
        },
      ],
    },
  ],
};
