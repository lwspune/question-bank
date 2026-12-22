import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PR_DICE_NOTE: SubtopicNote = {
  subtopicName: "Probability with Cards, Dice and Coins",
  title: "One Die, Two Dice and Two Coins",
  oneLineDefinition:
    "One die has 6 equally likely faces, two coins give 4 outcomes and two dice give 36 ordered pairs; list the outcomes, then count the ones the question wants.",
  whyItMatters:
    "8 questions, the biggest page of the chapter. One die: not getting an odd number (2024), a 4 or a 5 (2025), an odd number and a prime number (both 2026). Two coins: heads on both (2025). Two dice: the number of outcomes (2024), a difference of zero (2025), and a short answer from 2024 on a sum more than 9. No card question has come in these papers yet.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpr-one-die",
      name: "Throwing one die",
      intuition:
        "Six faces are few enough to write in a line every time. Most wrong answers come from reading a word like prime, odd or not, so write the faces that fit before you write the fraction.",
      definition:
        "- Outcomes: 1, 2, 3, 4, 5, 6, which is 6, all equally likely.\n" +
        "- **Odd:** 1, 3, 5. **Even:** 2, 4, 6. **Prime:** 2, 3, 5. **Composite:** 4, 6. The number 1 is neither prime nor composite.\n" +
        "- **Not odd** is the same as even. **4 or 5** means either face, so 2 faces.\n" +
        "- **Greater than 2** leaves out 2; **at least 2** keeps it.",
      formula: {
        label: "One die",
        latex: "P(E) = \\frac{\\text{faces that suit } E}{6}",
      },
      authoredExample: {
        prompt:
          "A die is thrown once. Find the probability of getting (i) a number greater than 2, (ii) a perfect square.",
        steps: [
          "All outcomes: 1, 2, 3, 4, 5, 6, which is 6.",
          "(i) Greater than 2: 3, 4, 5, 6, so \\(P = \\dfrac{4}{6} = \\dfrac{2}{3}\\).",
          "(ii) Perfect squares: 1 and 4, so \\(P = \\dfrac{2}{6} = \\dfrac{1}{3}\\).",
        ],
        answer: "(i) \\(\\dfrac{2}{3}\\), (ii) \\(\\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "A die is thrown once. Find the probability of not getting a 6.",
        steps: ["Faces other than 6: 1, 2, 3, 4, 5, which is 5 of 6."],
        answer: "\\(\\dfrac{5}{6}\\)",
      },
      practiceSet: [
        {
          prompt: "A die is thrown once. Find the probability of getting an even prime number.",
          answer: "Only 2: \\(\\dfrac{1}{6}\\)",
        },
        {
          prompt: "A die is thrown once. Find the probability of getting a composite number.",
          answer: "4 and 6: \\(\\dfrac{2}{6} = \\dfrac{1}{3}\\)",
        },
      ],
      pyqExampleId: "a5b85a22-8ece-4af0-92d2-726007f77be4",
      traps: [
        {
          title: "Taking 1 as a prime",
          body: "A prime has exactly two factors; 1 has only one factor. On a die the primes are three faces, not four.",
        },
        {
          title: "Reading not odd as a new kind of number",
          body: "Not odd simply means even. On one die both odd and even have 3 faces each, so each has probability \\(\\dfrac{1}{2}\\).",
        },
        {
          title: "Reading or as and",
          body: "A 2 or a 3 on one throw means either face, so there are 2 favourable faces. One throw can never show both numbers together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpr-two-coins",
      name: "Tossing two coins",
      intuition:
        "Think of a first coin and a second coin. Head on the first with tail on the second is one outcome, and tail on the first with head on the second is another, so there are four outcomes in all.",
      definition:
        "- Outcomes: HH, HT, TH, TT, which is 4, all equally likely.\n" +
        "- **One head and one tail:** HT and TH, 2 outcomes.\n" +
        "- **At least one tail:** HT, TH, TT. **At most one head:** HT, TH, TT as well.\n" +
        "- One coin alone has 2 outcomes, H and T.",
      formula: {
        label: "Two coins",
        latex: "P(E) = \\frac{\\text{favourable outcomes}}{4}",
      },
      authoredExample: {
        prompt:
          "Two coins are tossed together. Find the probability of getting (i) at least one tail, (ii) one head and one tail.",
        steps: [
          "Outcomes: HH, HT, TH, TT, which is 4.",
          "(i) At least one tail: HT, TH, TT, so \\(P = \\dfrac{3}{4}\\).",
          "(ii) One head and one tail: HT, TH, so \\(P = \\dfrac{2}{4} = \\dfrac{1}{2}\\).",
        ],
        answer: "(i) \\(\\dfrac{3}{4}\\), (ii) \\(\\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Two coins are tossed together. Find the probability of getting at most one head.",
        steps: ["At most one head: HT, TH, TT, which is 3 of 4."],
        answer: "\\(\\dfrac{3}{4}\\)",
      },
      practiceSet: [
        {
          prompt: "Two coins are tossed together. Find the probability of getting at least one head.",
          answer: "HH, HT, TH: \\(\\dfrac{3}{4}\\)",
        },
      ],
      pyqExampleId: "3010cf53-d757-4f77-9c98-6f5eb29bbfed",
      traps: [
        {
          title: "Writing only three outcomes",
          body: "Two heads, one head, no head are 3 results, but they are not equally likely: one head can happen in two ways. Always list HH, HT, TH, TT.",
        },
        {
          title: "Mixing up at least and exactly",
          body: "At least one tail includes TT. Exactly one tail does not. Read the words, then list the outcomes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpr-two-dice",
      name: "Throwing two dice together",
      intuition:
        "Each face of the first die can pair with each face of the second, so the outcomes make a 6 by 6 table of ordered pairs. Count the cells that fit.",
      definition:
        "- Outcomes: \\(6 \\times 6 = 36\\) ordered pairs (first die, second die), all equally likely. Not \\(6 + 6\\).\n" +
        "- (2, 5) and (5, 2) are two different outcomes. A pair with the same number twice, such as (3, 3), is a **doublet**; there are 6 doublets.\n" +
        "- The sums run from 2 to 12, but they are not equally likely: a sum of 7 comes in 6 ways, a sum of 2 in only 1.\n" +
        "- **Written answer:** state the 36 outcomes, list the favourable pairs, count them, then write the fraction in lowest terms.",
      formula: {
        label: "Two dice",
        latex: "P(E) = \\frac{\\text{favourable pairs}}{36}",
      },
      authoredExample: {
        prompt: "Two dice are thrown at the same time. Find the probability that the sum of the numbers on top is 8.",
        steps: [
          "Total outcomes: \\(6 \\times 6 = 36\\).",
          "Sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2). That is 5 outcomes.",
          "\\(P(\\text{sum } 8) = \\dfrac{5}{36}\\).",
        ],
        answer: "\\(\\dfrac{5}{36}\\)",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown together. Find the probability that the product of the numbers on top is 4.",
        steps: ["Product 4: (1, 4), (2, 2), (4, 1), which is 3 of 36."],
        answer: "\\(\\dfrac{3}{36} = \\dfrac{1}{12}\\)",
      },
      practiceSet: [
        {
          prompt: "Two dice are thrown together. Find the probability that at least one die shows a 6.",
          answer: "6 pairs with a 6 on the first die, 6 with a 6 on the second, less (6, 6) counted twice: \\(\\dfrac{11}{36}\\)",
        },
        {
          prompt:
            "Two dice are thrown together. Find the probability that the number on the first die is greater than the number on the second.",
          answer: "\\(36 - 6 = 30\\) pairs are not doublets, and half of them have the first number bigger: \\(\\dfrac{15}{36} = \\dfrac{5}{12}\\)",
        },
      ],
      pyqExampleId: "7b73339a-07f9-44b0-a8a7-daccb2464b8a",
      traps: [
        {
          title: "Adding the faces instead of multiplying",
          body: "Two dice give \\(6 \\times 6 = 36\\) outcomes, not 12. Every face of one die goes with every face of the other.",
        },
        {
          title: "Counting a pair and its reverse as one",
          body: "(1, 4) and (4, 1) are different outcomes, because the two dice are different. Only a doublet such as (4, 4) is counted once.",
        },
        {
          title: "Treating the eleven sums as equally likely",
          body: "The sums 2 to 12 are 11 results, but the chance of a sum is never 1 over 11. Count the pairs for each sum out of 36.",
        },
      ],
    },
  ],
};
