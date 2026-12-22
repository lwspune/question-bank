import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_HE_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Chromosomes and Whether a Child Is a Boy or a Girl",
  oneLineDefinition:
    "Of the 23 pairs of human chromosomes, one pair are the sex chromosomes: a woman is XX and a man is XY, so every egg carries X while a sperm carries X or Y, and the sperm decides whether the child is a girl or a boy.",
  whyItMatters:
    "2 questions: an MCQ on the sex chromosomes of men (2024) and a line diagram of sex determination in human beings (2025). Know the letters XX and XY, and be ready to draw the cross.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtshe-xychrom",
      name: "The sex chromosomes of men and women",
      intuition:
        "Think of the last chromosome pair as two shoes. A woman has a matching pair, two X shoes. A man has one X shoe and one much smaller Y shoe, so his pair does not match.",
      definition:
        "- A human body cell has **46 chromosomes**, that is **23 pairs**.\n" +
        "- In **22 pairs** the two members match, one from the mother and one from the father.\n" +
        "- The remaining **one pair** is the **sex chromosomes**.\n" +
        "- A **woman** has a perfect pair, both **X**: she is **XX**.\n" +
        "- A **man** has a mismatched pair, one normal-sized **X** and one short **Y**: he is **XY**.",
      table: {
        columns: ["Point", "Woman", "Man"],
        rows: [
          { cells: ["Sex chromosomes", "XX", "XY"] },
          { cells: ["Do the two match?", "Yes, a perfect pair", "No, Y is shorter than X"] },
          { cells: ["Gametes made", "Eggs, every one with X", "Sperms, half with X and half with Y"] },
          { cells: ["Total chromosomes in a body cell", "46 (23 pairs)", "46 (23 pairs)"] },
        ],
      },
      practiceSet: [
        { prompt: "How many pairs of chromosomes in a human cell are not sex chromosomes?", answer: "22" },
        { prompt: "Which sex chromosome does a woman have two of?", answer: "X" },
        { prompt: "How many chromosomes does a human egg carry?", answer: "23" },
      ],
      pyqExampleId: "10dfc465-4c7f-4d27-878e-69074dbe7485",
      traps: [
        {
          title: "XX and XY swapped",
          body: "A woman is XX and a man is XY. The Y chromosome is found only in males.",
        },
        {
          title: "Pairs and chromosomes mixed up",
          body: "Humans have 46 chromosomes in 23 pairs. Do not write 46 pairs or 23 chromosomes for a body cell.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtshe-boygirl",
      name: "Sex determination in human beings",
      intuition:
        "The mother can only hand on an X. The father hands on an X or a Y, and both kinds of sperm are made in equal numbers. So it is like tossing a coin each time: the father's sperm decides, and the chance of a boy is the same as the chance of a girl.",
      definition:
        "- In human beings sex is **largely decided by genes**. (In a few reptiles the temperature of the eggs decides it, and snails can change sex.)\n" +
        "- **Mother XX:** all her eggs carry X.\n" +
        "- **Father XY:** half his sperms carry X and half carry Y.\n" +
        "- **X sperm + X egg → XX, a girl. Y sperm + X egg → XY, a boy.**\n" +
        "- So each child has an **equal (50%) chance** of being a boy or a girl, and the sex of the child depends on the **father's sperm**.\n" +
        "- **The line diagram:** write the parents (XY and XX) on one line, their gametes (X, Y and X) below, and the children (XX girl, XY boy) at the bottom, joined by lines.",
      formula: {
        label: "The cross",
        latex: "\\text{XY (father)} \\times \\text{XX (mother)} \\rightarrow 1\\ \\text{XX (girl)} : 1\\ \\text{XY (boy)}",
      },
      authoredExample: {
        prompt: "In a town, 1260 babies are born in a year. About how many of them are expected to be girls, and which parent's gamete decided each girl's sex?",
        steps: [
          "The father's sperms are X or Y in equal numbers, so half the babies are expected to be girls.",
          "1260 ÷ 2 = 630.",
          "A girl is XX: the sperm that fertilised the egg carried X.",
        ],
        answer: "About 630 girls; in each case the father's X sperm decided it",
      },
      selfCheckExample: {
        prompt: "Parents with two boys say their next baby is sure to be a girl. Are they right? Give the real chance.",
        steps: [
          "Each child is a fresh meeting of one egg (X) with one sperm (X or Y).",
          "Earlier children do not change the sperms, so the chance stays the same.",
        ],
        answer: "No. The chance of a girl is still one half (50%)",
      },
      practiceSet: [
        { prompt: "Which parent can pass on a Y chromosome?", answer: "Only the father" },
        { prompt: "What sex chromosome does every human egg carry?", answer: "X" },
        { prompt: "In which animals does the temperature of the eggs decide the sex?", answer: "In a few reptiles" },
      ],
      pyqExampleId: "184db411-cbda-4b52-9782-2fad58c1cf7a",
      traps: [
        {
          title: "The mother decides the sex",
          body: "Every egg carries X, so the mother cannot decide. Whether the sperm carries X or Y decides the sex.",
        },
        {
          title: "Words instead of a diagram",
          body: "When the question says draw a line diagram, show the parents, the gametes and the children joined by lines. A paragraph alone loses the diagram's marks.",
        },
        {
          title: "Only one kind of sperm",
          body: "A man makes two kinds of sperm, X and Y, in equal numbers. Showing only Y in the diagram leaves out the girls.",
        },
      ],
    },
  ],
};
