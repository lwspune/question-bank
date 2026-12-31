import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_FI_DICE_NOTE: SubtopicNote = {
  subtopicName: "Dice and Cubes",
  title: "Dice and Cubes",
  oneLineDefinition:
    "Finding opposite faces of a cube from its views or its net.",
  whyItMatters:
    "6 questions, 2 of them EASY. A face you can see next to another can never be opposite it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrfi-views",
      name: "Opposite faces from views",
      intuition:
        "Three faces seen together are neighbours. Collect the neighbours of one face, and the one that never appears with it is its opposite.",
      definition:
        "- **Standard dice**: opposite faces add to 7 (1 and 6, 2 and 5, 3 and 4). Use it only when the dice is called standard.\n" +
        "- **Neighbour rule**: a face has 4 neighbours and 1 opposite.\n" +
        "- **Common face**: if two views share a face, go round it in the same direction in both.\n" +
        "- **Ring of four**: in the ring around a face, opposites are two steps apart.",
      formula: {
        label: "Standard dice",
        latex: "\\text{face}+\\text{opposite}=7",
      },
      authoredExample: {
        prompt: "A dice with faces 1 to 6 is seen twice. View one shows 1, 2 and 3. View two shows 1, 4 and 5. Which face is opposite 1?",
        steps: [
          "1 is next to 2, 3, 4 and 5.",
          "Only 6 is left.",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Going round face P, the four side faces in order are Q, R, S and T. Which face is opposite R?",
        steps: [
          "Opposites in a ring are two steps apart.",
          "R, then S, then T.",
        ],
        answer: "T",
      },
      practiceSet: [
        { prompt: "Standard dice: opposite of 1?", answer: "6" },
        { prompt: "Standard dice: opposite of 3?", answer: "4" },
        { prompt: "Ring K, L, M, N: opposite of K?", answer: "M" },
        { prompt: "Faces seen together: can they be opposite?", answer: "No" },
      ],
      pyqExampleId: "4494c637-8d83-4481-ac1f-81d1fbc55b93",
      traps: [
        {
          title: "Using 7 on any dice",
          body: "The sum of 7 holds only for a standard dice. For letters or symbols use the views.",
        },
        {
          title: "A neighbour chosen",
          body: "An option showing a face that appears beside the given one in some view cannot be the opposite. Cross out all seen neighbours first.",
        },
        {
          title: "Wrong direction round",
          body: "Read the faces round the common face clockwise in every view. Mixing directions swaps the two opposite pairs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-nets",
      name: "Opposite faces in a net",
      intuition:
        "When a net folds, squares that are one square apart in a straight line end up facing each other.",
      definition:
        "- **Straight line rule**: in a row or column of squares, the 1st and 3rd are opposite, and so are the 2nd and 4th.\n" +
        "- **Touching squares**: two squares sharing an edge are never opposite.\n" +
        "- **Side flaps**: the squares left over form the third pair.\n" +
        "- **Three pairs**: after finding two pairs, the last two faces are opposite.",
      visualizationSlug: "imat-cube-net-fold",
      formula: {
        label: "Straight strip of four",
        latex: "1\\leftrightarrow 3,\\quad 2\\leftrightarrow 4",
      },
      authoredExample: {
        prompt: "A net has a column of four squares P, Q, R, S from top to bottom. Square M joins P on the left and N joins P on the right. Name the three opposite pairs.",
        steps: [
          "In the column, P faces R and Q faces S.",
          "The two flaps face each other.",
        ],
        answer: "P with R, Q with S, M with N",
      },
      selfCheckExample: {
        prompt: "A column reads 1, 2, 3, 4 and faces 5 and 6 are the side flaps. Which face is opposite 2?",
        steps: [
          "Skip one square down the column.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Column A, B, C, D: opposite of A?", answer: "C" },
        { prompt: "Column A, B, C, D: opposite of D?", answer: "B" },
        { prompt: "Are squares that share an edge opposite?", answer: "No" },
        { prompt: "How many pairs of opposite faces has a cube?", answer: "3" },
      ],
      pyqExampleId: "dced5f76-799e-4c46-93dc-698e56fd7292",
      traps: [
        {
          title: "Ends of the strip",
          body: "The two end squares of a strip of four are not opposite: they meet along an edge after folding. Skip exactly one square.",
        },
        {
          title: "Picking a touching square",
          body: "A square next to the given one in the net is a neighbour, however far it moves while folding.",
        },
      ],
    },
  ],
};
