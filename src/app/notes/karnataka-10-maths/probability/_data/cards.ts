import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PR_CARDS_NOTE: SubtopicNote = {
  subtopicName: "Probability with Cards, Dice and Coins",
  title: "Numbered Cards and Two Dice: Count the Outcomes, Then Divide",
  oneLineDefinition:
    "For numbered cards, count how many numbers lie in the range and which of them suit the event; for two dice, list all 36 ordered pairs and pick out the ones that suit it.",
  whyItMatters:
    "3 questions, all written: a prime number on a card drawn from cards numbered 9 to 19 (2023, 2 marks), a perfect square and a number divisible by both 2 and 3 from cards numbered 1 to 20 (2025, 3 marks), and two dice, a sum of 6 and a square number on exactly one face (2026, 3 marks).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpr-number-cards",
      name: "Cards numbered from one number to another",
      intuition:
        "Before you can find a share, you need the whole. Cards numbered from 30 to 50 are not 20 cards but 21, because both end cards count. Then list the cards that suit the event and divide.",
      definition:
        "- Cards numbered from \\(a\\) to \\(b\\): there are \\(b - a + 1\\) cards.\n" +
        "- Write the favourable numbers out in full; it is quicker than it looks and the list itself earns marks.\n" +
        "- **Primes** have exactly two factors, so 1 is not a prime.\n" +
        "- **Perfect squares:** 1, 4, 9, 16, 25, 36, ...\n" +
        "- **Divisible by both 2 and 3** means divisible by 6; by both 3 and 5 means by 15.\n" +
        "- Give the answer as a fraction in its lowest terms.",
      formula: {
        label: "Cards numbered a to b",
        latex: "P(E) = \\dfrac{\\text{favourable cards}}{b - a + 1}",
      },
      authoredExample: {
        prompt: "Cards numbered from 30 to 50 are put in a box and one is drawn at random. Find the probability that it shows a prime number.",
        steps: [
          "Number of cards \\(= 50 - 30 + 1 = 21\\).",
          "Primes from 30 to 50: 31, 37, 41, 43, 47, that is 5 cards.",
          "\\(P(\\text{prime}) = \\dfrac{5}{21}\\).",
        ],
        answer: "\\(\\dfrac{5}{21}\\)",
      },
      selfCheckExample: {
        prompt: "Cards numbered 11 to 60 are well shuffled and one is drawn. Find the probability that its number ends in 7.",
        steps: [
          "Cards: \\(60 - 11 + 1 = 50\\).",
          "Ending in 7: 17, 27, 37, 47, 57, that is 5.",
        ],
        answer: "\\(\\dfrac{5}{50} = \\dfrac{1}{10}\\)",
      },
      practiceSet: [
        { prompt: "A card is drawn from cards numbered 1 to 25. Find the probability that it shows an odd number.", answer: "Odd numbers: 1, 3, ..., 25, that is 13: \\(\\dfrac{13}{25}\\)" },
        { prompt: "A card is drawn from cards numbered 1 to 100. Find the probability that it shows a two-digit number.", answer: "10 to 99 is 90 cards: \\(\\dfrac{90}{100} = \\dfrac{9}{10}\\)" },
      ],
      pyqExampleId: "c86377c3-d955-4627-b7c2-e4272df95be4",
      traps: [
        {
          title: "One card short",
          body: "From 30 to 50 there are 21 cards, not 20. Add 1 after you subtract, because both end cards are in the box.",
        },
        {
          title: "1 counted as a prime",
          body: "1 has only one factor, so it is not a prime. It IS a perfect square, so it counts there.",
        },
        {
          title: "Divisible by 2 or by 3",
          body: "\"Divisible by both\" wants numbers in both lists, the multiples of 6. Counting every even number and every multiple of 3 answers a different question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpr-two-dice",
      name: "Two dice thrown together",
      intuition:
        "Call one die red and the other blue. A 2 on red with a 5 on blue is a different outcome from a 5 on red with a 2 on blue. With 6 faces on each, there are 6 times 6 ordered pairs, all equally likely.",
      definition:
        "- Two dice give \\(6 \\times 6 = 36\\) equally likely outcomes, written as ordered pairs (first die, second die).\n" +
        "- Count both orders: \\((2, 5)\\) and \\((5, 2)\\) are two outcomes; \\((3, 3)\\) is one.\n" +
        "- Sums run from 2 to 12. A sum below 2 or above 12 is impossible, probability 0.\n" +
        "- **Exactly one** die shows a kind of number: (yes on the first, no on the second) plus (no on the first, yes on the second).\n" +
        "- Write the favourable pairs out in the answer.",
      formula: {
        label: "Two dice",
        latex: "P(E) = \\dfrac{\\text{favourable ordered pairs}}{36}",
      },
      authoredExample: {
        prompt: "Two dice are thrown at the same time. Find the probability of (i) a sum of 9, (ii) the same number on both dice.",
        steps: [
          "There are 36 equally likely outcomes.",
          "(i) Sum 9: \\((3, 6), (4, 5), (5, 4), (6, 3)\\), that is 4. \\(P = \\dfrac{4}{36} = \\dfrac{1}{9}\\).",
          "(ii) Same number: \\((1, 1), (2, 2), \\ldots, (6, 6)\\), that is 6. \\(P = \\dfrac{6}{36} = \\dfrac{1}{6}\\).",
        ],
        answer: "(i) \\(\\dfrac{1}{9}\\), (ii) \\(\\dfrac{1}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown. Find the probability that both show an even number.",
        steps: [
          "Each die has 3 even faces: 2, 4, 6.",
          "Pairs with both even: \\(3 \\times 3 = 9\\) out of 36.",
        ],
        answer: "\\(\\dfrac{9}{36} = \\dfrac{1}{4}\\)",
      },
      practiceSet: [
        { prompt: "Two dice are thrown. Find the probability that the sum is less than 4.", answer: "\\((1, 1), (1, 2), (2, 1)\\): \\(\\dfrac{3}{36} = \\dfrac{1}{12}\\)" },
        { prompt: "Two dice are thrown. Find the probability of at least one 6.", answer: "6 pairs with a 6 first, 6 with a 6 second, less \\((6, 6)\\) counted twice: \\(\\dfrac{11}{36}\\)" },
        { prompt: "Two dice are thrown. Find the probability that the two numbers differ by 2.", answer: "\\((1, 3), (3, 1), (2, 4), (4, 2), (3, 5), (5, 3), (4, 6), (6, 4)\\): \\(\\dfrac{8}{36} = \\dfrac{2}{9}\\)" },
      ],
      pyqExampleId: "a23ac28e-1252-4556-8801-39c5fd6bb4f9",
      traps: [
        {
          title: "12 outcomes instead of 36",
          body: "Two dice have 6 times 6 outcomes, not 6 plus 6. Every probability on two dice has 36 at the bottom before you simplify.",
        },
        {
          title: "Counting a pair once",
          body: "\\((2, 5)\\) and \\((5, 2)\\) are different outcomes. Only a double like \\((4, 4)\\) is counted once.",
        },
        {
          title: "\"Exactly one\" read as \"at least one\"",
          body: "\"On one of the faces only\" leaves out the pairs where both dice show it. \"At least one\" keeps them. Read which one the question says.",
        },
      ],
    },
  ],
};
