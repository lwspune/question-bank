import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PR_CARDS_NOTE: SubtopicNote = {
  subtopicName: "Probability with Cards, Dice and Coins",
  title: "Probability with Cards, Dice and Coins",
  oneLineDefinition:
    "A coin has 2 outcomes, a die 6, two dice 36 and a pack of cards 52; count the favourable ones in that fixed list.",
  whyItMatters:
    "16 questions, the busiest page of the chapter. Half are one-mark MCQs on a single die or coin: an even or odd number, a number greater than 4. Others use two dice or two coins: a doublet, a sum of 7, a sum below 7, a 6 at least once. The card questions ask for a red king, a black ace or a face card.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpr-die",
      name: "One die or one coin",
      intuition:
        "A coin has two equally likely faces and a die six. Write the favourable faces out in full; with only six, nothing should be missed.",
      definition:
        "- Coin: {H, T}, so P(head) = \\(\\tfrac{1}{2}\\).\n" +
        "- Die: {1, 2, 3, 4, 5, 6}.\n" +
        "- Even {2, 4, 6} and odd {1, 3, 5}: each \\(\\tfrac{1}{2}\\). Prime {2, 3, 5}: \\(\\tfrac{1}{2}\\).\n" +
        "- \"Greater than 4\" means 5 and 6 only; \"at least 4\" includes 4.\n" +
        "- A die with letters or repeated numbers on its faces still has 6 faces: count the faces that show the wanted mark.",
      formula: {
        label: "One die",
        latex: "P(E) = \\frac{\\text{favourable faces}}{6}",
      },
      authoredExample: {
        prompt: "A die is thrown once. Find the probability of a number less than 5.",
        steps: ["Favourable: 1, 2, 3, 4, four faces out of 6."],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "A die has faces 1, 1, 2, 3, 3, 3. Find the probability of getting 3.",
        steps: ["Three of the six faces show 3."],
        answer: "\\(\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "One die: probability of a prime number?", answer: "\\(\\dfrac{3}{6} = \\dfrac{1}{2}\\)" },
        { prompt: "One die: probability of a number that is at least 5?", answer: "\\(\\dfrac{1}{3}\\)" },
      ],
      pyqExampleId: "c7bba0c2-802b-45e3-b0ba-3ebe9a9cb81e",
      traps: [
        {
          title: "1 is not a prime",
          body: "The primes on a die are 2, 3 and 5. Counting 1 gives 4/6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpr-two-dice",
      name: "Two dice or two coins",
      intuition:
        "Two dice give 6 × 6 = 36 equally likely ordered pairs. Draw the 6 by 6 grid (or the sums table) and count the boxes that work.",
      definition:
        "- Two coins: {HH, HT, TH, TT}, 4 outcomes. At least one head: 3 of them.\n" +
        "- Two dice: 36 ordered pairs; (2, 5) and (5, 2) are different.\n" +
        "- **Doublets** (same number on both): 6, so \\(\\tfrac{6}{36} = \\tfrac{1}{6}\\).\n" +
        "- Ways to get each sum: 2 and 12 have 1, 3 and 11 have 2, 4 and 10 have 3, 5 and 9 have 4, 6 and 8 have 5, 7 has 6.\n" +
        "- **At least once:** use the complement, \\(1 - P(\\text{never})\\).",
      formula: {
        label: "Two dice",
        latex: "P(E) = \\frac{\\text{favourable pairs}}{36}",
      },
      authoredExample: {
        prompt: "Two dice are thrown together. Find the probability that the sum is 8.",
        steps: [
          "Pairs: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), five pairs.",
          "\\(P = \\dfrac{5}{36}\\).",
        ],
        answer: "\\(\\dfrac{5}{36}\\)",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown. Find the probability that the product of the numbers is 6.",
        steps: ["(1, 6), (2, 3), (3, 2), (6, 1): four pairs out of 36."],
        answer: "\\(\\dfrac{1}{9}\\)",
      },
      practiceSet: [
        { prompt: "Two coins: probability of exactly one head?", answer: "\\(\\dfrac{2}{4} = \\dfrac{1}{2}\\)" },
        { prompt: "Two dice: probability that the numbers are different?", answer: "\\(1 - \\dfrac{1}{6} = \\dfrac{5}{6}\\)" },
        { prompt: "Two dice: probability that the sum is more than 9?", answer: "3 + 2 + 1 = 6 pairs, \\(\\dfrac{1}{6}\\)" },
      ],
      pyqExampleId: "7ed2b0d5-05f1-43ed-9448-68b1b45c7687",
      traps: [
        {
          title: "Counting 21 outcomes",
          body: "Treating (1, 2) and (2, 1) as one outcome gives 21 pairs that are not equally likely. Always use the 36 ordered pairs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpr-cards",
      name: "A pack of 52 cards",
      intuition:
        "Know the pack's layout and every card question becomes a count: 4 suits of 13, two red and two black, with 3 face cards in each suit.",
      definition:
        "- **4 suits** of 13: spades ♠ and clubs ♣ (black), hearts ♥ and diamonds ♦ (red). So 26 red, 26 black.\n" +
        "- Each suit: ace, 2 to 10, jack, queen, king.\n" +
        "- **Face cards:** jack, queen, king: 3 per suit, 12 in all.\n" +
        "- 4 of each rank: 4 kings, 4 aces; 2 red kings, 2 black aces.\n" +
        "- A standard pack of 52 has **no joker**.",
      formula: {
        label: "One card",
        latex: "P(E) = \\frac{\\text{favourable cards}}{52}",
      },
      authoredExample: {
        prompt: "One card is drawn from a well shuffled pack of 52. Find the probability of a red face card.",
        steps: [
          "Red suits: hearts and diamonds, each with a jack, queen and king: 6 cards.",
          "\\(P = \\dfrac{6}{52}\\).",
        ],
        answer: "\\(\\dfrac{3}{26}\\)",
      },
      selfCheckExample: {
        prompt: "One card is drawn. Find the probability that it is a spade.",
        steps: ["13 spades out of 52."],
        answer: "\\(\\dfrac{1}{4}\\)",
      },
      practiceSet: [
        { prompt: "Probability that the card is not an ace?", answer: "\\(\\dfrac{48}{52} = \\dfrac{12}{13}\\)" },
        { prompt: "Probability of the queen of hearts?", answer: "\\(\\dfrac{1}{52}\\)" },
      ],
      pyqExampleId: "37d5ce7f-9c28-45e2-981f-b848f315fe1b",
      traps: [
        {
          title: "Counting aces as face cards",
          body: "Face cards are only the jack, queen and king. An ace is not one, so there are 12 face cards, not 16.",
        },
      ],
    },
  ],
};
