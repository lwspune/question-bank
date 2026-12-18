import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_HE_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination in Humans",
  oneLineDefinition:
    "Every egg carries an X chromosome and half the sperms carry X and half Y; an X sperm gives a girl (XX) and a Y sperm a boy (XY), so the father's sperm decides the child's sex.",
  whyItMatters:
    "2 questions, both long answers in 2026: sex determination in humans with a diagram. Marks go to the chromosome numbers, the X and Y in each gamete, and the cross drawn out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utshe-sex",
      name: "Sex determination in humans",
      intuition:
        "The mother can only hand on an X. The father can hand on an X or a Y, and which one wins the race to the egg settles whether the baby is a girl or a boy.",
      definition:
        "- **Sex determination:** deciding whether an individual will be male or female. In humans it is **genetic**, set by the sex chromosomes at fertilisation.\n" +
        "- A human cell has **23 pairs** of chromosomes: **22 pairs of autosomes** and **1 pair of sex chromosomes**.\n" +
        "- A woman has a matched pair, **XX**; a man a mismatched pair, **XY**, the Y being short.\n" +
        "- All eggs carry X. Half the sperms carry X and half carry Y. So the chance of a boy or a girl is **equal**, 50% each.\n" +
        "- In some animals sex is set by the surroundings: the temperature at which the eggs of some reptiles are kept decides the sex.",
      formula: {
        label: "The cross",
        latex: "\\text{XX (mother)} \\times \\text{XY (father)} \\rightarrow \\text{XX, XX, XY, XY} = 1 \\text{ girl} : 1 \\text{ boy}",
      },
      authoredExample: {
        prompt: "A couple has three daughters. What is the chance that their fourth child is a boy?",
        steps: [
          "Each child's sex is decided afresh at fertilisation, whichever sperm reaches the egg.",
          "The egg carries X; the sperm carries X or Y with equal chance.",
          "Earlier children do not change this, so the chance of XY is still one half.",
        ],
        answer: "50%, the same as for every child",
      },
      practiceSet: [
        { prompt: "How many autosomes are there in a human cell?", answer: "22 pairs (44)" },
        { prompt: "Which sex chromosome does every egg carry?", answer: "X" },
        { prompt: "Who decides the sex of the child, the mother or the father?", answer: "The father, through the sperm (X or Y)" },
      ],
      pyqExampleId: "da6ceb21-fae4-4533-b518-3eb0afa685f1",
      traps: [
        {
          title: "The mother decides the sex",
          body: "Every egg has X. The sperm carries X or Y, so the FATHER's sperm decides.",
        },
        {
          title: "Process without the diagram",
          body: "The marks include the cross: parents XX and XY, gametes X, X and X, Y, and children XX, XX, XY, XY.",
        },
      ],
    },
  ],
};
