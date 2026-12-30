import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PR_COMPLEMENT_NOTE: SubtopicNote = {
  subtopicName: "Sure, Impossible and Complementary Events",
  title: "Complementary, Sure and Impossible Events",
  oneLineDefinition:
    "An event and its complement 'not E' share out every outcome, so their probabilities add to 1; a sure event has probability 1 and an impossible event 0.",
  whyItMatters:
    "42 questions, thirty-six of them from the board papers. Every year from 2023 to 2026 the board asked for the probability of an event not happening and for which number cannot be a probability.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpr-complement",
      name: "The complement of an event",
      intuition:
        "Every outcome either makes E happen or does not. So the chance of 'not E' is whatever is left of 1 after E.",
      definition:
        "- \\(P(\\overline{E}) = 1 - P(E)\\), so \\(P(E) + P(\\overline{E}) = 1\\).\n" +
        "- E and 'not E' are **complementary**: together they cover every outcome, with no outcome in both.\n" +
        "- Two events that leave some outcome out are not complementary.\n" +
        "- Percentages and decimals work the same way: 0.79 winning means 0.21 losing.",
      formula: {
        label: "Complement",
        latex: "P(\\overline{E}) = 1 - P(E)",
      },
      authoredExample: {
        prompt: "The probability of rain tomorrow is 0.35. Find the probability that it does not rain.",
        steps: [
          "\\(1 - 0.35 = 0.65\\).",
        ],
        answer: "0.65",
      },
      selfCheckExample: {
        prompt: "A batsman hits a boundary on 5 of the 40 balls he faces. Find the probability that he does not hit one on a ball.",
        steps: [
          "\\(\\dfrac{35}{40}\\).",
        ],
        answer: "7/8",
      },
      practiceSet: [
        { prompt: "P(E) = 0.08. Find P(not E).", answer: "0.92" },
        { prompt: "70% of a class have black hair. Find the probability that a student chosen at random does not.", answer: "0.3" },
        { prompt: "P(E) = x/10 and P(not E) = 3/5. Find x.", answer: "4" },
      ],
      pyqExampleId: "90457266-b9b8-4e71-8076-083c0686120d",
      traps: [
        {
          title: "Calling events complementary when they miss an outcome",
          body: "On a die, 'less than 3' and 'greater than 3' leave out 3, so they are not complementary (board 2025 assertion-reason).",
        },
        {
          title: "Adding a percent sign",
          body: "If winning has probability 0.79, losing has 0.21, not 0.21% (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-range",
      name: "Sure events, impossible events and the range of probability",
      intuition:
        "A probability is a share of the outcomes, so it can never be negative or more than the whole. Anything outside 0 to 1 is not a probability.",
      definition:
        "- \\(0 \\le P(E) \\le 1\\) for every event.\n" +
        "- A **sure** event has \\(P = 1\\); an **impossible** event has \\(P = 0\\).\n" +
        "- Work out a fraction like \\(\\dfrac{7}{0.01}\\) before judging it: it is 700.\n" +
        "- A percentage is a probability if it is between 0% and 100%.",
      formula: {
        label: "Range",
        latex: "0 \\le P(E) \\le 1",
      },
      authoredExample: {
        prompt: "Which of 1.2, \\(\\dfrac{3}{4}\\), 0 and 45% cannot be a probability?",
        steps: [
          "\\(\\dfrac{3}{4}\\), 0 and \\(45\\% = 0.45\\) lie in [0, 1].",
          "1.2 is greater than 1.",
        ],
        answer: "1.2",
      },
      selfCheckExample: {
        prompt: "Can \\(\\dfrac{0.5}{0.25}\\) be a probability?",
        steps: [
          "\\(\\dfrac{0.5}{0.25} = 2\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "A bag holds only red balls. Find P(red) and P(blue).", answer: "1 (sure) and 0 (impossible)" },
        { prompt: "If P(E) = 0.25k, what is the largest possible value of k?", answer: "4" },
        { prompt: "Is \\(\\dfrac{1}{13}\\%\\) a possible probability?", answer: "Yes: it is 1/1300" },
      ],
      pyqExampleId: "08627fc6-3cfa-4c7f-b604-ff6e69e1e4a6",
      traps: [
        {
          title: "Judging a fraction by its look",
          body: "7/0.01 looks small but equals 700, so it cannot be a probability (board 2023 MCQ).",
        },
        {
          title: "Rejecting a tiny percentage",
          body: "1/13% is 1/1300, a possible probability; it was 1/0.89, more than 1, that could not be one (board 2024 MCQ).",
        },
      ],
    },
  ],
};
