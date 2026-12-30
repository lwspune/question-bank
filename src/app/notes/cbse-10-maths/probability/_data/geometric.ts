import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PR_GEOMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Geometric Probability",
  title: "Geometric Probability: Areas, Lengths and Times",
  oneLineDefinition:
    "When an outcome can be any point of a region, line or time span, its probability is the favourable area, length or time divided by the whole.",
  whyItMatters:
    "8 questions. The NCERT book marks its three as not for the examination, but the Maths Basic papers have set the idea: a coin dropped on a rectangle with a circle drawn in it, and a pie chart read as a set of probabilities.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpr-geometric",
      name: "Probability as a ratio of measures",
      intuition:
        "A point dropped at random is as likely to land in one square centimetre as in any other. So the chance of landing in a part is that part's share of the whole area, and the same goes for lengths and times.",
      definition:
        "- \\(P = \\dfrac{\\text{favourable area}}{\\text{total area}}\\) (or length, or time).\n" +
        "- The outcomes cannot be listed, so do not count points: measure.\n" +
        "- Use the same unit for both measures.",
      formula: {
        label: "Geometric probability",
        latex: "P(E) = \\frac{\\text{measure of the favourable region}}{\\text{measure of the whole region}}",
      },
      authoredExample: {
        prompt: "A dart lands at random on a square board of side 20 cm with a circle of radius 7 cm painted on it. Find the probability that it lands in the circle. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Circle: \\(\\dfrac{22}{7} \\times 49 = 154\\) cm²; board: 400 cm².",
          "\\(P = \\dfrac{154}{400} = 0.385\\).",
        ],
        answer: "0.385",
      },
      selfCheckExample: {
        prompt: "Music is stopped at a random moment within 3 minutes. Find the probability that it stops within the first 30 seconds.",
        steps: [
          "30 s out of 180 s.",
        ],
        answer: "1/6",
      },
      practiceSet: [
        { prompt: "A 6 km by 4 km region holds a 2 km by 3 km lake. Find P(a random point is in the lake).", answer: "6/24 = 1/4" },
        { prompt: "A point is chosen at random on a 10 cm segment. Find P(it is within 2 cm of an end).", answer: "4/10 = 2/5" },
        { prompt: "Why can't the formula 'favourable outcomes ÷ all outcomes' be used here?", answer: "The points cannot be counted" },
      ],
      pyqExampleId: "7920537a-b5bd-4ed2-b879-23774d778092",
      traps: [
        {
          title: "Trying to count points",
          body: "A region has endlessly many points; compare areas instead.",
        },
        {
          title: "Comparing perimeters",
          body: "The chance of landing in a lake depends on its area, not on the length of its shore.",
        },
      ],
    },
  ],
};
