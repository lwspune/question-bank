import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_HE_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination: Genes and Temperature",
  oneLineDefinition:
    "In humans the sex of a child is decided by the sex chromosome in the father's sperm, X for a girl and Y for a boy, while in a few reptiles such as turtles the temperature at which the eggs are kept decides it.",
  whyItMatters:
    "2 questions, both written. In 2025 the paper asked how the sex of a human child is decided, with a second part on how to tell a dominant trait from a recessive one. In 2026 it asked why male turtles on the sea shore are becoming fewer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktshe-xycross",
      name: "Sex determination in humans",
      intuition:
        "The mother's eggs are all alike: every one carries an X. The father's sperms come in two kinds, X and Y, in equal numbers. Which kind reaches the egg first settles whether the baby is a girl or a boy.",
      definition:
        "- Humans have **23 pairs** of chromosomes. One pair is the **sex chromosomes**.\n" +
        "- A woman has a perfect pair, **XX**. A man has a mismatched pair, **XY**: one normal X and one short Y.\n" +
        "- Every **egg** carries an X. Half the **sperms** carry X and half carry Y.\n" +
        "- **X sperm + X egg → XX, a girl. Y sperm + X egg → XY, a boy.**\n" +
        "- So the sex of the child depends on the chromosome it gets **from the father**, and each child has an equal chance of being a boy or a girl.",
      formula: {
        label: "Parents and children",
        latex: "\\text{XX} \\times \\text{XY} \\rightarrow \\text{XX (girl)} : \\text{XY (boy)} = 1 : 1",
      },
      authoredExample: {
        prompt: "A couple already has two sons. What is the chance that their third child will be a girl? Explain with the chromosomes.",
        steps: [
          "The mother gives an X in every egg.",
          "The father makes X sperms and Y sperms in equal numbers.",
          "Each child is a fresh event: the earlier sons do not change the sperms.",
          "An X sperm gives XX, a girl, and is half of all sperms.",
        ],
        answer: "One in two (50%), the same as for every child",
      },
      selfCheckExample: {
        prompt: "In a hospital, 900 babies are born in a year. About how many are expected to be boys?",
        steps: [
          "Half the sperms carry Y, so about half the children are XY.",
          "900 ÷ 2 = 450.",
        ],
        answer: "About 450",
      },
      practiceSet: [
        { prompt: "Which chromosome in the sperm gives a baby boy?", answer: "Y" },
        { prompt: "How many kinds of egg, by sex chromosome, does a woman make?", answer: "One kind: every egg carries X" },
        { prompt: "How many pairs of chromosomes does a human body cell have?", answer: "23 pairs" },
      ],
      pyqExampleId: "818a28a5-e3e9-44d0-9fc3-6ec06a8b4461",
      traps: [
        {
          title: "The mother held responsible",
          body: "Every egg carries an X, so no choice comes from the mother's side. The sperm settles it: an X sperm gives a girl, a Y sperm a boy.",
        },
        {
          title: "A sex question with no cross",
          body: "\"Explain\" in a long answer wants the cross shown: parents XX and XY, gametes X and X or Y, children XX and XY. Words alone lose the cross's marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktshe-temperature",
      name: "When temperature decides sex",
      intuition:
        "For a turtle egg buried in warm sand, the heat of the nest works like a switch. A warmer nest turns more eggs into females, so a hotter shore means fewer males.",
      definition:
        "- Different animals decide sex in different ways.\n" +
        "- **Humans:** largely by genes, through the X and Y chromosomes.\n" +
        "- **A few reptiles, such as turtles:** by the **temperature** at which the fertilised eggs are kept. In turtles, warmer nests give more females.\n" +
        "- **Snails:** can change sex.\n" +
        "- So a rise in the temperature of nesting beaches, as with global warming, gives **fewer male turtles**.",
      table: {
        columns: ["Animal", "What decides the sex"],
        rows: [
          { cells: ["Humans", "Sex chromosomes: XX girl, XY boy"] },
          { cells: ["Turtles and a few other reptiles", "Temperature of the fertilised eggs; warmer nests give more females"], pyqExampleId: "58b9b813-be97-49e5-a2ef-90740f2ae558", noteAmber: "Board 2026 asked: why the number of male turtles on the sea shore is falling" },
          { cells: ["Snails", "Can change sex"] },
        ],
      },
      practiceSet: [
        { prompt: "Name one group of animals in which the temperature of the eggs decides the sex.", answer: "A few reptiles, such as turtles" },
        { prompt: "Name an animal that can change its sex.", answer: "The snail" },
      ],
      pyqExampleId: "58b9b813-be97-49e5-a2ef-90740f2ae558",
      traps: [
        {
          title: "Every animal works like humans",
          body: "Only in some animals do chromosomes decide sex. In turtles the egg temperature decides it, and snails can change sex.",
        },
      ],
    },
  ],
};
