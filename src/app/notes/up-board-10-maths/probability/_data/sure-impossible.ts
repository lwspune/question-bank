import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PR_SURE_NOTE: SubtopicNote = {
  subtopicName: "Sure, Impossible and Complementary Events",
  title: "Sure, Impossible and Complementary Events",
  oneLineDefinition:
    "A sure event has probability 1, an impossible event 0, every probability lies between them, and the chance of an event not happening is 1 minus the chance that it does.",
  whyItMatters:
    "6 questions, all one-mark MCQs: the probability of a sure event, which number cannot be a probability, a sum of 13 with two dice, the chance of an event not happening when it happens 59% of the time, and the chance one friend wins when the other's is 0.82.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpr-sure-impossible",
      name: "Probability lies from 0 to 1",
      intuition:
        "Favourable outcomes can be none of the outcomes or all of them, never fewer than none or more than all. So a probability is never negative and never more than 1.",
      definition:
        "- **Sure (certain) event:** always happens, P = 1.\n" +
        "- **Impossible event:** never happens, P = 0.\n" +
        "- For any event, \\(0 \\le P(E) \\le 1\\). A negative number or a number above 1 (such as \\(\\tfrac{7}{6}\\) or 1.2) can never be a probability.\n" +
        "- Spot impossible events: a sum of 13 with two dice (the largest is 12), a 7 on one die.",
      formula: {
        label: "Range of a probability",
        latex: "0 \\le P(E) \\le 1",
      },
      authoredExample: {
        prompt: "A die is thrown once. Find the probability of (i) a number less than 7, (ii) the number 8.",
        steps: [
          "(i) Every face, 1 to 6, is less than 7: a sure event.",
          "(ii) No face shows 8: an impossible event.",
        ],
        answer: "(i) 1, (ii) 0",
      },
      practiceSet: [
        { prompt: "Which can be a probability: 1.2, −0.1, 0.7, \\(\\tfrac{7}{6}\\)?", answer: "0.7 only" },
        { prompt: "Two dice are thrown. Probability that the sum is at least 2?", answer: "1 (a sure event)" },
      ],
      pyqExampleId: "8475d797-5b4a-4a7a-a247-eaba0d39f7a8",
      traps: [
        {
          title: "A small positive answer for an impossible event",
          body: "If no outcome is favourable, the probability is exactly 0, even when the options offer small fractions like 1/36.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpr-complement",
      name: "Complementary events",
      intuition:
        "Either the event happens or it does not, and one of the two is certain. So the two probabilities share the 1 between them.",
      definition:
        "- **Complement of E** (written \\(\\bar{E}\\), \"not E\"): E does not happen.\n" +
        "- \\(P(E) + P(\\bar{E}) = 1\\), so \\(P(\\bar{E}) = 1 - P(E)\\).\n" +
        "- A percentage is a probability out of 100: 59% = 0.59.\n" +
        "- If one of two players must win, their chances are complementary.",
      formula: {
        label: "Complement",
        latex: "P(\\bar{E}) = 1 - P(E)",
      },
      authoredExample: {
        prompt: "The probability of rain tomorrow is 0.35. What is the probability that it will not rain?",
        steps: ["\\(1 - 0.35\\)."],
        answer: "0.65",
      },
      selfCheckExample: {
        prompt: "If \\(P(E) = \\tfrac{3}{8}\\), find \\(P(\\text{not } E)\\).",
        steps: ["\\(1 - \\tfrac{3}{8}\\)."],
        answer: "\\(\\tfrac{5}{8}\\)",
      },
      practiceSet: [
        { prompt: "An event happens 72% of the time. Probability that it does not?", answer: "0.28" },
      ],
      pyqExampleId: "b523c054-7e2a-4c7f-9a0a-d9afd3332686",
      traps: [
        {
          title: "Subtracting from 100 and leaving it",
          body: "If the event is 59%, the complement is 41%, which as a probability is 0.41, not 41.",
        },
      ],
    },
  ],
};
