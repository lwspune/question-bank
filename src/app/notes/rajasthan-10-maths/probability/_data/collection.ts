import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PR_COLLECTION_NOTE: SubtopicNote = {
  subtopicName: "Probability from a Collection of Objects",
  title: "Probability from a Collection: Marbles, Balls and Labelled Faces",
  oneLineDefinition:
    "When one object is drawn at random from a collection, each object is one outcome, so the probability of a colour or a label is how many objects carry it divided by how many there are in all.",
  whyItMatters:
    "5 questions, from 2023 to 2026. Three are written answers: a box of marbles in 2023 and again in 2026 (one colour, then \"not\" a colour), and a die whose faces carry letters in 2024. Two are one-mark parts from 2025: a white ball from a bag of red and white balls, and a number more than 5 on a die.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpr-bag-draw",
      name: "Drawing one object from a bag or box",
      intuition:
        "Number every marble in the box. Drawing at random means each numbered marble is equally likely to come out. So the chance of a colour is just the share of the marbles that have that colour.",
      definition:
        "- **Step 1:** add up all the objects. This is the total number of outcomes.\n" +
        "- **Step 2:** count the objects that suit the event.\n" +
        "- **Step 3:** divide, and write the fraction in lowest terms.\n" +
        "- For \"**not** a colour\", either add the other colours or use \\(1 - P(\\text{that colour})\\).\n" +
        "- Working back: if the probability and one count are known, the total follows. For example \\(P(\\text{red}) = \\dfrac{\\text{red}}{\\text{total}}\\) gives the total from the red count.",
      formula: {
        label: "One object drawn at random",
        latex: "P(\\text{colour}) = \\dfrac{\\text{objects of that colour}}{\\text{all objects}}",
      },
      authoredExample: {
        prompt: "A bag has 5 red, 9 yellow and 6 green balls. One ball is drawn at random. Find the probability that it is (i) yellow (ii) not green.",
        steps: [
          "Total balls \\(= 5 + 9 + 6 = 20\\).",
          "(i) \\(P(\\text{yellow}) = \\dfrac{9}{20}\\).",
          "(ii) \\(P(\\text{green}) = \\dfrac{6}{20}\\), so \\(P(\\text{not green}) = 1 - \\dfrac{6}{20} = \\dfrac{14}{20} = \\dfrac{7}{10}\\).",
        ],
        answer: "(i) \\(\\dfrac{9}{20}\\) (ii) \\(\\dfrac{7}{10}\\)",
      },
      selfCheckExample: {
        prompt: "A jar has 11 white beads and 4 black beads. One bead is taken out at random. Find the probability that it is black.",
        steps: [
          "Total beads \\(= 11 + 4 = 15\\).",
        ],
        answer: "\\(\\dfrac{4}{15}\\)",
      },
      practiceSet: [
        {
          prompt: "A box has 12 pens, of which 3 do not write. One pen is picked at random. Find the probability that it writes.",
          answer: "\\(\\dfrac{9}{12} = \\dfrac{3}{4}\\)",
        },
        {
          prompt: "A bag has 7 red balls and some blue balls. The probability of drawing a red ball is \\(\\dfrac{7}{16}\\). How many blue balls are in the bag?",
          answer: "Total \\(= 16\\), so there are \\(16 - 7 = 9\\) blue balls.",
        },
      ],
      pyqExampleId: "5068e2d8-9282-4823-8de4-401034379f8a",
      traps: [
        {
          title: "Dividing by the other colours only",
          body: "The bottom of the fraction is ALL the objects in the bag, the colour you want included. Dividing red by \"the rest\" gives a ratio, not a probability.",
        },
        {
          title: "Adding the colours wrong",
          body: "Write the total as a separate first line, such as \\(5 + 9 + 6 = 20\\). One slip there spoils both parts of the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpr-labelled-faces",
      name: "Faces, cards or slips that repeat a label",
      intuition:
        "If a die has the same mark on two of its faces, that mark has two chances out of six, not one. Count faces, not different marks.",
      definition:
        "- The outcomes are the **faces** (or cards, or slips), and each is equally likely.\n" +
        "- A label printed on k of n faces has probability \\(\\dfrac{k}{n}\\).\n" +
        "- The bottom of the fraction stays the number of faces even when some labels repeat.\n" +
        "- The same rule works for numbered cards: count how many cards suit the event and divide by how many cards there are.",
      formula: {
        label: "A label on k of n faces",
        latex: "P(\\text{label}) = \\dfrac{k}{n}",
        symbols: [
          { symbol: "\\(k\\)", meaning: "number of faces that carry the label" },
          { symbol: "\\(n\\)", meaning: "total number of faces" },
        ],
      },
      authoredExample: {
        prompt: "The six faces of a die show 1, 1, 2, 3, 3, 3. The die is thrown once. Find the probability of getting (i) 3 (ii) 1.",
        steps: [
          "There are 6 faces, all equally likely.",
          "(i) 3 is on three faces: \\(P(3) = \\dfrac{3}{6} = \\dfrac{1}{2}\\).",
          "(ii) 1 is on two faces: \\(P(1) = \\dfrac{2}{6} = \\dfrac{1}{3}\\).",
        ],
        answer: "(i) \\(\\dfrac{1}{2}\\) (ii) \\(\\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Twenty cards are numbered 1 to 20. One card is drawn at random. Find the probability that its number is a multiple of 4.",
        steps: [
          "Multiples of 4: 4, 8, 12, 16, 20, that is 5 cards out of 20.",
        ],
        answer: "\\(\\dfrac{5}{20} = \\dfrac{1}{4}\\)",
      },
      practiceSet: [
        {
          prompt: "The letters of the word SCHOOL are written on six cards, one letter a card. One card is picked at random. Find the probability that it shows O.",
          answer: "O is on 2 of the 6 cards: \\(\\dfrac{2}{6} = \\dfrac{1}{3}\\)",
        },
        {
          prompt: "An ordinary die is thrown once. Find the probability of getting a number more than 2.",
          answer: "3, 4, 5, 6: \\(\\dfrac{4}{6} = \\dfrac{2}{3}\\)",
        },
      ],
      pyqExampleId: "4886fcb8-14ef-4366-afef-f06cc512fc4c",
      traps: [
        {
          title: "Counting different labels instead of faces",
          body: "A die with only three different marks still has 6 faces. The total outcomes are 6, not 3.",
        },
        {
          title: "Forgetting the repeated face",
          body: "If a label appears twice, both faces are favourable. Count every face that carries it.",
        },
      ],
    },
  ],
};
