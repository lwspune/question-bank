import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PR_COLLECTION_NOTE: SubtopicNote = {
  subtopicName: "Probability from a Collection of Objects",
  title: "Probability from Balls, Marbles and Numbered Cards",
  oneLineDefinition:
    "When one object is drawn at random from a collection, the probability of a colour or kind is how many of that kind there are divided by the total number of objects.",
  whyItMatters:
    "11 questions. Most are about a bag of coloured balls or a box of marbles: the chance of one colour and of \"not\" a colour. One mixes defective pens into good ones, and one draws a card numbered 1 to 100 and asks for a perfect square or a two-digit number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpr-balls",
      name: "Balls and marbles of different colours",
      intuition:
        "Every single ball is equally likely to come out, so add up all the balls first. Then each colour's share of that total is its probability.",
      definition:
        "- Total = sum of all the counts.\n" +
        "- \\(P(\\text{a colour}) = \\dfrac{\\text{balls of that colour}}{\\text{total}}\\).\n" +
        "- **Not a colour:** count all the others, or use \\(1 - P(\\text{that colour})\\). Both must agree.\n" +
        "- The probabilities of all the colours add to 1; use that as a check.",
      formula: {
        label: "One object from a collection",
        latex: "P(\\text{kind}) = \\frac{\\text{number of that kind}}{\\text{total number}}",
      },
      authoredExample: {
        prompt: "A bag has 4 green, 6 yellow and 5 blue balls. One is drawn at random. Find the probability that it is (i) yellow, (ii) not blue.",
        steps: [
          "Total = 15.",
          "(i) \\(\\dfrac{6}{15} = \\dfrac{2}{5}\\).",
          "(ii) Not blue = 4 + 6 = 10, so \\(\\dfrac{10}{15} = \\dfrac{2}{3}\\). Check: \\(1 - \\dfrac{5}{15} = \\dfrac{2}{3}\\).",
        ],
        answer: "(i) \\(\\dfrac{2}{5}\\), (ii) \\(\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "4 of 20 bulbs in a box are defective. One bulb is taken at random. Probability that it is good?",
        steps: ["Good bulbs = 16 out of 20."],
        answer: "\\(\\dfrac{4}{5}\\)",
      },
      practiceSet: [
        { prompt: "A bag has 3 red and 7 white balls. Probability of white?", answer: "\\(\\dfrac{7}{10}\\)" },
        { prompt: "A box has 6 red, 2 white and 4 green marbles. Probability of not white?", answer: "\\(\\dfrac{10}{12} = \\dfrac{5}{6}\\)" },
      ],
      pyqExampleId: "e63e4189-ce63-4ea2-9989-fa49cb77736d",
      traps: [
        {
          title: "Dividing by the other colours",
          body: "The denominator is the TOTAL of all balls, not the number of balls of the other colours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpr-numbered-cards",
      name: "Cards numbered 1 to n",
      intuition:
        "With cards numbered 1 to n, the outcomes are just the numbers. The question becomes how many numbers in that range have the property.",
      definition:
        "- Total outcomes = n.\n" +
        "- Perfect squares up to 100: 1, 4, 9, …, 100, which is 10 numbers.\n" +
        "- Two-digit numbers: 10 to 99, which is 90 numbers.\n" +
        "- Multiples of k up to n: the whole part of \\(\\tfrac{n}{k}\\).",
      formula: {
        label: "Numbered cards",
        latex: "P = \\frac{\\text{numbers with the property}}{n}",
      },
      authoredExample: {
        prompt: "A card is drawn from cards numbered 1 to 50. Find the probability that the number is prime.",
        steps: [
          "Primes up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, which is 15.",
          "\\(P = \\dfrac{15}{50}\\).",
        ],
        answer: "\\(\\dfrac{3}{10}\\)",
      },
      practiceSet: [
        { prompt: "Cards 1 to 50: probability of a perfect square?", answer: "1, 4, …, 49: \\(\\dfrac{7}{50}\\)" },
        { prompt: "Cards 1 to 50: probability of a two-digit number?", answer: "10 to 50: \\(\\dfrac{41}{50}\\)" },
      ],
      pyqExampleId: "5f5c6c09-a622-4592-bb5f-960ade072001",
      traps: [
        {
          title: "Counting the end numbers",
          body: "From 10 to 99 there are 99 − 10 + 1 = 90 numbers. Forgetting the +1 drops one.",
        },
      ],
    },
  ],
};
