import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_PI_LINKAGE_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Theory, Linkage and Recombination",
  title: "Chromosomal Theory of Inheritance, Linkage and Recombination",
  oneLineDefinition:
    "How Sutton and Boveri matched genes to chromosomes, why Morgan chose Drosophila, and how linked genes break the 9:3:3:1 ratio, with tight and loose linkage and gene mapping by recombination frequency.",
  whyItMatters:
    "19 questions, and sixteen of them come from board papers in 2023, 2024, 2025 and 2026. The board asks why Morgan chose fruit flies (four reasons), how his dihybrid crosses deviated from Mendel's ratio, what linkage and recombination mean, and which cross shows stronger linkage. Assertion-reason items in 2024 and 2025 tested why linked genes do not give 9:3:3:1.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbpi-chromosomal",
      name: "The chromosomal theory of inheritance",
      intuition:
        "Once chromosomes could be watched during cell division, it was clear they behave just like Mendel's factors: they come in pairs, the pairs separate into gametes, and different pairs separate independently. So the genes must sit on the chromosomes.",
      definition:
        "- By **1902** the chromosome movement during meiosis had been worked out.\n" +
        "- **Walter Sutton and Theodore Boveri** noted that the behaviour of chromosomes was parallel to the behaviour of genes, and used chromosome movement to explain Mendel's laws.\n" +
        "- Both chromosomes and genes **occur in pairs**; both **segregate at gamete formation** so that only one of each pair goes to a gamete; and **independent pairs segregate independently**.\n" +
        "- The two alleles of a gene pair are located on **homologous sites on homologous chromosomes**.\n" +
        "- During anaphase of meiosis I, two chromosome pairs can align at the metaphase plate **independently** of each other.\n" +
        "- **Sutton** united chromosomal segregation with Mendelian principles and called it the **chromosomal theory of inheritance**. **Thomas Hunt Morgan** and his colleagues verified it experimentally.",
      table: {
        columns: ["Behaviour", "Genes", "Chromosomes"],
        rows: [
          {
            cells: ["Occur in pairs", "Yes", "Yes"],
            pyqExampleId: "3fa312f6-1706-4e39-b1ef-f9a8646ca8f1",
            noteAmber: "An NCERT exercise asks who proposed the chromosomal theory of inheritance.",
          },
          { cells: ["Segregate at gamete formation, one of each pair to a gamete", "Yes", "Yes"] },
          {
            cells: ["One pair segregates independently of another", "Yes", "Yes"],
            pyqExampleId: "f90569aa-39af-4068-9c0f-70180e64a218",
            noteAmber: "Board 2026 MCQ showed two ways two homologous pairs can pair up, and asked which phenomenon this is.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which event in meiosis explains why genes on different chromosomes assort independently?",
        steps: [
          "Different homologous pairs line up at the metaphase plate in meiosis I independently of one another.",
          "So which member of one pair goes with which member of another is a matter of chance.",
        ],
        answer: "The independent alignment and separation of different homologous pairs in meiosis I",
      },
      practiceSet: [
        { prompt: "Who named the chromosomal theory of inheritance?", answer: "Walter Sutton" },
        { prompt: "Where are the two alleles of a gene located?", answer: "On homologous sites of homologous chromosomes" },
      ],
      pyqExampleId: "14714e4b-1ee1-4c6e-840d-d26ead0359e9",
      traps: [
        {
          title: "Sutton and Boveri proposed, Morgan verified",
          body: "Sutton and Boveri linked genes to chromosomes; Morgan and his colleagues verified the theory experimentally. Do not credit Morgan with proposing it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbpi-drosophila",
      name: "Morgan's work with Drosophila",
      intuition:
        "To study inheritance fast you want an organism that is cheap to keep, breeds quickly, has many offspring, and whose sexes and variations are easy to see. The fruit fly ticks every box.",
      definition:
        "- Morgan worked with the fruit fly **Drosophila melanogaster**.\n" +
        "- Reasons it was very suitable: it can be grown on a **simple synthetic medium** in the laboratory; it **completes its life cycle in about two weeks**; a **single mating produces a large number of progeny**; there is a **clear differentiation of the sexes**; and it has **many types of hereditary variations** that can be seen with **low power microscopes**.\n" +
        "- Morgan carried out several **dihybrid crosses** in Drosophila to study **sex-linked** genes, for example **yellow-bodied, white-eyed females \\(\\times\\) brown-bodied, red-eyed males**, then intercrossed the \\(\\text{F}_1\\).\n" +
        "- The two genes **did not segregate independently**, and the \\(\\text{F}_2\\) ratio **deviated very significantly from 9 : 3 : 3 : 1**.",
      table: {
        columns: ["Reason Drosophila suited Morgan", "Why it helps"],
        rows: [
          { cells: ["Simple synthetic medium", "Easy and cheap to grow in the laboratory"] },
          {
            cells: ["Life cycle about two weeks", "Many generations quickly"],
            pyqExampleId: "1d0f8c74-ba70-43da-8f99-c411a269d46d",
            noteAmber: "Board 2026 asked the organism's scientific name and four reasons it was ideal.",
          },
          { cells: ["Large progeny from one mating", "Ratios from large numbers"] },
          { cells: ["Sexes easily told apart", "Sex-linked traits can be followed"] },
          {
            cells: ["Many visible hereditary variations", "Seen with low power microscopes"],
            pyqExampleId: "6a4f6277-3df7-4d4e-8218-bfd09163c1a3",
            noteAmber: "Board 2026 asked Morgan's eye-colour and body-colour experiment and how it deviated from Mendel.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Morgan's dihybrid crosses in fruit flies followed body colour and eye colour. On which chromosome did these genes lie, and what are such genes called?",
        steps: [
          "Both genes lay on the X chromosome, so they were on the same chromosome.",
          "Genes carried on the X chromosome are called sex-linked genes.",
        ],
        answer: "On the X chromosome; sex-linked genes",
      },
      practiceSet: [
        { prompt: "Whose experiments on fruit flies gave experimental proof of the chromosomal theory of inheritance?", answer: "Thomas Hunt Morgan's" },
        { prompt: "Name the cross Morgan made with body colour and eye colour.", answer: "Yellow-bodied, white-eyed females \\(\\times\\) brown-bodied, red-eyed males" },
      ],
      pyqExampleId: "6f53120b-7efa-4a4f-86cb-ed9a3b9fe704",
      traps: [
        {
          title: "About two weeks, not two days",
          body: "Drosophila completes its life cycle in about two weeks. Write the NCERT figure exactly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbpi-linkage",
      name: "Linkage, recombination and gene mapping",
      intuition:
        "Genes on the same chromosome tend to travel together, so the parental combinations turn up far more often than new ones. Genes close together almost never get separated; genes far apart get separated more often. That separation rate works as a ruler for distance along the chromosome.",
      definition:
        "- When the two genes of a dihybrid cross lie on the **same chromosome**, the **parental gene combinations are much higher than the non-parental** type.\n" +
        "- **Linkage**: the **physical association of genes on a chromosome** (term coined by Morgan).\n" +
        "- **Recombination**: the **generation of non-parental gene combinations**.\n" +
        "- Some genes are **tightly linked** (very low recombination), others **loosely linked** (higher recombination). White and yellow showed only **1.3 per cent** recombination; white and miniature wing showed **37.2 per cent**.\n" +
        "- **Alfred Sturtevant**, Morgan's student, used the **frequency of recombination** between gene pairs on the same chromosome as a **measure of the distance** between them, and mapped their positions.\n" +
        "- Genetic maps are a starting point in sequencing whole genomes, as in the **Human Genome Project**.",
      table: {
        columns: ["Gene pair (Drosophila)", "Recombination", "Linkage"],
        rows: [
          {
            cells: ["white and yellow", "1.3 per cent", "Tight (genes close)"],
            pyqExampleId: "4613ccda-8c4a-40e7-9f09-f12002213885",
            noteAmber: "Board 2026 asked in which cross the strength of linkage is higher.",
          },
          { cells: ["white and miniature wing", "37.2 per cent", "Loose (genes far apart)"] },
          {
            cells: ["Three genes on one chromosome", "Recombination adds along the map", "Order from the distances"],
            pyqExampleId: "369a66e0-67bf-4d84-b964-1d30a3ef9dc6",
            noteAmber: "Board 2023 MCQ: find the order of three genes from their recombination percentages.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Genes P and Q show 2 per cent recombination; genes P and M show 30 per cent. Which pair is more tightly linked, and which genes lie farther apart?",
        steps: [
          "Lower recombination means tighter linkage, so P and Q are tightly linked.",
          "Higher recombination means greater distance, so P and M lie farther apart.",
        ],
        answer: "P and Q are more tightly linked; P and M are farther apart",
      },
      practiceSet: [
        { prompt: "Define recombination.", answer: "The generation of non-parental gene combinations" },
        { prompt: "Who first used recombination frequency to map genes?", answer: "Alfred Sturtevant" },
        { prompt: "Who coined the terms linkage and recombination?", answer: "Morgan" },
      ],
      pyqExampleId: "6b47310d-af85-4e53-b8a4-99c30048ffe1",
      traps: [
        {
          title: "Low recombination means strong linkage",
          body: "Tightly linked genes show LOW recombination and lie close together. A high percentage means loose linkage.",
        },
        {
          title: "Linkage produces mostly parental types",
          body: "Linkage keeps parental combinations together, so it does not by itself create new combinations. Recombination is what produces the non-parental ones.",
        },
      ],
    },
  ],
};
