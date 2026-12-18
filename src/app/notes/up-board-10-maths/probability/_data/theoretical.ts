import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PR_THEORETICAL_NOTE: SubtopicNote = {
  subtopicName: "Theoretical Probability and Elementary Events",
  title: "Theoretical Probability: Favourable over Total",
  oneLineDefinition:
    "When all outcomes of an experiment are equally likely, the probability of an event is the number of outcomes in its favour divided by the total number of outcomes.",
  whyItMatters:
    "2 questions: the chance of 53 Sundays in a leap year (an MCQ), and a written one that picks x from 1, 2, 3, 4 and y from 1, 4, 9, 16 and asks when the product is below 16. Every other page of the chapter uses the same rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpr-classical",
      name: "Counting equally likely outcomes",
      intuition:
        "If every outcome is as likely as every other, probability is just a fraction of the outcomes. The work is in listing them all without missing or double counting any.",
      definition:
        "- **Outcome:** one possible result. **Event:** a set of outcomes.\n" +
        "- **Elementary event:** an event with exactly one outcome. The probabilities of all elementary events add to 1.\n" +
        "- \\(P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{total number of outcomes}}\\), for equally likely outcomes.\n" +
        "- **Two choices together:** list all pairs in a grid; the total is (choices for the first) × (choices for the second).\n" +
        "- **Days of a year:** 365 = 52 weeks + 1 day, 366 = 52 weeks + 2 days. Only the extra days decide a 53rd weekday.",
      formula: {
        label: "Theoretical probability",
        latex: "P(E) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}",
      },
      authoredExample: {
        prompt: "x is chosen at random from 1, 2, 3 and y from 2, 3. Find the probability that xy is even.",
        steps: [
          "Pairs: (1,2), (1,3), (2,2), (2,3), (3,2), (3,3): 6 in all.",
          "Even products: 2, 4, 6, 6. That is 4 pairs.",
          "\\(P = \\dfrac{4}{6}\\).",
        ],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the probability that a non-leap year has 53 Mondays.",
        steps: [
          "365 days = 52 weeks + 1 extra day.",
          "That day is equally likely to be any of the 7 weekdays; only Monday works.",
        ],
        answer: "\\(\\dfrac{1}{7}\\)",
      },
      practiceSet: [
        { prompt: "A month has 31 days. Probability that it has 5 Sundays?", answer: "3 extra days, 3 of the 7 possible runs contain a Sunday: \\(\\dfrac{3}{7}\\)" },
        { prompt: "The probabilities of all elementary events of an experiment add to what?", answer: "1" },
      ],
      pyqExampleId: "85c9d374-d132-4981-82ed-1b3b58de2ddb",
      traps: [
        {
          title: "Counting the pair grid once",
          body: "With two choices, (2, 3) and (3, 2) are different outcomes. List the full grid; the total is the product of the two counts.",
        },
      ],
    },
  ],
};
