import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_PI_CHROMOSOMAL_NOTE: SubtopicNote = {
  subtopicName: "Chromosomal Disorders and Aneuploidy",
  title: "Chromosomal Disorders and Aneuploidy",
  oneLineDefinition:
    "How a whole chromosome is gained or lost (aneuploidy) or a whole set is gained (polyploidy), and the karyotype and features of Down's, Klinefelter's and Turner's syndromes.",
  whyItMatters:
    "This page has 5 of the chapter's 21 questions, all EASY, one in every year. Two ask what failure of chromatid segregation causes, two which disorders come from aneuploidy, and one matches each syndrome to its chromosome count.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbpi-aneuploidy",
      name: "Aneuploidy, polyploidy and the three syndromes",
      intuition:
        "A chromosomal disorder is not about one faulty gene but about the number of chromosomes. If chromatids fail to separate when a cell divides, one daughter cell gets an extra chromosome and the other one too few: aneuploidy. If the whole cell fails to split after the chromosomes have doubled, every chromosome is doubled: polyploidy, common in plants.",
      definition:
        "- **Aneuploidy**: gain or loss of one or a few chromosomes, from **failure of segregation of chromatids** during cell division.\n" +
        "- **Polyploidy**: an increase in whole sets of chromosomes, from **failure of cytokinesis after telophase**. Often seen in plants.\n" +
        "- **Down's syndrome**: an extra copy of chromosome 21 (trisomy 21), 47 chromosomes. Short stature, small round head, furrowed tongue, partly open mouth, broad palm with a crease, retarded physical, psychomotor and mental development. Described by Langdon Down (1866).\n" +
        "- **Klinefelter's syndrome**: an extra X in a male, XXY, 47 chromosomes. Masculine development with some feminine features (breast development, gynaecomastia); sterile.\n" +
        "- **Turner's syndrome**: one X missing in a female, XO, 45 chromosomes. Sterile, ovaries rudimentary, secondary sexual characters lacking.\n" +
        "- A normal human has 46 chromosomes: 22 pairs of autosomes and one pair of sex chromosomes.",
      table: {
        columns: ["Condition", "Chromosomes", "Sex"],
        rows: [
          { cells: ["Normal", "46: autosomes + XX or XY", "Female or male"] },
          { cells: ["Down's syndrome", "47: trisomy 21", "Either"] },
          { cells: ["Klinefelter's syndrome", "47: XXY", "Male"] },
          { cells: ["Turner's syndrome", "45: XO", "Female"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plant cell copies its chromosomes but fails to divide after telophase. What results?",
        steps: ["Every chromosome is now present twice over: a whole extra set."],
        answer: "Polyploidy",
      },
      practiceSet: [
        { prompt: "Which chromosome is extra in Down's syndrome?", answer: "Chromosome 21" },
        { prompt: "What is the sex-chromosome set of Turner's syndrome?", answer: "XO" },
        { prompt: "Which syndrome is a male with an extra X?", answer: "Klinefelter's syndrome" },
      ],
      pyqExampleId: "4459062c-bc91-4580-86b2-617fe6a7c9ae",
      traps: [
        {
          title: "Chromatids fail: aneuploidy; cytokinesis fails: polyploidy",
          body: "A single chromosome gained or lost is aneuploidy. A whole set gained, from a cell that did not divide after telophase, is polyploidy.",
        },
        {
          title: "Turner's is the one with fewer chromosomes",
          body: "Down's and Klinefelter's each have one chromosome extra (47); Turner's has one missing (45).",
        },
      ],
    },
  ],
};
