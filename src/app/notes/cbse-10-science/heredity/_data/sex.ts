import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_HE_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Sex Determination",
  oneLineDefinition:
    "In humans, a mother's eggs all carry X, while half a father's sperms carry X and half Y, so the sperm decides the sex of the child with an even chance; in some animals sex is not genetic at all, as in reptiles whose egg temperature decides it.",
  whyItMatters:
    "42 questions, forty-one of them from the board papers. Sex determination in humans and in animals where it is not genetic were each asked every year from 2022 to 2026: the flow chart showing the 50 : 50 chance, why the father and not the mother decides, the mismatched XY pair, the chromosomes of the zygote (44 + XX or 44 + XY), and the reptiles and snails whose sex is not set by genes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctshe-sex-human",
      name: "Sex determination in humans",
      intuition:
        "Every egg brings an X. The sperm brings either an X or a Y, and there are as many of one kind as the other. So it is the sperm that tips the balance, and each time it is a coin toss.",
      definition:
        "- Humans have **46 chromosomes (23 pairs)**: **22 pairs** of **autosomes** and **one pair** of **sex chromosomes**.\n" +
        "- **Women** have a **perfect pair, XX**. **Men** have a **mismatched pair, XY**: the X is of normal size, the **Y is much shorter**.\n" +
        "- All eggs carry **X**. Sperms are of **two kinds**, X-carrying and Y-carrying, in equal numbers.\n" +
        "- **X sperm + X egg = XX, a girl**; **Y sperm + X egg = XY, a boy**. The zygote has **44 + XX** or **44 + XY**.\n" +
        "- So the sex of the child depends on **what it inherits from the father**, is fixed at **fertilisation**, and the chance is **50 : 50** each time. The mother is not responsible, and a run of daughters does not mean the father makes no Y sperms.",
      formula: {
        label: "Sex of the child",
        latex: "\\underbrace{XY}_{\\text{father}} \\times \\underbrace{XX}_{\\text{mother}} \\rightarrow X + X = XX\\ (\\text{girl}),\\ \\ Y + X = XY\\ (\\text{boy})",
      },
      authoredExample: {
        prompt: "With a flow chart, show that the chance of a boy or a girl is 50 : 50.",
        steps: [
          "Father (44 + XY) makes two kinds of sperm in equal numbers: 22 + X and 22 + Y.",
          "Mother (44 + XX) makes one kind of egg: 22 + X.",
          "X sperm + X egg gives 44 + XX, a girl; Y sperm + X egg gives 44 + XY, a boy.",
          "Since the two kinds of sperm are equal in number, each outcome has a 50% chance.",
        ],
        answer: "Girl (XX) and boy (XY) are equally likely, 50 : 50",
      },
      selfCheckExample: {
        prompt: "Does a male child inherit his X chromosome from his father?",
        steps: [
          "A boy is XY.",
          "His Y must come from the father, so his X comes from the mother.",
        ],
        answer: "No, from his mother",
      },
      practiceSet: [
        { prompt: "Which pair of sex chromosomes determines a male?", answer: "XY" },
        { prompt: "What is the chromosome combination of a zygote formed when a Y-bearing sperm fertilises the egg?", answer: "44 + XY" },
        { prompt: "Why do all the gametes of a human female carry an X chromosome?", answer: "She has a perfect XX pair, so every egg gets an X" },
        { prompt: "How many sex chromosomes does a human cell have?", answer: "Two (one pair)" },
      ],
      pyqExampleId: "0fd3c0ce-1c1c-47c8-a7db-0d479af76930",
      traps: [
        {
          title: "22 + XY for the zygote",
          body: "A zygote has 44 autosomes; 22 + X or 22 + Y is a gamete (boards 2023 and 2026).",
        },
        {
          title: "The mother decides",
          body: "Every egg carries X; the father's sperm decides (board 2024).",
        },
        {
          title: "A boy's X from his father",
          body: "A boy's X comes from his mother; his father gives the Y (board 2023).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctshe-sex-environment",
      name: "Animals whose sex is not genetically determined",
      intuition:
        "Not every animal settles its sex by chromosomes. For some reptiles the nest temperature does it, and a snail can even change sex during its life.",
      definition:
        "- The mechanism that decides the sex of an individual is **sex determination**. In humans it is **genetic**; in some animals it is not.\n" +
        "- In **some reptiles**, the **temperature** at which the fertilised eggs are kept decides whether the young will be male or female.\n" +
        "- In some animals, such as **snails**, individuals can **change sex** during their life.\n" +
        "- So the sex of an animal is **not always genetically determined**.",
      table: {
        columns: ["Animal", "Sex decided by"],
        rows: [
          { cells: ["Humans", "Sex chromosomes (XX, XY)"] },
          {
            cells: ["Some reptiles", "Temperature of the fertilised eggs"],
            pyqExampleId: "87e60f17-941a-4ebc-921e-9ac4e7ea4d0f",
          },
          { cells: ["Snails", "Can change sex during life"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two examples showing that sex is not always genetically determined.", answer: "Some reptiles (egg temperature decides) and snails (can change sex)" },
        { prompt: "Sex determination depends on the environment in which group: birds, amphibians, reptiles or fishes?", answer: "Reptiles" },
      ],
      pyqExampleId: "c33e6088-715e-44c9-82df-634ba70e68d4",
      traps: [
        {
          title: "Calling all animals genetic",
          body: "Reptiles and snails are the textbook exceptions; quote one example from each.",
        },
      ],
    },
  ],
};
