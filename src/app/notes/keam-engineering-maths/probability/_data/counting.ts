import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PR_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting Equally Likely Outcomes",
  title: "Counting Equally Likely Outcomes",
  oneLineDefinition:
    "Favourable outcomes over all outcomes, by listing or by combinations.",
  whyItMatters:
    "14 questions, 5 from 2024. Count the whole sample space first, then the outcomes you want.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempr-list",
      name: "Coins, dice and numbers",
      intuition:
        "If all outcomes are equally likely, probability is only counting. The care is in counting each outcome once and missing none.",
      definition:
        "- \\(k\\) coins: \\(2^k\\) outcomes. \\(k\\) dice: \\(6^k\\) outcomes.\n" +
        "- Exactly \\(r\\) heads in \\(k\\) tosses: \\(^kC_r\\) outcomes.\n" +
        "- Integers from \\(a\\) to \\(b\\): \\(b-a+1\\).\n" +
        "- For an inequality, solve it on the number line, then count the integers.\n" +
        "- A set with \\(k\\) elements has \\(2^k\\) subsets.",
      visualizationSlug: "dice-sum-grid",
      formula: {
        label: "Classical probability",
        latex: "P(E)=\\dfrac{\\text{favourable outcomes}}{\\text{all outcomes}}",
      },
      authoredExample: {
        prompt: "A number \\(x\\) is chosen from 1 to 60. Find the probability that \\((x-10)(x-40)<0\\).",
        steps: [
          "\\(10<x<40\\): the integers 11 to 39.",
          "\\(39-11+1=29\\).",
        ],
        answer: "\\(\\dfrac{29}{60}\\)",
      },
      selfCheckExample: {
        prompt: "Five coins are tossed. Find the probability of at least four heads.",
        steps: [
          "\\(^5C_4+{}^5C_5=6\\) out of 32.",
        ],
        answer: "\\(\\dfrac{3}{16}\\)",
      },
      practiceSet: [
        { prompt: "Two dice: sum 9?", answer: "\\(\\dfrac19\\)" },
        { prompt: "A number from 1 to 50 is a multiple of 7?", answer: "\\(\\dfrac{7}{50}\\)" },
        { prompt: "Two coins: at least one head?", answer: "\\(\\dfrac34\\)" },
        { prompt: "A die shows a prime number?", answer: "\\(\\dfrac12\\)" },
      ],
      pyqExampleId: "77e328cd-7a6a-487e-949b-eaafc1372f40",
      traps: [
        {
          title: "Count both ends",
          body: "From 15 to 29 there are 15 integers, and from 70 to 100 there are 31. Subtraction alone gives one fewer each time.",
        },
        {
          title: "Excluded points",
          body: "A zero of the denominator is never included, even with \\(\\ge\\). So 30 does not count in \\(\\dfrac{(x-15)(x-70)}{x-30}\\ge0\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempr-combine",
      name: "Drawing with combinations",
      intuition:
        "When several objects are taken together, order does not matter. So count the selections above and below with \\(^nC_r\\).",
      definition:
        "- \\(k\\) of one kind and \\(m\\) of another: multiply the two combinations.\n" +
        "- \"None of a kind\": choose all from the others.\n" +
        "- Words: arrangements that satisfy the condition over all arrangements, both with repeated letters divided out.\n" +
        "- Cancel before you multiply.",
      formula: {
        label: "Two kinds of objects",
        latex: "P=\\dfrac{^aC_k\\cdot{}^bC_m}{^{a+b}C_{k+m}}",
      },
      authoredExample: {
        prompt: "A bag has 6 blue and 4 yellow balls. Three are drawn. Find the probability of exactly 2 blue.",
        steps: [
          "\\(\\dfrac{^6C_2\\cdot{}^4C_1}{^{10}C_3}=\\dfrac{15\\cdot4}{120}\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "The letters of LEVEL are arranged at random. Find the probability that the word begins with LL.",
        steps: [
          "All: \\(\\dfrac{5!}{2!\\,2!}=30\\). After LL the letters E, V, E give 3.",
        ],
        answer: "\\(\\dfrac{1}{10}\\)",
      },
      practiceSet: [
        { prompt: "2 cards from 5 red and 5 black, both red?", answer: "\\(\\dfrac29\\)" },
        { prompt: "2 from 4 men and 3 women, one of each?", answer: "\\(\\dfrac47\\)" },
        { prompt: "3 from 7 with one named person in?", answer: "\\(\\dfrac37\\)" },
        { prompt: "2 numbers from 1 to 9, both even?", answer: "\\(\\dfrac16\\)" },
      ],
      pyqExampleId: "34ac7987-1e16-4e93-9001-f81be37af987",
      traps: [
        {
          title: "Divisible by 2 and 3",
          body: "This means divisible by 6. Up to 50 there are 8 such numbers, not 25 and 16.",
        },
        {
          title: "Remaining letters",
          body: "After CAT is taken from STATISTICS, two T's are left and not three. Count the letters again.",
        },
      ],
    },
  ],
};
