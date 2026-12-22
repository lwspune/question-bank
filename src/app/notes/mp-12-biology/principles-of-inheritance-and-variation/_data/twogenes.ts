import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_TWOGENES_NOTE: SubtopicNote = {
  subtopicName: "Inheritance of Two Genes",
  title: "Inheritance of Two Genes",
  oneLineDefinition:
    "A dihybrid cross follows two characters at once; because the two pairs of alleles separate independently when gametes form, the F1 makes four kinds of gametes and the F2 shows four phenotypes in a 9 : 3 : 3 : 1 ratio.",
  whyItMatters:
    "2 questions, both long written answers on MP Board papers: the F2 phenotypic ratio of a round yellow × wrinkled green cross with a checker board (2023, the OR choice) and the law of independent assortment with a checker board (2025). The checker board is the answer: practise drawing all sixteen boxes without a slip.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-dihybrid",
      name: "The dihybrid cross and the law of independent assortment",
      intuition:
        "Seed colour and seed shape are decided by two genes that do not hold hands. Whichever colour allele a gamete gets, it is equally likely to get either shape allele, so every mix of the two traits turns up, including two the parents never showed.",
      definition:
        "- Mendel crossed pea plants with **round yellow seeds (RRYY)** and **wrinkled green seeds (rryy)**. Yellow is dominant over green, round over wrinkled. The gametes **RY** and **ry** gave an F1 that was all **RrYy**, round and yellow.\n" +
        "- In the F2, yellow and green came in a **3 : 1** ratio, and so did round and wrinkled, just as in two separate monohybrid crosses.\n" +
        "- The F1 forms **four kinds of gametes in equal numbers: RY, Ry, rY and ry**. A **checker board (Punnett square)** of four by four gametes gives sixteen zygotes.\n" +
        "- **F2 phenotypes**: round yellow **9**, round green **3**, wrinkled yellow **3**, wrinkled green **1**, the ratio **9 : 3 : 3 : 1**. Round green and wrinkled yellow are **new combinations**.\n" +
        "- **Law of Independent Assortment**: when two pairs of traits are combined in a hybrid, the **segregation of one pair is independent of the other pair**.\n" +
        "- **How to lay it out**: parents and their gametes, the F1, the four F1 gametes along the top and side of the checker board, the sixteen genotypes in the boxes, then the four phenotypes counted and the ratio stated.",
      table: {
        columns: ["Gametes", "RY", "Ry", "rY", "ry"],
        rows: [
          { cells: ["RY", "RRYY", "RRYy", "RrYY", "RrYy"] },
          { cells: ["Ry", "RRYy", "RRyy", "RrYy", "Rryy"] },
          {
            cells: ["rY", "RrYY", "RrYy", "rrYY", "rrYy"],
            pyqExampleId: "b0b1721b-9024-4c63-9cc1-d824998c24d4",
            noteAmber: "Board 2023 (the OR choice) asked the F2 phenotypic ratio of this cross with a checker board.",
          },
          { cells: ["ry", "RrYy", "Rryy", "rrYy", "rryy"] },
        ],
        caption: "The F2 checker board: any box with at least one R is round, any with at least one Y is yellow.",
      },
      selfCheckExample: {
        prompt:
          "A dihybrid F2 from round yellow × wrinkled green peas gives 320 seeds. How many seeds would you expect of each of the four kinds?",
        steps: [
          "Out of every sixteen F2 seeds, nine are round yellow, three round green, three wrinkled yellow and one wrinkled green.",
          "One sixteenth of 320 is 20.",
          "Round yellow is nine times 20, so 180; round green and wrinkled yellow are three times 20, so 60 each; wrinkled green is 20. The total is 320.",
        ],
        answer: "180 round yellow, 60 round green, 60 wrinkled yellow and 20 wrinkled green",
      },
      practiceSet: [
        { prompt: "How many kinds of gametes does a plant of genotype RrYy form?", answer: "Four: RY, Ry, rY and ry" },
        { prompt: "How many kinds of gametes does a plant of genotype RRYy form?", answer: "Two: RY and Ry" },
        { prompt: "In a dihybrid F2, which two phenotypes are new combinations not seen in the parents?", answer: "Round green and wrinkled yellow" },
        { prompt: "A plant RrYy is crossed with rryy. What phenotypes appear and in what proportion?", answer: "Round yellow, round green, wrinkled yellow and wrinkled green in equal numbers" },
      ],
      pyqExampleId: "c710dac4-b0ec-4c93-b2ca-3c8450168435",
      traps: [
        {
          title: "Four gametes, not two",
          body: "The F1 RrYy forms four kinds of gametes. A checker board with only RY and ry on its sides gives the parental types alone and the wrong ratio.",
        },
        {
          title: "Count phenotypes, then state the ratio",
          body: "The question asks the phenotypic ratio, so group the sixteen boxes by appearance before writing the ratio. Listing genotypes alone does not answer it.",
        },
        {
          title: "Two separate statements",
          body: "Independent assortment is a different law from segregation. Segregation is about the two alleles of one gene; independent assortment is about two different genes.",
        },
      ],
    },
  ],
};
