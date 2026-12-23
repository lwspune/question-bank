import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PR_COINS_NOTE: SubtopicNote = {
  subtopicName: "Probability with Cards, Dice and Coins",
  title: "Probability with Coins, Dice and Cards: Counting Equally Likely Outcomes",
  oneLineDefinition:
    "The probability of an event is the number of outcomes in its favour divided by the number of all equally likely outcomes; a coin has 2, a die 6, two dice 36 and a deck of cards 52.",
  whyItMatters:
    "5 questions, all one-mark parts. 2023 asked three: a number more than 4 on one die (MCQ), a total of 7 on two dice (a blank) and a ten from a deck of 52 cards. 2025 asked for a number more than 5 on one die, and 2026 the probability of a head on one toss of a coin.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpr-classical",
      name: "Probability as favourable outcomes over all outcomes",
      intuition:
        "Before a coin lands, neither face has any advantage, so each side gets an equal share of the chance. With six faces on a die, each face gets one share out of six. To find the chance of an event, count the shares that suit it.",
      definition:
        "- An **experiment** gives an outcome; the outcomes are **equally likely** when none is favoured over another.\n" +
        "- An **event** E is a set of outcomes. The outcomes in it are the **favourable** outcomes.\n" +
        "- **Theoretical probability:** \\(P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{number of all possible outcomes}}\\).\n" +
        "- One coin: 2 outcomes (head, tail). One die: 6 outcomes (1, 2, 3, 4, 5, 6).\n" +
        "- An event with only one outcome is an **elementary event**. The probabilities of all the elementary events of an experiment add up to 1.\n" +
        "- Write the favourable outcomes out in a list before you count them.",
      formula: {
        label: "Probability of an event E",
        latex: "P(E) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}",
      },
      authoredExample: {
        prompt: "A die is thrown once. Find the probability of getting a prime number.",
        steps: [
          "All outcomes: 1, 2, 3, 4, 5, 6, so there are 6 equally likely outcomes.",
          "Prime numbers among them: 2, 3, 5, so there are 3 favourable outcomes.",
          "\\(P(\\text{prime}) = \\dfrac{3}{6}\\).",
        ],
        answer: "\\(P(\\text{prime}) = \\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "A die is thrown once. Find the probability of getting a multiple of 3.",
        steps: [
          "Favourable outcomes: 3 and 6, that is 2 out of 6.",
        ],
        answer: "\\(\\dfrac{2}{6} = \\dfrac{1}{3}\\)",
      },
      practiceSet: [
        {
          prompt: "A die is thrown once. Find the probability of getting a factor of 6.",
          answer: "Factors 1, 2, 3, 6: \\(\\dfrac{4}{6} = \\dfrac{2}{3}\\)",
        },
        {
          prompt: "A die is thrown once. Find the probability of getting a number less than 3.",
          answer: "1 and 2: \\(\\dfrac{2}{6} = \\dfrac{1}{3}\\)",
        },
      ],
      pyqExampleId: "2b6d077b-1f1f-494f-8193-14f754573f8a",
      traps: [
        {
          title: "Counting \"more than\" as \"at least\"",
          body: "\"More than 3\" on a die means 4, 5, 6 only. \"At least 3\" also takes in 3 itself. List the numbers before you count them.",
        },
        {
          title: "Leaving the answer unsimplified or as a count",
          body: "A probability is a fraction, not a number of outcomes. Write \\(\\dfrac{3}{6}\\) in lowest terms as \\(\\dfrac{1}{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpr-two-dice",
      name: "Two dice thrown together: 36 outcomes",
      intuition:
        "Throw a red die and a blue die. For each of the 6 numbers on the red one, the blue one can show any of its 6. So there are 6 × 6 pairs in all, and each pair is just as likely as any other.",
      definition:
        "- Write each outcome as a pair (first die, second die): (1, 1), (1, 2), and so on up to (6, 6).\n" +
        "- There are \\(6 \\times 6 = 36\\) equally likely pairs.\n" +
        "- (2, 5) and (5, 2) are **different** outcomes, and both must be counted.\n" +
        "- Totals run from 2 to 12. The total 7 has the most pairs (6 of them); 2 and 12 have one pair each.\n" +
        "- A **doublet** is a pair with the same number on both dice: there are 6.",
      formula: {
        label: "Two dice",
        latex: "\\text{total outcomes} = 6 \\times 6 = 36",
      },
      authoredExample: {
        prompt: "Two dice are thrown together. Find the probability that the total is 9.",
        steps: [
          "Total outcomes: 36.",
          "Pairs with total 9: (3, 6), (4, 5), (5, 4), (6, 3), so 4 favourable outcomes.",
          "\\(P(\\text{total } 9) = \\dfrac{4}{36}\\).",
        ],
        answer: "\\(\\dfrac{1}{9}\\)",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown together. Find the probability of a doublet (the same number on both).",
        steps: [
          "Doublets: (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6), that is 6 of the 36 pairs.",
        ],
        answer: "\\(\\dfrac{6}{36} = \\dfrac{1}{6}\\)",
      },
      practiceSet: [
        {
          prompt: "Two dice are thrown together. Find the probability that the total is 11.",
          answer: "(5, 6) and (6, 5): \\(\\dfrac{2}{36} = \\dfrac{1}{18}\\)",
        },
        {
          prompt: "Two dice are thrown together. Find the probability that the total is less than 4.",
          answer: "(1, 1), (1, 2), (2, 1): \\(\\dfrac{3}{36} = \\dfrac{1}{12}\\)",
        },
        {
          prompt: "Two dice are thrown together. Find the probability that the total is 13.",
          answer: "0, because the largest total is 12.",
        },
      ],
      pyqExampleId: "6710993a-bc02-47e0-8c7e-9aafe07cc8fb",
      traps: [
        {
          title: "Taking 12 or 11 as the number of outcomes",
          body: "There are 11 possible totals, but they are not equally likely. Count the 36 ordered pairs, never the totals.",
        },
        {
          title: "Counting (3, 6) and (6, 3) once",
          body: "The two dice are different, so (3, 6) and (6, 3) are two separate outcomes. Leaving one out halves your count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtmpr-deck",
      name: "A deck of 52 playing cards",
      intuition:
        "Card questions are just counting questions, once you know how the deck is built. Learn the four numbers below and every card question becomes a fraction over 52.",
      definition:
        "- A deck has **52 cards** in **4 suits** of 13 each: spades, hearts, diamonds and clubs.\n" +
        "- Hearts and diamonds are **red**; spades and clubs are **black**. So 26 cards are red and 26 black.\n" +
        "- Each suit has ace, king, queen, jack and the number cards 10 down to 2.\n" +
        "- Kings, queens and jacks are the **face cards**: 3 in each suit, 12 in all.\n" +
        "- Each value (an ace, a king, a 7) appears once in every suit, so there are **4** of it.",
      table: {
        columns: ["Kind of card", "How many in 52", "Probability of one draw"],
        rows: [
          {
            cells: ["A given suit (for example spades)", "13", "\\(\\dfrac{13}{52} = \\dfrac{1}{4}\\)"],
          },
          {
            cells: ["Red cards (or black cards)", "26", "\\(\\dfrac{26}{52} = \\dfrac{1}{2}\\)"],
          },
          {
            cells: ["Face cards", "12", "\\(\\dfrac{12}{52} = \\dfrac{3}{13}\\)"],
          },
          {
            cells: ["One value, such as aces", "4", "\\(\\dfrac{4}{52} = \\dfrac{1}{13}\\)"],
            noteAmber: "Board 2023 asked for the probability of drawing one such value from 52 cards.",
            pyqExampleId: "508b774d-e1ea-4f8c-9487-e3322f7ec653",
          },
          {
            cells: ["A red face card", "6", "\\(\\dfrac{6}{52} = \\dfrac{3}{26}\\)"],
          },
        ],
      },
      pyqExampleId: "508b774d-e1ea-4f8c-9487-e3322f7ec653",
      practiceSet: [
        {
          prompt: "One card is drawn from a well shuffled deck of 52 cards. Find the probability that it is a red king.",
          answer: "There are 2 red kings: \\(\\dfrac{2}{52} = \\dfrac{1}{26}\\)",
        },
        {
          prompt: "One card is drawn from a well shuffled deck of 52 cards. Find the probability that it is not a face card.",
          answer: "\\(52 - 12 = 40\\) cards: \\(\\dfrac{40}{52} = \\dfrac{10}{13}\\)",
        },
      ],
      traps: [
        {
          title: "Forgetting that aces are not face cards",
          body: "Face cards are only the kings, queens and jacks, 12 cards. An ace is not a face card.",
        },
        {
          title: "Counting 13 of each value",
          body: "13 is the number of cards in a suit. A single value such as a queen occurs once per suit, so there are only 4 of it.",
        },
      ],
    },
  ],
};
