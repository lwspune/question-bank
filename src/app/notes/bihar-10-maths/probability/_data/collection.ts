import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PR_COLLECTION_NOTE: SubtopicNote = {
  subtopicName: "Probability from a Collection of Objects",
  title: "Picking a Number at Random from a List",
  oneLineDefinition:
    "When one number is picked at random from a list, every number in the list is one equally likely outcome, so count the list, count the numbers that fit, and divide.",
  whyItMatters:
    "1 question, a one-mark MCQ from 2026: a number picked from 1 to 30 that turns out to be prime. The same counting works for balls in a bag, cards with numbers and items in a box.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpr-number-list",
      name: "A number picked from a range",
      intuition:
        "A range like 1 to 25 is a bag holding 25 numbered slips. Count the slips, then count the slips that have the property asked for.",
      definition:
        "- **From a to b** includes both ends, so it holds \\(b - a + 1\\) numbers. From 1 to 25 is 25 numbers.\n" +
        "- Write the favourable numbers in a list; for a long list, check the count twice.\n" +
        "- **Primes up to 20:** 2, 3, 5, 7, 11, 13, 17, 19. The number 1 is not prime.\n" +
        "- **Multiples of k up to n:** take the whole number part of \\(n \\div k\\).",
      formula: {
        label: "One number from a list",
        latex: "P(E) = \\frac{\\text{numbers in the list that suit } E}{\\text{numbers in the list}}",
      },
      authoredExample: {
        prompt:
          "A number is picked at random from 1 to 25. Find the probability that it is (i) a multiple of 4, (ii) a perfect square.",
        steps: [
          "Total outcomes: 25.",
          "(i) Multiples of 4: 4, 8, 12, 16, 20, 24, which is 6. \\(P = \\dfrac{6}{25}\\).",
          "(ii) Perfect squares: 1, 4, 9, 16, 25, which is 5. \\(P = \\dfrac{5}{25} = \\dfrac{1}{5}\\).",
        ],
        answer: "(i) \\(\\dfrac{6}{25}\\), (ii) \\(\\dfrac{1}{5}\\)",
      },
      selfCheckExample: {
        prompt: "A number is picked at random from 1 to 20. Find the probability that it is a multiple of 3.",
        steps: ["Multiples of 3: 3, 6, 9, 12, 15, 18, which is 6 of 20."],
        answer: "\\(\\dfrac{6}{20} = \\dfrac{3}{10}\\)",
      },
      practiceSet: [
        {
          prompt: "A number is picked at random from 1 to 50. Find the probability that it is a multiple of 7.",
          answer: "7, 14, 21, 28, 35, 42, 49: \\(\\dfrac{7}{50}\\)",
        },
        {
          prompt:
            "A two-digit number is picked at random from 10 to 99. Find the probability that both its digits are the same.",
          answer: "There are 90 numbers; 11, 22, ..., 99 are 9 of them: \\(\\dfrac{9}{90} = \\dfrac{1}{10}\\)",
        },
      ],
      pyqExampleId: "f2243853-e935-40d3-a911-6deec841149b",
      traps: [
        {
          title: "Dropping an end of the range",
          body: "From 10 to 99 is \\(99 - 10 + 1 = 90\\) numbers, not 89. Both end numbers are in the list.",
        },
        {
          title: "Counting 1 as a prime in a list",
          body: "In a list that starts at 1, the first prime is 2. Counting 1 adds one too many and gives an option one step off.",
        },
      ],
    },
  ],
};
