import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_HE_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Determination",
  title: "Human Chromosomes and Sex Determination",
  oneLineDefinition:
    "Humans have 23 pairs of chromosomes, one pair of them the sex chromosomes: women are XX and men XY, every egg carries X and half the sperms carry Y, so the chromosome the father gives decides whether the child is a girl or a boy.",
  whyItMatters:
    "4 questions. Two are written: the number of human chromosomes and how male and female chromosomes differ (2023), and how the sex of a child is decided, with the cross drawn (2024). Two are fill in the blanks: the chromosome behind a male child (2023) and the number of chromosome pairs in humans (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtshe-xy",
      name: "Human chromosomes, X and Y",
      intuition:
        "Picture the chromosomes as 23 pairs of socks. In 22 pairs the two socks match. In the last pair a woman has two matching long socks, X and X, while a man has one long sock, X, and one short one, Y.",
      definition:
        "- A human body cell has **46 chromosomes in 23 pairs**.\n" +
        "- **22 pairs** have a matching maternal and paternal copy (the autosomes). **One pair** is the **sex chromosomes**.\n" +
        "- **Women** have a perfect pair, both called **X**: they are **XX**.\n" +
        "- **Men** have a mismatched pair: one normal-sized **X** and one short **Y**: they are **XY**.\n" +
        "- The **Y chromosome** is the one that makes a child male.",
      table: {
        columns: ["Point", "Female", "Male"],
        rows: [
          { cells: ["Sex chromosomes", "XX, a perfect pair", "XY, a mismatched pair"] },
          { cells: ["Size of the two", "Both of normal size", "X normal, Y short"] },
          { cells: ["Kinds of gamete", "One kind: every egg has X", "Two kinds: half the sperms X, half Y"] },
          { cells: ["Chromosome for a male child", "Cannot give it", "Gives the Y"], pyqExampleId: "cb3d8ddf-d70e-4fbc-b5da-ddb11456a9b3", noteAmber: "Board 2023 asked: fill in the blank, the chromosome responsible for a male child" },
          { cells: ["Total in a body cell", "46 (23 pairs)", "46 (23 pairs)"], pyqExampleId: "53e0305c-bac6-4f2c-bb8b-26ff6b18a6f1", noteAmber: "Board 2026 asked: fill in the blank, the number of chromosome pairs in humans" },
        ],
      },
      practiceSet: [
        { prompt: "How many autosomes are there in one human egg?", answer: "22" },
        { prompt: "How many chromosomes does a human sperm carry?", answer: "23" },
        { prompt: "Which of the two sex chromosomes is shorter?", answer: "Y" },
      ],
      pyqExampleId: "369fd8c0-63a8-43d6-b523-faca8deab49d",
      traps: [
        {
          title: "46 pairs",
          body: "Humans have 46 chromosomes, which is 23 PAIRS. Writing 46 pairs doubles the number.",
        },
        {
          title: "The X for a boy",
          body: "Every child already gets an X from the mother. It is the Y from the father that makes the child male, so the blank wants Y.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtshe-sexcross",
      name: "How the sex of a child is decided",
      intuition:
        "The mother always hands on the same thing, an X. The father hands on an X or a Y, and both kinds of sperm are equally common. So for each child it is an even chance, and the father's sperm settles it.",
      definition:
        "- **Different species use different ways.** In a few reptiles, the temperature at which the fertilised eggs are kept decides male or female. Snails can change sex. In humans, sex is **largely decided by genes**.\n" +
        "- Mother **XX** makes eggs that all carry **X**. Father **XY** makes sperms of two kinds, **X** and **Y**, in equal numbers.\n" +
        "- **X sperm + X egg → XX, a girl. Y sperm + X egg → XY, a boy.**\n" +
        "- So **half the children are boys and half girls**, and the sex of the child depends on **what it inherits from the father**.",
      formula: {
        label: "The cross",
        latex: "\\text{XY (father)} \\times \\text{XX (mother)} \\rightarrow \\text{XX (girl)} : \\text{XY (boy)} = 1 : 1",
      },
      authoredExample: {
        prompt: "One sample from a man holds 200 million sperms. About how many carry a Y chromosome, and what will the child be if one of them fertilises the egg?",
        steps: [
          "A man is XY, so he makes X sperms and Y sperms in equal numbers.",
          "Half of 200 million is 100 million: about 100 million sperms carry Y.",
          "Every egg carries X, so a Y sperm with the egg gives XY.",
        ],
        answer: "About 100 million; the child will be a boy (XY)",
      },
      selfCheckExample: {
        prompt: "A girl has two X chromosomes. From whom did she get each of them?",
        steps: [
          "Every egg carries X, so one X came from her mother.",
          "She is a girl, so the sperm also carried X: the other X came from her father.",
        ],
        answer: "One X from her mother and one X from her father",
      },
      practiceSet: [
        { prompt: "Name one animal in which the temperature of the eggs decides the sex.", answer: "Some reptiles" },
        { prompt: "What chance does each child of a couple have of being a girl?", answer: "One half (50%)" },
        { prompt: "Which parent can give a Y chromosome?", answer: "Only the father" },
      ],
      pyqExampleId: "dea81d48-2bed-4f89-a58d-54c2fb02ab36",
      traps: [
        {
          title: "The mother blamed for a girl",
          body: "Every egg has X, so the mother cannot decide the sex. The father's sperm, X or Y, does.",
        },
        {
          title: "No diagram drawn",
          body: "The 2024 paper asked for the cross. Show the parents XX and XY, the gametes X and X, Y, and the children XX and XY. Words alone lose the diagram's marks.",
        },
        {
          title: "Sex is always genetic",
          body: "In humans it is largely genetic, but in a few reptiles the egg temperature decides and snails can change sex.",
        },
      ],
    },
  ],
};
